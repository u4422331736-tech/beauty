import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight, Copy, ExternalLink, Heart, Images, Tag, X } from 'lucide-react';
import { Lang, Product, PromoCode } from '../types';
import { formatPrice, TRANSLATIONS } from '../data/translations';
import { ResilientImage } from './ResilientImage';

interface ProductModalProps {
  product: Product | null;
  lang: Lang;
  promoCodes?: PromoCode[];
  onPromoCopy?: (promo: PromoCode) => void;
  isFavorite: boolean;
  onToggleFavorite: (productId: string) => void;
  onClose: () => void;
  onAffiliateClick: (product: Product) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  lang,
  promoCodes = [],
  onPromoCopy,
  isFavorite,
  onToggleFavorite,
  onClose,
  onAffiliateClick,
}) => {
  const t = TRANSLATIONS[lang];
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [copiedPromoId, setCopiedPromoId] = useState<string | null>(null);

  const photos = useMemo(() => {
    if (!product) return [];
    const list = [product.imageUrl, ...(product.galleryImages || [])].filter(
      (url): url is string => Boolean(url && url.trim())
    );
    return Array.from(new Set(list)).slice(0, 3);
  }, [product]);

  useEffect(() => {
    setActivePhotoIndex(0);
    setCopiedPromoId(null);
  }, [product?.id]);

  const matchingPromo = useMemo(() => {
    if (!product || promoCodes.length === 0) return null;
    const today = new Date().toISOString().slice(0, 10);
    const storeLower = product.storeName.toLowerCase().trim();
    return (
      promoCodes.find((p) => {
        if (!p.active) return false;
        if (p.expiresAt && p.expiresAt < today) return false;
        const pStore = p.storeName.toLowerCase().trim();
        return pStore === 'all' || storeLower.includes(pStore) || pStore.includes(storeLower);
      }) || null
    );
  }, [product, promoCodes]);

  const handleCopyPromo = async () => {
    if (!matchingPromo) return;
    try {
      await navigator.clipboard.writeText(matchingPromo.code);
    } catch {
      // Fallback ignored
    }
    setCopiedPromoId(matchingPromo.id);
    onPromoCopy?.(matchingPromo);
    setTimeout(() => {
      setCopiedPromoId((prev) => (prev === matchingPromo.id ? null : prev));
    }, 2200);
  };

  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (photos.length > 1) {
        if (e.key === 'ArrowRight') {
          setActivePhotoIndex((idx) => (idx + 1) % photos.length);
        } else if (e.key === 'ArrowLeft') {
          setActivePhotoIndex((idx) => (idx - 1 + photos.length) % photos.length);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose, photos.length]);

  const currentPhoto = photos[activePhotoIndex] || product?.imageUrl || '';

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 bg-[#2C1844]/50 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={product.name[lang]}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[2rem] bg-[#F5EEFE] border border-[#C2A3EB] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={t.product.close}
              className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center bg-[#F5EEFE]/95 border border-[#C2A3EB] text-[#391D59] hover:bg-[#E6D5FA] rounded-full transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
              {/* Left Interactive Studio Photo Gallery (Up to 3 Photos) */}
              <div className="md:col-span-5 bg-[#E9DCF8] flex flex-col justify-between">
                <div className="relative flex-1 min-h-[300px] md:min-h-[380px] overflow-hidden">
                  <ResilientImage
                    key={currentPhoto}
                    src={currentPhoto}
                    alt={product.name[lang]}
                    className="w-full h-full object-cover transition-opacity duration-300"
                  />

                  {photos.length > 1 && (
                    <>
                      <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#391D59]/75 backdrop-blur-md text-[11px] font-bold text-[#FBF8FF] tabular-nums">
                        <Images className="w-3.5 h-3.5" />
                        <span>
                          {activePhotoIndex + 1} / {photos.length}
                        </span>
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          setActivePhotoIndex((idx) => (idx - 1 + photos.length) % photos.length)
                        }
                        aria-label="Previous photo"
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#F5EEFE]/90 border border-[#C2A3EB] text-[#391D59] hover:bg-white flex items-center justify-center shadow-md cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setActivePhotoIndex((idx) => (idx + 1) % photos.length)}
                        aria-label="Next photo"
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#F5EEFE]/90 border border-[#C2A3EB] text-[#391D59] hover:bg-white flex items-center justify-center shadow-md cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>

                {photos.length > 1 && (
                  <div className="p-3 bg-[#E3D0F9] border-t border-[#CCAEEB] grid grid-cols-3 gap-2">
                    {photos.map((photoUrl, idx) => (
                      <button
                        key={`${photoUrl}-${idx}`}
                        type="button"
                        onClick={() => setActivePhotoIndex(idx)}
                        className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                          activePhotoIndex === idx
                            ? 'border-[#743FB8] ring-2 ring-[#743FB8]/30 scale-[1.02]'
                            : 'border-transparent opacity-75 hover:opacity-100'
                        }`}
                      >
                        <ResilientImage
                          src={photoUrl}
                          alt={`${product.name[lang]} ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Contiguous Editorial Detail Module */}
              <div className="md:col-span-7 p-6 sm:p-9 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#7C6498]">
                    <span className="uppercase tracking-[0.16em] font-bold text-[#743FB8]">
                      {product.brand}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{t.categories[product.category]}</span>
                    {product.badge && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#391D59] font-semibold">
                          {t.product.badges[product.badge]}
                        </span>
                      </>
                    )}
                  </div>

                  <h2 className="font-sans text-2xl sm:text-[1.85rem] font-extrabold leading-[1.2] text-[#391D59] mt-3">
                    {product.name[lang]}
                  </h2>

                  <div className="mt-4 pb-5 border-b border-[#E5D6F7] flex items-baseline justify-between">
                    <span className="text-xs uppercase tracking-[0.14em] text-[#7C6498] font-semibold">
                      {t.product.approxPrice}
                    </span>
                    <span className="text-2xl font-sans font-extrabold text-[#391D59] tabular-nums">
                      ≈ {formatPrice(product.priceUAH, product.pricePLN, lang)}
                    </span>
                  </div>

                  <div className="mt-5 space-y-5">
                    <div>
                      <h3 className="text-xs uppercase tracking-[0.14em] text-[#743FB8] font-bold mb-1.5">
                        {t.product.fullDescriptionLabel}
                      </h3>
                      <p className="text-sm sm:text-[15px] leading-[1.78] text-[#4F3173]">
                        {product.fullDesc[lang]}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 pt-4 border-t border-[#EAE0F7]">
                      <div>
                        <h3 className="text-xs uppercase tracking-[0.14em] text-[#743FB8] font-bold mb-1">
                          {t.product.skinHairTypeLabel}
                        </h3>
                        <p className="text-sm text-[#391D59] font-semibold">
                          {product.skinHairType[lang]}
                        </p>
                      </div>

                      <div>
                        <h3 className="text-xs uppercase tracking-[0.14em] text-[#743FB8] font-bold mb-1">
                          {t.product.ingredientsLabel}
                        </h3>
                        <p className="text-xs sm:text-[13.5px] leading-relaxed text-[#6C5489]">
                          {product.ingredients}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Affiliate Buy CTA + Store Promo Code Strip + Cosmetic Bag Save Button */}
                <div className="mt-8 pt-6 border-t border-[#E5D6F7] space-y-3">
                  {matchingPromo && (
                    <div className="rounded-2xl bg-[#F2E7FE] border border-dashed border-[#B28AE3] px-4 py-2.5 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#6D4C94] inline-flex items-center gap-1">
                          <Tag className="w-3 h-3 text-[#743FB8]" />
                          <span>
                            {t.product.promoCodeLabel} · {matchingPromo.discountLabel}
                          </span>
                        </p>
                        <p className="font-mono text-sm font-extrabold text-[#391D59] tracking-wider mt-0.5">
                          {matchingPromo.code}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyPromo}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#C7ABEC] text-xs font-bold text-[#5B2D96] hover:bg-[#743FB8] hover:text-white transition-colors cursor-pointer shrink-0"
                      >
                        {copiedPromoId === matchingPromo.id ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>
                          {copiedPromoId === matchingPromo.id
                            ? t.product.promoCopiedBtn
                            : t.product.promoCopyBtn}
                        </span>
                      </button>
                    </div>
                  )}
                  <div className="flex items-center gap-3">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.93 }}
                      onClick={() => onToggleFavorite(product.id)}
                      aria-label={isFavorite ? t.bag.savedTooltip : t.bag.saveTooltip}
                      title={isFavorite ? t.bag.savedTooltip : t.bag.saveTooltip}
                      className={`h-12 px-4 rounded-full border inline-flex items-center justify-center gap-2 text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
                        isFavorite
                          ? 'bg-[#743FB8] border-[#743FB8] text-white'
                          : 'bg-[#E6D5FA] border-[#D4BEF0] text-[#5B2D96] hover:bg-[#E4D3F7]'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
                      <span className="hidden sm:inline">
                        {isFavorite ? t.bag.savedTooltip : t.bag.title}
                      </span>
                    </motion.button>

                    <motion.a
                      whileHover={{ y: -2, scale: 1.015 }}
                      whileTap={{ scale: 0.97 }}
                      href={product.affiliateUrl}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      onClick={() => onAffiliateClick(product)}
                      className="btn-shimmer flex-1 h-12 px-6 rounded-full bg-[#743FB8] text-[#FBF9FE] hover:bg-[#5B2D96] transition-colors text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-[0_10px_28px_rgba(124,82,176,0.3)]"
                    >
                      <span>{t.product.buyAt(product.storeName)}</span>
                      <ExternalLink className="w-4 h-4" />
                    </motion.a>
                  </div>
                  <p className="text-[11.5px] text-[#7C6498] mt-3 text-center leading-relaxed">
                    {t.product.affiliateHint}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
