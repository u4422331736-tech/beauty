import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Bookmark, Heart } from 'lucide-react';
import { Article, Lang } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { ResilientImage } from './ResilientImage';
import { SnowCappedText } from './WinterDecor';

interface ReviewsSectionProps {
  lang: Lang;
  winterTheme?: boolean;
  articles: Article[];
  likedArticleIds: string[];
  bookmarkedArticleIds: string[];
  articleLikeOffsets: Record<string, number>;
  onToggleLikeArticle: (articleId: string) => void;
  onToggleBookmarkArticle: (articleId: string) => void;
  onSelectArticle: (article: Article) => void;
}

function formatEditorialDate(isoDate: string, lang: Lang): string {
  if (!isoDate) return '';
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  const locale = lang === 'pl' ? 'pl-PL' : lang === 'ru' ? 'ru-RU' : 'uk-UA';
  return parsed.toLocaleDateString(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function baseLikesFor(id: string): number {
  let hash = 18;
  for (let i = 0; i < id.length; i += 1) {
    hash = (hash + id.charCodeAt(i)) % 47;
  }
  return 24 + hash;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({
  lang,
  winterTheme = true,
  articles,
  likedArticleIds,
  bookmarkedArticleIds,
  articleLikeOffsets,
  onToggleLikeArticle,
  onToggleBookmarkArticle,
  onSelectArticle,
}) => {
  const t = TRANSLATIONS[lang];

  if (articles.length === 0) {
    return null;
  }

  const featuredArticle = articles.find((a) => a.featured) || articles[0];
  const secondaryArticles = articles.filter((a) => a.id !== featuredArticle.id);

  const renderReactions = (articleId: string) => {
    const liked = likedArticleIds.includes(articleId);
    const saved = bookmarkedArticleIds.includes(articleId);
    const count = baseLikesFor(articleId) + (articleLikeOffsets[articleId] || 0);

    return (
      <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => onToggleLikeArticle(articleId)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
            liked
              ? 'bg-[#743FB8] border-[#743FB8] text-white'
              : 'bg-[#E9DCFA] border-[#C2A3EB] text-[#5B2D96] hover:bg-[#DEC9F7]'
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${liked ? 'fill-current' : ''}`} />
          <span>{t.article.usefulBtn}</span>
          <span className="tabular-nums opacity-90">{count}</span>
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => onToggleBookmarkArticle(articleId)}
          aria-label={saved ? t.article.savedArticle : t.article.saveArticle}
          title={saved ? t.article.savedArticle : t.article.saveArticle}
          className={`w-8 h-8 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
            saved
              ? 'bg-[#743FB8] border-[#743FB8] text-white'
              : 'bg-[#E9DCFA] border-[#C2A3EB] text-[#5B2D96] hover:bg-[#DEC9F7]'
          }`}
        >
          <Bookmark className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
        </motion.button>
      </div>
    );
  };

  return (
    <section id="reviews" className="py-20 lg:py-26 bg-[#DFCEF7]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Editorial Masthead */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#C2A3EB]"
        >
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#5B2D96] font-extrabold mb-3">
              {t.sections.freshReviewsEyebrow}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#391D59] leading-[1.18] pt-1.5">
              <SnowCappedText
                text={t.sections.freshReviewsTitle}
                enabled={winterTheme}
                mode="heading"
              />
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] leading-relaxed text-[#4F3173] font-medium max-w-md">
            {t.sections.freshReviewsSubtitle}
          </p>
        </motion.div>

        {/* Tier 1: Lead Featured Review Story */}
        <motion.article
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -4 }}
          onClick={() => onSelectArticle(featuredArticle)}
          className="group mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch cursor-pointer rounded-[2rem] bg-[#F5EEFE] border border-[#C2A3EB] hover:border-[#9E73D8] p-4 sm:p-5 transition-all duration-300 shadow-[0_16px_42px_rgba(88,45,140,0.13)] hover:shadow-[0_22px_52px_rgba(88,45,140,0.22)]"
        >
          <div className="photo-sheen lg:col-span-7 rounded-3xl overflow-hidden bg-[#D9C4F6] min-h-[290px] sm:min-h-[380px]">
            <ResilientImage
              src={featuredArticle.coverImage}
              alt={featuredArticle.title[lang]}
              className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-107 group-hover:rotate-[0.9deg]"
            />
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between p-3 sm:p-5">
            <div>
              {/* Clean unboxed editorial metadata */}
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#6D4C94] font-semibold tracking-wide mb-4">
                <span className="uppercase tracking-[0.15em] text-[#743FB8] font-extrabold">
                  {t.categories[featuredArticle.category]}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {formatEditorialDate(featuredArticle.publishedDate, lang)}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{t.article.readMin(featuredArticle.readTime)}</span>
              </div>

              {/* Article Title in Boutique Kurale Font */}
              <h3 className="font-serif text-3xl sm:text-[2.15rem] leading-[1.2] text-[#391D59] group-hover:text-[#743FB8] transition-colors">
                {featuredArticle.title[lang]}
              </h3>

              {/* Excerpt in Clean Readable Nunito */}
              <p className="mt-4 font-sans text-[15px] leading-[1.75] text-[#4F3173]">
                {featuredArticle.excerpt[lang]}
              </p>
            </div>

            <div className="mt-7 pt-5 border-t border-[#DFCEF7] flex flex-wrap items-center justify-between gap-3">
              <span className="btn-shimmer inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#743FB8] text-[#FAF7FE] text-xs font-bold group-hover:bg-[#5B2D96] transition-colors">
                <span>{t.article.readArticle}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>

              {renderReactions(featuredArticle.id)}
            </div>
          </div>
        </motion.article>

        {/* Tier 2: Secondary Editorial Review Grid */}
        {secondaryArticles.length > 0 && (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {secondaryArticles.map((article, idx) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: Math.min(idx * 0.1, 0.3),
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -6 }}
                onClick={() => onSelectArticle(article)}
                className="group cursor-pointer flex flex-col rounded-[2rem] bg-[#F5EEFE] border border-[#C2A3EB] hover:border-[#9E73D8] p-4 sm:p-5 transition-all duration-300 shadow-[0_14px_38px_rgba(88,45,140,0.12)] hover:shadow-[0_20px_50px_rgba(88,45,140,0.2)]"
              >
                <div className="photo-sheen aspect-[4/3] rounded-3xl overflow-hidden bg-[#D9C4F6]">
                  <ResilientImage
                    src={article.coverImage}
                    alt={article.title[lang]}
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-108 group-hover:rotate-[1deg]"
                  />
                </div>

                <div className="px-2 pt-5 pb-2 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#6D4C94] font-semibold mb-3.5">
                      <span className="uppercase tracking-[0.15em] text-[#743FB8] font-extrabold">
                        {t.categories[article.category]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {formatEditorialDate(article.publishedDate, lang)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{t.article.readMin(article.readTime)}</span>
                    </div>

                    {/* Article Title in Boutique Kurale Font */}
                    <h3 className="font-serif text-2xl sm:text-[1.72rem] leading-[1.24] text-[#391D59] group-hover:text-[#743FB8] transition-colors">
                      {article.title[lang]}
                    </h3>

                    {/* Excerpt in Clean Readable Nunito */}
                    <p className="mt-3 font-sans text-sm sm:text-[15px] leading-[1.72] text-[#4F3173] line-clamp-3">
                      {article.excerpt[lang]}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#DFCEF7] flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#5B2D96] group-hover:text-[#743FB8] transition-colors">
                      <span>{t.article.readArticle}</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>

                    {renderReactions(article.id)}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
