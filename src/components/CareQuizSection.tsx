import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  Heart,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { Article, Category, Lang, Product } from '../types';
import { formatPrice, TRANSLATIONS } from '../data/translations';
import { ResilientImage } from './ResilientImage';

interface CareQuizSectionProps {
  lang: Lang;
  products: Product[];
  articles: Article[];
  favoriteIds: string[];
  onToggleFavorite: (productId: string) => void;
  onOpenProduct: (product: Product) => void;
  onOpenArticle: (article: Article) => void;
  onAffiliateClick: (product: Product) => void;
}

type GoalKey = 'hydration' | 'barrier' | 'glow';
type TextureKey = 'light' | 'rich' | 'sos';

export const CareQuizSection: React.FC<CareQuizSectionProps> = ({
  lang,
  products,
  articles,
  favoriteIds,
  onToggleFavorite,
  onOpenProduct,
  onOpenArticle,
  onAffiliateClick,
}) => {
  const t = TRANSLATIONS[lang];
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [zone, setZone] = useState<Category | null>(null);
  const [goal, setGoal] = useState<GoalKey | null>(null);
  const [texture, setTexture] = useState<TextureKey | null>(null);

  const handleSelectZone = (val: Category) => {
    setZone(val);
    setStep(2);
  };

  const handleSelectGoal = (val: GoalKey) => {
    setGoal(val);
    setStep(3);
  };

  const handleSelectTexture = (val: TextureKey) => {
    setTexture(val);
    setStep(4);
  };

  const handleRestart = () => {
    setZone(null);
    setGoal(null);
    setTexture(null);
    setStep(1);
  };

  const { matchedProducts, matchedArticle } = useMemo(() => {
    if (step !== 4 || !zone) {
      return { matchedProducts: [] as Product[], matchedArticle: null as Article | null };
    }

    const scoreProduct = (p: Product): number => {
      let score = 0;
      if (p.category === zone) score += 10;
      const haystack = `${p.id} ${p.brand} ${p.name.ua} ${p.shortDesc.ua} ${p.ingredients}`.toLowerCase();

      if (goal === 'hydration' && /snail|cerave|hyaluron|lip|moisture|муцин|керамід/.test(haystack)) {
        score += 5;
      }
      if (goal === 'barrier' && /cicaplast|cerave|lipikar|panthenol|бальзам|бар’єр/.test(haystack)) {
        score += 5;
      }
      if (goal === 'glow' && /spf|sun|snail|gloss|hair|oil|rice|блиск|сяйв/.test(haystack)) {
        score += 5;
      }

      if (texture === 'light' && /essence|gel|cleanser|spf|sun|есенц|гель/.test(haystack)) {
        score += 3;
      }
      if (texture === 'rich' && /cream|mask|baume|oil|крем|маск|олі/.test(haystack)) {
        score += 3;
      }
      if (texture === 'sos' && /cicaplast|lip|lipikar|snail|sos|бальзам/.test(haystack)) {
        score += 3;
      }
      return score;
    };

    const sortedProducts = [...products].sort((a, b) => scoreProduct(b) - scoreProduct(a));
    const topProducts = sortedProducts.slice(0, 3);

    const bestArticle =
      articles.find((a) => {
        if (zone === 'hair') return a.category === 'hair';
        if (goal === 'glow' && a.id.includes('cosrx')) return true;
        if (goal === 'barrier' || goal === 'hydration') return a.id.includes('winter');
        return a.category === zone;
      }) ||
      articles.find((a) => a.category === zone) ||
      articles[0] ||
      null;

    return { matchedProducts: topProducts, matchedArticle: bestArticle };
  }, [step, zone, goal, texture, products, articles]);

  const progressPct = step === 4 ? 100 : Math.round(((step - 1) / 3) * 100 + 18);

  return (
    <section id="quiz" className="py-18 lg:py-24 bg-[#D3BAF3] border-t border-[#BF9EE8]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <p className="text-xs tracking-[0.2em] uppercase text-[#5B2D96] font-extrabold mb-2.5">
            {t.quiz.eyebrow}
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#391D59] leading-[1.12]">
            {t.quiz.title}
          </h2>
          <p className="mt-3.5 text-sm sm:text-[15px] text-[#4F3173] font-medium leading-relaxed">
            {t.quiz.subtitle}
          </p>
        </motion.div>

        <div className="bg-[#F5EEFE] border border-[#C2A3EB] rounded-[2rem] p-6 sm:p-10 shadow-[0_20px_54px_rgba(88,45,140,0.16)]">
          {/* Progress Bar */}
          <div className="flex items-center justify-between gap-4 mb-6">
            <span className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#743FB8] tabular-nums">
              {step === 4 ? t.quiz.resultTitle : t.quiz.stepOf(step, 3)}
            </span>

            {step > 1 && step < 4 && (
              <button
                type="button"
                onClick={() => setStep((prev) => (prev > 1 ? ((prev - 1) as 1 | 2 | 3) : 1))}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B2D96] hover:text-[#391D59] cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{t.quiz.backBtn}</span>
              </button>
            )}

            {step === 4 && (
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#E6D5FA] text-xs font-bold text-[#5B2D96] hover:bg-[#D9C0F6] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.quiz.restartBtn}</span>
              </button>
            )}
          </div>

          <div className="h-2 w-full rounded-full bg-[#E2D0F8] overflow-hidden mb-8">
            <motion.div
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="h-full rounded-full bg-gradient-to-r from-[#9E70DB] to-[#743FB8]"
            />
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.28 }}
              >
                <h3 className="font-sans text-xl sm:text-2xl font-bold text-[#391D59] mb-6">
                  {t.quiz.step1Q}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {t.quiz.zoneOptions.map((opt) => (
                    <motion.button
                      key={opt.id}
                      type="button"
                      whileHover={{ y: -4, scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => handleSelectZone(opt.id)}
                      className="text-left p-6 rounded-3xl bg-[#E9DCFA] hover:bg-[#DEC9F7] border border-[#C7ABEC] hover:border-[#9E73D8] transition-colors cursor-pointer"
                    >
                      <p className="font-sans text-lg font-extrabold text-[#391D59]">{opt.label}</p>
                      <p className="mt-2 text-xs sm:text-[13.5px] leading-relaxed text-[#5B3D80]">
                        {opt.hint}
                      </p>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step-2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.28 }}
              >
                <h3 className="font-sans text-xl sm:text-2xl font-bold text-[#391D59] mb-6">
                  {t.quiz.step2Q}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {t.quiz.goalOptions.map((opt) => (
                    <motion.button
                      key={opt.id}
                      type="button"
                      whileHover={{ y: -4, scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => handleSelectGoal(opt.id)}
                      className="text-left p-6 rounded-3xl bg-[#E9DCFA] hover:bg-[#DEC9F7] border border-[#C7ABEC] hover:border-[#9E73D8] transition-colors cursor-pointer"
                    >
                      <p className="font-sans text-lg font-extrabold text-[#391D59]">{opt.label}</p>
                      <p className="mt-2 text-xs sm:text-[13.5px] leading-relaxed text-[#5B3D80]">
                        {opt.hint}
                      </p>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step-3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.28 }}
              >
                <h3 className="font-sans text-xl sm:text-2xl font-bold text-[#391D59] mb-6">
                  {t.quiz.step3Q}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {t.quiz.textureOptions.map((opt) => (
                    <motion.button
                      key={opt.id}
                      type="button"
                      whileHover={{ y: -4, scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => handleSelectTexture(opt.id)}
                      className="text-left p-6 rounded-3xl bg-[#E9DCFA] hover:bg-[#DEC9F7] border border-[#C7ABEC] hover:border-[#9E73D8] transition-colors cursor-pointer"
                    >
                      <p className="font-sans text-lg font-extrabold text-[#391D59]">{opt.label}</p>
                      <p className="mt-2 text-xs sm:text-[13.5px] leading-relaxed text-[#5B3D80]">
                        {opt.hint}
                      </p>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step-4"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-7"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-[#4F3173]">
                  <Sparkles className="w-4 h-4 text-[#743FB8] shrink-0" />
                  <span>{t.quiz.resultSubtitle}</span>
                </div>

                {/* Matched Products */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {matchedProducts.map((product) => {
                    const isFav = favoriteIds.includes(product.id);
                    return (
                      <div
                        key={product.id}
                        className="group rounded-3xl bg-[#E9DCFA] border border-[#C7ABEC] p-4 flex flex-col justify-between"
                      >
                        <div>
                          <div className="photo-sheen relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#D9C4F6] mb-3.5">
                            <ResilientImage
                              src={product.imageUrl}
                              alt={product.name[lang]}
                              className="w-full h-full object-cover cursor-pointer transition-transform duration-700 group-hover:scale-107 group-hover:rotate-[0.8deg]"
                            />
                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.85 }}
                              onClick={() => onToggleFavorite(product.id)}
                              aria-label={isFav ? t.bag.savedTooltip : t.bag.saveTooltip}
                              className={`absolute top-2.5 right-2.5 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-sm border transition-colors cursor-pointer ${
                                isFav
                                  ? 'bg-[#743FB8] border-[#743FB8] text-white'
                                  : 'bg-[#F5EEFE]/92 border-[#C7ABEC] text-[#743FB8] hover:bg-white'
                              }`}
                            >
                              <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                            </motion.button>
                          </div>

                          <p className="text-[11px] uppercase tracking-[0.14em] font-extrabold text-[#743FB8]">
                            {product.brand}
                          </p>
                          <h4
                            onClick={() => onOpenProduct(product)}
                            className="font-sans text-base font-bold text-[#391D59] leading-snug mt-1 cursor-pointer hover:text-[#743FB8] line-clamp-2"
                          >
                            {product.name[lang]}
                          </h4>
                          <p className="text-sm font-extrabold text-[#391D59] tabular-nums mt-2">
                            ≈ {formatPrice(product.priceUAH, product.pricePLN, lang)}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center gap-2">
                          <motion.a
                            whileHover={{ y: -1, scale: 1.02 }}
                            whileTap={{ scale: 0.97 }}
                            href={product.affiliateUrl}
                            target="_blank"
                            rel="noopener noreferrer sponsored"
                            onClick={() => onAffiliateClick(product)}
                            className="btn-shimmer flex-1 py-2.5 px-3.5 rounded-full bg-[#743FB8] text-[#FAF7FE] hover:bg-[#5B2D96] text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                          >
                            <span className="truncate">{t.product.buyAt(product.storeName)}</span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                          </motion.a>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Matched Editorial Article (Title in Kurale) */}
                {matchedArticle && (
                  <div
                    onClick={() => onOpenArticle(matchedArticle)}
                    className="group cursor-pointer rounded-3xl bg-[#E3D1FA] hover:bg-[#D7C0F5] border border-[#BF9EE8] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="photo-sheen w-20 h-16 rounded-2xl overflow-hidden shrink-0 bg-[#CCAFF0]">
                        <ResilientImage
                          src={matchedArticle.coverImage}
                          alt={matchedArticle.title[lang]}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] uppercase tracking-[0.15em] font-extrabold text-[#743FB8]">
                          {t.quiz.recommendedArticleLabel}
                        </p>
                        <h4 className="font-serif text-xl text-[#391D59] group-hover:text-[#743FB8] transition-colors truncate mt-0.5">
                          {matchedArticle.title[lang]}
                        </h4>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F5EEFE] text-xs font-bold text-[#5B2D96] whitespace-nowrap self-start sm:self-center">
                      <span>{t.article.readArticle}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
