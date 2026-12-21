import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Moon, Sun } from 'lucide-react';
import { Lang, Product } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { ResilientImage } from './ResilientImage';

interface RoutineGuideSectionProps {
  lang: Lang;
  products: Product[];
  onOpenProduct: (product: Product) => void;
}

export const RoutineGuideSection: React.FC<RoutineGuideSectionProps> = ({
  lang,
  products,
  onOpenProduct,
}) => {
  const t = TRANSLATIONS[lang];
  const [mode, setMode] = useState<'morning' | 'evening'>('morning');

  const steps = mode === 'morning' ? t.routine.morningSteps : t.routine.eveningSteps;
  const lead = mode === 'morning' ? t.routine.morningLead : t.routine.eveningLead;

  return (
    <section id="routine" className="py-20 lg:py-26 bg-[#DFCEF7] border-t border-[#C2A3EB]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#5B2D96] font-extrabold mb-3">
              {t.routine.eyebrow}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#391D59] leading-[1.12]">
              {t.routine.title}
            </h2>
            <p className="mt-3.5 text-sm sm:text-[15px] leading-relaxed text-[#4F3173] font-medium">
              {t.routine.subtitle}
            </p>
          </div>

          {/* Smooth Morning / Evening Segmented Switcher */}
          <div
            role="tablist"
            aria-label={t.routine.title}
            className="inline-flex items-center gap-1.5 bg-[#F5EEFE] p-1.5 rounded-full border border-[#C2A3EB] self-start shadow-xs"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'morning'}
              onClick={() => setMode('morning')}
              className={`relative px-5 py-2.5 rounded-full text-xs sm:text-[13px] font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'morning' ? 'text-[#FAF7FE]' : 'text-[#4F3173] hover:text-[#391D59]'
              }`}
            >
              {mode === 'morning' && (
                <motion.span
                  layoutId="routineTabPill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#743FB8]"
                />
              )}
              <Sun className="w-4 h-4 relative z-10" />
              <span className="relative z-10">{t.routine.morningTab}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={mode === 'evening'}
              onClick={() => setMode('evening')}
              className={`relative px-5 py-2.5 rounded-full text-xs sm:text-[13px] font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'evening' ? 'text-[#FAF7FE]' : 'text-[#4F3173] hover:text-[#391D59]'
              }`}
            >
              {mode === 'evening' && (
                <motion.span
                  layoutId="routineTabPill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#5B2D96]"
                />
              )}
              <Moon className="w-4 h-4 relative z-10" />
              <span className="relative z-10">{t.routine.eveningTab}</span>
            </button>
          </div>
        </div>

        <p className="text-sm sm:text-base text-[#4F3173] font-medium mb-8 max-w-2xl">{lead}</p>

        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {steps.map((step, idx) => {
              const linked =
                products.find((p) => p.id === step.productId) || products[idx % products.length];

              return (
                <motion.div
                  key={`${mode}-${step.stepNumber}`}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  whileHover={{ y: -6 }}
                  className="group rounded-3xl bg-[#F5EEFE] border border-[#C2A3EB] hover:border-[#9E73D8] p-6 flex flex-col justify-between transition-colors shadow-[0_12px_30px_rgba(88,45,140,0.11)]"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-serif text-3xl text-[#743FB8] tabular-nums">
                        {step.stepNumber}
                      </span>
                      {linked && (
                        <div className="photo-sheen w-13 h-13 rounded-2xl overflow-hidden bg-[#DFCEF7] border border-[#C7ABEC]">
                          <ResilientImage
                            src={linked.imageUrl}
                            alt={linked.name[lang]}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-112 group-hover:rotate-[2deg]"
                          />
                        </div>
                      )}
                    </div>

                    <h3 className="font-sans text-lg font-extrabold text-[#391D59] leading-snug">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4F3173]">{step.desc}</p>
                  </div>

                  {linked && (
                    <div className="mt-5 pt-4 border-t border-[#DFCEF7]">
                      <p className="text-[11px] uppercase tracking-[0.14em] font-extrabold text-[#743FB8] truncate">
                        {linked.brand}
                      </p>
                      <button
                        type="button"
                        onClick={() => onOpenProduct(linked)}
                        className="mt-1.5 inline-flex items-center gap-1 text-xs font-bold text-[#391D59] hover:text-[#743FB8] transition-colors cursor-pointer"
                      >
                        <span>{t.routine.viewProductBtn}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
