import React, { useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Heart, Menu, Search, SlidersHorizontal, X } from 'lucide-react';
import { FilterCategory, Lang, SiteSettings } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { InstagramIcon, TelegramIcon, TikTokIcon } from './SocialIcons';
import { SnowCappedText } from './WinterDecor';

interface HeaderProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectCategoryNav: (category: FilterCategory) => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenAdmin: () => void;
  onOpenBag: () => void;
  bagCount: number;
  settings: SiteSettings;
}

const LANGUAGES: { code: Lang; label: string }[] = [
  { code: 'ua', label: 'UA' },
  { code: 'pl', label: 'PL' },
  { code: 'ru', label: 'RU' },
];

export const Header: React.FC<HeaderProps> = ({
  lang,
  onChangeLang,
  searchQuery,
  onSearchChange,
  onSelectCategoryNav,
  onNavigateSection,
  onOpenAdmin,
  onOpenBag,
  bagCount,
  settings,
}) => {
  const t = TRANSLATIONS[lang];
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const handleNavClick = (action: () => void) => {
    action();
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#DFCEF7]/92 backdrop-blur-md border-b border-[#C2A3EB]">
      {/* Rich royal-lavender scroll progress bar */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="h-[3px] bg-gradient-to-r from-[#9E70DB] via-[#743FB8] to-[#5B2D96] origin-left w-full"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Boutique Decorative Wordmark (Kurale) */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-serif text-[1.45rem] sm:text-[1.72rem] tracking-[0.04em] text-[#391D59] whitespace-nowrap shrink-0 hover:text-[#743FB8] transition-colors pt-1.5"
        >
          <SnowCappedText
            text={t.brandName}
            enabled={settings.winterTheme !== false}
            mode="brand"
          />
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-7 text-[14px] font-bold text-[#4F3173]"
        >
          <button
            type="button"
            onClick={() => onNavigateSection('reviews')}
            className="group relative py-1 hover:text-[#391D59] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.reviews}
            <span className="absolute left-0 bottom-0 h-[2px] rounded-full w-0 bg-[#743FB8] transition-all duration-250 group-hover:w-full" />
          </button>
          <button
            type="button"
            onClick={() => onSelectCategoryNav('face')}
            className="group relative py-1 hover:text-[#391D59] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.face}
            <span className="absolute left-0 bottom-0 h-[2px] rounded-full w-0 bg-[#743FB8] transition-all duration-250 group-hover:w-full" />
          </button>
          <button
            type="button"
            onClick={() => onSelectCategoryNav('body')}
            className="group relative py-1 hover:text-[#391D59] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.body}
            <span className="absolute left-0 bottom-0 h-[2px] rounded-full w-0 bg-[#743FB8] transition-all duration-250 group-hover:w-full" />
          </button>
          <button
            type="button"
            onClick={() => onSelectCategoryNav('hair')}
            className="group relative py-1 hover:text-[#391D59] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.hair}
            <span className="absolute left-0 bottom-0 h-[2px] rounded-full w-0 bg-[#743FB8] transition-all duration-250 group-hover:w-full" />
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('about')}
            className="group relative py-1 hover:text-[#391D59] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.about}
            <span className="absolute left-0 bottom-0 h-[2px] rounded-full w-0 bg-[#743FB8] transition-all duration-250 group-hover:w-full" />
          </button>
        </nav>

        {/* Zone 3: Search, Cosmetic Bag Heart, Language Switcher, Socials & Admin */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <motion.button
            type="button"
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.93 }}
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label={t.nav.searchOpen}
            className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors cursor-pointer ${
              searchOpen || searchQuery
                ? 'bg-[#C7ABEC] text-[#391D59]'
                : 'text-[#4F3173] hover:bg-[#D2B7F2] hover:text-[#391D59]'
            }`}
          >
            {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
          </motion.button>

          {/* My Cosmetic Bag Button */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.93 }}
            onClick={onOpenBag}
            aria-label={t.nav.bag}
            title={t.nav.bag}
            className="relative h-10 px-3 flex items-center gap-1.5 rounded-full bg-[#F5EEFE] border border-[#C2A3EB] text-[#743FB8] hover:bg-[#743FB8] hover:text-white transition-colors cursor-pointer"
          >
            <Heart className={`w-4 h-4 ${bagCount > 0 ? 'fill-current' : ''}`} />
            {bagCount > 0 && (
              <span className="text-xs font-extrabold tabular-nums">{bagCount}</span>
            )}
          </motion.button>

          {/* Clean typographic language switcher UA / PL / RU */}
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center text-xs tracking-wider font-bold text-[#6D4C94]"
          >
            {LANGUAGES.map((item, idx) => (
              <React.Fragment key={item.code}>
                {idx > 0 && (
                  <span className="mx-1 text-[#B795E3] select-none" aria-hidden="true">
                    /
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => onChangeLang(item.code)}
                  className={`px-1 py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    lang === item.code
                      ? 'text-[#391D59] font-extrabold underline decoration-[#743FB8] decoration-2 underline-offset-4'
                      : 'hover:text-[#743FB8]'
                  }`}
                >
                  {item.label}
                </button>
              </React.Fragment>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-0.5 pl-2 border-l border-[#C2A3EB]">
            <motion.a
              whileHover={{ y: -2 }}
              href={settings.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#4F3173] hover:text-[#743FB8] hover:bg-[#D2B7F2]/80 transition-colors"
            >
              <InstagramIcon className="w-[17px] h-[17px]" />
            </motion.a>
            <motion.a
              whileHover={{ y: -2 }}
              href={settings.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#4F3173] hover:text-[#743FB8] hover:bg-[#D2B7F2]/80 transition-colors"
            >
              <TikTokIcon className="w-[17px] h-[17px]" />
            </motion.a>
            <motion.a
              whileHover={{ y: -2 }}
              href={settings.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#4F3173] hover:text-[#743FB8] hover:bg-[#D2B7F2]/80 transition-colors"
            >
              <TelegramIcon className="w-[17px] h-[17px]" />
            </motion.a>
            <motion.button
              type="button"
              whileHover={{ rotate: 18 }}
              whileTap={{ scale: 0.92 }}
              onClick={onOpenAdmin}
              title={t.nav.admin}
              aria-label={t.nav.admin}
              className="w-9 h-9 flex items-center justify-center text-[#6D4C94] hover:text-[#391D59] hover:bg-[#D2B7F2] rounded-full transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </motion.button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Menu"
            className="lg:hidden w-11 h-11 flex items-center justify-center text-[#391D59] hover:bg-[#D2B7F2] rounded-full transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Search Tray */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-[#C2A3EB] bg-[#F5EEFE]"
          >
            <div className="max-w-3xl mx-auto px-5 sm:px-8 py-4 flex items-center gap-3">
              <Search className="w-4 h-4 text-[#743FB8] shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t.nav.searchPlaceholder}
                autoFocus
                className="w-full bg-transparent text-sm sm:text-base text-[#391D59] placeholder:text-[#8A6AB0] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="text-xs font-bold text-[#743FB8] hover:text-[#391D59] whitespace-nowrap cursor-pointer"
                >
                  {t.filters.resetFilters}
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden border-t border-[#C2A3EB] bg-[#F5EEFE] px-6 py-6"
          >
            <nav className="flex flex-col gap-2 text-base font-bold text-[#391D59]">
              <button
                type="button"
                onClick={() => handleNavClick(() => onNavigateSection('reviews'))}
                className="text-left py-2.5 border-b border-[#DFCEF7] cursor-pointer"
              >
                {t.nav.reviews}
              </button>
              <button
                type="button"
                onClick={() => handleNavClick(() => onSelectCategoryNav('face'))}
                className="text-left py-2.5 border-b border-[#DFCEF7] cursor-pointer"
              >
                {t.nav.face}
              </button>
              <button
                type="button"
                onClick={() => handleNavClick(() => onSelectCategoryNav('body'))}
                className="text-left py-2.5 border-b border-[#DFCEF7] cursor-pointer"
              >
                {t.nav.body}
              </button>
              <button
                type="button"
                onClick={() => handleNavClick(() => onSelectCategoryNav('hair'))}
                className="text-left py-2.5 border-b border-[#DFCEF7] cursor-pointer"
              >
                {t.nav.hair}
              </button>
              <button
                type="button"
                onClick={() => handleNavClick(() => onNavigateSection('about'))}
                className="text-left py-2.5 border-b border-[#DFCEF7] cursor-pointer"
              >
                {t.nav.about}
              </button>
            </nav>

            <div className="mt-5 flex items-center justify-between">
              <div className="flex items-center gap-3 text-[#4F3173]">
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="p-2"
                >
                  <InstagramIcon className="w-5 h-5" />
                </a>
                <a
                  href={settings.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="p-2"
                >
                  <TikTokIcon className="w-5 h-5" />
                </a>
                <a
                  href={settings.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegram"
                  className="p-2"
                >
                  <TelegramIcon className="w-5 h-5" />
                </a>
              </div>
              <button
                type="button"
                onClick={() => handleNavClick(onOpenAdmin)}
                className="text-xs font-bold text-[#743FB8] underline underline-offset-4 cursor-pointer"
              >
                {t.footer.adminLink}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
