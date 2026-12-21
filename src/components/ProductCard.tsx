import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Heart, Images, Maximize2, RotateCw } from 'lucide-react';
import { Lang, Product } from '../types';
import { formatPrice, TRANSLATIONS } from '../data/translations';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  lang: Lang;
  index: number;
  isFavorite: boolean;
  onToggleFavorite: (productId: string) => void;
  onOpenDetails: (product: Product) => void;
  onAffiliateClick: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  lang,
  index,
  isFavorite,
  onToggleFavorite,
  onOpenDetails,
  onAffiliateClick,
}) => {
  const t = TRANSLATIONS[lang];
  const [isFlipped, setIsFlipped] = useState(false);
  const badgeText = product.badge ? t.product.badges[product.badge] : '';
  const photoCount = Array.from(
    new Set([product.imageUrl, ...(product.galleryImages || [])].filter(Boolean))
  ).slice(0, 3).length;

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') {
      setIsFlipped(true);
    }
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') {
      setIsFlipped(false);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.5,
        delay: Math.min((index % 3) * 0.08, 0.24),
        ease: [0.16, 1, 0.3, 1],
      }}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className="flip-perspective h-[495px] sm:h-[510px]"
    >
      <motion.div
        animate={{
          rotateY: isFlipped ? 180 : 0,
          y: isFlipped ? -5 : 0,
        }}
        transition={{ type: 'spring', stiffness: 175, damping: 22, mass: 0.95 }}
        className="relative w-full h-full flip-preserve-3d"
      >
        {/* FRONT FACE: Generously Rounded Card with Photo, Brand, Category & Title */}
        <article
          onClick={() => setIsFlipped(true)}
          className={`group absolute inset-0 flip-backface-hidden rounded-[2rem] bg-[#F5EEFE] border border-[#C2A3EB] hover:border-[#9E73D8] p-3.5 transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer shadow-[0_14px_36px_rgba(88,45,140,0.13)] hover:shadow-[0_20px_48px_rgba(88,45,140,0.22)] ${
            isFlipped ? 'pointer-events-none' : 'pointer-events-auto'
          }`}
        >
          {/* Inner Rounded Photo Frame with Hover Sheen + Zoom */}
          <div className="photo-sheen relative h-[275px] sm:h-[290px] rounded-[1.5rem] overflow-hidden bg-[#DFCEF7]">
            <ResilientImage
              src={product.imageUrl}
              alt={`${product.brand} ${product.name[lang]}`}
              className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-108 group-hover:rotate-[0.8deg]"
            />

            <div
              className="absolute inset-0 bg-gradient-to-t from-[#391D59]/25 via-transparent to-[#A47CE0]/12 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              aria-hidden="true"
            />

            {badgeText && (
              <span className="absolute top-3 left-3 rounded-full bg-[#F5EEFE]/94 backdrop-blur-sm border border-[#C7ABEC] px-3 py-1 text-[11px] font-bold tracking-[0.06em] text-[#4F3173]">
                {badgeText}
              </span>
            )}

            {/* Heart Favorite + Flip Affordance */}
            <div className="absolute top-3 right-3 flex items-center gap-2">
              <motion.button
                type="button"
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.85 }}
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite(product.id);
                }}
                aria-label={isFavorite ? t.bag.savedTooltip : t.bag.saveTooltip}
                title={isFavorite ? t.bag.savedTooltip : t.bag.saveTooltip}
                className={`w-9 h-9 rounded-full backdrop-blur-sm border flex items-center justify-center transition-colors cursor-pointer ${
                  isFavorite
                    ? 'bg-[#743FB8] border-[#743FB8] text-white shadow-md'
                    : 'bg-[#F5EEFE]/92 border-[#C7ABEC] text-[#743FB8] hover:bg-white'
                }`}
              >
                <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
              </motion.button>

              <span
                className="w-9 h-9 rounded-full bg-[#F5EEFE]/92 backdrop-blur-sm border border-[#C7ABEC] flex items-center justify-center text-[#743FB8] transition-transform duration-300 group-hover:rotate-180"
                aria-hidden="true"
              >
                <RotateCw className="w-4 h-4" />
              </span>
            </div>

            {photoCount > 1 && (
              <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#391D59]/75 backdrop-blur-sm px-2.5 py-1 text-[10.5px] font-bold text-[#FBF8FF]">
                <Images className="w-3 h-3" />
                <span>{t.admin.photosCountBadge(photoCount)}</span>
              </span>
            )}
          </div>

          {/* Front Info — Clean Readable Nunito Font */}
          <div className="flex-1 px-2.5 pt-4 pb-1.5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 text-[11.5px] text-[#6D4C94]">
                <span className="uppercase tracking-[0.14em] font-extrabold text-[#743FB8] truncate">
                  {product.brand}
                </span>
                <span className="shrink-0 font-bold text-[#4F3173]">
                  {t.categories[product.category]}
                </span>
              </div>

              <h3 className="font-sans text-[1.12rem] leading-[1.35] text-[#391D59] mt-1.5 font-bold group-hover:text-[#743FB8] transition-colors line-clamp-2">
                {product.name[lang]}
              </h3>
            </div>

            <div className="pt-3.5 border-t border-[#DFCEF7] flex items-center justify-between gap-2.5">
              <span className="text-[15.5px] font-extrabold text-[#391D59] tabular-nums whitespace-nowrap">
                ≈ {formatPrice(product.priceUAH, product.pricePLN, lang)}
              </span>

              <motion.button
                type="button"
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  e.stopPropagation();
                  setIsFlipped(true);
                }}
                className="btn-shimmer inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E6D5FA] border border-[#C2A3EB] text-[#5B2D96] hover:bg-[#743FB8] hover:text-[#FAF7FE] hover:border-[#743FB8] text-xs font-bold tracking-wide transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>{t.product.flipToDetails}</span>
              </motion.button>
            </div>
          </div>
        </article>

        {/* BACK FACE: Rich Lavender Details, Clean Readable Text & Shimmer Buy CTA */}
        <article
          className={`absolute inset-0 flip-backface-hidden flip-back-face rounded-[2rem] bg-gradient-to-br from-[#F7F1FE] via-[#EAE0FA] to-[#DEC9F7] border border-[#B791E6] p-5 sm:p-6 flex flex-col justify-between shadow-[0_20px_50px_rgba(88,45,140,0.22)] ${
            isFlipped ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          {/* Back Header */}
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#CDB2EE]">
            <div className="min-w-0 flex items-center gap-1.5 text-[11px] text-[#6D4C94]">
              <span className="uppercase tracking-[0.14em] font-extrabold text-[#743FB8] truncate">
                {product.brand}
              </span>
              <span aria-hidden="true">·</span>
              <span className="shrink-0 font-bold">{t.categories[product.category]}</span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <motion.button
                type="button"
                whileTap={{ scale: 0.86 }}
                onClick={() => onToggleFavorite(product.id)}
                aria-label={isFavorite ? t.bag.savedTooltip : t.bag.saveTooltip}
                className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                  isFavorite
                    ? 'bg-[#743FB8] border-[#743FB8] text-white'
                    : 'bg-[#F8F3FE] border-[#C2A3EB] text-[#743FB8] hover:bg-white'
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-current' : ''}`} />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => setIsFlipped(false)}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#5B2D96] hover:text-[#391D59] px-3 py-1.5 rounded-full bg-[#F8F3FE] border border-[#C2A3EB] transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCw className="w-3 h-3 -scale-x-100" />
                <span>{t.product.flipBack}</span>
              </motion.button>
            </div>
          </div>

          {/* Title & Price in Clean Readable Sans */}
          <div className="pt-3 pb-2">
            <h3 className="font-sans text-[1.12rem] leading-[1.3] text-[#391D59] font-bold line-clamp-2">
              {product.name[lang]}
            </h3>
            <p className="text-xs text-[#6D4C94] mt-1 tabular-nums">
              {t.product.approxPrice}:{' '}
              <span className="font-extrabold text-[#391D59]">
                ≈ {formatPrice(product.priceUAH, product.pricePLN, lang)}
              </span>
            </p>
          </div>

          {/* Scrollable Details in Readable Nunito */}
          <div className="flex-1 overflow-y-auto pr-1 space-y-3 my-2 text-xs sm:text-[13.5px] leading-[1.64] text-[#4F3173]">
            <p>{product.fullDesc[lang]}</p>

            <div className="pt-2.5 border-t border-[#D2B8F2]">
              <p className="text-[10.5px] uppercase tracking-[0.14em] font-extrabold text-[#743FB8] mb-1">
                {t.product.skinHairTypeLabel}
              </p>
              <p className="text-[#391D59] font-bold">{product.skinHairType[lang]}</p>
            </div>

            <div className="pt-2.5 border-t border-[#D2B8F2]">
              <p className="text-[10.5px] uppercase tracking-[0.14em] font-extrabold text-[#743FB8] mb-1">
                {t.product.ingredientsLabel}
              </p>
              <p className="text-[#5B3D80] text-[12px] leading-relaxed">{product.ingredients}</p>
            </div>
          </div>

          {/* Rounded Shimmer Action Buttons */}
          <div className="pt-3.5 border-t border-[#CDB2EE] flex items-center gap-2">
            <motion.button
              type="button"
              whileHover={{ y: -1, scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onOpenDetails(product)}
              className="px-3.5 py-2.5 rounded-full bg-[#F8F3FE] border border-[#C2A3EB] text-[#5B2D96] hover:bg-white hover:border-[#743FB8] text-xs font-bold transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              title={t.product.openFullView}
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.product.openFullView}</span>
            </motion.button>

            <motion.a
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              href={product.affiliateUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              onClick={() => onAffiliateClick(product)}
              className="btn-shimmer flex-1 py-2.5 px-4 rounded-full bg-[#743FB8] text-[#FAF7FE] hover:bg-[#5B2D96] transition-colors text-xs sm:text-[13px] font-bold inline-flex items-center justify-center gap-1.5 shadow-[0_8px_22px_rgba(116,63,184,0.36)] whitespace-nowrap"
            >
              <span className="truncate">{t.product.buyAt(product.storeName)}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </motion.a>
          </div>
        </article>
      </motion.div>
    </motion.div>
  );
};
