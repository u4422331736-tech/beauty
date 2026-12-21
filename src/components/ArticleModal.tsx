import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Bookmark, Check, ExternalLink, Heart, Minus, Sparkles, X } from 'lucide-react';
import { Article, Lang, Product } from '../types';
import { formatPrice, TRANSLATIONS } from '../data/translations';
import { ResilientImage } from './ResilientImage';

interface ArticleModalProps {
  article: Article | null;
  allProducts: Product[];
  lang: Lang;
  isLiked: boolean;
  isBookmarked: boolean;
  likeCount: number;
  onToggleLike: () => void;
  onToggleBookmark: () => void;
  onClose: () => void;
  onOpenProduct: (product: Product) => void;
  onAffiliateClick: (product: Product) => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({
  article,
  allProducts,
  lang,
  isLiked,
  isBookmarked,
  likeCount,
  onToggleLike,
  onToggleBookmark,
  onClose,
  onOpenProduct,
  onAffiliateClick,
}) => {
  const t = TRANSLATIONS[lang];
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [readProgress, setReadProgress] = useState(0);

  useEffect(() => {
    if (!article) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    setReadProgress(0);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [article, onClose]);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 0) {
      setReadProgress(1);
      return;
    }
    setReadProgress(Math.min(1, Math.max(0, el.scrollTop / maxScroll)));
  };

  const linkedProducts = article
    ? article.linkedProductIds
        .map((id) => allProducts.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p))
    : [];

  const paragraphs = article
    ? article.content[lang]
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean)
    : [];

  const prosList = article
    ? article.pros[lang]
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
    : [];

  const consList = article
    ? article.cons[lang]
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
    : [];

  return (
    <AnimatePresence>
      {article && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-[#2C1844]/50 backdrop-blur-sm flex items-center justify-center sm:p-4 lg:p-8"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={article.title[lang]}
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl h-full sm:h-[92vh] sm:rounded-[2rem] bg-[#F5EEFE] border border-[#C2A3EB] flex flex-col overflow-hidden shadow-2xl"
          >
            {/* Top Sticky Reading Bar */}
            <div className="shrink-0 bg-[#F5EEFE]/95 backdrop-blur-md border-b border-[#E5D6F7]">
              <div className="h-[3px] w-full bg-[#EAE0F7]">
                <div
                  className="h-full bg-gradient-to-r from-[#A581D4] to-[#743FB8] transition-transform duration-150 origin-left"
                  style={{ transform: `scaleX(${readProgress})` }}
                />
              </div>
              <div className="px-5 sm:px-8 h-15 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#4F3173] hover:text-[#743FB8] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{t.article.backToJournal}</span>
                </button>
                <span className="hidden md:inline text-xs tracking-[0.16em] uppercase text-[#7C6498] font-semibold">
                  {t.article.editorialNote}
                </span>
                <div className="flex items-center gap-2">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    onClick={onToggleLike}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                      isLiked
                        ? 'bg-[#743FB8] border-[#743FB8] text-white'
                        : 'bg-[#E6D5FA] border-[#C2A3EB] text-[#5B2D96] hover:bg-[#E4D3F7]'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-current' : ''}`} />
                    <span className="hidden sm:inline">{t.article.usefulBtn}</span>
                    <span className="tabular-nums">{likeCount}</span>
                  </motion.button>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    onClick={onToggleBookmark}
                    aria-label={isBookmarked ? t.article.savedArticle : t.article.saveArticle}
                    title={isBookmarked ? t.article.savedArticle : t.article.saveArticle}
                    className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                      isBookmarked
                        ? 'bg-[#743FB8] border-[#743FB8] text-white'
                        : 'bg-[#E6D5FA] border-[#C2A3EB] text-[#5B2D96] hover:bg-[#E4D3F7]'
                    }`}
                  >
                    <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                  </motion.button>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label={t.product.close}
                    className="w-9 h-9 flex items-center justify-center text-[#4F3173] hover:text-[#391D59] bg-[#E6D5FA] hover:bg-[#E4D3F7] rounded-full transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Scrollable Article Content */}
            <div
              ref={scrollContainerRef}
              onScroll={handleScroll}
              className="flex-1 overflow-y-auto px-5 sm:px-10 lg:px-14 py-8 sm:py-12"
            >
              {/* Header */}
              <div className="max-w-2xl mx-auto text-center">
                <div className="flex items-center justify-center gap-2 text-xs text-[#7C6498] mb-5">
                  <span className="uppercase tracking-[0.16em] text-[#743FB8] font-bold">
                    {t.categories[article.category]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{article.publishedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{t.article.readMin(article.readTime)}</span>
                </div>

                <h1 className="font-serif text-3xl sm:text-5xl leading-[1.16] text-[#391D59]">
                  {article.title[lang]}
                </h1>

                <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#4F3173]">
                  {article.excerpt[lang]}
                </p>
              </div>

              {/* Cover Photo */}
              <div className="mt-9 aspect-[16/10] max-w-3xl mx-auto rounded-3xl overflow-hidden bg-[#E7D8F8] border border-[#C2A3EB]">
                <ResilientImage
                  src={article.coverImage}
                  alt={article.title[lang]}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Long-form Editorial Prose */}
              <div className="mt-10 max-w-2xl mx-auto space-y-6 text-[15.5px] leading-[1.85] text-[#4F356B]">
                {paragraphs.map((para, idx) => (
                  <p key={idx} className={idx === 0 ? 'editorial-dropcap' : ''}>
                    {para}
                  </p>
                ))}
              </div>

              {/* Editor Tip Highlight */}
              {article.editorTip[lang] && (
                <div className="mt-10 max-w-2xl mx-auto rounded-3xl bg-[#E6D5FA] border border-[#D8C4F0] p-6 sm:p-8">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#5B2D96] font-bold mb-3">
                    <Sparkles className="w-4 h-4" />
                    <span>{t.article.editorTipTitle}</span>
                  </div>
                  <p className="font-sans text-base sm:text-lg leading-relaxed text-[#391D59] font-semibold">
                    «{article.editorTip[lang]}»
                  </p>
                </div>
              )}

              {/* Honest Pros & Cons Ledger */}
              {(prosList.length > 0 || consList.length > 0) && (
                <div className="mt-10 max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {prosList.length > 0 && (
                    <div className="rounded-3xl bg-[#F3ECFC] border border-[#C2A3EB] p-6">
                      <h3 className="font-sans text-lg font-extrabold text-[#391D59] mb-4 pb-3 border-b border-[#E3D4F5]">
                        {t.article.prosTitle}
                      </h3>
                      <ul className="space-y-3 text-sm leading-relaxed text-[#4F3173]">
                        {prosList.map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <Check className="w-4 h-4 text-[#743FB8] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {consList.length > 0 && (
                    <div className="rounded-3xl bg-[#F3ECFC] border border-[#C2A3EB] p-6">
                      <h3 className="font-sans text-lg font-extrabold text-[#391D59] mb-4 pb-3 border-b border-[#E3D4F5]">
                        {t.article.consTitle}
                      </h3>
                      <ul className="space-y-3 text-sm leading-relaxed text-[#4F3173]">
                        {consList.map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <Minus className="w-4 h-4 text-[#9B7BC0] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* Reaction Strip */}
              <div className="mt-10 max-w-2xl mx-auto flex flex-wrap items-center justify-center gap-3 pt-6 border-t border-[#E5D6F7]">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={onToggleLike}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                    isLiked
                      ? 'bg-[#743FB8] border-[#743FB8] text-white'
                      : 'bg-[#E6D5FA] border-[#C2A3EB] text-[#5B2D96] hover:bg-[#E4D3F7]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                  <span>{t.article.usefulBtn}</span>
                  <span className="tabular-nums opacity-90">{likeCount}</span>
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={onToggleBookmark}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                    isBookmarked
                      ? 'bg-[#743FB8] border-[#743FB8] text-white'
                      : 'bg-[#E6D5FA] border-[#C2A3EB] text-[#5B2D96] hover:bg-[#E4D3F7]'
                  }`}
                >
                  <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                  <span>{isBookmarked ? t.article.savedArticle : t.article.saveArticle}</span>
                </motion.button>
              </div>

              {/* Automatically Linked Products from This Review */}
              {linkedProducts.length > 0 && (
                <div className="mt-12 pt-10 border-t border-[#E5D6F7] max-w-3xl mx-auto">
                  <div className="mb-7">
                    <h2 className="font-serif text-3xl sm:text-4xl text-[#391D59]">
                      {t.article.mentionedProductsTitle}
                    </h2>
                    <p className="text-sm text-[#6C5489] mt-1.5">
                      {t.article.mentionedProductsSubtitle}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {linkedProducts.map((product) => (
                      <div
                        key={product.id}
                        className="rounded-3xl bg-[#F3ECFC] border border-[#DECFF2] hover:border-[#B696DE] transition-colors flex flex-col justify-between overflow-hidden group"
                      >
                        <div className="flex gap-4 p-4">
                          <div className="w-24 h-24 rounded-2xl shrink-0 overflow-hidden bg-[#E7D8F8]">
                            <ResilientImage
                              src={product.imageUrl}
                              alt={product.name[lang]}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-106"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[11px] uppercase tracking-[0.14em] text-[#7C52B0] font-bold">
                              {product.brand}
                            </p>
                            <h3 className="font-sans text-base font-bold leading-snug text-[#391D59] mt-0.5 line-clamp-2">
                              {product.name[lang]}
                            </h3>
                            <p className="text-sm font-semibold text-[#472B66] tabular-nums mt-2">
                              ≈ {formatPrice(product.priceUAH, product.pricePLN, lang)}
                            </p>
                          </div>
                        </div>

                        <div className="px-4 pb-4 pt-1 flex items-center gap-2.5">
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.96 }}
                            onClick={() => onOpenProduct(product)}
                            className="flex-1 py-2.5 px-3.5 rounded-full text-xs font-semibold border border-[#D4BEF0] bg-[#F9F5FE] text-[#633D94] hover:bg-[#EAE0F7] transition-colors cursor-pointer whitespace-nowrap"
                          >
                            {t.product.detailsBtn}
                          </motion.button>
                          <motion.a
                            whileHover={{ y: -1, scale: 1.02 }}
                            whileTap={{ scale: 0.96 }}
                            href={product.affiliateUrl}
                            target="_blank"
                            rel="noopener noreferrer sponsored"
                            onClick={() => onAffiliateClick(product)}
                            className="btn-shimmer flex-1 py-2.5 px-3.5 rounded-full text-xs font-semibold bg-[#7C52B0] text-[#FBF9FE] hover:bg-[#633D94] transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
                          >
                            <span className="truncate">{t.product.buyAt(product.storeName)}</span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                          </motion.a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
