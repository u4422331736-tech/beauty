import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Film, Play, Sparkles, X } from 'lucide-react';
import { Lang, Product, VideoPlatform, VideoReel } from '../types';
import { formatPrice, TRANSLATIONS } from '../data/translations';
import { ResilientImage } from './ResilientImage';
import { InstagramIcon, TikTokIcon } from './SocialIcons';

interface VideoReelsSectionProps {
  lang: Lang;
  videos: VideoReel[];
  products: Product[];
  onOpenProduct: (product: Product) => void;
  onAffiliateClick: (product: Product) => void;
}

function extractYouTubeId(url: string): string | null {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, '');
    if (host === 'youtu.be') {
      return parsed.pathname.slice(1).split('/')[0] || null;
    }
    if (host === 'youtube.com' || host === 'm.youtube.com') {
      if (parsed.pathname.startsWith('/shorts/')) {
        return parsed.pathname.split('/')[2] || null;
      }
      if (parsed.pathname.startsWith('/embed/')) {
        return parsed.pathname.split('/')[2] || null;
      }
      return parsed.searchParams.get('v');
    }
  } catch {
    return null;
  }
  return null;
}

const PlatformBadgeIcon: React.FC<{ platform: VideoPlatform }> = ({ platform }) => {
  if (platform === 'instagram') return <InstagramIcon className="w-3.5 h-3.5" />;
  if (platform === 'tiktok') return <TikTokIcon className="w-3.5 h-3.5" />;
  return <Play className="w-3.5 h-3.5 fill-current" />;
};

export const VideoReelsSection: React.FC<VideoReelsSectionProps> = ({
  lang,
  videos,
  products,
  onOpenProduct,
  onAffiliateClick,
}) => {
  const t = TRANSLATIONS[lang];
  const [activeVideo, setActiveVideo] = useState<VideoReel | null>(null);

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeVideo]);

  if (videos.length === 0) return null;

  const activeLinkedProduct = activeVideo?.linkedProductId
    ? products.find((p) => p.id === activeVideo.linkedProductId) || null
    : null;
  const activeYoutubeId = activeVideo ? extractYouTubeId(activeVideo.videoUrl) : null;

  return (
    <section
      id="videos"
      className="py-20 lg:py-26 bg-[#D3BAF3] border-t border-[#BF9EE8]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-12"
        >
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#5B2D96] mb-3">
            <Film className="w-3.5 h-3.5" />
            <span>{t.videos.eyebrow}</span>
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#391D59] leading-[1.08]">
            {t.videos.title}
          </h2>
          <p className="mt-4 text-base text-[#4F3173] leading-relaxed">
            {t.videos.subtitle}
          </p>
        </motion.div>

        {/* Vertical 9:16 Video Reels Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {videos.map((video, idx) => {
            const linkedProduct = video.linkedProductId
              ? products.find((p) => p.id === video.linkedProductId)
              : undefined;
            const platformLabel = t.videos.platformLabels[video.platform];

            return (
              <motion.article
                key={video.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col bg-[#F5EEFE] rounded-[2rem] border border-[#BD9BE8] overflow-hidden shadow-[0_14px_34px_rgba(74,34,122,0.14)] hover:shadow-[0_24px_50px_rgba(74,34,122,0.22)] transition-shadow duration-300"
              >
                {/* Vertical 9:16 Video Cover */}
                <button
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  className="photo-sheen relative aspect-[4/5] w-full overflow-hidden bg-[#2D1447] text-left cursor-pointer"
                >
                  <ResilientImage
                    src={video.coverImage}
                    alt={video.title[lang]}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  />

                  {/* Subtle Dark Plum Gradient for Readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#240F3B]/92 via-[#240F3B]/25 to-[#240F3B]/20" />

                  {/* Top Platform & Duration Row */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F5EEFE]/92 backdrop-blur-md text-[11px] font-bold text-[#391D59] shadow-sm">
                      <PlatformBadgeIcon platform={video.platform} />
                      <span>{platformLabel}</span>
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#240F3B]/75 backdrop-blur-sm text-[11px] font-bold text-[#F5EEFE] tabular-nums">
                      {video.duration}
                    </span>
                  </div>

                  {/* Center Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center z-10">
                    <span className="w-16 h-16 rounded-full bg-[#F5EEFE]/90 text-[#6832AD] flex items-center justify-center shadow-[0_12px_30px_rgba(36,15,59,0.45)] group-hover:scale-110 group-hover:bg-[#743FB8] group-hover:text-white transition-all duration-300">
                      <Play className="w-7 h-7 fill-current ml-0.5" />
                    </span>
                  </div>

                  {/* Bottom Title Overlay */}
                  <div className="absolute bottom-4 left-5 right-5 z-10">
                    <h3 className="text-lg font-bold text-[#FBF8FF] leading-snug line-clamp-2 drop-shadow-sm">
                      {video.title[lang]}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#E8D8FB] line-clamp-2 leading-relaxed">
                      {video.caption[lang]}
                    </p>
                  </div>
                </button>

                {/* Bottom Linked Product + Direct Link Bar */}
                <div className="p-4 sm:p-5 flex items-center justify-between gap-3 bg-[#F5EEFE]">
                  {linkedProduct ? (
                    <button
                      type="button"
                      onClick={() => onOpenProduct(linkedProduct)}
                      className="min-w-0 flex-1 text-left group/prod cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#743FB8]">
                        <Sparkles className="w-3 h-3" />
                        <span>{t.videos.linkedProductLabel}</span>
                      </span>
                      <p className="text-xs font-bold text-[#391D59] group-hover/prod:text-[#743FB8] transition-colors truncate mt-0.5">
                        {linkedProduct.brand} · {linkedProduct.name[lang]}
                      </p>
                    </button>
                  ) : (
                    <span className="text-xs font-semibold text-[#6D4C94]">
                      {platformLabel}
                    </span>
                  )}

                  <a
                    href={video.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-shimmer shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#743FB8] text-[#FBF8FF] text-xs font-bold hover:bg-[#5B2D96] transition-colors shadow-[0_6px_16px_rgba(116,63,184,0.26)]"
                  >
                    <span>{t.videos.watchBtn}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Interactive Video Preview Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVideo(null)}
            className="fixed inset-0 z-50 bg-[#230E3A]/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 18 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl bg-[#F5EEFE] rounded-[2rem] border border-[#C2A3EB] overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label={t.videos.closeModal}
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#F5EEFE]/95 border border-[#C2A3EB] text-[#391D59] hover:bg-[#E7D4FA] flex items-center justify-center cursor-pointer shadow-sm"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Left Visual / Embedded YouTube Frame */}
              <div className="md:col-span-6 bg-[#240F3B] relative min-h-[340px] sm:min-h-[420px] flex items-center justify-center">
                {activeYoutubeId ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${activeYoutubeId}?rel=0`}
                    title={activeVideo.title[lang]}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full min-h-[380px] border-0"
                  />
                ) : (
                  <div className="relative w-full h-full min-h-[360px]">
                    <ResilientImage
                      src={activeVideo.coverImage}
                      alt={activeVideo.title[lang]}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#240F3B]/90 via-[#240F3B]/35 to-transparent flex flex-col items-center justify-center p-6 text-center">
                      <a
                        href={activeVideo.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-18 h-18 rounded-full bg-[#743FB8] text-white flex items-center justify-center shadow-[0_14px_34px_rgba(0,0,0,0.4)] hover:scale-108 hover:bg-[#5B2D96] transition-all"
                      >
                        <Play className="w-8 h-8 fill-current ml-0.5" />
                      </a>
                      <p className="mt-4 text-xs text-[#E8D8FB] max-w-xs leading-relaxed">
                        {t.videos.externalHint}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Details & Linked Product */}
              <div className="md:col-span-6 p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E5D3F8] text-[#5B2D96] text-[11px] font-bold">
                    <PlatformBadgeIcon platform={activeVideo.platform} />
                    <span>{t.videos.platformLabels[activeVideo.platform]}</span>
                    <span>· {activeVideo.duration}</span>
                  </span>

                  <h3 className="mt-4 text-xl sm:text-2xl font-bold text-[#391D59] leading-snug">
                    {activeVideo.title[lang]}
                  </h3>

                  <p className="mt-3 text-sm text-[#4F3173] leading-relaxed">
                    {activeVideo.caption[lang]}
                  </p>

                  <a
                    href={activeVideo.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-shimmer mt-5 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#743FB8] text-[#FBF8FF] text-sm font-bold hover:bg-[#5B2D96] transition-colors shadow-[0_10px_24px_rgba(116,63,184,0.28)]"
                  >
                    <span>
                      {t.videos.watchOn(t.videos.platformLabels[activeVideo.platform])}
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

                {activeLinkedProduct && (
                  <div className="pt-5 border-t border-[#DCC7F5]">
                    <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#6D4C94] mb-3">
                      {t.videos.linkedProductLabel}
                    </p>
                    <div className="rounded-2xl bg-[#FBF8FF] border border-[#CCAEEB] p-3.5 flex items-center gap-3">
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#E5D3F8] shrink-0">
                        <ResilientImage
                          src={activeLinkedProduct.imageUrl}
                          alt={activeLinkedProduct.name[lang]}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#6D4C94]">
                          {activeLinkedProduct.brand}
                        </p>
                        <p className="text-xs font-bold text-[#391D59] truncate mt-0.5">
                          {activeLinkedProduct.name[lang]}
                        </p>
                        <p className="text-sm font-extrabold text-[#5B2D96] tabular-nums mt-0.5">
                          {formatPrice(
                            activeLinkedProduct.priceUAH,
                            activeLinkedProduct.pricePLN,
                            lang
                          )}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveVideo(null);
                          onOpenProduct(activeLinkedProduct);
                        }}
                        className="px-3 py-2 rounded-full border border-[#BFA0E8] bg-[#FBF8FF] text-xs font-bold text-[#391D59] hover:bg-[#E7D4FA] transition-colors cursor-pointer"
                      >
                        {t.videos.openProductBtn}
                      </button>
                      <a
                        href={activeLinkedProduct.affiliateUrl}
                        target="_blank"
                        rel="noopener noreferrer sponsored"
                        onClick={() => onAffiliateClick(activeLinkedProduct)}
                        className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-full bg-[#391D59] text-[#FBF8FF] text-xs font-bold hover:bg-[#5B2D96] transition-colors"
                      >
                        <span className="truncate">
                          {t.product.buyAt(activeLinkedProduct.storeName)}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
