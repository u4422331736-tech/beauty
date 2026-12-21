import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Lang } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { EDITORIAL_IMAGES } from '../data/demoData';
import { ResilientImage } from './ResilientImage';
import { SnowCappedText } from './WinterDecor';

interface HeroProps {
  lang: Lang;
  winterTheme?: boolean;
  onReadReviews: () => void;
  onStartQuiz: () => void;
}

const MARQUEE_ITEMS = [
  'COSRX',
  'CeraVe',
  'La Roche-Posay',
  'Laneige',
  'Beauty of Joseon',
  'Ceramides NP',
  'Panthenol 5%',
  'Snail Mucin 96%',
  'Rice Probiotics SPF 50+',
  'Camellia Oil',
];

export const Hero: React.FC<HeroProps> = ({
  lang,
  winterTheme = true,
  onReadReviews,
  onStartQuiz,
}) => {
  const t = TRANSLATIONS[lang];
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const captionY = useTransform(scrollYProgress, [0, 1], ['0px', '-24px']);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#D7C0F5] via-[#DFCEF7] to-[#D9C4F6]"
    >
      {/* Rich velvety lavender ambient glows */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full bg-[#B98EEB]/45 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 right-1/4 w-[400px] h-[400px] rounded-full bg-[#E3B4DE]/45 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-14 lg:pt-14 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-6">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs tracking-[0.2em] uppercase text-[#5B2D96] font-extrabold mb-5"
              >
                {t.hero.issueLine}
              </motion.p>

              <div className="pt-2.5">
                <motion.h1
                  initial={{ opacity: 0, y: 34 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="font-serif text-[clamp(2.35rem,4.3vw,3.9rem)] leading-[1.18] text-[#391D59]"
                >
                  <SnowCappedText text={t.hero.headline} enabled={winterTheme} mode="heading" />
                </motion.h1>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 text-[15.5px] sm:text-base leading-[1.78] text-[#4F3173] font-medium max-w-xl"
              >
                {t.hero.subheadline}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <motion.button
                  type="button"
                  whileHover={{ y: -3, scale: 1.025 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={onReadReviews}
                  className="btn-shimmer group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#743FB8] text-[#FAF7FE] text-sm font-bold tracking-wide hover:bg-[#5B2D96] transition-colors cursor-pointer whitespace-nowrap shadow-[0_12px_30px_rgba(116,63,184,0.38)]"
                >
                  <span>{t.hero.ctaPrimary}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1.5" />
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onStartQuiz}
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-[#F5EEFE] border border-[#C2A3EB] text-sm font-bold text-[#5B2D96] hover:bg-[#E7D7FA] hover:border-[#743FB8] transition-colors cursor-pointer whitespace-nowrap shadow-xs"
                >
                  <Sparkles className="w-4 h-4 text-[#743FB8]" />
                  <span>{t.hero.ctaSecondary}</span>
                </motion.button>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-12 pt-6 border-t border-[#C2A3EB] flex flex-wrap items-center justify-between gap-4 text-xs text-[#614087] font-semibold"
            >
              <span>{t.hero.captionMeta}</span>
              <span className="tracking-[0.16em] uppercase text-[#5B2D96] font-extrabold">
                {t.hero.scrollHint}
              </span>
            </motion.div>
          </div>

          {/* Rounded Parallax Editorial Cover Photography with Subtle Hover Animation */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="group photo-sheen relative h-[380px] sm:h-[480px] lg:h-full min-h-[460px] rounded-[2.2rem] overflow-hidden bg-[#CCB0F0] border border-[#B896E6] shadow-[0_22px_58px_rgba(88,45,140,0.22)]"
            >
              <motion.div
                style={{ y: imageY, scale: imageScale }}
                className="w-full h-full will-change-transform"
              >
                <ResilientImage
                  src={EDITORIAL_IMAGES.hero}
                  alt={t.hero.headline}
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
              </motion.div>

              <div
                className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#33194F]/68 via-[#33194F]/22 to-transparent pointer-events-none"
                aria-hidden="true"
              />

              {/* Rounded frosted-lavender caption card */}
              <motion.div
                style={{ y: captionY }}
                className="absolute left-5 right-5 bottom-5 sm:left-6 sm:right-auto sm:max-w-xs rounded-3xl bg-[#F5EEFE]/92 backdrop-blur-md px-6 py-4 border border-[#C7ABEC]"
              >
                <p className="font-serif text-lg text-[#391D59] leading-snug">
                  {t.hero.captionTitle}
                </p>
                <p className="text-xs text-[#614087] font-semibold mt-1">{t.hero.captionMeta}</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Tactile Editorial Brand & Ingredients Marquee Ribbon */}
      <div className="border-y border-[#BC9CE8] bg-[#CFB4F2]/85 py-3.5 overflow-hidden select-none">
        <div className="animate-editorial-marquee items-center">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
            <div
              key={`${item}-${index}`}
              className="flex items-center whitespace-nowrap text-xs tracking-[0.2em] uppercase text-[#4B2C70] font-bold"
            >
              <span className="px-6">{item}</span>
              <span className="text-[#8B5EC7]" aria-hidden="true">
                ·
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
