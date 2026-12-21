import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Heart, Scale, Sparkles } from 'lucide-react';
import { DupeComparison, Lang, Product } from '../types';
import { formatPrice, TRANSLATIONS } from '../data/translations';
import { ResilientImage } from './ResilientImage';

interface LuxeVsBudgetSectionProps {
  lang: Lang;
  dupes: DupeComparison[];
  products: Product[];
  favoriteIds: string[];
  onToggleFavorite: (productId: string) => void;
  onOpenProduct: (product: Product) => void;
  onAffiliateClick: (product: Product) => void;
}

export const LuxeVsBudgetSection: React.FC<LuxeVsBudgetSectionProps> = ({
  lang,
  dupes,
  products,
  favoriteIds,
  onToggleFavorite,
  onOpenProduct,
  onAffiliateClick,
}) => {
  const t = TRANSLATIONS[lang];

  const resolvedDupes = dupes
    .map((dupe) => ({
      dupe,
      budgetProduct: products.find((p) => p.id === dupe.budgetProductId),
    }))
    .filter((entry): entry is { dupe: DupeComparison; budgetProduct: Product } =>
      Boolean(entry.budgetProduct)
    );

  if (resolvedDupes.length === 0) return null;

  return (
    <section
      id="dupes"
      className="py-20 lg:py-26 bg-[#DFCEF7] border-t border-[#C2A3EB]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-12"
        >
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#5B2D96] mb-3">
            <Scale className="w-3.5 h-3.5" />
            <span>{t.dupes.eyebrow}</span>
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#391D59] leading-[1.08]">
            {t.dupes.title}
          </h2>
          <p className="mt-4 text-base text-[#4F3173] leading-relaxed">
            {t.dupes.subtitle}
          </p>
        </motion.div>

        {/* Dupe Comparison Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {resolvedDupes.map(({ dupe, budgetProduct }, idx) => {
            const luxePrice = lang === 'pl' ? dupe.luxePricePLN : dupe.luxePriceUAH;
            const budgetPrice =
              lang === 'pl' ? budgetProduct.pricePLN : budgetProduct.priceUAH;
            const savingsPct =
              luxePrice > 0 && budgetPrice < luxePrice
                ? Math.round(((luxePrice - budgetPrice) / luxePrice) * 100)
                : 0;
            const isFav = favoriteIds.includes(budgetProduct.id);

            return (
              <motion.article
                key={dupe.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -5 }}
                className="group bg-[#F5EEFE] rounded-[2rem] border border-[#C2A3EB] p-6 sm:p-7 flex flex-col justify-between shadow-[0_14px_34px_rgba(74,34,122,0.12)] hover:shadow-[0_22px_48px_rgba(74,34,122,0.2)] transition-shadow duration-300"
              >
                <div>
                  {/* Top Meta Row */}
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#DCC7F5]">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#6D4C94]">
                      {t.categories[dupe.category]}
                    </span>
                    {savingsPct > 0 && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#743FB8] text-[#FBF8FF] text-[11px] font-bold tracking-wide shadow-sm">
                        <Sparkles className="w-3 h-3" />
                        <span>{t.dupes.savingsBadge(savingsPct)}</span>
                      </span>
                    )}
                  </div>

                  {/* LUXE Block */}
                  <div className="mt-4 rounded-2xl bg-[#E8D8FB]/75 border border-[#CCAEEB] px-4 py-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#6D4C94]">
                        {t.dupes.luxeTag}
                      </span>
                      <span className="text-sm font-bold text-[#6D4C94] line-through decoration-[#8E6AB8] tabular-nums">
                        {formatPrice(dupe.luxePriceUAH, dupe.luxePricePLN, lang)}
                      </span>
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5B2D96] mt-1.5">
                      {dupe.luxeBrand}
                    </p>
                    <p className="text-sm font-bold text-[#391D59] leading-snug mt-0.5">
                      {dupe.luxeName[lang]}
                    </p>
                  </div>

                  {/* VS Divider */}
                  <div className="relative flex items-center justify-center my-2.5">
                    <span className="h-[1px] flex-1 bg-[#D2B9F2]" />
                    <span className="mx-3 w-8 h-8 rounded-full bg-[#743FB8] text-[#FBF8FF] text-[11px] font-extrabold tracking-wider flex items-center justify-center shadow-sm">
                      VS
                    </span>
                    <span className="h-[1px] flex-1 bg-[#D2B9F2]" />
                  </div>

                  {/* BUDGET DUPE Block */}
                  <div className="rounded-2xl bg-[#FBF8FF] border border-[#B994E8] p-3.5 shadow-[0_6px_18px_rgba(116,63,184,0.08)]">
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#743FB8]">
                        {t.dupes.budgetTag}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(budgetProduct.id)}
                        aria-label={isFav ? t.bag.savedTooltip : t.bag.saveTooltip}
                        title={isFav ? t.bag.savedTooltip : t.bag.saveTooltip}
                        className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                          isFav
                            ? 'bg-[#743FB8] border-[#743FB8] text-white'
                            : 'bg-[#F5EEFE] border-[#CBB0EE] text-[#5B2D96] hover:bg-[#E7D4FA]'
                        }`}
                      >
                        <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    <div className="flex items-center gap-3.5">
                      <button
                        type="button"
                        onClick={() => onOpenProduct(budgetProduct)}
                        className="photo-sheen relative w-20 h-20 rounded-2xl overflow-hidden bg-[#E5D3F8] shrink-0 cursor-pointer border border-[#D4BEF0]"
                      >
                        <ResilientImage
                          src={budgetProduct.imageUrl}
                          alt={budgetProduct.name[lang]}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      </button>

                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#6D4C94]">
                          {budgetProduct.brand}
                        </p>
                        <button
                          type="button"
                          onClick={() => onOpenProduct(budgetProduct)}
                          className="text-left text-sm font-bold text-[#391D59] hover:text-[#743FB8] transition-colors line-clamp-2 leading-snug mt-0.5 cursor-pointer"
                        >
                          {budgetProduct.name[lang]}
                        </button>
                        <div className="mt-1.5 flex items-baseline gap-2">
                          <span className="text-base font-extrabold text-[#5B2D96] tabular-nums">
                            {formatPrice(budgetProduct.priceUAH, budgetProduct.pricePLN, lang)}
                          </span>
                          <span className="text-[11px] text-[#6D4C94] font-medium">
                            · {budgetProduct.storeName}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Similarity Bar */}
                  <div className="mt-5">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#4F3173] mb-1.5">
                      <span>{t.dupes.similarityLabel}</span>
                      <span className="text-[#5B2D96] font-bold tabular-nums">
                        {dupe.similarityPct}%
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-[#E3D0F9] overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${dupe.similarityPct}%` }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full rounded-full bg-gradient-to-r from-[#8E59CF] to-[#6832AD]"
                      />
                    </div>
                  </div>

                  {/* Shared Actives & Verdict */}
                  <div className="mt-4 space-y-2.5 text-xs leading-relaxed">
                    <div>
                      <span className="font-bold uppercase tracking-[0.1em] text-[10px] text-[#6D4C94] block">
                        {t.dupes.sharedActivesLabel}
                      </span>
                      <p className="text-[#4F3173] font-medium mt-0.5">{dupe.sharedActives}</p>
                    </div>
                    <div className="pt-2 border-t border-[#E3D1F8]">
                      <span className="font-bold uppercase tracking-[0.1em] text-[10px] text-[#6D4C94] block">
                        {t.dupes.verdictLabel}
                      </span>
                      <p className="text-[#391D59] mt-1 leading-relaxed">{dupe.verdict[lang]}</p>
                    </div>
                  </div>
                </div>

                {/* Action Row */}
                <div className="mt-6 pt-4 border-t border-[#DCC7F5] grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenProduct(budgetProduct)}
                    className="px-3.5 py-2.5 rounded-full border border-[#BFA0E8] bg-[#FBF8FF] text-xs font-bold text-[#391D59] hover:bg-[#E7D4FA] transition-colors cursor-pointer"
                  >
                    {t.dupes.openDupeBtn}
                  </button>
                  <motion.a
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    href={budgetProduct.affiliateUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    onClick={() => onAffiliateClick(budgetProduct)}
                    className="btn-shimmer inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-full bg-[#743FB8] text-[#FBF8FF] text-xs font-bold hover:bg-[#5B2D96] transition-colors shadow-[0_8px_18px_rgba(116,63,184,0.28)]"
                  >
                    <span className="truncate">{t.product.buyAt(budgetProduct.storeName)}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </motion.a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
