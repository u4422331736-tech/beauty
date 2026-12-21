export type Lang = 'ua' | 'pl' | 'ru';

export type Category = 'face' | 'body' | 'hair';

export type FilterCategory = 'all' | Category;

export type ProductBadge = '' | 'editor_choice' | 'hit' | 'tested';

export type VideoPlatform = 'instagram' | 'tiktok' | 'youtube';

export interface LocalizedText {
  ua: string;
  pl: string;
  ru: string;
}

export interface Article {
  id: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  content: LocalizedText;
  pros: LocalizedText;
  cons: LocalizedText;
  editorTip: LocalizedText;
  category: Category;
  readTime: number;
  coverImage: string;
  publishedDate: string;
  featured: boolean;
  linkedProductIds: string[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Product {
  id: string;
  name: LocalizedText;
  brand: string;
  category: Category;
  shortDesc: LocalizedText;
  fullDesc: LocalizedText;
  ingredients: string;
  skinHairType: LocalizedText;
  priceUAH: number;
  pricePLN: number;
  imageUrl: string;
  galleryImages?: string[];
  badge: ProductBadge;
  storeName: string;
  affiliateUrl: string;
  clicks: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type AffiliateOrderStatus = 'pending' | 'confirmed' | 'paid';

export type TrafficChannel = 'tiktok' | 'instagram' | 'telegram' | 'youtube' | 'direct' | 'other';

export type PromoChannel = 'all' | 'tiktok' | 'instagram' | 'telegram' | 'youtube';

export type UtmSource = 'tiktok' | 'instagram' | 'telegram' | 'youtube' | 'other';

export type UtmTargetSection = 'home' | 'reviews' | 'catalog' | 'quiz' | 'dupes' | 'videos';

export interface AffiliateOrder {
  id: string;
  orderDate: string;
  storeName: string;
  productId: string;
  productTitle: string;
  orderAmountUAH: number;
  orderAmountPLN: number;
  commissionPct: number;
  earnedUAH: number;
  earnedPLN: number;
  status: AffiliateOrderStatus;
  sourceChannel?: TrafficChannel;
  utmCampaign?: string;
  promoCode?: string;
  note: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface PromoCode {
  id: string;
  code: string;
  storeName: string;
  discountLabel: string;
  channel: PromoChannel;
  expiresAt: string;
  active: boolean;
  copies: number;
  note: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface UtmLink {
  id: string;
  label: string;
  source: UtmSource;
  medium: string;
  campaignSlug: string;
  targetSection: UtmTargetSection;
  promoCode: string;
  visits: number;
  affiliateClicks: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface VideoReel {
  id: string;
  title: LocalizedText;
  caption: LocalizedText;
  platform: VideoPlatform;
  videoUrl: string;
  coverImage: string;
  duration: string;
  linkedProductId: string;
  publishedDate: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface DupeComparison {
  id: string;
  category: Category;
  luxeBrand: string;
  luxeName: LocalizedText;
  luxePriceUAH: number;
  luxePricePLN: number;
  budgetProductId: string;
  sharedActives: string;
  verdict: LocalizedText;
  similarityPct: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface SiteSettings {
  instagramUrl: string;
  tiktokUrl: string;
  telegramUrl: string;
  editorName: string;
  showQuiz?: boolean;
  showRoutine?: boolean;
  showDupes?: boolean;
  showVideos?: boolean;
  winterTheme?: boolean;
  defaultCommissionPct?: number;
  estimatedConversionPct?: number;
  updatedAt?: unknown;
}

export interface StudioPhotoOption {
  id: string;
  label: LocalizedText;
  url: string;
}

// Verbatim validation bounds synchronized with firebase-blueprint.json & firestore.rules
export const VALIDATION_LIMITS = {
  ARTICLE_TITLE_MAX: 180,
  ARTICLE_EXCERPT_MAX: 450,
  ARTICLE_CONTENT_MAX: 12000,
  ARTICLE_PROS_CONS_MAX: 1200,
  ARTICLE_TIP_MAX: 1000,
  ARTICLE_LINKED_MAX: 20,
  PRODUCT_NAME_MAX: 160,
  PRODUCT_BRAND_MAX: 80,
  PRODUCT_SHORT_DESC_MAX: 320,
  PRODUCT_FULL_DESC_MAX: 3000,
  PRODUCT_INGREDIENTS_MAX: 1500,
  PRODUCT_SKIN_TYPE_MAX: 180,
  PRODUCT_STORE_MAX: 60,
  PRODUCT_URL_MAX: 1000,
  PRODUCT_GALLERY_MAX: 3,
  ORDER_TITLE_MAX: 180,
  ORDER_NOTE_MAX: 400,
  PROMO_CODE_MAX: 40,
  PROMO_DISCOUNT_MAX: 60,
  PROMO_NOTE_MAX: 240,
  UTM_LABEL_MAX: 120,
  UTM_MEDIUM_MAX: 40,
  UTM_CAMPAIGN_MAX: 64,
  UTM_SLUG_PATTERN: /^[a-zA-Z0-9_-]{1,64}$/,
  VIDEO_TITLE_MAX: 140,
  VIDEO_CAPTION_MAX: 420,
  VIDEO_DURATION_MAX: 16,
  DUPE_ACTIVES_MAX: 500,
  DUPE_VERDICT_MAX: 800,
  IMAGE_URL_MAX: 50000,
  SOCIAL_URL_MAX: 300,
  EDITOR_NAME_MAX: 100,
  DATE_PATTERN: /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/,
  URL_PATTERN: /^https?:\/\/.+/,
  DOC_ID_PATTERN: /^[a-zA-Z0-9_-]{1,128}$/,
} as const;
