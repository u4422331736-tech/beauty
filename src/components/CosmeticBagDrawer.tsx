import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Heart, Trash2, X } from 'lucide-react';
import { Lang, Product } from '../types';
import { formatPrice, TRANSLATIONS } from '../data/translations';
import { ResilientImage } from './ResilientImage';

interface CosmeticBagDrawerProps {
  open: boolean;
  lang: Lang;
  savedProducts: Product[];
  onClose: () => void;
  onRemove: (productId: string) => void;
  onOpenProduct: (product: Product) => void;
  onAffiliateClick: (product: Product) => void;
  onBrowseCatalog: () => void;
}

export const CosmeticBagDrawer: React.FC<CosmeticBagDrawerProps> = ({
  open,
  lang,
  savedProducts,
  onClose,
  onRemove,
  onOpenProduct,
  onAffiliateClick,
  onBrowseCatalog,
}) => {
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const totalUAH = savedProducts.reduce((sum, p) => sum + (p.priceUAH || 0), 0);
  const totalPLN = savedProducts.reduce((sum, p) => sum + (p.pricePLN || 0), 0);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#2C1844]/45 backdrop-blur-sm flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={t.bag.title}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-full bg-[#F5EEFE] border-l border-[#C2A3EB] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#E5D6F7] flex items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl text-[#391D59]">
                  {t.bag.title}
                </h2>
                <p className="text-xs text-[#7C6498] mt-0.5 tabular-nums">
                  {savedProducts.length}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.product.close}
                className="w-10 h-10 rounded-full bg-[#E6D5FA] text-[#4F3173] hover:text-[#391D59] hover:bg-[#E4D3F7] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6">
              {savedProducts.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center px-4">
                  <div className="w-16 h-16 rounded-full bg-[#E6D5FA] border border-[#C2A3EB] flex items-center justify-center text-[#743FB8] mb-5">
                    <Heart className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif text-2xl text-[#391D59]">{t.bag.emptyTitle}</h3>
                  <p className="text-sm text-[#6C5489] mt-2 leading-relaxed max-w-xs">
                    {t.bag.emptyDesc}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onBrowseCatalog();
                    }}
                    className="btn-shimmer mt-6 px-6 py-3 rounded-full bg-[#743FB8] text-[#FBF9FE] text-xs font-semibold hover:bg-[#5B2D96] transition-colors cursor-pointer"
                  >
                    {t.bag.browseCatalog}
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-xs text-[#6C5489] leading-relaxed mb-4">{t.bag.subtitle}</p>
                  <AnimatePresence initial={false}>
                    {savedProducts.map((product) => (
                      <motion.div
                        key={product.id}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 30 }}
                        className="rounded-3xl bg-[#F2E9FC] border border-[#C2A3EB] p-4"
                      >
                        <div className="flex gap-3.5">
                          <div
                            onClick={() => {
                              onClose();
                              onOpenProduct(product);
                            }}
                            className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 bg-[#E6D7F7] cursor-pointer"
                          >
                            <ResilientImage
                              src={product.imageUrl}
                              alt={product.name[lang]}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-[10.5px] uppercase tracking-[0.14em] font-semibold text-[#743FB8] truncate">
                                {product.brand}
                              </p>
                              <button
                                type="button"
                                onClick={() => onRemove(product.id)}
                                aria-label={t.bag.remove}
                                className="text-[#8E6FB0] hover:text-[#5B2D96] p-1 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <h3
                              onClick={() => {
                                onClose();
                                onOpenProduct(product);
                              }}
                              className="font-sans text-[15px] font-bold text-[#391D59] leading-snug mt-0.5 line-clamp-2 cursor-pointer"
                            >
                              {product.name[lang]}
                            </h3>
                            <p className="text-sm font-semibold text-[#391D59] tabular-nums mt-1.5">
                              ≈ {formatPrice(product.priceUAH, product.pricePLN, lang)}
                            </p>
                          </div>
                        </div>

                        <div className="mt-3.5">
                          <motion.a
                            whileTap={{ scale: 0.97 }}
                            href={product.affiliateUrl}
                            target="_blank"
                            rel="noopener noreferrer sponsored"
                            onClick={() => onAffiliateClick(product)}
                            className="btn-shimmer w-full py-2.5 px-4 rounded-full bg-[#743FB8] text-[#FBF9FE] hover:bg-[#5B2D96] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                          >
                            <span>{t.product.buyAt(product.storeName)}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </motion.a>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Footer Total */}
            {savedProducts.length > 0 && (
              <div className="px-6 py-5 border-t border-[#E5D6F7] bg-[#F2E9FC]/80">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs uppercase tracking-[0.14em] font-semibold text-[#6C5489]">
                    {t.bag.totalEstimate}
                  </span>
                  <span className="font-sans text-2xl font-extrabold text-[#391D59] tabular-nums">
                    ≈ {formatPrice(totalUAH, totalPLN, lang)}
                  </span>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
