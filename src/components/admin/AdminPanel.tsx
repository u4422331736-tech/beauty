import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { signInWithPopup, signOut, User } from 'firebase/auth';
import {
  ArrowLeft,
  BarChart3,
  Check,
  Database,
  Download,
  ExternalLink,
  FileText,
  Film,
  Languages,
  Loader2,
  LogOut,
  MousePointerClick,
  Pencil,
  Plus,
  Scale,
  Settings,
  ShoppingBag,
  SlidersHorizontal,
  Tag,
  Trash2,
  Upload,
  Wallet,
} from 'lucide-react';
import {
  AffiliateOrder,
  Article,
  Category,
  DupeComparison,
  Lang,
  LocalizedText,
  Product,
  ProductBadge,
  PromoCode,
  SiteSettings,
  UtmLink,
  VideoReel,
} from '../../types';
import { formatPrice, TRANSLATIONS } from '../../data/translations';
import { DEMO_AFFILIATE_ORDERS, EDITORIAL_IMAGES } from '../../data/demoData';
import { ADMIN_EMAILS, auth, googleProvider, isAuthorizedAdmin } from '../../lib/firebase';
import {
  buildFullDatabaseBackup,
  fetchAffiliateOrders,
  FullDatabaseBackup,
  importFullDatabaseBackup,
  removeArticle,
  removeProduct,
  saveArticle,
  saveProduct,
  saveSiteSettings,
  seedDemoContentToFirestore,
} from '../../lib/firestoreService';
import { autoTranslateFields } from '../../lib/translateClient';
import { ResilientImage } from '../ResilientImage';
import { PhotoPicker } from './PhotoPicker';
import { MultiPhotoPicker } from './MultiPhotoPicker';
import { AdminAnalyticsTab } from './AdminAnalyticsTab';
import { AdminEarningsTab } from './AdminEarningsTab';
import { AdminUtmPromosTab } from './AdminUtmPromosTab';
import { AdminDupesTab, AdminVideosTab } from './AdminVideosDupesTabs';

interface AdminPanelProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  user: User | null;
  authReady: boolean;
  articles: Article[];
  products: Product[];
  videos: VideoReel[];
  dupes: DupeComparison[];
  promoCodes: PromoCode[];
  utmLinks: UtmLink[];
  settings: SiteSettings;
  isFirestoreSeeded: boolean;
  onRefreshData: () => Promise<void>;
  onExitAdmin: () => void;
}

type AdminTab =
  | 'articles'
  | 'products'
  | 'dupes'
  | 'videos'
  | 'analytics'
  | 'earnings'
  | 'utm_promos'
  | 'settings';

function emptyLocalized(): LocalizedText {
  return { ua: '', pl: '', ru: '' };
}

function createEmptyArticle(): Omit<Article, 'id' | 'createdAt' | 'updatedAt'> {
  return {
    title: emptyLocalized(),
    excerpt: emptyLocalized(),
    content: emptyLocalized(),
    pros: emptyLocalized(),
    cons: emptyLocalized(),
    editorTip: emptyLocalized(),
    category: 'face',
    readTime: 4,
    coverImage: EDITORIAL_IMAGES.winterHydration,
    publishedDate: new Date().toISOString().slice(0, 10),
    featured: false,
    linkedProductIds: [],
  };
}

function createEmptyProduct(): Omit<Product, 'id' | 'createdAt' | 'updatedAt'> {
  return {
    name: emptyLocalized(),
    brand: '',
    category: 'face',
    shortDesc: emptyLocalized(),
    fullDesc: emptyLocalized(),
    ingredients: '',
    skinHairType: emptyLocalized(),
    priceUAH: 550,
    pricePLN: 60,
    imageUrl: EDITORIAL_IMAGES.cleanserSerum,
    galleryImages: [EDITORIAL_IMAGES.cleanserSerum],
    badge: 'editor_choice',
    storeName: 'Makeup',
    affiliateUrl: 'https://makeup.com.ua/',
    clicks: 0,
  };
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  lang,
  onChangeLang,
  user,
  authReady,
  articles,
  products,
  videos,
  dupes,
  promoCodes,
  utmLinks,
  settings,
  isFirestoreSeeded,
  onRefreshData,
  onExitAdmin,
}) => {
  const t = TRANSLATIONS[lang];
  const [activeTab, setActiveTab] = useState<AdminTab>('articles');
  const [formLang, setFormLang] = useState<Lang>(lang);
  const [authError, setAuthError] = useState('');
  const [busy, setBusy] = useState(false);
  const [statusNotice, setStatusNotice] = useState('');

  // Article editor state
  const [editingArticleId, setEditingArticleId] = useState<string | null>(null);
  const [editingArticleCreatedAt, setEditingArticleCreatedAt] = useState<unknown>(undefined);
  const [showArticleForm, setShowArticleForm] = useState(false);
  const [articleForm, setArticleForm] = useState(createEmptyArticle());

  // Product editor state
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [editingProductCreatedAt, setEditingProductCreatedAt] = useState<unknown>(undefined);
  const [showProductForm, setShowProductForm] = useState(false);
  const [productForm, setProductForm] = useState(createEmptyProduct());

  // Settings editor state
  const [settingsForm, setSettingsForm] = useState<SiteSettings>(settings);
  const [translating, setTranslating] = useState(false);
  const [orders, setOrders] = useState<AffiliateOrder[]>(DEMO_AFFILIATE_ORDERS);
  const backupFileInputRef = useRef<HTMLInputElement | null>(null);

  const authorized = isAuthorizedAdmin(user?.email, user?.emailVerified);

  const loadOrders = useCallback(async () => {
    if (!authorized) return;
    const fetched = await fetchAffiliateOrders();
    if (fetched.length > 0 || isFirestoreSeeded) {
      setOrders(fetched);
    } else {
      setOrders(DEMO_AFFILIATE_ORDERS);
    }
  }, [authorized, isFirestoreSeeded]);

  useEffect(() => {
    void loadOrders();
  }, [loadOrders]);

  useEffect(() => {
    setSettingsForm(settings);
  }, [settings]);

  const handleAutoTranslateArticle = async () => {
    setTranslating(true);
    setStatusNotice('');
    try {
      const translated = await autoTranslateFields(formLang, {
        title: articleForm.title[formLang],
        excerpt: articleForm.excerpt[formLang],
        content: articleForm.content[formLang],
        pros: articleForm.pros[formLang],
        cons: articleForm.cons[formLang],
        editorTip: articleForm.editorTip[formLang],
      });
      setArticleForm((prev) => ({
        ...prev,
        title: {
          ua: translated.ua.title || prev.title.ua,
          pl: translated.pl.title || prev.title.pl,
          ru: translated.ru.title || prev.title.ru,
        },
        excerpt: {
          ua: translated.ua.excerpt || prev.excerpt.ua,
          pl: translated.pl.excerpt || prev.excerpt.pl,
          ru: translated.ru.excerpt || prev.excerpt.ru,
        },
        content: {
          ua: translated.ua.content || prev.content.ua,
          pl: translated.pl.content || prev.content.pl,
          ru: translated.ru.content || prev.content.ru,
        },
        pros: {
          ua: translated.ua.pros || prev.pros.ua,
          pl: translated.pl.pros || prev.pros.pl,
          ru: translated.ru.pros || prev.pros.ru,
        },
        cons: {
          ua: translated.ua.cons || prev.cons.ua,
          pl: translated.pl.cons || prev.cons.pl,
          ru: translated.ru.cons || prev.cons.ru,
        },
        editorTip: {
          ua: translated.ua.editorTip || prev.editorTip.ua,
          pl: translated.pl.editorTip || prev.editorTip.pl,
          ru: translated.ru.editorTip || prev.editorTip.ru,
        },
      }));
      setStatusNotice(t.admin.autoTranslateDone);
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Auto-translation failed');
    } finally {
      setTranslating(false);
    }
  };

  const handleAutoTranslateProduct = async () => {
    setTranslating(true);
    setStatusNotice('');
    try {
      const translated = await autoTranslateFields(formLang, {
        name: productForm.name[formLang],
        shortDesc: productForm.shortDesc[formLang],
        fullDesc: productForm.fullDesc[formLang],
        skinHairType: productForm.skinHairType[formLang],
      });
      setProductForm((prev) => ({
        ...prev,
        name: {
          ua: translated.ua.name || prev.name.ua,
          pl: translated.pl.name || prev.name.pl,
          ru: translated.ru.name || prev.name.ru,
        },
        shortDesc: {
          ua: translated.ua.shortDesc || prev.shortDesc.ua,
          pl: translated.pl.shortDesc || prev.shortDesc.pl,
          ru: translated.ru.shortDesc || prev.shortDesc.ru,
        },
        fullDesc: {
          ua: translated.ua.fullDesc || prev.fullDesc.ua,
          pl: translated.pl.fullDesc || prev.fullDesc.pl,
          ru: translated.ru.fullDesc || prev.fullDesc.ru,
        },
        skinHairType: {
          ua: translated.ua.skinHairType || prev.skinHairType.ua,
          pl: translated.pl.skinHairType || prev.skinHairType.pl,
          ru: translated.ru.skinHairType || prev.skinHairType.ru,
        },
      }));
      setStatusNotice(t.admin.autoTranslateDone);
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Auto-translation failed');
    } finally {
      setTranslating(false);
    }
  };

  const handleExportFullBackup = () => {
    const payload = buildFullDatabaseBackup({
      articles,
      products,
      videos,
      dupes,
      promoCodes,
      utmLinks,
      affiliateOrders: orders,
      settings: settingsForm,
    });
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `syaivo-full-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setStatusNotice(t.admin.controls.backupExportedMsg);
  };

  const handleImportBackupFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true);
    setStatusNotice('');
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Partial<FullDatabaseBackup>;
      const counts = await importFullDatabaseBackup(parsed);
      await onRefreshData();
      await loadOrders();
      setStatusNotice(
        t.admin.controls.backupImportedMsg(
          counts.articles,
          counts.products,
          counts.dupes,
          counts.videos,
          counts.orders
        )
      );
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Invalid backup JSON file');
    } finally {
      setBusy(false);
    }
  };

  const totalClicks = useMemo(
    () => products.reduce((sum, p) => sum + (Number(p.clicks) || 0), 0),
    [products]
  );

  const handleGoogleSignIn = async () => {
    setAuthError('');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-in failed');
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
  };

  const handleSeedDemo = async () => {
    setBusy(true);
    setStatusNotice('');
    try {
      await seedDemoContentToFirestore();
      await onRefreshData();
      setStatusNotice(t.admin.importDemoDone);
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Error seeding data');
    } finally {
      setBusy(false);
    }
  };

  const openNewArticle = () => {
    setEditingArticleId(null);
    setEditingArticleCreatedAt(undefined);
    setArticleForm(createEmptyArticle());
    setShowArticleForm(true);
  };

  const openEditArticle = (article: Article) => {
    setEditingArticleId(article.id);
    setEditingArticleCreatedAt(article.createdAt);
    setArticleForm({
      title: { ...article.title },
      excerpt: { ...article.excerpt },
      content: { ...article.content },
      pros: { ...article.pros },
      cons: { ...article.cons },
      editorTip: { ...article.editorTip },
      category: article.category,
      readTime: article.readTime,
      coverImage: article.coverImage,
      publishedDate: article.publishedDate,
      featured: article.featured,
      linkedProductIds: [...article.linkedProductIds],
    });
    setShowArticleForm(true);
  };

  const handleSaveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setStatusNotice('');
    try {
      await saveArticle(articleForm, editingArticleId || undefined, editingArticleCreatedAt);
      await onRefreshData();
      setShowArticleForm(false);
      setEditingArticleId(null);
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Error saving article');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteArticle = async (id: string) => {
    setBusy(true);
    try {
      await removeArticle(id);
      await onRefreshData();
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Error deleting article');
    } finally {
      setBusy(false);
    }
  };

  const openNewProduct = () => {
    setEditingProductId(null);
    setEditingProductCreatedAt(undefined);
    setProductForm(createEmptyProduct());
    setShowProductForm(true);
  };

  const openEditProduct = (product: Product) => {
    setEditingProductId(product.id);
    setEditingProductCreatedAt(product.createdAt);
    const gallery = Array.from(
      new Set([product.imageUrl, ...(product.galleryImages || [])].filter(Boolean))
    ).slice(0, 3);
    setProductForm({
      name: { ...product.name },
      brand: product.brand,
      category: product.category,
      shortDesc: { ...product.shortDesc },
      fullDesc: { ...product.fullDesc },
      ingredients: product.ingredients,
      skinHairType: { ...product.skinHairType },
      priceUAH: product.priceUAH,
      pricePLN: product.pricePLN,
      imageUrl: gallery[0] || product.imageUrl,
      galleryImages: gallery,
      badge: product.badge,
      storeName: product.storeName,
      affiliateUrl: product.affiliateUrl,
      clicks: product.clicks,
    });
    setShowProductForm(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setStatusNotice('');
    try {
      await saveProduct(productForm, editingProductId || undefined, editingProductCreatedAt);
      await onRefreshData();
      setShowProductForm(false);
      setEditingProductId(null);
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Error saving product');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    setBusy(true);
    try {
      await removeProduct(id);
      await onRefreshData();
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Error deleting product');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setStatusNotice('');
    try {
      await saveSiteSettings(settingsForm);
      await onRefreshData();
      setStatusNotice(t.admin.settingsSaved);
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Error saving settings');
    } finally {
      setBusy(false);
    }
  };

  const toggleLinkedProduct = (productId: string) => {
    setArticleForm((prev) => {
      const exists = prev.linkedProductIds.includes(productId);
      return {
        ...prev,
        linkedProductIds: exists
          ? prev.linkedProductIds.filter((id) => id !== productId)
          : [...prev.linkedProductIds, productId],
      };
    });
  };

  // Auth Gate
  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#EFE6FA] flex items-center justify-center p-6">
        <p className="text-sm text-[#6C5489]">СЯЙВО ДОГЛЯДУ...</p>
      </div>
    );
  }

  if (!user || !authorized) {
    return (
      <div className="min-h-screen bg-[#EFE6FA] flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full bg-[#F9F5FE] border border-[#DECFF2] rounded-3xl p-8 sm:p-10">
          <button
            type="button"
            onClick={onExitAdmin}
            className="inline-flex items-center gap-2 text-xs text-[#6C5489] hover:text-[#472B66] mb-8 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.admin.backToSite}</span>
          </button>

          <p className="text-xs uppercase tracking-[0.16em] text-[#7C52B0] font-semibold mb-2">
            СЯЙВО ДОГЛЯДУ · /admin
          </p>

          {!user ? (
            <>
              <h1 className="font-serif text-3xl text-[#472B66] mb-3">{t.admin.signInTitle}</h1>
              <p className="text-sm text-[#6C5489] leading-relaxed mb-7">
                {t.admin.signInDesc}
              </p>
              <button
                type="button"
                onClick={handleGoogleSignIn}
                className="w-full py-3 px-5 rounded-full bg-[#7C52B0] text-[#FBF9FC] text-sm font-medium hover:bg-[#633D94] transition-colors cursor-pointer"
              >
                {t.admin.signInGoogle}
              </button>
              {authError && <p className="mt-4 text-xs text-red-700">{authError}</p>}
            </>
          ) : (
            <>
              <h1 className="font-serif text-3xl text-[#472B66] mb-3">
                {t.admin.accessDeniedTitle}
              </h1>
              <p className="text-sm text-[#6C5489] leading-relaxed mb-4">
                {t.admin.accessDeniedDesc}
              </p>
              <p className="text-xs text-[#6C5489] mb-6 bg-[#FBF9FC] border border-[#DECFF2] p-3">
                {user.email} ≠ {ADMIN_EMAILS.join(' / ')}
              </p>
              <button
                type="button"
                onClick={handleSignOut}
                className="w-full py-2.5 px-5 rounded-xl border border-[#D4BEF0] text-[#472B66] text-sm font-medium hover:bg-[#F3EEF8] transition-colors cursor-pointer"
              >
                {t.admin.signOut}
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#EFE6FA] text-[#472B66]">
      {/* Admin Top Header */}
      <header className="sticky top-0 z-30 bg-[#FBF9FC]/95 backdrop-blur-md border-b border-[#DECFF2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <button
              type="button"
              onClick={onExitAdmin}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#5C437A] hover:text-[#472B66] cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t.admin.backToSite}</span>
            </button>
            <span className="text-[#D4BEF0]" aria-hidden="true">
              /
            </span>
            <span className="font-serif text-xl tracking-[0.1em] truncate">СЯЙВО ДОГЛЯДУ</span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="flex items-center text-xs font-medium text-[#6C5489]">
              {(['ua', 'pl', 'ru'] as Lang[]).map((code, idx) => (
                <React.Fragment key={code}>
                  {idx > 0 && <span className="mx-1 text-[#CFC4B7]">/</span>}
                  <button
                    type="button"
                    onClick={() => onChangeLang(code)}
                    className={`uppercase cursor-pointer ${
                      lang === code ? 'text-[#472B66] font-semibold underline' : ''
                    }`}
                  >
                    {code}
                  </button>
                </React.Fragment>
              ))}
            </div>

            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xl border border-[#D4BEF0] text-[#5C437A] hover:text-[#472B66] hover:bg-[#F3EEF8] transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.admin.signOut}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 sm:px-8 py-10">
        {/* Heading & KPI Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DECFF2]">
          <div>
            <h1 className="font-serif text-4xl text-[#472B66]">{t.admin.title}</h1>
            <p className="text-sm text-[#6C5489] mt-2">{t.admin.subtitle}</p>
          </div>

          <div className="grid grid-cols-3 gap-4 sm:gap-6">
            <div className="bg-[#F9F5FE] border border-[#DECFF2] rounded-3xl px-4 py-3">
              <p className="text-[11px] uppercase tracking-wider text-[#6C5489]">
                {t.admin.totalArticles}
              </p>
              <p className="font-serif text-2xl text-[#472B66] tabular-nums mt-1">
                {articles.length}
              </p>
            </div>
            <div className="bg-[#F9F5FE] border border-[#DECFF2] rounded-3xl px-4 py-3">
              <p className="text-[11px] uppercase tracking-wider text-[#6C5489]">
                {t.admin.totalProducts}
              </p>
              <p className="font-serif text-2xl text-[#472B66] tabular-nums mt-1">
                {products.length}
              </p>
            </div>
            <div className="bg-[#F9F5FE] border border-[#DECFF2] rounded-3xl px-4 py-3">
              <p className="text-[11px] uppercase tracking-wider text-[#7C52B0]">
                {t.admin.totalClicks}
              </p>
              <p className="font-serif text-2xl text-[#7C52B0] tabular-nums mt-1">
                {totalClicks}
              </p>
            </div>
          </div>
        </div>

        {/* One-Click Demo Seeder Banner when Firestore is empty */}
        {!isFirestoreSeeded && (
          <div className="mt-6 bg-[#EFE8F6]/80 border border-[#D6C7E6] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Database className="w-5 h-5 text-[#633D94] shrink-0 mt-0.5" />
              <p className="text-sm text-[#472B66]">{t.admin.importDemoHint}</p>
            </div>
            <button
              type="button"
              disabled={busy}
              onClick={handleSeedDemo}
              className="px-4 py-2.5 rounded-full bg-[#7C52B0] text-[#FBF9FC] text-xs font-medium hover:bg-[#633D94] transition-colors whitespace-nowrap cursor-pointer disabled:opacity-50"
            >
              {busy ? t.admin.saving : t.admin.importDemoBtn}
            </button>
          </div>
        )}

        {statusNotice && (
          <div className="mt-5 px-4 py-3 bg-white border border-[#7C52B0]/40 text-sm text-[#633D94] flex items-center gap-2">
            <Check className="w-4 h-4 shrink-0" />
            <span>{statusNotice}</span>
          </div>
        )}

        {/* Admin Tabs */}
        <div className="mt-8 flex flex-wrap items-center gap-2 border-b border-[#DECFF2]">
          <button
            type="button"
            onClick={() => {
              setActiveTab('articles');
              setShowProductForm(false);
            }}
            className={`relative px-5 py-3 text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer ${
              activeTab === 'articles' ? 'text-[#472B66]' : 'text-[#6C5489] hover:text-[#472B66]'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>{t.admin.tabArticles}</span>
            {activeTab === 'articles' && (
              <motion.span
                layoutId="adminTabLine"
                className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#7C52B0]"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('products');
              setShowArticleForm(false);
            }}
            className={`relative px-5 py-3 text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer ${
              activeTab === 'products' ? 'text-[#472B66]' : 'text-[#6C5489] hover:text-[#472B66]'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>{t.admin.tabProducts}</span>
            {activeTab === 'products' && (
              <motion.span
                layoutId="adminTabLine"
                className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#7C52B0]"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('dupes');
              setShowArticleForm(false);
              setShowProductForm(false);
            }}
            className={`relative px-4 py-3 text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer ${
              activeTab === 'dupes' ? 'text-[#472B66]' : 'text-[#6C5489] hover:text-[#472B66]'
            }`}
          >
            <Scale className="w-4 h-4" />
            <span>{t.admin.tabDupes}</span>
            {activeTab === 'dupes' && (
              <motion.span
                layoutId="adminTabLine"
                className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#7C52B0]"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('videos');
              setShowArticleForm(false);
              setShowProductForm(false);
            }}
            className={`relative px-4 py-3 text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer ${
              activeTab === 'videos' ? 'text-[#472B66]' : 'text-[#6C5489] hover:text-[#472B66]'
            }`}
          >
            <Film className="w-4 h-4" />
            <span>{t.admin.tabVideos}</span>
            {activeTab === 'videos' && (
              <motion.span
                layoutId="adminTabLine"
                className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#7C52B0]"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('analytics');
              setShowArticleForm(false);
              setShowProductForm(false);
            }}
            className={`relative px-4 py-3 text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer ${
              activeTab === 'analytics' ? 'text-[#472B66]' : 'text-[#6C5489] hover:text-[#472B66]'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>{t.admin.tabAnalytics}</span>
            {activeTab === 'analytics' && (
              <motion.span
                layoutId="adminTabLine"
                className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#7C52B0]"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('earnings');
              setShowArticleForm(false);
              setShowProductForm(false);
            }}
            className={`relative px-4 py-3 text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer ${
              activeTab === 'earnings' ? 'text-[#472B66]' : 'text-[#6C5489] hover:text-[#472B66]'
            }`}
          >
            <Wallet className="w-4 h-4" />
            <span>{t.admin.tabEarnings}</span>
            {activeTab === 'earnings' && (
              <motion.span
                layoutId="adminTabLine"
                className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#7C52B0]"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('utm_promos');
              setShowArticleForm(false);
              setShowProductForm(false);
            }}
            className={`relative px-4 py-3 text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer ${
              activeTab === 'utm_promos' ? 'text-[#472B66]' : 'text-[#6C5489] hover:text-[#472B66]'
            }`}
          >
            <Tag className="w-4 h-4" />
            <span>{t.admin.tabUtmPromos}</span>
            {activeTab === 'utm_promos' && (
              <motion.span
                layoutId="adminTabLine"
                className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#7C52B0]"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('settings');
              setSettingsForm(settings);
            }}
            className={`relative px-4 py-3 text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer ${
              activeTab === 'settings' ? 'text-[#472B66]' : 'text-[#6C5489] hover:text-[#472B66]'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>{t.admin.tabSettings}</span>
            {activeTab === 'settings' && (
              <motion.span
                layoutId="adminTabLine"
                className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#7C52B0]"
              />
            )}
          </button>
        </div>

        {/* TAB 1: ARTICLES */}
        {activeTab === 'articles' && (
          <div className="mt-8">
            {!showArticleForm ? (
              <>
                <div className="flex justify-end mb-6">
                  <button
                    type="button"
                    onClick={openNewArticle}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#7C52B0] text-[#FBF9FC] text-sm font-medium hover:bg-[#633D94] transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{t.admin.newArticle}</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {articles.map((article) => (
                    <div
                      key={article.id}
                      className="bg-[#F9F5FE] border border-[#DECFF2] rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="w-20 h-16 bg-[#F3EEF8] shrink-0 overflow-hidden">
                          <ResilientImage
                            src={article.coverImage}
                            alt={article.title[lang]}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#6C5489]">
                            <span className="uppercase tracking-wider text-[#7C52B0] font-semibold">
                              {t.categories[article.category]}
                            </span>
                            <span>·</span>
                            <span className="tabular-nums">{article.publishedDate}</span>
                            <span>·</span>
                            <span className="tabular-nums">
                              {t.article.readMin(article.readTime)}
                            </span>
                            <span>·</span>
                            <span className="tabular-nums">
                              {article.linkedProductIds.length} prod.
                            </span>
                          </div>
                          <h3 className="font-serif text-xl text-[#472B66] truncate mt-1">
                            {article.title[lang]}
                          </h3>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => openEditArticle(article)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-xl border border-[#D4BEF0] hover:bg-[#F3EEF8] transition-colors cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          <span>{t.admin.editArticle}</span>
                        </button>
                        {isFirestoreSeeded && (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => handleDeleteArticle(article.id)}
                            aria-label={t.admin.delete}
                            className="p-2 border border-[#DECFF2] text-[#8E5347] hover:bg-[#F9ECEA] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <form
                onSubmit={handleSaveArticle}
                className="bg-[#F9F5FE] border border-[#DECFF2] rounded-3xl p-6 sm:p-8 space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E5D6F7]">
                  <h2 className="font-serif text-3xl text-[#472B66]">
                    {editingArticleId ? t.admin.editArticle : t.admin.newArticle}
                  </h2>

                  {/* Trilingual Field Switcher + 1-Click Auto-Translate */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      disabled={translating || busy}
                      onClick={handleAutoTranslateArticle}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#391D59] text-[#FBF8FF] text-xs font-bold hover:bg-[#5B2D96] transition-colors cursor-pointer disabled:opacity-50"
                    >
                      {translating ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Languages className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {translating ? t.admin.autoTranslating : t.admin.autoTranslateBtn}
                      </span>
                    </button>

                    <div className="flex items-center gap-1 bg-[#F3EEF8] p-1 rounded-full border border-[#DECFF2]">
                      {(['ua', 'pl', 'ru'] as Lang[]).map((code) => (
                        <button
                          key={code}
                          type="button"
                          onClick={() => setFormLang(code)}
                          className={`px-3 py-1 text-xs font-semibold uppercase transition-colors cursor-pointer ${
                            formLang === code
                              ? 'rounded-full bg-[#7C52B0] text-[#FBF9FC]'
                              : 'text-[#6C5489] hover:text-[#472B66]'
                          }`}
                        >
                          {code}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-xs text-[#6C5489] -mt-3">{t.admin.autoTranslateHint}</p>

                {/* Localized Text Fields */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#633D94] mb-1.5">
                      {t.admin.fields.title} ({formLang.toUpperCase()})
                    </label>
                    <input
                      type="text"
                      required={formLang === 'ua'}
                      value={articleForm.title[formLang]}
                      onChange={(e) =>
                        setArticleForm((prev) => ({
                          ...prev,
                          title: { ...prev.title, [formLang]: e.target.value },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] text-sm focus:outline-none focus:border-[#7C52B0]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#633D94] mb-1.5">
                      {t.admin.fields.excerpt} ({formLang.toUpperCase()})
                    </label>
                    <textarea
                      rows={2}
                      value={articleForm.excerpt[formLang]}
                      onChange={(e) =>
                        setArticleForm((prev) => ({
                          ...prev,
                          excerpt: { ...prev.excerpt, [formLang]: e.target.value },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] text-sm focus:outline-none focus:border-[#7C52B0]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#633D94] mb-1.5">
                      {t.admin.fields.content} ({formLang.toUpperCase()})
                    </label>
                    <textarea
                      rows={7}
                      value={articleForm.content[formLang]}
                      onChange={(e) =>
                        setArticleForm((prev) => ({
                          ...prev,
                          content: { ...prev.content, [formLang]: e.target.value },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] text-sm leading-relaxed focus:outline-none focus:border-[#7C52B0]"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#633D94] mb-1.5">
                        {t.admin.fields.pros} ({formLang.toUpperCase()})
                      </label>
                      <textarea
                        rows={3}
                        value={articleForm.pros[formLang]}
                        onChange={(e) =>
                          setArticleForm((prev) => ({
                            ...prev,
                            pros: { ...prev.pros, [formLang]: e.target.value },
                          }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] text-sm focus:outline-none focus:border-[#7C52B0]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#633D94] mb-1.5">
                        {t.admin.fields.cons} ({formLang.toUpperCase()})
                      </label>
                      <textarea
                        rows={3}
                        value={articleForm.cons[formLang]}
                        onChange={(e) =>
                          setArticleForm((prev) => ({
                            ...prev,
                            cons: { ...prev.cons, [formLang]: e.target.value },
                          }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] text-sm focus:outline-none focus:border-[#7C52B0]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#633D94] mb-1.5">
                      {t.admin.fields.editorTip} ({formLang.toUpperCase()})
                    </label>
                    <input
                      type="text"
                      value={articleForm.editorTip[formLang]}
                      onChange={(e) =>
                        setArticleForm((prev) => ({
                          ...prev,
                          editorTip: { ...prev.editorTip, [formLang]: e.target.value },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] text-sm focus:outline-none focus:border-[#7C52B0]"
                    />
                  </div>
                </div>

                {/* Metadata Controls */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E5D6F7]">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#633D94] mb-1.5">
                      {t.admin.fields.category}
                    </label>
                    <select
                      value={articleForm.category}
                      onChange={(e) =>
                        setArticleForm((prev) => ({
                          ...prev,
                          category: e.target.value as Category,
                        }))
                      }
                      className="w-full px-3.5 py-2.5 bg-white rounded-xl border border-[#D4BEF0] text-sm focus:outline-none focus:border-[#7C52B0]"
                    >
                      <option value="face">{t.categories.face}</option>
                      <option value="body">{t.categories.body}</option>
                      <option value="hair">{t.categories.hair}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#633D94] mb-1.5">
                      {t.admin.fields.readTime}
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={60}
                      value={articleForm.readTime}
                      onChange={(e) =>
                        setArticleForm((prev) => ({
                          ...prev,
                          readTime: Number(e.target.value) || 4,
                        }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] text-sm tabular-nums focus:outline-none focus:border-[#7C52B0]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#633D94] mb-1.5">
                      {t.admin.fields.publishedDate}
                    </label>
                    <input
                      type="date"
                      value={articleForm.publishedDate}
                      onChange={(e) =>
                        setArticleForm((prev) => ({
                          ...prev,
                          publishedDate: e.target.value,
                        }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] text-sm tabular-nums focus:outline-none focus:border-[#7C52B0]"
                    />
                  </div>
                </div>

                <label className="inline-flex items-center gap-2.5 text-sm text-[#472B66] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={articleForm.featured}
                    onChange={(e) =>
                      setArticleForm((prev) => ({ ...prev, featured: e.target.checked }))
                    }
                    className="w-4 h-4 accent-[#7C52B0]"
                  />
                  <span>{t.admin.fields.featured}</span>
                </label>

                {/* Photo Picker */}
                <div className="pt-4 border-t border-[#E5D6F7]">
                  <PhotoPicker
                    value={articleForm.coverImage}
                    onChange={(url) => setArticleForm((prev) => ({ ...prev, coverImage: url }))}
                    lang={lang}
                    label={t.admin.fields.coverImage}
                  />
                </div>

                {/* Linked Products Checkboxes */}
                <div className="pt-4 border-t border-[#E5D6F7]">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#633D94] mb-3">
                    {t.admin.linkedProductsLabel}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {products.map((prod) => {
                      const checked = articleForm.linkedProductIds.includes(prod.id);
                      return (
                        <label
                          key={prod.id}
                          className={`flex items-center gap-3 p-3 border text-xs cursor-pointer transition-colors ${
                            checked
                              ? 'border-[#7C52B0] bg-[#EFE8F6]/45'
                              : 'border-[#DECFF2] bg-[#FBF9FC]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleLinkedProduct(prod.id)}
                            className="w-4 h-4 accent-[#7C52B0] shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-semibold text-[#7C52B0] uppercase tracking-wider truncate">
                              {prod.brand}
                            </p>
                            <p className="text-[#472B66] truncate">{prod.name[lang]}</p>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-6 border-t border-[#E5D6F7] flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowArticleForm(false)}
                    className="px-5 py-2.5 rounded-xl border border-[#D4BEF0] text-sm font-medium text-[#5C437A] hover:bg-[#F3EEF8] cursor-pointer"
                  >
                    {t.admin.cancel}
                  </button>
                  <button
                    type="submit"
                    disabled={busy}
                    className="px-6 py-2.5 rounded-full bg-[#7C52B0] text-[#FBF9FC] text-sm font-medium hover:bg-[#633D94] cursor-pointer disabled:opacity-50"
                  >
                    {busy ? t.admin.saving : t.admin.save}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* TAB 2: PRODUCTS & CLICKS */}
        {activeTab === 'products' && (
          <div className="mt-8">
            {!showProductForm ? (
              <>
                <div className="flex justify-end mb-6">
                  <button
                    type="button"
                    onClick={openNewProduct}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#7C52B0] text-[#FBF9FC] text-sm font-medium hover:bg-[#633D94] transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{t.admin.newProduct}</span>
                  </button>
                </div>

                <div className="space-y-3.5">
                  {[...products]
                    .sort((a, b) => (b.clicks || 0) - (a.clicks || 0))
                    .map((product) => (
                      <div
                        key={product.id}
                        className="bg-[#F9F5FE] border border-[#DECFF2] rounded-3xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <div className="w-16 h-16 bg-[#F3EEF8] shrink-0 overflow-hidden">
                            <ResilientImage
                              src={product.imageUrl}
                              alt={product.name[lang]}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2 text-xs text-[#6C5489]">
                              <span className="uppercase tracking-wider text-[#7C52B0] font-semibold">
                                {product.brand}
                              </span>
                              <span>·</span>
                              <span>{t.categories[product.category]}</span>
                              <span>·</span>
                              <span>{product.storeName}</span>
                              <span>·</span>
                              <span className="tabular-nums font-medium text-[#472B66]">
                                {formatPrice(product.priceUAH, product.pricePLN, lang)}
                              </span>
                            </div>
                            <h3 className="font-serif text-xl text-[#472B66] truncate mt-0.5">
                              {product.name[lang]}
                            </h3>
                          </div>
                        </div>

                        <div className="flex items-center justify-between md:justify-end gap-4 shrink-0">
                          {/* Click Analytics Counter */}
                          <div className="flex items-center gap-2 bg-[#FBF9FC] border border-[#DECFF2] px-3.5 py-2">
                            <MousePointerClick className="w-4 h-4 text-[#7C52B0]" />
                            <div className="text-right">
                              <p className="text-[10px] uppercase tracking-wider text-[#6C5489]">
                                {t.admin.clicksLabel}
                              </p>
                              <p className="text-sm font-semibold text-[#472B66] tabular-nums">
                                {product.clicks || 0}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <a
                              href={product.affiliateUrl}
                              target="_blank"
                              rel="noopener noreferrer sponsored"
                              className="p-2 border border-[#DECFF2] text-[#5C437A] hover:bg-[#F3EEF8]"
                              title={product.storeName}
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                            <button
                              type="button"
                              onClick={() => openEditProduct(product)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-xl border border-[#D4BEF0] hover:bg-[#F3EEF8] cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                              <span>{t.admin.editProduct}</span>
                            </button>
                            {isFirestoreSeeded && (
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => handleDeleteProduct(product.id)}
                                aria-label={t.admin.delete}
                                className="p-2 border border-[#DECFF2] text-[#8E5347] hover:bg-[#F9ECEA] cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </>
            ) : (
              <form
                onSubmit={handleSaveProduct}
                className="bg-[#F9F5FE] border border-[#DECFF2] rounded-3xl p-6 sm:p-8 space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E5D6F7]">
                  <h2 className="font-serif text-3xl text-[#472B66]">
                    {editingProductId ? t.admin.editProduct : t.admin.newProduct}
                  </h2>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      disabled={translating || busy}
                      onClick={handleAutoTranslateProduct}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#391D59] text-[#FBF8FF] text-xs font-bold hover:bg-[#5B2D96] transition-colors cursor-pointer disabled:opacity-50"
                    >
                      {translating ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Languages className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {translating ? t.admin.autoTranslating : t.admin.autoTranslateBtn}
                      </span>
                    </button>

                    <div className="flex items-center gap-1 bg-[#F3EEF8] p-1 rounded-full border border-[#DECFF2]">
                      {(['ua', 'pl', 'ru'] as Lang[]).map((code) => (
                        <button
                          key={code}
                          type="button"
                          onClick={() => setFormLang(code)}
                          className={`px-3 py-1 text-xs font-semibold uppercase transition-colors cursor-pointer ${
                            formLang === code
                              ? 'rounded-full bg-[#7C52B0] text-[#FBF9FC]'
                              : 'text-[#6C5489] hover:text-[#472B66]'
                          }`}
                        >
                          {code}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-xs text-[#6C5489] -mt-3">{t.admin.autoTranslateHint}</p>

                {/* Localized Product Fields */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#633D94] mb-1.5">
                      {t.admin.fields.productName} ({formLang.toUpperCase()})
                    </label>
                    <input
                      type="text"
                      required={formLang === 'ua'}
                      value={productForm.name[formLang]}
                      onChange={(e) =>
                        setProductForm((prev) => ({
                          ...prev,
                          name: { ...prev.name, [formLang]: e.target.value },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] text-sm focus:outline-none focus:border-[#7C52B0]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#633D94] mb-1.5">
                      {t.admin.fields.shortDesc} ({formLang.toUpperCase()})
                    </label>
                    <textarea
                      rows={2}
                      value={productForm.shortDesc[formLang]}
                      onChange={(e) =>
                        setProductForm((prev) => ({
                          ...prev,
                          shortDesc: { ...prev.shortDesc, [formLang]: e.target.value },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] text-sm focus:outline-none focus:border-[#7C52B0]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#633D94] mb-1.5">
                      {t.admin.fields.fullDesc} ({formLang.toUpperCase()})
                    </label>
                    <textarea
                      rows={4}
                      value={productForm.fullDesc[formLang]}
                      onChange={(e) =>
                        setProductForm((prev) => ({
                          ...prev,
                          fullDesc: { ...prev.fullDesc, [formLang]: e.target.value },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] text-sm focus:outline-none focus:border-[#7C52B0]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#633D94] mb-1.5">
                      {t.admin.fields.skinHairType} ({formLang.toUpperCase()})
                    </label>
                    <input
                      type="text"
                      value={productForm.skinHairType[formLang]}
                      onChange={(e) =>
                        setProductForm((prev) => ({
                          ...prev,
                          skinHairType: { ...prev.skinHairType, [formLang]: e.target.value },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] text-sm focus:outline-none focus:border-[#7C52B0]"
                    />
                  </div>
                </div>

                {/* Shared Product Specs */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E5D6F7]">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#633D94] mb-1.5">
                      {t.admin.fields.brand}
                    </label>
                    <input
                      type="text"
                      required
                      value={productForm.brand}
                      onChange={(e) =>
                        setProductForm((prev) => ({ ...prev, brand: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] text-sm focus:outline-none focus:border-[#7C52B0]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#633D94] mb-1.5">
                      {t.admin.fields.category}
                    </label>
                    <select
                      value={productForm.category}
                      onChange={(e) =>
                        setProductForm((prev) => ({
                          ...prev,
                          category: e.target.value as Category,
                        }))
                      }
                      className="w-full px-3.5 py-2.5 bg-white rounded-xl border border-[#D4BEF0] text-sm focus:outline-none focus:border-[#7C52B0]"
                    >
                      <option value="face">{t.categories.face}</option>
                      <option value="body">{t.categories.body}</option>
                      <option value="hair">{t.categories.hair}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#633D94] mb-1.5">
                      {t.admin.fields.badge}
                    </label>
                    <select
                      value={productForm.badge}
                      onChange={(e) =>
                        setProductForm((prev) => ({
                          ...prev,
                          badge: e.target.value as ProductBadge,
                        }))
                      }
                      className="w-full px-3.5 py-2.5 bg-white rounded-xl border border-[#D4BEF0] text-sm focus:outline-none focus:border-[#7C52B0]"
                    >
                      <option value="">—</option>
                      <option value="editor_choice">{t.product.badges.editor_choice}</option>
                      <option value="hit">{t.product.badges.hit}</option>
                      <option value="tested">{t.product.badges.tested}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#633D94] mb-1.5">
                    {t.admin.fields.ingredients}
                  </label>
                  <input
                    type="text"
                    value={productForm.ingredients}
                    onChange={(e) =>
                      setProductForm((prev) => ({ ...prev, ingredients: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] text-sm focus:outline-none focus:border-[#7C52B0]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#633D94] mb-1.5">
                      {t.admin.fields.priceUAH}
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={productForm.priceUAH}
                      onChange={(e) =>
                        setProductForm((prev) => ({
                          ...prev,
                          priceUAH: Number(e.target.value) || 0,
                        }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] text-sm tabular-nums focus:outline-none focus:border-[#7C52B0]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#633D94] mb-1.5">
                      {t.admin.fields.pricePLN}
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={productForm.pricePLN}
                      onChange={(e) =>
                        setProductForm((prev) => ({
                          ...prev,
                          pricePLN: Number(e.target.value) || 0,
                        }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] text-sm tabular-nums focus:outline-none focus:border-[#7C52B0]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#633D94] mb-1.5">
                      {t.admin.fields.storeName}
                    </label>
                    <input
                      type="text"
                      required
                      value={productForm.storeName}
                      onChange={(e) =>
                        setProductForm((prev) => ({ ...prev, storeName: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] text-sm focus:outline-none focus:border-[#7C52B0]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#633D94] mb-1.5">
                      {t.admin.fields.affiliateUrl}
                    </label>
                    <input
                      type="url"
                      required
                      value={productForm.affiliateUrl}
                      onChange={(e) =>
                        setProductForm((prev) => ({ ...prev, affiliateUrl: e.target.value }))
                      }
                      placeholder="https://..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] text-sm focus:outline-none focus:border-[#7C52B0]"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E5D6F7]">
                  <MultiPhotoPicker
                    images={
                      productForm.galleryImages && productForm.galleryImages.length > 0
                        ? productForm.galleryImages
                        : productForm.imageUrl
                          ? [productForm.imageUrl]
                          : []
                    }
                    onChange={(nextImages) =>
                      setProductForm((prev) => ({
                        ...prev,
                        galleryImages: nextImages,
                        imageUrl: nextImages[0] || prev.imageUrl,
                      }))
                    }
                    lang={lang}
                  />
                </div>

                <div className="pt-6 border-t border-[#E5D6F7] flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowProductForm(false)}
                    className="px-5 py-2.5 rounded-xl border border-[#D4BEF0] text-sm font-medium text-[#5C437A] hover:bg-[#F3EEF8] cursor-pointer"
                  >
                    {t.admin.cancel}
                  </button>
                  <button
                    type="submit"
                    disabled={busy}
                    className="px-6 py-2.5 rounded-full bg-[#7C52B0] text-[#FBF9FC] text-sm font-medium hover:bg-[#633D94] cursor-pointer disabled:opacity-50"
                  >
                    {busy ? t.admin.saving : t.admin.save}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* TAB 3: LUXE VS BUDGET DUPES */}
        {activeTab === 'dupes' && (
          <AdminDupesTab
            lang={lang}
            dupes={dupes}
            products={products}
            busy={busy}
            setBusy={setBusy}
            setStatusNotice={setStatusNotice}
            onRefreshData={onRefreshData}
          />
        )}

        {/* TAB 4: VIDEO REELS */}
        {activeTab === 'videos' && (
          <AdminVideosTab
            lang={lang}
            videos={videos}
            products={products}
            busy={busy}
            setBusy={setBusy}
            setStatusNotice={setStatusNotice}
            onRefreshData={onRefreshData}
          />
        )}

        {/* TAB 5: STORE & ARTICLE ANALYTICS */}
        {activeTab === 'analytics' && (
          <AdminAnalyticsTab lang={lang} articles={articles} products={products} />
        )}

        {/* TAB 6: AFFILIATE EARNINGS & ORDERS LEDGER */}
        {activeTab === 'earnings' && (
          <AdminEarningsTab
            lang={lang}
            orders={orders}
            products={products}
            utmLinks={utmLinks}
            promoCodes={promoCodes}
            settings={settings}
            busy={busy}
            setBusy={setBusy}
            setStatusNotice={setStatusNotice}
            onRefreshOrders={loadOrders}
          />
        )}

        {/* TAB 7: UTM LINKS, TRAFFIC CHANNELS & PROMO CODES */}
        {activeTab === 'utm_promos' && (
          <AdminUtmPromosTab
            lang={lang}
            utmLinks={utmLinks}
            promoCodes={promoCodes}
            orders={orders}
            busy={busy}
            setBusy={setBusy}
            setStatusNotice={setStatusNotice}
            onRefreshData={onRefreshData}
          />
        )}

        {/* TAB 7: STOREFRONT CONTROLS, SOCIAL SETTINGS & FULL DATABASE BACKUP */}
        {activeTab === 'settings' && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleSaveSettings}
              className="lg:col-span-7 bg-[#F9F5FE] border border-[#DECFF2] rounded-3xl p-6 sm:p-8 space-y-6"
            >
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#633D94] mb-1.5">
                    {t.admin.fields.editorName}
                  </label>
                  <input
                    type="text"
                    value={settingsForm.editorName}
                    onChange={(e) =>
                      setSettingsForm((prev) => ({ ...prev, editorName: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm focus:outline-none focus:border-[#7C52B0]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#633D94] mb-1.5">
                    {t.admin.fields.instagramUrl}
                  </label>
                  <input
                    type="url"
                    value={settingsForm.instagramUrl}
                    onChange={(e) =>
                      setSettingsForm((prev) => ({ ...prev, instagramUrl: e.target.value }))
                    }
                    placeholder="https://instagram.com/..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm focus:outline-none focus:border-[#7C52B0]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#633D94] mb-1.5">
                    {t.admin.fields.tiktokUrl}
                  </label>
                  <input
                    type="url"
                    value={settingsForm.tiktokUrl}
                    onChange={(e) =>
                      setSettingsForm((prev) => ({ ...prev, tiktokUrl: e.target.value }))
                    }
                    placeholder="https://tiktok.com/@..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm focus:outline-none focus:border-[#7C52B0]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#633D94] mb-1.5">
                    {t.admin.fields.telegramUrl}
                  </label>
                  <input
                    type="url"
                    value={settingsForm.telegramUrl}
                    onChange={(e) =>
                      setSettingsForm((prev) => ({ ...prev, telegramUrl: e.target.value }))
                    }
                    placeholder="https://t.me/..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm focus:outline-none focus:border-[#7C52B0]"
                  />
                </div>
              </div>

              {/* Storefront Visibility Controls */}
              <div className="pt-5 border-t border-[#E5D6F7] space-y-3">
                <div className="flex items-center gap-2 text-[#5B2D96]">
                  <SlidersHorizontal className="w-4 h-4" />
                  <h3 className="text-sm font-bold text-[#391D59]">
                    {t.admin.controls.storefrontTitle}
                  </h3>
                </div>
                <p className="text-xs text-[#6C5489]">{t.admin.controls.storefrontSubtitle}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {(
                    [
                      ['showQuiz', t.admin.controls.toggleQuiz],
                      ['showRoutine', t.admin.controls.toggleRoutine],
                      ['showDupes', t.admin.controls.toggleDupes],
                      ['showVideos', t.admin.controls.toggleVideos],
                      ['winterTheme', t.admin.controls.toggleWinterTheme],
                    ] as const
                  ).map(([key, label]) => {
                    const checked = settingsForm[key] !== false;
                    return (
                      <label
                        key={key}
                        className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-[#DECFF2] cursor-pointer hover:border-[#7C52B0]"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) =>
                            setSettingsForm((prev) => ({ ...prev, [key]: e.target.checked }))
                          }
                          className="w-4 h-4 accent-[#743FB8]"
                        />
                        <span className="text-xs font-semibold text-[#391D59]">{label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Affiliate Revenue Forecast Settings */}
              <div className="pt-5 border-t border-[#E5D6F7] space-y-3">
                <h3 className="text-sm font-bold text-[#391D59]">
                  {t.admin.controls.forecastTitle}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#633D94] mb-1.5">
                      {t.admin.controls.defaultCommissionLabel}
                    </label>
                    <input
                      type="number"
                      step="0.5"
                      min={0}
                      max={50}
                      value={settingsForm.defaultCommissionPct ?? 7}
                      onChange={(e) =>
                        setSettingsForm((prev) => ({
                          ...prev,
                          defaultCommissionPct: Number(e.target.value) || 0,
                        }))
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-[#D4BEF0] bg-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#633D94] mb-1.5">
                      {t.admin.controls.estimatedConversionLabel}
                    </label>
                    <input
                      type="number"
                      step="0.5"
                      min={0}
                      max={50}
                      value={settingsForm.estimatedConversionPct ?? 3.5}
                      onChange={(e) =>
                        setSettingsForm((prev) => ({
                          ...prev,
                          estimatedConversionPct: Number(e.target.value) || 0,
                        }))
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-[#D4BEF0] bg-white text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={busy}
                  className="px-6 py-2.5 rounded-full bg-[#7C52B0] text-[#FBF9FC] text-sm font-medium hover:bg-[#633D94] transition-colors cursor-pointer disabled:opacity-50"
                >
                  {busy ? t.admin.saving : t.admin.save}
                </button>
              </div>
            </form>

            {/* Full Database Transfer (JSON Backup / Restore) */}
            <div className="lg:col-span-5 bg-[#F9F5FE] border border-[#BD9BE8] rounded-3xl p-6 sm:p-8 space-y-5">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#E7D4FA] text-[#743FB8] flex items-center justify-center shrink-0">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#391D59]">
                    {t.admin.controls.backupTitle}
                  </h3>
                  <p className="text-xs text-[#6C5489] mt-1 leading-relaxed">
                    {t.admin.controls.backupSubtitle}
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  onClick={handleExportFullBackup}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#743FB8] text-[#FBF8FF] text-xs font-bold hover:bg-[#5B2D96] transition-colors shadow-sm cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>{t.admin.controls.exportJsonBtn}</span>
                </button>

                <input
                  ref={backupFileInputRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={handleImportBackupFile}
                  className="hidden"
                />
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => backupFileInputRef.current?.click()}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#391D59] text-[#FBF8FF] text-xs font-bold hover:bg-[#5B2D96] transition-colors cursor-pointer disabled:opacity-50"
                >
                  <Upload className="w-4 h-4" />
                  <span>{busy ? t.admin.saving : t.admin.controls.importJsonBtn}</span>
                </button>

                <button
                  type="button"
                  disabled={busy}
                  onClick={handleSeedDemo}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-[#C2A3EB] bg-white text-xs font-bold text-[#5B2D96] hover:bg-[#EFE6FA] transition-colors cursor-pointer disabled:opacity-50"
                >
                  <Database className="w-3.5 h-3.5" />
                  <span>{t.admin.controls.restoreDemoBtn}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
