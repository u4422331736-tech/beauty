import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { onAuthStateChanged, User } from 'firebase/auth';
import {
  Article,
  DupeComparison,
  FilterCategory,
  Lang,
  Product,
  PromoCode,
  SiteSettings,
  UtmLink,
  VideoReel,
} from './types';
import { auth } from './lib/firebase';
import {
  fetchAllContent,
  trackProductClick,
  trackPromoCopy,
  trackUtmAffiliateClick,
  trackUtmVisit,
} from './lib/firestoreService';
import {
  captureUtmFromCurrentUrl,
  findMatchingUtmLink,
  getActiveUtmAttribution,
  hasRecordedSessionVisit,
  markSessionVisitRecorded,
} from './lib/utmTracker';
import {
  DEFAULT_SITE_SETTINGS,
  DEMO_ARTICLES,
  DEMO_DUPES,
  DEMO_PRODUCTS,
  DEMO_PROMO_CODES,
  DEMO_UTM_LINKS,
  DEMO_VIDEOS,
} from './data/demoData';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ReviewsSection } from './components/ReviewsSection';
import { CareQuizSection } from './components/CareQuizSection';
import { RoutineGuideSection } from './components/RoutineGuideSection';
import { CatalogSection } from './components/CatalogSection';
import { LuxeVsBudgetSection } from './components/LuxeVsBudgetSection';
import { VideoReelsSection } from './components/VideoReelsSection';
import { AboutSocialFooter } from './components/AboutSocialFooter';
import { ArticleModal } from './components/ArticleModal';
import { ProductModal } from './components/ProductModal';
import { CosmeticBagDrawer } from './components/CosmeticBagDrawer';
import { AdminPanel } from './components/admin/AdminPanel';
import { WinterSnowfallOverlay } from './components/WinterDecor';

const LANG_STORAGE_KEY = 'syaivo_lang';
const LEGACY_LANG_STORAGE_KEY = 'aura_edit_lang';
const BAG_STORAGE_KEY = 'syaivo_cosmetic_bag';
const LIKED_ARTICLES_KEY = 'syaivo_liked_articles';
const BOOKMARKED_ARTICLES_KEY = 'syaivo_bookmarked_articles';

function readStoredLang(): Lang {
  try {
    const raw = localStorage.getItem(LANG_STORAGE_KEY) || localStorage.getItem(LEGACY_LANG_STORAGE_KEY);
    if (raw === 'ua' || raw === 'pl' || raw === 'ru') return raw;
  } catch {
    // Ignore storage access restrictions
  }
  return 'ua';
}

function readStoredIdList(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((item): item is string => typeof item === 'string');
    }
  } catch {
    // Ignore storage access restrictions
  }
  return [];
}

function writeStoredIdList(key: string, ids: string[]) {
  try {
    localStorage.setItem(key, JSON.stringify(ids));
  } catch {
    // Ignore storage access restrictions
  }
}

function baseLikesFor(id: string): number {
  let hash = 18;
  for (let i = 0; i < id.length; i += 1) {
    hash = (hash + id.charCodeAt(i)) % 47;
  }
  return 24 + hash;
}

function isAdminRoute(): boolean {
  return window.location.pathname.startsWith('/admin') || window.location.hash === '#/admin';
}

export default function App() {
  const [lang, setLang] = useState<Lang>(readStoredLang);
  const [routeAdmin, setRouteAdmin] = useState<boolean>(isAdminRoute);

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const [articles, setArticles] = useState<Article[]>(DEMO_ARTICLES);
  const [products, setProducts] = useState<Product[]>(DEMO_PRODUCTS);
  const [videos, setVideos] = useState<VideoReel[]>(DEMO_VIDEOS);
  const [dupes, setDupes] = useState<DupeComparison[]>(DEMO_DUPES);
  const [promoCodes, setPromoCodes] = useState<PromoCode[]>(DEMO_PROMO_CODES);
  const [utmLinks, setUtmLinks] = useState<UtmLink[]>(DEMO_UTM_LINKS);
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [isFirestoreSeeded, setIsFirestoreSeeded] = useState(false);

  const [activeCategory, setActiveCategory] = useState<FilterCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Interactive reader state: Cosmetic Bag & Article Reactions
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => readStoredIdList(BAG_STORAGE_KEY));
  const [bagOpen, setBagOpen] = useState(false);
  const [likedArticleIds, setLikedArticleIds] = useState<string[]>(() =>
    readStoredIdList(LIKED_ARTICLES_KEY)
  );
  const [bookmarkedArticleIds, setBookmarkedArticleIds] = useState<string[]>(() =>
    readStoredIdList(BOOKMARKED_ARTICLES_KEY)
  );

  const handleChangeLang = useCallback((nextLang: Lang) => {
    setLang(nextLang);
    document.documentElement.lang = nextLang === 'ua' ? 'uk' : nextLang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === 'ua' ? 'uk' : lang;
  }, [lang]);

  useEffect(() => {
    const onPopState = () => setRouteAdmin(isAdminRoute());
    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onPopState);
    };
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const loadContent = useCallback(async (forceRefresh = false) => {
    try {
      const result = await fetchAllContent(forceRefresh);
      setIsFirestoreSeeded(result.isFirestoreSeeded);
      setSettings(result.settings);
      if (result.isFirestoreSeeded) {
        if (result.articles.length > 0) setArticles(result.articles);
        if (result.products.length > 0) setProducts(result.products);
        setVideos(result.videos.length > 0 ? result.videos : DEMO_VIDEOS);
        setDupes(result.dupes.length > 0 ? result.dupes : DEMO_DUPES);
        setPromoCodes(result.promoCodes.length > 0 ? result.promoCodes : DEMO_PROMO_CODES);
        setUtmLinks(result.utmLinks.length > 0 ? result.utmLinks : DEMO_UTM_LINKS);
      } else {
        setArticles(DEMO_ARTICLES);
        setProducts(DEMO_PRODUCTS);
        setVideos(DEMO_VIDEOS);
        setDupes(DEMO_DUPES);
        setPromoCodes(DEMO_PROMO_CODES);
        setUtmLinks(DEMO_UTM_LINKS);
      }
    } catch {
      setArticles(DEMO_ARTICLES);
      setProducts(DEMO_PRODUCTS);
      setVideos(DEMO_VIDEOS);
      setDupes(DEMO_DUPES);
      setPromoCodes(DEMO_PROMO_CODES);
      setUtmLinks(DEMO_UTM_LINKS);
    }
  }, []);

  useEffect(() => {
    void loadContent();
  }, [loadContent]);

  // Capture incoming UTM parameters (TikTok / Instagram / Telegram) & record 1 visit per session
  useEffect(() => {
    const attribution = captureUtmFromCurrentUrl();
    if (!attribution) return;
    const matched = findMatchingUtmLink(utmLinks, attribution);
    if (!matched || hasRecordedSessionVisit(matched.id)) return;
    markSessionVisitRecorded(matched.id);
    setUtmLinks((prev) =>
      prev.map((item) =>
        item.id === matched.id ? { ...item, visits: (item.visits || 0) + 1 } : item
      )
    );
    void trackUtmVisit(matched.id, isFirestoreSeeded);
  }, [utmLinks, isFirestoreSeeded]);

  const navigateToAdmin = useCallback(() => {
    try {
      window.history.pushState({}, '', '/admin');
    } catch {
      window.location.hash = '#/admin';
    }
    setRouteAdmin(true);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const exitAdmin = useCallback(() => {
    try {
      window.history.pushState({}, '', '/');
    } catch {
      window.location.hash = '';
    }
    setRouteAdmin(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectCategoryNav = useCallback(
    (category: FilterCategory) => {
      setActiveCategory(category);
      scrollToSection('catalog');
    },
    [scrollToSection]
  );

  const handleAffiliateClick = useCallback(
    (product: Product) => {
      setProducts((prev) =>
        prev.map((item) =>
          item.id === product.id ? { ...item, clicks: (item.clicks || 0) + 1 } : item
        )
      );
      void trackProductClick(product.id, isFirestoreSeeded).catch(() => {
        // Non-blocking analytics failure should never interrupt affiliate navigation
      });

      const attribution = getActiveUtmAttribution();
      const matchedUtm = findMatchingUtmLink(utmLinks, attribution);
      if (matchedUtm) {
        setUtmLinks((prev) =>
          prev.map((item) =>
            item.id === matchedUtm.id
              ? { ...item, affiliateClicks: (item.affiliateClicks || 0) + 1 }
              : item
          )
        );
        void trackUtmAffiliateClick(matchedUtm.id, isFirestoreSeeded);
      }
    },
    [isFirestoreSeeded, utmLinks]
  );

  const handlePromoCopy = useCallback(
    (promo: PromoCode) => {
      setPromoCodes((prev) =>
        prev.map((item) =>
          item.id === promo.id ? { ...item, copies: (item.copies || 0) + 1 } : item
        )
      );
      void trackPromoCopy(promo.id, isFirestoreSeeded);
    },
    [isFirestoreSeeded]
  );

  const handleToggleFavorite = useCallback((productId: string) => {
    setFavoriteIds((prev) => {
      const next = prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
      writeStoredIdList(BAG_STORAGE_KEY, next);
      return next;
    });
  }, []);

  const handleToggleLikeArticle = useCallback((articleId: string) => {
    setLikedArticleIds((prev) => {
      const next = prev.includes(articleId)
        ? prev.filter((id) => id !== articleId)
        : [...prev, articleId];
      writeStoredIdList(LIKED_ARTICLES_KEY, next);
      return next;
    });
  }, []);

  const handleToggleBookmarkArticle = useCallback((articleId: string) => {
    setBookmarkedArticleIds((prev) => {
      const next = prev.includes(articleId)
        ? prev.filter((id) => id !== articleId)
        : [...prev, articleId];
      writeStoredIdList(BOOKMARKED_ARTICLES_KEY, next);
      return next;
    });
  }, []);

  const articleLikeOffsets = useMemo(() => {
    const offsets: Record<string, number> = {};
    likedArticleIds.forEach((id) => {
      offsets[id] = 1;
    });
    return offsets;
  }, [likedArticleIds]);

  const savedProducts = useMemo(
    () =>
      favoriteIds
        .map((id) => products.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p)),
    [favoriteIds, products]
  );

  // Filter articles by search query when active
  const visibleArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return articles;
    return articles.filter((a) =>
      [a.title[lang], a.excerpt[lang], a.content[lang]].join(' ').toLowerCase().includes(q)
    );
  }, [articles, searchQuery, lang]);

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        {routeAdmin ? (
          <AdminPanel
            lang={lang}
            onChangeLang={handleChangeLang}
            user={user}
            authReady={authReady}
            articles={articles}
            products={products}
            videos={videos}
            dupes={dupes}
            promoCodes={promoCodes}
            utmLinks={utmLinks}
            settings={settings}
            isFirestoreSeeded={isFirestoreSeeded}
            onRefreshData={() => loadContent(true)}
            onExitAdmin={exitAdmin}
          />
        ) : (
          <div className="min-h-screen bg-[#DFCEF7] text-[#391D59] flex flex-col">
            <WinterSnowfallOverlay enabled={settings.winterTheme !== false} />
            <Header
              lang={lang}
              onChangeLang={handleChangeLang}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onSelectCategoryNav={handleSelectCategoryNav}
              onNavigateSection={scrollToSection}
              onOpenAdmin={navigateToAdmin}
              onOpenBag={() => setBagOpen(true)}
              bagCount={savedProducts.length}
              settings={settings}
            />

            <main className="flex-1">
              <Hero
                lang={lang}
                winterTheme={settings.winterTheme !== false}
                onReadReviews={() => scrollToSection('reviews')}
                onStartQuiz={() =>
                  scrollToSection(settings.showQuiz !== false ? 'quiz' : 'catalog')
                }
              />

              {/* TOP SECTION: Fresh Editorial Beauty Reviews with Reactions & Bookmarks */}
              <ReviewsSection
                lang={lang}
                winterTheme={settings.winterTheme !== false}
                articles={visibleArticles}
                likedArticleIds={likedArticleIds}
                bookmarkedArticleIds={bookmarkedArticleIds}
                articleLikeOffsets={articleLikeOffsets}
                onToggleLikeArticle={handleToggleLikeArticle}
                onToggleBookmarkArticle={handleToggleBookmarkArticle}
                onSelectArticle={setSelectedArticle}
              />

              {/* INTERACTIVE 30-SECOND BEAUTY CARE QUIZ */}
              {settings.showQuiz !== false && (
                <CareQuizSection
                  lang={lang}
                  products={products}
                  articles={articles}
                  favoriteIds={favoriteIds}
                  onToggleFavorite={handleToggleFavorite}
                  onOpenProduct={setSelectedProduct}
                  onOpenArticle={setSelectedArticle}
                  onAffiliateClick={handleAffiliateClick}
                />
              )}

              {/* EXPERT MORNING & EVENING ROUTINE GUIDE */}
              {settings.showRoutine !== false && (
                <RoutineGuideSection
                  lang={lang}
                  products={products}
                  onOpenProduct={setSelectedProduct}
                />
              )}

              {/* CURATED PRODUCT CATALOG WITH ROUNDED 3D FLIP CARDS & COSMETIC BAG */}
              <CatalogSection
                lang={lang}
                winterTheme={settings.winterTheme !== false}
                products={products}
                activeCategory={activeCategory}
                onChangeCategory={setActiveCategory}
                searchQuery={searchQuery}
                onClearSearch={() => setSearchQuery('')}
                favoriteIds={favoriteIds}
                onToggleFavorite={handleToggleFavorite}
                onOpenProduct={setSelectedProduct}
                onAffiliateClick={handleAffiliateClick}
              />

              {/* LUXE VS BUDGET DUPE COMPARISONS */}
              {settings.showDupes !== false && (
                <LuxeVsBudgetSection
                  lang={lang}
                  dupes={dupes}
                  products={products}
                  favoriteIds={favoriteIds}
                  onToggleFavorite={handleToggleFavorite}
                  onOpenProduct={setSelectedProduct}
                  onAffiliateClick={handleAffiliateClick}
                />
              )}

              {/* VERTICAL VIDEO REELS & TEXTURE SWATCHES (INSTAGRAM / TIKTOK / YOUTUBE) */}
              {settings.showVideos !== false && (
                <VideoReelsSection
                  lang={lang}
                  videos={videos}
                  products={products}
                  onOpenProduct={setSelectedProduct}
                  onAffiliateClick={handleAffiliateClick}
                />
              )}

              {/* ABOUT MANIFESTO, SOCIAL CHANNELS & TRANSPARENT FOOTER */}
              <AboutSocialFooter
                lang={lang}
                settings={settings}
                onSelectCategoryNav={handleSelectCategoryNav}
                onNavigateSection={scrollToSection}
                onOpenAdmin={navigateToAdmin}
              />
            </main>

            {/* Full Editorial Article Reader with Auto-Linked Products & Reactions */}
            <ArticleModal
              article={selectedArticle}
              allProducts={products}
              lang={lang}
              isLiked={selectedArticle ? likedArticleIds.includes(selectedArticle.id) : false}
              isBookmarked={
                selectedArticle ? bookmarkedArticleIds.includes(selectedArticle.id) : false
              }
              likeCount={
                selectedArticle
                  ? baseLikesFor(selectedArticle.id) + (articleLikeOffsets[selectedArticle.id] || 0)
                  : 0
              }
              onToggleLike={() => {
                if (selectedArticle) handleToggleLikeArticle(selectedArticle.id);
              }}
              onToggleBookmark={() => {
                if (selectedArticle) handleToggleBookmarkArticle(selectedArticle.id);
              }}
              onClose={() => setSelectedArticle(null)}
              onOpenProduct={(product) => {
                setSelectedProduct(product);
              }}
              onAffiliateClick={handleAffiliateClick}
            />

            {/* Full Product Detail Modal with Cosmetic Bag Toggle & Partner Promo Code */}
            <ProductModal
              product={selectedProduct}
              lang={lang}
              promoCodes={promoCodes}
              onPromoCopy={handlePromoCopy}
              isFavorite={selectedProduct ? favoriteIds.includes(selectedProduct.id) : false}
              onToggleFavorite={handleToggleFavorite}
              onClose={() => setSelectedProduct(null)}
              onAffiliateClick={handleAffiliateClick}
            />

            {/* Slide-Over Cosmetic Bag Favorites Drawer */}
            <CosmeticBagDrawer
              open={bagOpen}
              lang={lang}
              savedProducts={savedProducts}
              onClose={() => setBagOpen(false)}
              onRemove={handleToggleFavorite}
              onOpenProduct={setSelectedProduct}
              onAffiliateClick={handleAffiliateClick}
              onBrowseCatalog={() => scrollToSection('catalog')}
            />
          </div>
        )}
      </MotionConfig>
    </ErrorBoundary>
  );
}
