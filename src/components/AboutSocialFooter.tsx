import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FilterCategory, Lang, SiteSettings } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { InstagramIcon, TelegramIcon, TikTokIcon } from './SocialIcons';
import { SnowCappedText } from './WinterDecor';

interface AboutSocialFooterProps {
  lang: Lang;
  settings: SiteSettings;
  onSelectCategoryNav: (cat: FilterCategory) => void;
  onNavigateSection: (id: string) => void;
  onOpenAdmin: () => void;
}

export const AboutSocialFooter: React.FC<AboutSocialFooterProps> = ({
  lang,
  settings,
  onSelectCategoryNav,
  onNavigateSection,
  onOpenAdmin,
}) => {
  const t = TRANSLATIONS[lang];

  const socialChannels = [
    {
      name: 'TikTok',
      href: settings.tiktokUrl,
      desc: t.social.tiktokDesc,
      icon: <TikTokIcon className="w-6 h-6" />,
      tint: 'bg-[#F3E5FA] hover:bg-[#EAD4F7]',
    },
    {
      name: 'Instagram',
      href: settings.instagramUrl,
      desc: t.social.instagramDesc,
      icon: <InstagramIcon className="w-6 h-6" />,
      tint: 'bg-[#F5EEFE] hover:bg-[#EAE0FA]',
    },
    {
      name: 'Telegram',
      href: settings.telegramUrl,
      desc: t.social.telegramDesc,
      icon: <TelegramIcon className="w-6 h-6" />,
      tint: 'bg-[#EFE3FC] hover:bg-[#E3D0FA]',
    },
  ];

  return (
    <>
      {/* Editorial About Manifesto Section */}
      <section id="about" className="py-20 lg:py-26 bg-[#DFCEF7] border-t border-[#C2A3EB]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <p className="text-xs tracking-[0.2em] uppercase text-[#5B2D96] font-extrabold mb-3">
                {t.sections.aboutEyebrow}
              </p>
              <h2 className="font-serif text-4xl sm:text-[2.7rem] leading-[1.18] pt-1.5 text-[#391D59]">
                <SnowCappedText
                  text={t.sections.aboutTitle}
                  enabled={settings.winterTheme !== false}
                  mode="heading"
                />
              </h2>
              <p className="mt-6 text-base leading-[1.78] text-[#45246B] font-semibold">
                {t.sections.aboutLead}
              </p>
              <p className="mt-4 text-sm sm:text-[15px] leading-[1.78] text-[#5B3D80]">
                {t.sections.aboutBody}
              </p>
            </motion.div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-5">
              {t.sections.aboutPrinciples.map((principle, idx) => (
                <motion.div
                  key={principle.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ x: 5 }}
                  className="rounded-3xl bg-[#F5EEFE] border border-[#C2A3EB] hover:border-[#9E73D8] transition-colors p-6 sm:p-7 shadow-[0_10px_28px_rgba(88,45,140,0.09)]"
                >
                  <h3 className="font-sans text-xl font-extrabold text-[#391D59]">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#4F3173]">
                    {principle.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Social Media Community Section */}
      <section className="py-20 lg:py-24 bg-gradient-to-b from-[#D3BAF3] to-[#C8A8F0] border-t border-[#B895E6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <p className="text-xs tracking-[0.2em] uppercase text-[#5B2D96] font-extrabold mb-3">
              {t.sections.socialEyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl leading-[1.18] pt-1.5 text-[#391D59]">
              <SnowCappedText
                text={t.sections.socialTitle}
                enabled={settings.winterTheme !== false}
                mode="heading"
              />
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] text-[#4F3173] font-medium leading-relaxed">
              {t.sections.socialSubtitle}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {socialChannels.map((channel, idx) => (
              <motion.a
                key={channel.name}
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -6, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                className={`btn-shimmer group rounded-[2rem] border border-[#BC9CE8] p-7 sm:p-8 flex flex-col justify-between transition-colors shadow-[0_14px_34px_rgba(88,45,140,0.12)] ${channel.tint}`}
              >
                <div>
                  <div className="flex items-center justify-between text-[#391D59] mb-6">
                    <div className="w-13 h-13 rounded-2xl bg-[#E6D5FA] border border-[#C2A3EB] flex items-center justify-center text-[#743FB8] transition-transform duration-300 group-hover:scale-110">
                      {channel.icon}
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-[#6D4C94] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#743FB8]" />
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#391D59]">
                    {channel.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4F3173]">
                    {channel.desc}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-[#743FB8]/18 text-xs uppercase tracking-[0.16em] font-extrabold text-[#5B2D96]">
                  {t.social.followBtn} →
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Deep Velvet Amethyst Footer */}
      <footer className="bg-[#33194F] text-[#EFE6FA] pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[#EFE6FA]/16">
            <div className="lg:col-span-4">
              <p className="font-serif text-2xl sm:text-3xl tracking-[0.05em] text-[#FAF6FE]">
                {settings.editorName || t.brandName}
              </p>
              <p className="mt-4 text-sm text-[#DACAF0] leading-relaxed max-w-sm">
                {t.hero.subheadline}
              </p>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-xs uppercase tracking-[0.18em] text-[#CAAFE8] font-bold mb-4">
                {t.footer.navigation}
              </h3>
              <ul className="space-y-2.5 text-sm text-[#EFE6FA]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateSection('reviews')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {t.nav.reviews}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateSection('quiz')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {t.quiz.title}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectCategoryNav('face')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {t.nav.face}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectCategoryNav('body')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {t.nav.body}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectCategoryNav('hair')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {t.nav.hair}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateSection('about')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {t.nav.about}
                  </button>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-5">
              <h3 className="text-xs uppercase tracking-[0.18em] text-[#CAAFE8] font-bold mb-3">
                {t.footer.transparencyTitle}
              </h3>
              <p className="text-xs sm:text-[13px] leading-[1.78] text-[#E2D4F5]">
                {t.footer.disclaimer}
              </p>
              <p className="mt-3 text-xs text-[#CAAFE8]/90 select-all">
                Verification code: <span className="font-bold text-[#FAF6FE]">f18b</span>
              </p>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#CCB7E8]">
            <span>{t.footer.rights}</span>

            <div className="flex items-center gap-5">
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Instagram
              </a>
              <a
                href={settings.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                TikTok
              </a>
              <a
                href={settings.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Telegram
              </a>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onOpenAdmin}
                className="hover:text-white transition-colors underline underline-offset-4 cursor-pointer"
              >
                {t.footer.adminLink}
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
