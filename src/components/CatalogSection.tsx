import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FilterCategory, Lang, Product } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { ProductCard } from './ProductCard';
import { SnowCappedText } from './WinterDecor';

interface CatalogSectionProps {
  lang: Lang;
  winterTheme?: boolean;
  products: Product[];
  activeCategory: FilterCategory;
  onChangeCategory: (cat: FilterCategory) => void;
  searchQuery: string;
  onClearSearch: () => void;
  favoriteIds: string[];
  onToggleFavorite: (productId: string) => void;
  onOpenProduct: (product: Product) => void;
  onAffiliateClick: (product: Product) => void;
}

const FILTER_OPTIONS: FilterCategory[] = ['all', 'face', 'body', 'hair'];
const INITIAL_VISIBLE_COUNT = 6;
const LOAD_MORE_STEP = 6;

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  lang,
  winterTheme = true,
  products,
  activeCategory,
  onChangeCategory,
  searchQuery,
  onClearSearch,
  favoriteIds,
  onToggleFavorite,
  onOpenProduct,
  onAffiliateClick,
}) => {
  const t = TRANSLATIONS[lang];
  const [sortBy, setSortBy] = useState<'curated' | 'popular'>('curated');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);

  // Reset pagination to 6 cards whenever category, search, or sort changes
  useEffect(() => {
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  }, [activeCategory, searchQuery, sortBy]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchesCat = activeCategory === 'all' || p.category === activeCategory;
      if (!matchesCat) return false;
      if (!normalizedQuery) return true;
      const searchable = [
        p.brand,
        p.name[lang],
        p.shortDesc[lang],
        p.ingredients,
        p.storeName,
      ]
        .join(' ')
        .toLowerCase();
      return searchable.includes(normalizedQuery);
    });

    if (sortBy === 'popular') {
      return [...list].sort((a, b) => (b.clicks || 0) - (a.clicks || 0));
    }
    return list;
  }, [products, activeCategory, searchQuery, lang, sortBy]);

  const displayedProducts = useMemo(
    () => filteredProducts.slice(0, visibleCount),
    [filteredProducts, visibleCount]
  );

  const remainingCount = Math.max(0, filteredProducts.length - displayedProducts.length);

  return (
    <section id="catalog" className="py-20 lg:py-26 bg-[#D3BAF3] border-t border-[#BF9EE8]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8"
        >
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#5B2D96] font-extrabold mb-3">
              {t.sections.catalogEyebrow}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#391D59] leading-[1.18] pt-1.5">
              <SnowCappedText
                text={t.sections.catalogTitle}
                enabled={winterTheme}
                mode="heading"
              />
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] leading-relaxed text-[#4F3173] max-w-md font-medium">
            {t.sections.catalogSubtitle}
          </p>
        </motion.div>

        {/* Rounded Category Tabs with Shared-Element layoutId Slide */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-10 border-b border-[#BF9EE8]">
          <div
            role="tablist"
            aria-label={t.sections.catalogTitle}
            className="flex flex-wrap items-center gap-1.5 bg-[#F5EEFE] p-1.5 rounded-full border border-[#C2A3EB] self-start shadow-xs"
          >
            {FILTER_OPTIONS.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onChangeCategory(cat)}
                  className={`relative px-4 sm:px-5 py-2 rounded-full text-xs sm:text-[13px] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive ? 'text-[#FAF7FE]' : 'text-[#4F3173] hover:text-[#391D59]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="catalogFilterIndicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-[#743FB8]"
                    />
                  )}
                  <span className="relative z-10">{t.filters[cat]}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between lg:justify-end gap-5 text-xs text-[#5B3D80]">
            <span className="tabular-nums font-bold">
              {t.filters.resultsCount(filteredProducts.length)}
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSortBy('curated')}
                className={`cursor-pointer transition-colors ${
                  sortBy === 'curated'
                    ? 'text-[#391D59] font-extrabold underline decoration-[#743FB8] decoration-2 underline-offset-4'
                    : 'hover:text-[#743FB8] font-semibold'
                }`}
              >
                {t.filters.sortNewest}
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => setSortBy('popular')}
                className={`cursor-pointer transition-colors ${
                  sortBy === 'popular'
                    ? 'text-[#391D59] font-extrabold underline decoration-[#743FB8] decoration-2 underline-offset-4'
                    : 'hover:text-[#743FB8] font-semibold'
                }`}
              >
                {t.filters.sortPopular}
              </button>
            </div>
          </div>
        </div>

        {/* 3D Flip Product Card Grid (6 Initially + Show More Pagination) */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center rounded-[2rem] bg-[#F5EEFE] border border-[#C2A3EB] mt-10 px-6">
            <p className="text-base text-[#4F3173] mb-4">{t.filters.emptySearch}</p>
            <button
              type="button"
              onClick={() => {
                onChangeCategory('all');
                onClearSearch();
              }}
              className="btn-shimmer px-6 py-3 rounded-full bg-[#743FB8] text-[#FAF7FE] text-xs font-bold hover:bg-[#5B2D96] transition-colors cursor-pointer"
            >
              {t.filters.resetFilters}
            </button>
          </div>
        ) : (
          <>
            <motion.div
              layout
              className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8"
            >
              <AnimatePresence mode="popLayout">
                {displayedProducts.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    lang={lang}
                    index={index}
                    isFavorite={favoriteIds.includes(product.id)}
                    onToggleFavorite={onToggleFavorite}
                    onOpenDetails={onOpenProduct}
                    onAffiliateClick={onAffiliateClick}
                  />
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Show More / Show Less Pagination Bar */}
            {filteredProducts.length > INITIAL_VISIBLE_COUNT && (
              <div className="mt-12 flex flex-col items-center gap-3">
                <p className="text-xs font-bold text-[#5B3D80] tabular-nums">
                  {t.filters.showingOf(displayedProducts.length, filteredProducts.length)}
                </p>

                {remainingCount > 0 ? (
                  <motion.button
                    type="button"
                    whileHover={{ y: -2, scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setVisibleCount((prev) => prev + LOAD_MORE_STEP)}
                    className="btn-shimmer inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#743FB8] text-[#FAF7FE] hover:bg-[#5B2D96] text-sm font-bold transition-colors shadow-[0_12px_28px_rgba(116,63,184,0.34)] cursor-pointer"
                  >
                    <span>{t.filters.showMore(remainingCount)}</span>
                    <ChevronDown className="w-4 h-4" />
                  </motion.button>
                ) : (
                  <motion.button
                    type="button"
                    whileHover={{ y: -1, scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setVisibleCount(INITIAL_VISIBLE_COUNT)}
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#F5EEFE] border border-[#C2A3EB] text-[#5B2D96] hover:bg-[#EAE0FA] text-xs font-bold transition-colors cursor-pointer"
                  >
                    <span>{t.filters.showLess}</span>
                    <ChevronUp className="w-4 h-4" />
                  </motion.button>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};
