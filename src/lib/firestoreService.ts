import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  increment,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import {
  AffiliateOrder,
  AffiliateOrderStatus,
  Article,
  Category,
  DupeComparison,
  LocalizedText,
  Product,
  ProductBadge,
  PromoChannel,
  PromoCode,
  SiteSettings,
  TrafficChannel,
  UtmLink,
  UtmSource,
  UtmTargetSection,
  VALIDATION_LIMITS,
  VideoPlatform,
  VideoReel,
} from '../types';
import {
  DEFAULT_SITE_SETTINGS,
  DEMO_AFFILIATE_ORDERS,
  DEMO_ARTICLES,
  DEMO_DUPES,
  DEMO_PRODUCTS,
  DEMO_PROMO_CODES,
  DEMO_UTM_LINKS,
  DEMO_VIDEOS,
} from '../data/demoData';

const ARTICLES_COLLECTION = 'articles';
const PRODUCTS_COLLECTION = 'products';
const VIDEOS_COLLECTION = 'videos';
const DUPES_COLLECTION = 'dupes';
const ORDERS_COLLECTION = 'affiliateOrders';
const PROMOS_COLLECTION = 'promoCodes';
const UTM_COLLECTION = 'utmLinks';
const SETTINGS_COLLECTION = 'settings';
const SITE_SETTINGS_DOC_ID = 'site';
const VALID_CATEGORIES: Category[] = ['face', 'body', 'hair'];
const VALID_PLATFORMS: VideoPlatform[] = ['instagram', 'tiktok', 'youtube'];
const VALID_ORDER_STATUSES: AffiliateOrderStatus[] = ['pending', 'confirmed', 'paid'];
const VALID_PROMO_CHANNELS: PromoChannel[] = ['all', 'tiktok', 'instagram', 'telegram', 'youtube'];
const VALID_UTM_SOURCES: UtmSource[] = ['tiktok', 'instagram', 'telegram', 'youtube', 'other'];

const CONTENT_CACHE_KEY = 'syaivo_firestore_cache_v4';
const CONTENT_CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes — drastically reduces repeat Firestore reads

interface CachedContentPayload {
  timestamp: number;
  articles: Article[];
  products: Product[];
  videos: VideoReel[];
  dupes: DupeComparison[];
  promoCodes: PromoCode[];
  utmLinks: UtmLink[];
  settings: SiteSettings;
  isFirestoreSeeded: boolean;
}

function readContentCache(): CachedContentPayload | null {
  try {
    const raw = sessionStorage.getItem(CONTENT_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedContentPayload;
    if (!parsed || typeof parsed.timestamp !== 'number') return null;
    if (Date.now() - parsed.timestamp > CONTENT_CACHE_TTL_MS) {
      sessionStorage.removeItem(CONTENT_CACHE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writeContentCache(payload: Omit<CachedContentPayload, 'timestamp'>): void {
  try {
    const toStore: CachedContentPayload = {
      ...payload,
      timestamp: Date.now(),
    };
    sessionStorage.setItem(CONTENT_CACHE_KEY, JSON.stringify(toStore));
  } catch {
    // Ignore sessionStorage quota limits
  }
}

export function invalidateContentCache(): void {
  try {
    sessionStorage.removeItem(CONTENT_CACHE_KEY);
  } catch {
    // Ignore storage access restrictions
  }
}

function clampString(val: string, max: number): string {
  return (val || '').trim().slice(0, max);
}

function sanitizeLocalized(text: LocalizedText, max: number): LocalizedText {
  const ua = clampString(text.ua, max);
  const pl = clampString(text.pl || text.ua, max);
  const ru = clampString(text.ru || text.ua, max);
  return { ua, pl, ru };
}

function sanitizeCategory(cat: string): Category {
  if (cat === 'face' || cat === 'body' || cat === 'hair') return cat;
  return 'face';
}

function sanitizeBadge(badge: string): ProductBadge {
  if (badge === 'editor_choice' || badge === 'hit' || badge === 'tested') return badge;
  return '';
}

function sanitizePlatform(platform: string): VideoPlatform {
  if (platform === 'instagram' || platform === 'tiktok' || platform === 'youtube') return platform;
  return 'instagram';
}

function sanitizeOrderStatus(status: string): AffiliateOrderStatus {
  if (status === 'pending' || status === 'confirmed' || status === 'paid') return status;
  return 'pending';
}

function sanitizeTrafficChannel(ch?: string): TrafficChannel {
  if (
    ch === 'tiktok' ||
    ch === 'instagram' ||
    ch === 'telegram' ||
    ch === 'youtube' ||
    ch === 'direct' ||
    ch === 'other'
  ) {
    return ch;
  }
  return 'direct';
}

function sanitizePromoChannel(ch?: string): PromoChannel {
  if (ch === 'all' || ch === 'tiktok' || ch === 'instagram' || ch === 'telegram' || ch === 'youtube') {
    return ch;
  }
  return 'all';
}

function sanitizeUtmSource(src?: string): UtmSource {
  if (src === 'tiktok' || src === 'instagram' || src === 'telegram' || src === 'youtube' || src === 'other') {
    return src;
  }
  return 'tiktok';
}

function sanitizeUtmTarget(sec?: string): UtmTargetSection {
  if (
    sec === 'home' ||
    sec === 'reviews' ||
    sec === 'catalog' ||
    sec === 'quiz' ||
    sec === 'dupes' ||
    sec === 'videos'
  ) {
    return sec;
  }
  return 'home';
}

function sanitizeUtmSlug(raw: string): string {
  const cleaned = (raw || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, VALIDATION_LIMITS.UTM_CAMPAIGN_MAX);
  return cleaned || `camp_${Date.now().toString(36)}`;
}

function sanitizeGalleryImages(gallery?: string[], fallbackImage?: string): string[] {
  const cleaned = (gallery || [])
    .map((img) => clampString(img, VALIDATION_LIMITS.IMAGE_URL_MAX))
    .filter((img) => img.length > 0)
    .slice(0, VALIDATION_LIMITS.PRODUCT_GALLERY_MAX);
  if (cleaned.length > 0) return cleaned;
  const fallback = clampString(fallbackImage || '', VALIDATION_LIMITS.IMAGE_URL_MAX);
  return fallback ? [fallback] : [];
}

function sanitizeDocId(rawId: string, fallbackPrefix: string): string {
  const cleaned = rawId
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 64);
  if (cleaned && VALIDATION_LIMITS.DOC_ID_PATTERN.test(cleaned)) {
    return cleaned;
  }
  return `${fallbackPrefix}-${Date.now()}`;
}

function sanitizeUrl(url: string, fallback: string, max: number): string {
  const trimmed = clampString(url, max);
  if (VALIDATION_LIMITS.URL_PATTERN.test(trimmed)) return trimmed;
  return fallback;
}

export async function fetchAllContent(forceRefresh = false): Promise<{
  articles: Article[];
  products: Product[];
  videos: VideoReel[];
  dupes: DupeComparison[];
  promoCodes: PromoCode[];
  utmLinks: UtmLink[];
  settings: SiteSettings;
  isFirestoreSeeded: boolean;
}> {
  if (!forceRefresh) {
    const cached = readContentCache();
    if (cached) {
      return {
        articles: cached.articles,
        products: cached.products,
        videos: cached.videos || [],
        dupes: cached.dupes || [],
        promoCodes: cached.promoCodes || [],
        utmLinks: cached.utmLinks || [],
        settings: cached.settings,
        isFirestoreSeeded: cached.isFirestoreSeeded,
      };
    }
  }

  let articles: Article[] = [];
  let products: Product[] = [];
  let videos: VideoReel[] = [];
  let dupes: DupeComparison[] = [];
  let promoCodes: PromoCode[] = [];
  let utmLinks: UtmLink[] = [];
  let settings: SiteSettings = { ...DEFAULT_SITE_SETTINGS };

  try {
    const articlesQuery = query(
      collection(db, ARTICLES_COLLECTION),
      where('category', 'in', VALID_CATEGORIES),
      limit(24)
    );
    const articlesSnap = await getDocs(articlesQuery);
    articles = articlesSnap.docs
      .map((d) => ({
        id: d.id,
        ...(d.data() as Omit<Article, 'id'>),
      }))
      .sort((a, b) => (b.publishedDate || '').localeCompare(a.publishedDate || ''));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, ARTICLES_COLLECTION);
  }

  try {
    const productsQuery = query(
      collection(db, PRODUCTS_COLLECTION),
      where('category', 'in', VALID_CATEGORIES),
      limit(60)
    );
    const productsSnap = await getDocs(productsQuery);
    products = productsSnap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<Product, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, PRODUCTS_COLLECTION);
  }

  try {
    const videosQuery = query(
      collection(db, VIDEOS_COLLECTION),
      where('platform', 'in', VALID_PLATFORMS),
      limit(24)
    );
    const videosSnap = await getDocs(videosQuery);
    videos = videosSnap.docs
      .map((d) => ({
        id: d.id,
        ...(d.data() as Omit<VideoReel, 'id'>),
      }))
      .sort((a, b) => (b.publishedDate || '').localeCompare(a.publishedDate || ''));
  } catch {
    // Non-blocking fallback if videos collection hasn't been populated yet
    videos = [];
  }

  try {
    const dupesQuery = query(
      collection(db, DUPES_COLLECTION),
      where('category', 'in', VALID_CATEGORIES),
      limit(24)
    );
    const dupesSnap = await getDocs(dupesQuery);
    dupes = dupesSnap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<DupeComparison, 'id'>),
    }));
  } catch {
    // Non-blocking fallback if dupes collection hasn't been populated yet
    dupes = [];
  }

  try {
    const settingsSnap = await getDoc(doc(db, SETTINGS_COLLECTION, SITE_SETTINGS_DOC_ID));
    if (settingsSnap.exists()) {
      const data = settingsSnap.data() as Partial<SiteSettings>;
      settings = {
        instagramUrl: data.instagramUrl || DEFAULT_SITE_SETTINGS.instagramUrl,
        tiktokUrl: data.tiktokUrl || DEFAULT_SITE_SETTINGS.tiktokUrl,
        telegramUrl: data.telegramUrl || DEFAULT_SITE_SETTINGS.telegramUrl,
        editorName: data.editorName || DEFAULT_SITE_SETTINGS.editorName,
        showQuiz: typeof data.showQuiz === 'boolean' ? data.showQuiz : true,
        showRoutine: typeof data.showRoutine === 'boolean' ? data.showRoutine : true,
        showDupes: typeof data.showDupes === 'boolean' ? data.showDupes : true,
        showVideos: typeof data.showVideos === 'boolean' ? data.showVideos : true,
        winterTheme: typeof data.winterTheme === 'boolean' ? data.winterTheme : true,
        defaultCommissionPct:
          typeof data.defaultCommissionPct === 'number'
            ? data.defaultCommissionPct
            : DEFAULT_SITE_SETTINGS.defaultCommissionPct,
        estimatedConversionPct:
          typeof data.estimatedConversionPct === 'number'
            ? data.estimatedConversionPct
            : DEFAULT_SITE_SETTINGS.estimatedConversionPct,
        updatedAt: data.updatedAt,
      };
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `${SETTINGS_COLLECTION}/${SITE_SETTINGS_DOC_ID}`);
  }

  try {
    const promosQuery = query(
      collection(db, PROMOS_COLLECTION),
      where('channel', 'in', VALID_PROMO_CHANNELS),
      limit(40)
    );
    const promosSnap = await getDocs(promosQuery);
    promoCodes = promosSnap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<PromoCode, 'id'>),
    }));
  } catch {
    promoCodes = [];
  }

  try {
    const utmQuery = query(
      collection(db, UTM_COLLECTION),
      where('source', 'in', VALID_UTM_SOURCES),
      limit(60)
    );
    const utmSnap = await getDocs(utmQuery);
    utmLinks = utmSnap.docs
      .map((d) => ({
        id: d.id,
        ...(d.data() as Omit<UtmLink, 'id'>),
      }))
      .sort((a, b) => (b.affiliateClicks || 0) - (a.affiliateClicks || 0));
  } catch {
    utmLinks = [];
  }

  const isFirestoreSeeded = articles.length > 0 || products.length > 0;
  const result = {
    articles,
    products,
    videos,
    dupes,
    promoCodes,
    utmLinks,
    settings,
    isFirestoreSeeded,
  };
  writeContentCache(result);
  return result;
}

export async function saveArticle(
  articleInput: Omit<Article, 'id' | 'createdAt' | 'updatedAt'>,
  existingId?: string,
  existingCreatedAt?: unknown
): Promise<string> {
  const docId = existingId
    ? sanitizeDocId(existingId, 'article')
    : sanitizeDocId(
        articleInput.title.pl || articleInput.title.ua || `article-${Date.now()}`,
        'article'
      );
  const path = `${ARTICLES_COLLECTION}/${docId}`;

  const dateVal = VALIDATION_LIMITS.DATE_PATTERN.test(articleInput.publishedDate)
    ? articleInput.publishedDate
    : new Date().toISOString().slice(0, 10);

  const sanitizedLinked = (articleInput.linkedProductIds || [])
    .filter((id) => VALIDATION_LIMITS.DOC_ID_PATTERN.test(id))
    .slice(0, VALIDATION_LIMITS.ARTICLE_LINKED_MAX);

  const basePayload = {
    title: sanitizeLocalized(articleInput.title, VALIDATION_LIMITS.ARTICLE_TITLE_MAX),
    excerpt: sanitizeLocalized(articleInput.excerpt, VALIDATION_LIMITS.ARTICLE_EXCERPT_MAX),
    content: sanitizeLocalized(articleInput.content, VALIDATION_LIMITS.ARTICLE_CONTENT_MAX),
    pros: sanitizeLocalized(articleInput.pros, VALIDATION_LIMITS.ARTICLE_PROS_CONS_MAX),
    cons: sanitizeLocalized(articleInput.cons, VALIDATION_LIMITS.ARTICLE_PROS_CONS_MAX),
    editorTip: sanitizeLocalized(articleInput.editorTip, VALIDATION_LIMITS.ARTICLE_TIP_MAX),
    category: sanitizeCategory(articleInput.category),
    readTime: Math.max(1, Math.min(60, Math.round(Number(articleInput.readTime) || 4))),
    coverImage: clampString(articleInput.coverImage, VALIDATION_LIMITS.IMAGE_URL_MAX),
    publishedDate: dateVal,
    featured: Boolean(articleInput.featured),
    linkedProductIds: sanitizedLinked,
    updatedAt: serverTimestamp(),
  };

  try {
    const ref = doc(db, ARTICLES_COLLECTION, docId);
    if (existingId && existingCreatedAt) {
      await updateDoc(ref, basePayload);
    } else {
      await setDoc(ref, {
        ...basePayload,
        createdAt: serverTimestamp(),
      });
    }
    invalidateContentCache();
    return docId;
  } catch (error) {
    handleFirestoreError(
      error,
      existingId ? OperationType.UPDATE : OperationType.CREATE,
      path
    );
  }
}

export async function removeArticle(articleId: string): Promise<void> {
  const path = `${ARTICLES_COLLECTION}/${articleId}`;
  try {
    await deleteDoc(doc(db, ARTICLES_COLLECTION, articleId));
    invalidateContentCache();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveProduct(
  productInput: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>,
  existingId?: string,
  existingCreatedAt?: unknown
): Promise<string> {
  const docId = existingId
    ? sanitizeDocId(existingId, 'product')
    : sanitizeDocId(
        `${productInput.brand}-${productInput.name.pl || productInput.name.ua}`,
        'product'
      );
  const path = `${PRODUCTS_COLLECTION}/${docId}`;

  const sanitizedGallery = sanitizeGalleryImages(
    productInput.galleryImages,
    productInput.imageUrl
  );
  const primaryImage = sanitizedGallery[0] || clampString(productInput.imageUrl, VALIDATION_LIMITS.IMAGE_URL_MAX);

  const basePayload = {
    name: sanitizeLocalized(productInput.name, VALIDATION_LIMITS.PRODUCT_NAME_MAX),
    brand: clampString(productInput.brand, VALIDATION_LIMITS.PRODUCT_BRAND_MAX),
    category: sanitizeCategory(productInput.category),
    shortDesc: sanitizeLocalized(productInput.shortDesc, VALIDATION_LIMITS.PRODUCT_SHORT_DESC_MAX),
    fullDesc: sanitizeLocalized(productInput.fullDesc, VALIDATION_LIMITS.PRODUCT_FULL_DESC_MAX),
    ingredients: clampString(productInput.ingredients, VALIDATION_LIMITS.PRODUCT_INGREDIENTS_MAX),
    skinHairType: sanitizeLocalized(
      productInput.skinHairType,
      VALIDATION_LIMITS.PRODUCT_SKIN_TYPE_MAX
    ),
    priceUAH: Math.max(0, Math.min(100000, Math.round(Number(productInput.priceUAH) || 0))),
    pricePLN: Math.max(0, Math.min(25000, Math.round(Number(productInput.pricePLN) || 0))),
    imageUrl: primaryImage,
    galleryImages: sanitizedGallery,
    badge: sanitizeBadge(productInput.badge),
    storeName: clampString(productInput.storeName || 'Makeup', VALIDATION_LIMITS.PRODUCT_STORE_MAX),
    affiliateUrl: sanitizeUrl(
      productInput.affiliateUrl,
      'https://makeup.com.ua',
      VALIDATION_LIMITS.PRODUCT_URL_MAX
    ),
    clicks: Math.max(0, Math.round(Number(productInput.clicks) || 0)),
    updatedAt: serverTimestamp(),
  };

  try {
    const ref = doc(db, PRODUCTS_COLLECTION, docId);
    if (existingId && existingCreatedAt) {
      await updateDoc(ref, basePayload);
    } else {
      await setDoc(ref, {
        ...basePayload,
        createdAt: serverTimestamp(),
      });
    }
    invalidateContentCache();
    return docId;
  } catch (error) {
    handleFirestoreError(
      error,
      existingId ? OperationType.UPDATE : OperationType.CREATE,
      path
    );
  }
}

export async function removeProduct(productId: string): Promise<void> {
  const path = `${PRODUCTS_COLLECTION}/${productId}`;
  try {
    await deleteDoc(doc(db, PRODUCTS_COLLECTION, productId));
    invalidateContentCache();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function trackProductClick(productId: string, isPersistedInFirestore: boolean): Promise<void> {
  if (!isPersistedInFirestore) return;
  const path = `${PRODUCTS_COLLECTION}/${productId}`;
  try {
    await updateDoc(doc(db, PRODUCTS_COLLECTION, productId), {
      clicks: increment(1),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function saveSiteSettings(settingsInput: SiteSettings): Promise<void> {
  const path = `${SETTINGS_COLLECTION}/${SITE_SETTINGS_DOC_ID}`;
  const payload = {
    instagramUrl: sanitizeUrl(
      settingsInput.instagramUrl,
      DEFAULT_SITE_SETTINGS.instagramUrl,
      VALIDATION_LIMITS.SOCIAL_URL_MAX
    ),
    tiktokUrl: sanitizeUrl(
      settingsInput.tiktokUrl,
      DEFAULT_SITE_SETTINGS.tiktokUrl,
      VALIDATION_LIMITS.SOCIAL_URL_MAX
    ),
    telegramUrl: sanitizeUrl(
      settingsInput.telegramUrl,
      DEFAULT_SITE_SETTINGS.telegramUrl,
      VALIDATION_LIMITS.SOCIAL_URL_MAX
    ),
    editorName: clampString(
      settingsInput.editorName || DEFAULT_SITE_SETTINGS.editorName,
      VALIDATION_LIMITS.EDITOR_NAME_MAX
    ),
    showQuiz: typeof settingsInput.showQuiz === 'boolean' ? settingsInput.showQuiz : true,
    showRoutine: typeof settingsInput.showRoutine === 'boolean' ? settingsInput.showRoutine : true,
    showDupes: typeof settingsInput.showDupes === 'boolean' ? settingsInput.showDupes : true,
    showVideos: typeof settingsInput.showVideos === 'boolean' ? settingsInput.showVideos : true,
    winterTheme: typeof settingsInput.winterTheme === 'boolean' ? settingsInput.winterTheme : true,
    defaultCommissionPct: Math.max(
      0,
      Math.min(50, Number(settingsInput.defaultCommissionPct ?? 7) || 0)
    ),
    estimatedConversionPct: Math.max(
      0,
      Math.min(50, Number(settingsInput.estimatedConversionPct ?? 3.5) || 0)
    ),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, SETTINGS_COLLECTION, SITE_SETTINGS_DOC_ID), payload);
    invalidateContentCache();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveVideo(
  videoInput: Omit<VideoReel, 'id' | 'createdAt' | 'updatedAt'>,
  existingId?: string,
  existingCreatedAt?: unknown
): Promise<string> {
  const docId = existingId
    ? sanitizeDocId(existingId, 'video')
    : sanitizeDocId(videoInput.title.pl || videoInput.title.ua || `video-${Date.now()}`, 'video');
  const path = `${VIDEOS_COLLECTION}/${docId}`;

  const dateVal = VALIDATION_LIMITS.DATE_PATTERN.test(videoInput.publishedDate)
    ? videoInput.publishedDate
    : new Date().toISOString().slice(0, 10);

  const linkedId =
    videoInput.linkedProductId && VALIDATION_LIMITS.DOC_ID_PATTERN.test(videoInput.linkedProductId)
      ? videoInput.linkedProductId
      : '';

  const basePayload = {
    title: sanitizeLocalized(videoInput.title, VALIDATION_LIMITS.VIDEO_TITLE_MAX),
    caption: sanitizeLocalized(videoInput.caption, VALIDATION_LIMITS.VIDEO_CAPTION_MAX),
    platform: sanitizePlatform(videoInput.platform),
    videoUrl: sanitizeUrl(
      videoInput.videoUrl,
      'https://www.instagram.com/reels/',
      VALIDATION_LIMITS.PRODUCT_URL_MAX
    ),
    coverImage: clampString(videoInput.coverImage, VALIDATION_LIMITS.IMAGE_URL_MAX),
    duration: clampString(videoInput.duration || '0:35', VALIDATION_LIMITS.VIDEO_DURATION_MAX),
    linkedProductId: linkedId,
    publishedDate: dateVal,
    updatedAt: serverTimestamp(),
  };

  try {
    const ref = doc(db, VIDEOS_COLLECTION, docId);
    if (existingId && existingCreatedAt) {
      await updateDoc(ref, basePayload);
    } else {
      await setDoc(ref, {
        ...basePayload,
        createdAt: serverTimestamp(),
      });
    }
    invalidateContentCache();
    return docId;
  } catch (error) {
    handleFirestoreError(
      error,
      existingId ? OperationType.UPDATE : OperationType.CREATE,
      path
    );
  }
}

export async function removeVideo(videoId: string): Promise<void> {
  const path = `${VIDEOS_COLLECTION}/${videoId}`;
  try {
    await deleteDoc(doc(db, VIDEOS_COLLECTION, videoId));
    invalidateContentCache();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveDupe(
  dupeInput: Omit<DupeComparison, 'id' | 'createdAt' | 'updatedAt'>,
  existingId?: string,
  existingCreatedAt?: unknown
): Promise<string> {
  const docId = existingId
    ? sanitizeDocId(existingId, 'dupe')
    : sanitizeDocId(
        `dupe-${dupeInput.luxeBrand}-${dupeInput.budgetProductId}`,
        'dupe'
      );
  const path = `${DUPES_COLLECTION}/${docId}`;

  const budgetId = VALIDATION_LIMITS.DOC_ID_PATTERN.test(dupeInput.budgetProductId)
    ? dupeInput.budgetProductId
    : DEMO_PRODUCTS[0].id;

  const basePayload = {
    category: sanitizeCategory(dupeInput.category),
    luxeBrand: clampString(dupeInput.luxeBrand || 'Luxury Brand', VALIDATION_LIMITS.PRODUCT_BRAND_MAX),
    luxeName: sanitizeLocalized(dupeInput.luxeName, VALIDATION_LIMITS.PRODUCT_NAME_MAX),
    luxePriceUAH: Math.max(0, Math.min(150000, Math.round(Number(dupeInput.luxePriceUAH) || 0))),
    luxePricePLN: Math.max(0, Math.min(40000, Math.round(Number(dupeInput.luxePricePLN) || 0))),
    budgetProductId: budgetId,
    sharedActives: clampString(dupeInput.sharedActives, VALIDATION_LIMITS.DUPE_ACTIVES_MAX),
    verdict: sanitizeLocalized(dupeInput.verdict, VALIDATION_LIMITS.DUPE_VERDICT_MAX),
    similarityPct: Math.max(50, Math.min(100, Math.round(Number(dupeInput.similarityPct) || 90))),
    updatedAt: serverTimestamp(),
  };

  try {
    const ref = doc(db, DUPES_COLLECTION, docId);
    if (existingId && existingCreatedAt) {
      await updateDoc(ref, basePayload);
    } else {
      await setDoc(ref, {
        ...basePayload,
        createdAt: serverTimestamp(),
      });
    }
    invalidateContentCache();
    return docId;
  } catch (error) {
    handleFirestoreError(
      error,
      existingId ? OperationType.UPDATE : OperationType.CREATE,
      path
    );
  }
}

export async function removeDupe(dupeId: string): Promise<void> {
  const path = `${DUPES_COLLECTION}/${dupeId}`;
  try {
    await deleteDoc(doc(db, DUPES_COLLECTION, dupeId));
    invalidateContentCache();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchAffiliateOrders(): Promise<AffiliateOrder[]> {
  try {
    const ordersQuery = query(
      collection(db, ORDERS_COLLECTION),
      where('status', 'in', VALID_ORDER_STATUSES),
      limit(100)
    );
    const snap = await getDocs(ordersQuery);
    return snap.docs
      .map((d) => ({
        id: d.id,
        ...(d.data() as Omit<AffiliateOrder, 'id'>),
      }))
      .sort((a, b) => (b.orderDate || '').localeCompare(a.orderDate || ''));
  } catch {
    return [];
  }
}

export async function saveAffiliateOrder(
  orderInput: Omit<AffiliateOrder, 'id' | 'createdAt' | 'updatedAt'>,
  existingId?: string,
  existingCreatedAt?: unknown
): Promise<string> {
  const docId = existingId
    ? sanitizeDocId(existingId, 'order')
    : sanitizeDocId(`order-${orderInput.storeName}-${orderInput.orderDate}-${Date.now()}`, 'order');
  const path = `${ORDERS_COLLECTION}/${docId}`;

  const dateVal = VALIDATION_LIMITS.DATE_PATTERN.test(orderInput.orderDate)
    ? orderInput.orderDate
    : new Date().toISOString().slice(0, 10);

  const productId =
    orderInput.productId && VALIDATION_LIMITS.DOC_ID_PATTERN.test(orderInput.productId)
      ? orderInput.productId
      : '';

  const amountUAH = Math.max(0, Math.min(500000, Math.round(Number(orderInput.orderAmountUAH) || 0)));
  const amountPLN = Math.max(0, Math.min(120000, Math.round(Number(orderInput.orderAmountPLN) || 0)));
  const commissionPct = Math.max(0, Math.min(50, Number(orderInput.commissionPct) || 0));
  const earnedUAH = Math.max(
    0,
    Math.min(
      250000,
      Math.round(
        Number(orderInput.earnedUAH) || (amountUAH * commissionPct) / 100
      )
    )
  );
  const earnedPLN = Math.max(
    0,
    Math.min(
      60000,
      Math.round(
        Number(orderInput.earnedPLN) || (amountPLN * commissionPct) / 100
      )
    )
  );

  const basePayload = {
    orderDate: dateVal,
    storeName: clampString(orderInput.storeName || 'Makeup', VALIDATION_LIMITS.PRODUCT_STORE_MAX),
    productId,
    productTitle: clampString(orderInput.productTitle || 'Affiliate Order', VALIDATION_LIMITS.ORDER_TITLE_MAX),
    orderAmountUAH: amountUAH,
    orderAmountPLN: amountPLN,
    commissionPct,
    earnedUAH,
    earnedPLN,
    status: sanitizeOrderStatus(orderInput.status),
    sourceChannel: sanitizeTrafficChannel(orderInput.sourceChannel),
    utmCampaign: clampString(orderInput.utmCampaign || '', VALIDATION_LIMITS.UTM_CAMPAIGN_MAX),
    promoCode: clampString((orderInput.promoCode || '').toUpperCase(), VALIDATION_LIMITS.PROMO_CODE_MAX),
    note: clampString(orderInput.note || '', VALIDATION_LIMITS.ORDER_NOTE_MAX),
    updatedAt: serverTimestamp(),
  };

  try {
    const ref = doc(db, ORDERS_COLLECTION, docId);
    if (existingId && existingCreatedAt) {
      await updateDoc(ref, basePayload);
    } else {
      await setDoc(ref, {
        ...basePayload,
        createdAt: serverTimestamp(),
      });
    }
    return docId;
  } catch (error) {
    handleFirestoreError(
      error,
      existingId ? OperationType.UPDATE : OperationType.CREATE,
      path
    );
  }
}

export async function removeAffiliateOrder(orderId: string): Promise<void> {
  const path = `${ORDERS_COLLECTION}/${orderId}`;
  try {
    await deleteDoc(doc(db, ORDERS_COLLECTION, orderId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function savePromoCode(
  promoInput: Omit<PromoCode, 'id' | 'createdAt' | 'updatedAt'>,
  existingId?: string,
  existingCreatedAt?: unknown
): Promise<string> {
  const cleanCode = clampString((promoInput.code || 'PROMO').toUpperCase(), VALIDATION_LIMITS.PROMO_CODE_MAX);
  const docId = existingId || sanitizeDocId(`promo-${cleanCode}`, 'promo');
  const path = `${PROMOS_COLLECTION}/${docId}`;

  const expiresVal = VALIDATION_LIMITS.DATE_PATTERN.test(promoInput.expiresAt || '')
    ? promoInput.expiresAt
    : '';

  const basePayload = {
    code: cleanCode,
    storeName: clampString(promoInput.storeName || 'Makeup', VALIDATION_LIMITS.PRODUCT_STORE_MAX),
    discountLabel: clampString(promoInput.discountLabel || '-10%', VALIDATION_LIMITS.PROMO_DISCOUNT_MAX),
    channel: sanitizePromoChannel(promoInput.channel),
    expiresAt: expiresVal,
    active: Boolean(promoInput.active),
    copies: Math.max(0, Math.round(Number(promoInput.copies) || 0)),
    note: clampString(promoInput.note || '', VALIDATION_LIMITS.PROMO_NOTE_MAX),
    updatedAt: serverTimestamp(),
  };

  try {
    const ref = doc(db, PROMOS_COLLECTION, docId);
    if (existingId && existingCreatedAt) {
      await updateDoc(ref, basePayload);
    } else {
      await setDoc(ref, {
        ...basePayload,
        createdAt: serverTimestamp(),
      });
    }
    invalidateContentCache();
    return docId;
  } catch (error) {
    handleFirestoreError(error, existingId ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function removePromoCode(promoId: string): Promise<void> {
  const path = `${PROMOS_COLLECTION}/${promoId}`;
  try {
    await deleteDoc(doc(db, PROMOS_COLLECTION, promoId));
    invalidateContentCache();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function trackPromoCopy(promoId: string, isFirestoreSeeded: boolean): Promise<void> {
  if (!isFirestoreSeeded || !VALIDATION_LIMITS.DOC_ID_PATTERN.test(promoId)) return;
  try {
    await updateDoc(doc(db, PROMOS_COLLECTION, promoId), {
      copies: increment(1),
    });
  } catch {
    // Non-blocking counter failure
  }
}

export async function saveUtmLink(
  utmInput: Omit<UtmLink, 'id' | 'createdAt' | 'updatedAt'>,
  existingId?: string,
  existingCreatedAt?: unknown
): Promise<string> {
  const slug = sanitizeUtmSlug(utmInput.campaignSlug || utmInput.label || 'campaign');
  const docId = existingId || sanitizeDocId(`utm-${slug}`, 'utm');
  const path = `${UTM_COLLECTION}/${docId}`;

  const basePayload = {
    label: clampString(utmInput.label || slug, VALIDATION_LIMITS.UTM_LABEL_MAX),
    source: sanitizeUtmSource(utmInput.source),
    medium: clampString(utmInput.medium || 'social', VALIDATION_LIMITS.UTM_MEDIUM_MAX),
    campaignSlug: slug,
    targetSection: sanitizeUtmTarget(utmInput.targetSection),
    promoCode: clampString((utmInput.promoCode || '').toUpperCase(), VALIDATION_LIMITS.PROMO_CODE_MAX),
    visits: Math.max(0, Math.round(Number(utmInput.visits) || 0)),
    affiliateClicks: Math.max(0, Math.round(Number(utmInput.affiliateClicks) || 0)),
    updatedAt: serverTimestamp(),
  };

  try {
    const ref = doc(db, UTM_COLLECTION, docId);
    if (existingId && existingCreatedAt) {
      await updateDoc(ref, basePayload);
    } else {
      await setDoc(ref, {
        ...basePayload,
        createdAt: serverTimestamp(),
      });
    }
    invalidateContentCache();
    return docId;
  } catch (error) {
    handleFirestoreError(error, existingId ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function removeUtmLink(linkId: string): Promise<void> {
  const path = `${UTM_COLLECTION}/${linkId}`;
  try {
    await deleteDoc(doc(db, UTM_COLLECTION, linkId));
    invalidateContentCache();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function trackUtmVisit(linkId: string, isFirestoreSeeded: boolean): Promise<void> {
  if (!isFirestoreSeeded || !VALIDATION_LIMITS.DOC_ID_PATTERN.test(linkId)) return;
  try {
    await updateDoc(doc(db, UTM_COLLECTION, linkId), {
      visits: increment(1),
    });
  } catch {
    // Non-blocking counter failure
  }
}

export async function trackUtmAffiliateClick(
  linkId: string,
  isFirestoreSeeded: boolean
): Promise<void> {
  if (!isFirestoreSeeded || !VALIDATION_LIMITS.DOC_ID_PATTERN.test(linkId)) return;
  try {
    await updateDoc(doc(db, UTM_COLLECTION, linkId), {
      affiliateClicks: increment(1),
    });
  } catch {
    // Non-blocking counter failure
  }
}

export interface FullDatabaseBackup {
  version: number;
  exportedAt: string;
  brand: string;
  articles: Article[];
  products: Product[];
  videos: VideoReel[];
  dupes: DupeComparison[];
  promoCodes: PromoCode[];
  utmLinks: UtmLink[];
  affiliateOrders: AffiliateOrder[];
  settings: SiteSettings;
}

export function buildFullDatabaseBackup(data: {
  articles: Article[];
  products: Product[];
  videos: VideoReel[];
  dupes: DupeComparison[];
  promoCodes: PromoCode[];
  utmLinks: UtmLink[];
  affiliateOrders: AffiliateOrder[];
  settings: SiteSettings;
}): FullDatabaseBackup {
  const stripTimestamps = <T extends { createdAt?: unknown; updatedAt?: unknown }>(item: T) => {
    const copy = { ...item };
    delete copy.createdAt;
    delete copy.updatedAt;
    return copy;
  };

  const cleanSettings = { ...data.settings };
  delete cleanSettings.updatedAt;

  return {
    version: 3,
    exportedAt: new Date().toISOString(),
    brand: 'СЯЙВО ДОГЛЯДУ',
    articles: data.articles.map(stripTimestamps),
    products: data.products.map(stripTimestamps),
    videos: data.videos.map(stripTimestamps),
    dupes: data.dupes.map(stripTimestamps),
    promoCodes: data.promoCodes.map(stripTimestamps),
    utmLinks: data.utmLinks.map(stripTimestamps),
    affiliateOrders: data.affiliateOrders.map(stripTimestamps),
    settings: cleanSettings,
  };
}

export async function importFullDatabaseBackup(backup: Partial<FullDatabaseBackup>): Promise<{
  articles: number;
  products: number;
  videos: number;
  dupes: number;
  orders: number;
}> {
  const now = serverTimestamp();
  const operations: Array<() => Promise<void> | void> = [];
  let batch = writeBatch(db);
  let opCount = 0;

  const commitBatchIfNeeded = async (force = false) => {
    if (opCount >= 350 || (force && opCount > 0)) {
      await batch.commit();
      batch = writeBatch(db);
      opCount = 0;
    }
  };

  let counts = { articles: 0, products: 0, videos: 0, dupes: 0, orders: 0 };

  try {
    for (const product of backup.products || []) {
      const docId = sanitizeDocId(product.id || product.brand || `prod-${Date.now()}`, 'product');
      const gallery = sanitizeGalleryImages(product.galleryImages, product.imageUrl);
      batch.set(doc(db, PRODUCTS_COLLECTION, docId), {
        name: sanitizeLocalized(product.name, VALIDATION_LIMITS.PRODUCT_NAME_MAX),
        brand: clampString(product.brand || 'Brand', VALIDATION_LIMITS.PRODUCT_BRAND_MAX),
        category: sanitizeCategory(product.category),
        shortDesc: sanitizeLocalized(product.shortDesc, VALIDATION_LIMITS.PRODUCT_SHORT_DESC_MAX),
        fullDesc: sanitizeLocalized(product.fullDesc, VALIDATION_LIMITS.PRODUCT_FULL_DESC_MAX),
        ingredients: clampString(product.ingredients || '', VALIDATION_LIMITS.PRODUCT_INGREDIENTS_MAX),
        skinHairType: sanitizeLocalized(product.skinHairType, VALIDATION_LIMITS.PRODUCT_SKIN_TYPE_MAX),
        priceUAH: Math.max(0, Math.min(100000, Math.round(Number(product.priceUAH) || 0))),
        pricePLN: Math.max(0, Math.min(25000, Math.round(Number(product.pricePLN) || 0))),
        imageUrl: gallery[0] || clampString(product.imageUrl || '', VALIDATION_LIMITS.IMAGE_URL_MAX),
        galleryImages: gallery,
        badge: sanitizeBadge(product.badge || ''),
        storeName: clampString(product.storeName || 'Makeup', VALIDATION_LIMITS.PRODUCT_STORE_MAX),
        affiliateUrl: sanitizeUrl(product.affiliateUrl || '', 'https://makeup.com.ua', VALIDATION_LIMITS.PRODUCT_URL_MAX),
        clicks: Math.max(0, Math.round(Number(product.clicks) || 0)),
        createdAt: now,
        updatedAt: now,
      });
      opCount += 1;
      counts.products += 1;
      await commitBatchIfNeeded();
    }

    for (const article of backup.articles || []) {
      const docId = sanitizeDocId(article.id || `article-${Date.now()}`, 'article');
      const dateVal = VALIDATION_LIMITS.DATE_PATTERN.test(article.publishedDate || '')
        ? article.publishedDate
        : new Date().toISOString().slice(0, 10);
      batch.set(doc(db, ARTICLES_COLLECTION, docId), {
        title: sanitizeLocalized(article.title, VALIDATION_LIMITS.ARTICLE_TITLE_MAX),
        excerpt: sanitizeLocalized(article.excerpt, VALIDATION_LIMITS.ARTICLE_EXCERPT_MAX),
        content: sanitizeLocalized(article.content, VALIDATION_LIMITS.ARTICLE_CONTENT_MAX),
        pros: sanitizeLocalized(article.pros, VALIDATION_LIMITS.ARTICLE_PROS_CONS_MAX),
        cons: sanitizeLocalized(article.cons, VALIDATION_LIMITS.ARTICLE_PROS_CONS_MAX),
        editorTip: sanitizeLocalized(article.editorTip, VALIDATION_LIMITS.ARTICLE_TIP_MAX),
        category: sanitizeCategory(article.category),
        readTime: Math.max(1, Math.min(60, Math.round(Number(article.readTime) || 4))),
        coverImage: clampString(article.coverImage || '', VALIDATION_LIMITS.IMAGE_URL_MAX),
        publishedDate: dateVal,
        featured: Boolean(article.featured),
        linkedProductIds: (article.linkedProductIds || [])
          .filter((id) => VALIDATION_LIMITS.DOC_ID_PATTERN.test(id))
          .slice(0, VALIDATION_LIMITS.ARTICLE_LINKED_MAX),
        createdAt: now,
        updatedAt: now,
      });
      opCount += 1;
      counts.articles += 1;
      await commitBatchIfNeeded();
    }

    for (const video of backup.videos || []) {
      const docId = sanitizeDocId(video.id || `video-${Date.now()}`, 'video');
      const dateVal = VALIDATION_LIMITS.DATE_PATTERN.test(video.publishedDate || '')
        ? video.publishedDate
        : new Date().toISOString().slice(0, 10);
      batch.set(doc(db, VIDEOS_COLLECTION, docId), {
        title: sanitizeLocalized(video.title, VALIDATION_LIMITS.VIDEO_TITLE_MAX),
        caption: sanitizeLocalized(video.caption, VALIDATION_LIMITS.VIDEO_CAPTION_MAX),
        platform: sanitizePlatform(video.platform),
        videoUrl: sanitizeUrl(video.videoUrl || '', 'https://www.instagram.com/reels/', VALIDATION_LIMITS.PRODUCT_URL_MAX),
        coverImage: clampString(video.coverImage || '', VALIDATION_LIMITS.IMAGE_URL_MAX),
        duration: clampString(video.duration || '0:35', VALIDATION_LIMITS.VIDEO_DURATION_MAX),
        linkedProductId:
          video.linkedProductId && VALIDATION_LIMITS.DOC_ID_PATTERN.test(video.linkedProductId)
            ? video.linkedProductId
            : '',
        publishedDate: dateVal,
        createdAt: now,
        updatedAt: now,
      });
      opCount += 1;
      counts.videos += 1;
      await commitBatchIfNeeded();
    }

    for (const dupe of backup.dupes || []) {
      const docId = sanitizeDocId(dupe.id || `dupe-${Date.now()}`, 'dupe');
      batch.set(doc(db, DUPES_COLLECTION, docId), {
        category: sanitizeCategory(dupe.category),
        luxeBrand: clampString(dupe.luxeBrand || 'Luxury Brand', VALIDATION_LIMITS.PRODUCT_BRAND_MAX),
        luxeName: sanitizeLocalized(dupe.luxeName, VALIDATION_LIMITS.PRODUCT_NAME_MAX),
        luxePriceUAH: Math.max(0, Math.min(150000, Math.round(Number(dupe.luxePriceUAH) || 0))),
        luxePricePLN: Math.max(0, Math.min(40000, Math.round(Number(dupe.luxePricePLN) || 0))),
        budgetProductId: VALIDATION_LIMITS.DOC_ID_PATTERN.test(dupe.budgetProductId || '')
          ? dupe.budgetProductId
          : DEMO_PRODUCTS[0].id,
        sharedActives: clampString(dupe.sharedActives || '', VALIDATION_LIMITS.DUPE_ACTIVES_MAX),
        verdict: sanitizeLocalized(dupe.verdict, VALIDATION_LIMITS.DUPE_VERDICT_MAX),
        similarityPct: Math.max(50, Math.min(100, Math.round(Number(dupe.similarityPct) || 90))),
        createdAt: now,
        updatedAt: now,
      });
      opCount += 1;
      counts.dupes += 1;
      await commitBatchIfNeeded();
    }

    for (const order of backup.affiliateOrders || []) {
      const docId = sanitizeDocId(order.id || `order-${Date.now()}`, 'order');
      const dateVal = VALIDATION_LIMITS.DATE_PATTERN.test(order.orderDate || '')
        ? order.orderDate
        : new Date().toISOString().slice(0, 10);
      batch.set(doc(db, ORDERS_COLLECTION, docId), {
        orderDate: dateVal,
        storeName: clampString(order.storeName || 'Makeup', VALIDATION_LIMITS.PRODUCT_STORE_MAX),
        productId:
          order.productId && VALIDATION_LIMITS.DOC_ID_PATTERN.test(order.productId)
            ? order.productId
            : '',
        productTitle: clampString(order.productTitle || 'Order', VALIDATION_LIMITS.ORDER_TITLE_MAX),
        orderAmountUAH: Math.max(0, Math.min(500000, Math.round(Number(order.orderAmountUAH) || 0))),
        orderAmountPLN: Math.max(0, Math.min(120000, Math.round(Number(order.orderAmountPLN) || 0))),
        commissionPct: Math.max(0, Math.min(50, Number(order.commissionPct) || 0)),
        earnedUAH: Math.max(0, Math.min(250000, Math.round(Number(order.earnedUAH) || 0))),
        earnedPLN: Math.max(0, Math.min(60000, Math.round(Number(order.earnedPLN) || 0))),
        status: sanitizeOrderStatus(order.status || 'pending'),
        sourceChannel: sanitizeTrafficChannel(order.sourceChannel),
        utmCampaign: clampString(order.utmCampaign || '', VALIDATION_LIMITS.UTM_CAMPAIGN_MAX),
        promoCode: clampString((order.promoCode || '').toUpperCase(), VALIDATION_LIMITS.PROMO_CODE_MAX),
        note: clampString(order.note || '', VALIDATION_LIMITS.ORDER_NOTE_MAX),
        createdAt: now,
        updatedAt: now,
      });
      opCount += 1;
      counts.orders += 1;
      await commitBatchIfNeeded();
    }

    for (const promo of backup.promoCodes || []) {
      const cleanCode = clampString((promo.code || 'PROMO').toUpperCase(), VALIDATION_LIMITS.PROMO_CODE_MAX);
      const docId = sanitizeDocId(promo.id || `promo-${cleanCode}`, 'promo');
      batch.set(doc(db, PROMOS_COLLECTION, docId), {
        code: cleanCode,
        storeName: clampString(promo.storeName || 'Makeup', VALIDATION_LIMITS.PRODUCT_STORE_MAX),
        discountLabel: clampString(promo.discountLabel || '-10%', VALIDATION_LIMITS.PROMO_DISCOUNT_MAX),
        channel: sanitizePromoChannel(promo.channel),
        expiresAt: VALIDATION_LIMITS.DATE_PATTERN.test(promo.expiresAt || '') ? promo.expiresAt : '',
        active: Boolean(promo.active),
        copies: Math.max(0, Math.round(Number(promo.copies) || 0)),
        note: clampString(promo.note || '', VALIDATION_LIMITS.PROMO_NOTE_MAX),
        createdAt: now,
        updatedAt: now,
      });
      opCount += 1;
      await commitBatchIfNeeded();
    }

    for (const utm of backup.utmLinks || []) {
      const slug = sanitizeUtmSlug(utm.campaignSlug || utm.label || 'campaign');
      const docId = sanitizeDocId(utm.id || `utm-${slug}`, 'utm');
      batch.set(doc(db, UTM_COLLECTION, docId), {
        label: clampString(utm.label || slug, VALIDATION_LIMITS.UTM_LABEL_MAX),
        source: sanitizeUtmSource(utm.source),
        medium: clampString(utm.medium || 'social', VALIDATION_LIMITS.UTM_MEDIUM_MAX),
        campaignSlug: slug,
        targetSection: sanitizeUtmTarget(utm.targetSection),
        promoCode: clampString((utm.promoCode || '').toUpperCase(), VALIDATION_LIMITS.PROMO_CODE_MAX),
        visits: Math.max(0, Math.round(Number(utm.visits) || 0)),
        affiliateClicks: Math.max(0, Math.round(Number(utm.affiliateClicks) || 0)),
        createdAt: now,
        updatedAt: now,
      });
      opCount += 1;
      await commitBatchIfNeeded();
    }

    if (backup.settings) {
      batch.set(doc(db, SETTINGS_COLLECTION, SITE_SETTINGS_DOC_ID), {
        instagramUrl: sanitizeUrl(backup.settings.instagramUrl || '', DEFAULT_SITE_SETTINGS.instagramUrl, VALIDATION_LIMITS.SOCIAL_URL_MAX),
        tiktokUrl: sanitizeUrl(backup.settings.tiktokUrl || '', DEFAULT_SITE_SETTINGS.tiktokUrl, VALIDATION_LIMITS.SOCIAL_URL_MAX),
        telegramUrl: sanitizeUrl(backup.settings.telegramUrl || '', DEFAULT_SITE_SETTINGS.telegramUrl, VALIDATION_LIMITS.SOCIAL_URL_MAX),
        editorName: clampString(backup.settings.editorName || DEFAULT_SITE_SETTINGS.editorName, VALIDATION_LIMITS.EDITOR_NAME_MAX),
        showQuiz: typeof backup.settings.showQuiz === 'boolean' ? backup.settings.showQuiz : true,
        showRoutine: typeof backup.settings.showRoutine === 'boolean' ? backup.settings.showRoutine : true,
        showDupes: typeof backup.settings.showDupes === 'boolean' ? backup.settings.showDupes : true,
        showVideos: typeof backup.settings.showVideos === 'boolean' ? backup.settings.showVideos : true,
        winterTheme: typeof backup.settings.winterTheme === 'boolean' ? backup.settings.winterTheme : true,
        defaultCommissionPct: Math.max(0, Math.min(50, Number(backup.settings.defaultCommissionPct ?? 7) || 0)),
        estimatedConversionPct: Math.max(0, Math.min(50, Number(backup.settings.estimatedConversionPct ?? 3.5) || 0)),
        updatedAt: now,
      });
      opCount += 1;
    }

    await commitBatchIfNeeded(true);
    void operations;
    invalidateContentCache();
    return counts;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'importFullDatabaseBackup');
  }
}

export async function seedDemoContentToFirestore(): Promise<void> {
  try {
    const batch = writeBatch(db);
    const now = serverTimestamp();

    for (const product of DEMO_PRODUCTS) {
      const { id, ...rest } = product;
      batch.set(doc(db, PRODUCTS_COLLECTION, id), {
        ...rest,
        galleryImages: sanitizeGalleryImages(rest.galleryImages, rest.imageUrl),
        createdAt: now,
        updatedAt: now,
      });
    }

    for (const article of DEMO_ARTICLES) {
      const { id, ...rest } = article;
      batch.set(doc(db, ARTICLES_COLLECTION, id), {
        ...rest,
        createdAt: now,
        updatedAt: now,
      });
    }

    for (const video of DEMO_VIDEOS) {
      const { id, ...rest } = video;
      batch.set(doc(db, VIDEOS_COLLECTION, id), {
        ...rest,
        createdAt: now,
        updatedAt: now,
      });
    }

    for (const dupe of DEMO_DUPES) {
      const { id, ...rest } = dupe;
      batch.set(doc(db, DUPES_COLLECTION, id), {
        ...rest,
        createdAt: now,
        updatedAt: now,
      });
    }

    for (const order of DEMO_AFFILIATE_ORDERS) {
      const { id, ...rest } = order;
      batch.set(doc(db, ORDERS_COLLECTION, id), {
        ...rest,
        createdAt: now,
        updatedAt: now,
      });
    }

    for (const promo of DEMO_PROMO_CODES) {
      const { id, ...rest } = promo;
      batch.set(doc(db, PROMOS_COLLECTION, id), {
        ...rest,
        createdAt: now,
        updatedAt: now,
      });
    }

    for (const utm of DEMO_UTM_LINKS) {
      const { id, ...rest } = utm;
      batch.set(doc(db, UTM_COLLECTION, id), {
        ...rest,
        createdAt: now,
        updatedAt: now,
      });
    }

    batch.set(doc(db, SETTINGS_COLLECTION, SITE_SETTINGS_DOC_ID), {
      ...DEFAULT_SITE_SETTINGS,
      updatedAt: now,
    });

    await batch.commit();
    invalidateContentCache();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'seedDemoContent');
  }
}

/**
 * Compresses a user-selected image file to a crisp, lightweight WebP data URL (< 35KB)
 * so admins can upload photos straight from their device without external hosting.
 */
export function compressImageFile(file: File, maxDimension = 760): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context unavailable'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);

        let quality = 0.78;
        let dataUrl = canvas.toDataURL('image/webp', quality);
        while (dataUrl.length > 44000 && quality > 0.35) {
          quality -= 0.1;
          dataUrl = canvas.toDataURL('image/webp', quality);
        }
        if (dataUrl.length > 48000) {
          // Fallback resize slightly smaller if photo is extremely detailed
          const smallCanvas = document.createElement('canvas');
          smallCanvas.width = Math.round(width * 0.72);
          smallCanvas.height = Math.round(height * 0.72);
          const smallCtx = smallCanvas.getContext('2d');
          if (smallCtx) {
            smallCtx.drawImage(img, 0, 0, smallCanvas.width, smallCanvas.height);
            dataUrl = smallCanvas.toDataURL('image/webp', 0.65);
          }
        }
        resolve(dataUrl);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
