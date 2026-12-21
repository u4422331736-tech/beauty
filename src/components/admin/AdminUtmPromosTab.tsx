import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Link2,
  MousePointerClick,
  Pencil,
  Plus,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import {
  AffiliateOrder,
  Lang,
  PromoChannel,
  PromoCode,
  UtmLink,
  UtmSource,
  UtmTargetSection,
} from '../../types';
import { formatPrice, TRANSLATIONS } from '../../data/translations';
import {
  removePromoCode,
  removeUtmLink,
  savePromoCode,
  saveUtmLink,
} from '../../lib/firestoreService';
import { buildUtmUrl, sanitizeCampaignSlug } from '../../lib/utmTracker';

interface AdminUtmPromosTabProps {
  lang: Lang;
  utmLinks: UtmLink[];
  promoCodes: PromoCode[];
  orders: AffiliateOrder[];
  busy: boolean;
  setBusy: (b: boolean) => void;
  setStatusNotice: (msg: string) => void;
  onRefreshData: () => Promise<void>;
}

const CHANNEL_STYLE: Record<
  string,
  { badge: string; bar: string; labelColor: string }
> = {
  tiktok: {
    badge: 'bg-[#1D1229] text-white border-[#3B2452]',
    bar: 'bg-[#391D59]',
    labelColor: 'text-[#391D59]',
  },
  instagram: {
    badge: 'bg-[#FBE7F3] text-[#9E2469] border-[#F2BCD9]',
    bar: 'bg-[#B83B82]',
    labelColor: 'text-[#9E2469]',
  },
  telegram: {
    badge: 'bg-[#E4F2FC] text-[#1A659E] border-[#BBDDF6]',
    bar: 'bg-[#2B82C9]',
    labelColor: 'text-[#1A659E]',
  },
  youtube: {
    badge: 'bg-[#FDE8E8] text-[#A82424] border-[#F5C0C0]',
    bar: 'bg-[#C93636]',
    labelColor: 'text-[#A82424]',
  },
  all: {
    badge: 'bg-[#EAE0FA] text-[#5B2D96] border-[#C9AEED]',
    bar: 'bg-[#743FB8]',
    labelColor: 'text-[#5B2D96]',
  },
  other: {
    badge: 'bg-[#EFEAF6] text-[#5B4575] border-[#D7CBE8]',
    bar: 'bg-[#866AA8]',
    labelColor: 'text-[#5B4575]',
  },
};

const MEDIUM_PRESETS: Record<UtmSource, string[]> = {
  tiktok: ['video', 'bio', 'comment'],
  instagram: ['reels', 'stories', 'bio', 'post'],
  telegram: ['channel_post', 'pinned', 'bot'],
  youtube: ['shorts', 'description', 'pinned'],
  other: ['partner', 'email', 'blog'],
};

function isExpiredDate(isoDate: string): boolean {
  if (!isoDate) return false;
  const today = new Date().toISOString().slice(0, 10);
  return isoDate < today;
}

export const AdminUtmPromosTab: React.FC<AdminUtmPromosTabProps> = ({
  lang,
  utmLinks,
  promoCodes,
  orders,
  busy,
  setBusy,
  setStatusNotice,
  onRefreshData,
}) => {
  const t = TRANSLATIONS[lang];
  const uT = t.admin.utmPromos;
  const origin = typeof window !== 'undefined' ? window.location.origin : '';

  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // UTM Form State
  const [showUtmForm, setShowUtmForm] = useState(false);
  const [editingUtmId, setEditingUtmId] = useState<string | null>(null);
  const [editingUtmCreatedAt, setEditingUtmCreatedAt] = useState<unknown>(undefined);
  const createEmptyUtm = (): Omit<UtmLink, 'id' | 'createdAt' | 'updatedAt'> => ({
    label: '',
    source: 'tiktok',
    medium: 'video',
    campaignSlug: '',
    targetSection: 'catalog',
    promoCode: '',
    visits: 0,
    affiliateClicks: 0,
  });
  const [utmForm, setUtmForm] = useState(createEmptyUtm);

  // Promo Form State
  const [showPromoForm, setShowPromoForm] = useState(false);
  const [editingPromoId, setEditingPromoId] = useState<string | null>(null);
  const [editingPromoCreatedAt, setEditingPromoCreatedAt] = useState<unknown>(undefined);
  const createEmptyPromo = (): Omit<PromoCode, 'id' | 'createdAt' | 'updatedAt'> => ({
    code: '',
    storeName: 'Makeup',
    discountLabel: '-10%',
    channel: 'all',
    expiresAt: '',
    active: true,
    copies: 0,
    note: '',
  });
  const [promoForm, setPromoForm] = useState(createEmptyPromo);

  const handleCopyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2000);
    } catch {
      setStatusNotice(text);
    }
  };

  // Channel attribution summary across TikTok, Instagram, Telegram, YouTube
  const channelSummary = useMemo(() => {
    const coreChannels: UtmSource[] = ['tiktok', 'instagram', 'telegram', 'youtube'];
    const map = new Map<
      UtmSource,
      { visits: number; clicks: number; orders: number; revenueUAH: number; revenuePLN: number }
    >();
    coreChannels.forEach((ch) =>
      map.set(ch, { visits: 0, clicks: 0, orders: 0, revenueUAH: 0, revenuePLN: 0 })
    );

    for (const link of utmLinks) {
      const bucket = map.get(link.source);
      if (bucket) {
        bucket.visits += Number(link.visits) || 0;
        bucket.clicks += Number(link.affiliateClicks) || 0;
      }
    }

    for (const order of orders) {
      const ch = order.sourceChannel as UtmSource | undefined;
      if (ch && map.has(ch)) {
        const bucket = map.get(ch)!;
        bucket.orders += 1;
        bucket.revenueUAH += Number(order.earnedUAH) || 0;
        bucket.revenuePLN += Number(order.earnedPLN) || 0;
      }
    }

    const list = coreChannels.map((channel) => ({
      channel,
      ...map.get(channel)!,
    }));
    const maxClicks = Math.max(1, ...list.map((c) => c.clicks));
    return { list, maxClicks };
  }, [utmLinks, orders]);

  // Orders grouped by UTM campaign slug & promo code
  const campaignOrderMap = useMemo(() => {
    const map = new Map<string, { count: number; uah: number; pln: number }>();
    for (const order of orders) {
      const slug = (order.utmCampaign || '').trim().toLowerCase();
      if (!slug) continue;
      const entry = map.get(slug) || { count: 0, uah: 0, pln: 0 };
      entry.count += 1;
      entry.uah += Number(order.earnedUAH) || 0;
      entry.pln += Number(order.earnedPLN) || 0;
      map.set(slug, entry);
    }
    return map;
  }, [orders]);

  const promoOrderMap = useMemo(() => {
    const map = new Map<string, { count: number; uah: number; pln: number }>();
    for (const order of orders) {
      const code = (order.promoCode || '').trim().toUpperCase();
      if (!code) continue;
      const entry = map.get(code) || { count: 0, uah: 0, pln: 0 };
      entry.count += 1;
      entry.uah += Number(order.earnedUAH) || 0;
      entry.pln += Number(order.earnedPLN) || 0;
      map.set(code, entry);
    }
    return map;
  }, [orders]);

  // UTM Handlers
  const openNewUtm = () => {
    setEditingUtmId(null);
    setEditingUtmCreatedAt(undefined);
    setUtmForm(createEmptyUtm());
    setShowUtmForm(true);
  };

  const openEditUtm = (link: UtmLink) => {
    setEditingUtmId(link.id);
    setEditingUtmCreatedAt(link.createdAt);
    setUtmForm({
      label: link.label,
      source: link.source,
      medium: link.medium,
      campaignSlug: link.campaignSlug,
      targetSection: link.targetSection,
      promoCode: link.promoCode,
      visits: link.visits,
      affiliateClicks: link.affiliateClicks,
    });
    setShowUtmForm(true);
  };

  const handleSaveUtm = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setStatusNotice('');
    try {
      const slug =
        sanitizeCampaignSlug(utmForm.campaignSlug) ||
        sanitizeCampaignSlug(`${utmForm.source}_${utmForm.label || 'link'}`);
      await saveUtmLink(
        { ...utmForm, campaignSlug: slug },
        editingUtmId || undefined,
        editingUtmCreatedAt
      );
      await onRefreshData();
      setShowUtmForm(false);
      setEditingUtmId(null);
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Error saving UTM link');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteUtm = async (id: string) => {
    setBusy(true);
    try {
      await removeUtmLink(id);
      await onRefreshData();
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Error deleting UTM link');
    } finally {
      setBusy(false);
    }
  };

  // Promo Handlers
  const openNewPromo = () => {
    setEditingPromoId(null);
    setEditingPromoCreatedAt(undefined);
    setPromoForm(createEmptyPromo());
    setShowPromoForm(true);
  };

  const openEditPromo = (promo: PromoCode) => {
    setEditingPromoId(promo.id);
    setEditingPromoCreatedAt(promo.createdAt);
    setPromoForm({
      code: promo.code,
      storeName: promo.storeName,
      discountLabel: promo.discountLabel,
      channel: promo.channel,
      expiresAt: promo.expiresAt,
      active: promo.active,
      copies: promo.copies,
      note: promo.note,
    });
    setShowPromoForm(true);
  };

  const handleSavePromo = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setStatusNotice('');
    try {
      await savePromoCode(
        { ...promoForm, code: promoForm.code.trim().toUpperCase() },
        editingPromoId || undefined,
        editingPromoCreatedAt
      );
      await onRefreshData();
      setShowPromoForm(false);
      setEditingPromoId(null);
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Error saving promo code');
    } finally {
      setBusy(false);
    }
  };

  const handleTogglePromoActive = async (promo: PromoCode) => {
    setBusy(true);
    try {
      const { id, createdAt, updatedAt, ...rest } = promo;
      void updatedAt;
      await savePromoCode({ ...rest, active: !promo.active }, id, createdAt);
      await onRefreshData();
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Error toggling promo');
    } finally {
      setBusy(false);
    }
  };

  const handleDeletePromo = async (id: string) => {
    setBusy(true);
    try {
      await removePromoCode(id);
      await onRefreshData();
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Error deleting promo');
    } finally {
      setBusy(false);
    }
  };

  const previewUrl = buildUtmUrl(origin, {
    source: utmForm.source,
    medium: utmForm.medium,
    campaignSlug: utmForm.campaignSlug || `${utmForm.source}_campaign`,
    targetSection: utmForm.targetSection,
    promoCode: utmForm.promoCode,
  });

  return (
    <div className="mt-8 space-y-8">
      {/* Header */}
      <div>
        <h2 className="font-serif text-2xl sm:text-3xl text-[#391D59]">{uT.title}</h2>
        <p className="text-sm text-[#6C5489] mt-1 max-w-3xl">{uT.subtitle}</p>
      </div>

      {/* Section 1: Channel Attribution Comparison (TikTok vs Instagram vs Telegram vs YouTube) */}
      <div className="bg-[#F9F5FE] border border-[#DECFF2] rounded-3xl p-6">
        <div className="flex items-center gap-2 mb-5">
          <TrendingUp className="w-4 h-4 text-[#743FB8]" />
          <h3 className="font-serif text-xl text-[#391D59]">{uT.channelStatsTitle}</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {channelSummary.list.map((item) => {
            const style = CHANNEL_STYLE[item.channel] || CHANNEL_STYLE.other;
            const sharePct = Math.round((item.clicks / channelSummary.maxClicks) * 100);
            const ctr = item.visits > 0 ? Math.round((item.clicks / item.visits) * 100) : 0;

            return (
              <div
                key={item.channel}
                className="rounded-2xl bg-white border border-[#E5D6F7] p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${style.badge}`}
                    >
                      {uT.channels[item.channel]}
                    </span>
                    <span className="text-[11px] font-bold text-[#6D4C94] tabular-nums">
                      CTR {ctr}%
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-xl bg-[#F8F3FD] py-2 px-1">
                      <p className="text-[10px] uppercase text-[#7C6498] font-semibold">
                        {uT.channelVisits}
                      </p>
                      <p className="text-base font-extrabold text-[#391D59] tabular-nums mt-0.5">
                        {item.visits}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#F3E9FC] py-2 px-1">
                      <p className="text-[10px] uppercase text-[#7C6498] font-semibold">
                        {uT.channelClicks}
                      </p>
                      <p className="text-base font-extrabold text-[#5B2D96] tabular-nums mt-0.5">
                        {item.clicks}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#EFE2FB] py-2 px-1">
                      <p className="text-[10px] uppercase text-[#7C6498] font-semibold">
                        {uT.channelOrders}
                      </p>
                      <p className="text-base font-extrabold text-[#743FB8] tabular-nums mt-0.5">
                        {item.orders}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#EFE6FA]">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-[#6C5489] font-medium">{uT.channelRevenue}</span>
                    <span className={`font-extrabold tabular-nums ${style.labelColor}`}>
                      {formatPrice(item.revenueUAH, item.revenuePLN, lang)}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#EFE6FA] overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${style.bar}`}
                      style={{ width: `${Math.max(item.clicks > 0 ? 8 : 0, sharePct)}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Section 2: UTM Link Builder & Tracker */}
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Link2 className="w-5 h-5 text-[#743FB8]" />
            <h3 className="font-serif text-2xl text-[#391D59]">{uT.utmSectionTitle}</h3>
          </div>
          <button
            type="button"
            onClick={openNewUtm}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#743FB8] text-[#FBF8FF] text-xs font-bold hover:bg-[#5B2D96] transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{uT.newUtmBtn}</span>
          </button>
        </div>

        {showUtmForm && (
          <form
            onSubmit={handleSaveUtm}
            className="bg-[#F9F5FE] border border-[#BD9BE8] rounded-3xl p-6 space-y-5 shadow-md"
          >
            <h4 className="font-serif text-xl text-[#391D59] pb-3 border-b border-[#E5D6F7]">
              {editingUtmId ? uT.editUtmTitle : uT.newUtmTitle}
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="sm:col-span-2 lg:col-span-1">
                <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
                  {uT.utmLabel}
                </label>
                <input
                  type="text"
                  required
                  value={utmForm.label}
                  onChange={(e) => {
                    const val = e.target.value;
                    setUtmForm((prev) => ({
                      ...prev,
                      label: val,
                      campaignSlug:
                        editingUtmId || prev.campaignSlug
                          ? prev.campaignSlug
                          : sanitizeCampaignSlug(`${prev.source}_${val.slice(0, 24)}`),
                    }));
                  }}
                  placeholder="TikTok · Огляд зимового крему"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
                  {uT.utmSource}
                </label>
                <select
                  value={utmForm.source}
                  onChange={(e) => {
                    const nextSource = e.target.value as UtmSource;
                    setUtmForm((prev) => ({
                      ...prev,
                      source: nextSource,
                      medium: MEDIUM_PRESETS[nextSource][0] || 'social',
                    }));
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
                >
                  <option value="tiktok">{uT.channels.tiktok}</option>
                  <option value="instagram">{uT.channels.instagram}</option>
                  <option value="telegram">{uT.channels.telegram}</option>
                  <option value="youtube">{uT.channels.youtube}</option>
                  <option value="other">{uT.channels.other}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
                  {uT.utmMedium}
                </label>
                <input
                  type="text"
                  required
                  value={utmForm.medium}
                  onChange={(e) => setUtmForm((prev) => ({ ...prev, medium: e.target.value }))}
                  placeholder="reels, stories, video, bio..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
                />
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {MEDIUM_PRESETS[utmForm.source].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setUtmForm((prev) => ({ ...prev, medium: preset }))}
                      className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#EFE6FA] text-[#5B2D96] hover:bg-[#DFCEF7] cursor-pointer"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
                  {uT.utmSlug}
                </label>
                <input
                  type="text"
                  required
                  value={utmForm.campaignSlug}
                  onChange={(e) =>
                    setUtmForm((prev) => ({
                      ...prev,
                      campaignSlug: sanitizeCampaignSlug(e.target.value),
                    }))
                  }
                  placeholder="tiktok_winter_spf"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
                  {uT.utmTarget}
                </label>
                <select
                  value={utmForm.targetSection}
                  onChange={(e) =>
                    setUtmForm((prev) => ({
                      ...prev,
                      targetSection: e.target.value as UtmTargetSection,
                    }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
                >
                  <option value="home">{uT.targets.home}</option>
                  <option value="reviews">{uT.targets.reviews}</option>
                  <option value="catalog">{uT.targets.catalog}</option>
                  <option value="quiz">{uT.targets.quiz}</option>
                  <option value="dupes">{uT.targets.dupes}</option>
                  <option value="videos">{uT.targets.videos}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
                  {uT.utmLinkedPromo}
                </label>
                <select
                  value={utmForm.promoCode}
                  onChange={(e) => setUtmForm((prev) => ({ ...prev, promoCode: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
                >
                  <option value="">{uT.utmNoPromo}</option>
                  {promoCodes.map((p) => (
                    <option key={p.id} value={p.code}>
                      {p.code} ({p.storeName} · {p.discountLabel})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Live Ready-to-Share URL Preview */}
            <div className="rounded-2xl bg-white border border-[#D4BEF0] p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#6D4C94] mb-1.5">
                {uT.utmPreviewUrl}
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                <code className="flex-1 text-xs text-[#391D59] bg-[#F7F1FD] px-3 py-2 rounded-xl break-all font-mono">
                  {previewUrl}
                </code>
                <button
                  type="button"
                  onClick={() => handleCopyText(previewUrl, 'preview')}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#391D59] text-white text-xs font-bold hover:bg-[#5B2D96] transition-colors cursor-pointer shrink-0"
                >
                  {copiedKey === 'preview' ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedKey === 'preview' ? uT.copiedMsg : uT.copyLinkBtn}</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={busy}
                className="px-6 py-2.5 rounded-full bg-[#743FB8] text-white text-sm font-bold hover:bg-[#5B2D96] disabled:opacity-50 cursor-pointer"
              >
                {t.admin.save}
              </button>
              <button
                type="button"
                onClick={() => setShowUtmForm(false)}
                className="px-5 py-2.5 rounded-full border border-[#D4BEF0] text-sm font-semibold text-[#5C437A] hover:bg-[#EFE6FA] cursor-pointer"
              >
                {t.admin.cancel}
              </button>
            </div>
          </form>
        )}

        {/* UTM Links List */}
        {utmLinks.length === 0 ? (
          <div className="bg-[#F9F5FE] border border-[#DECFF2] rounded-3xl p-8 text-center text-sm text-[#6C5489]">
            {uT.noUtmYet}
          </div>
        ) : (
          <div className="space-y-3">
            {utmLinks.map((link) => {
              const style = CHANNEL_STYLE[link.source] || CHANNEL_STYLE.other;
              const url = buildUtmUrl(origin, link);
              const orderStats = campaignOrderMap.get(link.campaignSlug.toLowerCase());
              const ctr =
                link.visits > 0 ? Math.round((link.affiliateClicks / link.visits) * 100) : 0;

              return (
                <div
                  key={link.id}
                  className="bg-[#F9F5FE] border border-[#DECFF2] rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${style.badge}`}
                      >
                        {uT.channels[link.source]} · {link.medium}
                      </span>
                      <span className="text-[11px] font-mono bg-white border border-[#DECFF2] px-2 py-0.5 rounded-md text-[#5B2D96]">
                        {link.campaignSlug}
                      </span>
                      {link.promoCode && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-[#EFE2FB] text-[#743FB8] px-2 py-0.5 rounded-full">
                          <Tag className="w-3 h-3" />
                          {link.promoCode}
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm sm:text-base font-bold text-[#391D59]">{link.label}</h4>
                    <p className="text-[11px] text-[#7C6498] font-mono truncate">{url}</p>
                  </div>

                  {/* Live Metrics + Actions */}
                  <div className="flex flex-wrap items-center gap-3 sm:gap-4 shrink-0">
                    <div className="flex items-center gap-3 bg-white border border-[#E5D6F7] rounded-2xl px-3.5 py-2 text-xs">
                      <div className="text-center">
                        <p className="text-[10px] text-[#7C6498]">{uT.channelVisits}</p>
                        <p className="font-extrabold text-[#391D59] tabular-nums">{link.visits}</p>
                      </div>
                      <span className="text-[#DECFF2]">|</span>
                      <div className="text-center">
                        <p className="text-[10px] text-[#7C6498]">{uT.channelClicks}</p>
                        <p className="font-extrabold text-[#743FB8] tabular-nums inline-flex items-center gap-0.5">
                          <MousePointerClick className="w-3 h-3" />
                          {link.affiliateClicks}
                        </p>
                      </div>
                      <span className="text-[#DECFF2]">|</span>
                      <div className="text-center">
                        <p className="text-[10px] text-[#7C6498]">CTR</p>
                        <p className="font-extrabold text-[#5B2D96] tabular-nums">{ctr}%</p>
                      </div>
                      <span className="text-[#DECFF2]">|</span>
                      <div className="text-center">
                        <p className="text-[10px] text-[#7C6498]">{uT.channelOrders}</p>
                        <p className="font-extrabold text-[#1F6B3B] tabular-nums inline-flex items-center gap-0.5">
                          <ShoppingBag className="w-3 h-3" />
                          {orderStats?.count || 0}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleCopyText(url, `utm-${link.id}`)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#743FB8] text-white text-xs font-bold hover:bg-[#5B2D96] transition-colors cursor-pointer"
                      >
                        {copiedKey === `utm-${link.id}` ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>{copiedKey === `utm-${link.id}` ? uT.copiedMsg : uT.copyLinkBtn}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditUtm(link)}
                        className="p-2 rounded-full border border-[#D4BEF0] text-[#4F3173] hover:bg-[#EFE6FA] cursor-pointer"
                        title={uT.editUtmTitle}
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => handleDeleteUtm(link.id)}
                        className="p-2 rounded-full border border-[#F0D5D5] text-[#8C3B3B] hover:bg-[#FDEFEF] cursor-pointer"
                        title={t.admin.delete}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Section 3: Partner Promo Codes Tracker */}
      <div className="space-y-5 pt-4 border-t border-[#DECFF2]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Tag className="w-5 h-5 text-[#743FB8]" />
            <h3 className="font-serif text-2xl text-[#391D59]">{uT.promoSectionTitle}</h3>
          </div>
          <button
            type="button"
            onClick={openNewPromo}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#391D59] text-[#FBF8FF] text-xs font-bold hover:bg-[#5B2D96] transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{uT.newPromoBtn}</span>
          </button>
        </div>

        {showPromoForm && (
          <form
            onSubmit={handleSavePromo}
            className="bg-[#F9F5FE] border border-[#BD9BE8] rounded-3xl p-6 space-y-5 shadow-md"
          >
            <h4 className="font-serif text-xl text-[#391D59] pb-3 border-b border-[#E5D6F7]">
              {editingPromoId ? uT.editPromoTitle : uT.newPromoTitle}
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
                  {uT.promoCodeField}
                </label>
                <input
                  type="text"
                  required
                  value={promoForm.code}
                  onChange={(e) =>
                    setPromoForm((prev) => ({ ...prev, code: e.target.value.toUpperCase() }))
                  }
                  placeholder="SYAIVO10"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm font-mono font-bold uppercase"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
                  {uT.promoStoreField}
                </label>
                <input
                  type="text"
                  required
                  value={promoForm.storeName}
                  onChange={(e) => setPromoForm((prev) => ({ ...prev, storeName: e.target.value }))}
                  placeholder="Makeup, Notino, Eva, iHerb..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
                  {uT.promoDiscountField}
                </label>
                <input
                  type="text"
                  required
                  value={promoForm.discountLabel}
                  onChange={(e) =>
                    setPromoForm((prev) => ({ ...prev, discountLabel: e.target.value }))
                  }
                  placeholder="-10% від 1000 ₴"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
                  {uT.promoChannelField}
                </label>
                <select
                  value={promoForm.channel}
                  onChange={(e) =>
                    setPromoForm((prev) => ({ ...prev, channel: e.target.value as PromoChannel }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
                >
                  <option value="all">{uT.channels.all}</option>
                  <option value="tiktok">{uT.channels.tiktok}</option>
                  <option value="instagram">{uT.channels.instagram}</option>
                  <option value="telegram">{uT.channels.telegram}</option>
                  <option value="youtube">{uT.channels.youtube}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
                  {uT.promoExpiresField}
                </label>
                <input
                  type="date"
                  value={promoForm.expiresAt}
                  onChange={(e) => setPromoForm((prev) => ({ ...prev, expiresAt: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
                  {uT.promoNoteField}
                </label>
                <input
                  type="text"
                  value={promoForm.note}
                  onChange={(e) => setPromoForm((prev) => ({ ...prev, note: e.target.value }))}
                  placeholder="На перше замовлення у додатку"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
                />
              </div>
            </div>

            <label className="flex items-center gap-2.5 text-xs font-semibold text-[#391D59] cursor-pointer">
              <input
                type="checkbox"
                checked={promoForm.active}
                onChange={(e) => setPromoForm((prev) => ({ ...prev, active: e.target.checked }))}
                className="w-4 h-4 accent-[#743FB8]"
              />
              <span>{uT.promoActiveField}</span>
            </label>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={busy}
                className="px-6 py-2.5 rounded-full bg-[#743FB8] text-white text-sm font-bold hover:bg-[#5B2D96] disabled:opacity-50 cursor-pointer"
              >
                {t.admin.save}
              </button>
              <button
                type="button"
                onClick={() => setShowPromoForm(false)}
                className="px-5 py-2.5 rounded-full border border-[#D4BEF0] text-sm font-semibold text-[#5C437A] hover:bg-[#EFE6FA] cursor-pointer"
              >
                {t.admin.cancel}
              </button>
            </div>
          </form>
        )}

        {promoCodes.length === 0 ? (
          <div className="bg-[#F9F5FE] border border-[#DECFF2] rounded-3xl p-8 text-center text-sm text-[#6C5489]">
            {uT.noPromoYet}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {promoCodes.map((promo) => {
              const expired = isExpiredDate(promo.expiresAt);
              const style = CHANNEL_STYLE[promo.channel] || CHANNEL_STYLE.all;
              const stats = promoOrderMap.get(promo.code.toUpperCase());

              return (
                <div
                  key={promo.id}
                  className={`rounded-3xl border p-5 flex flex-col justify-between transition-colors ${
                    promo.active && !expired
                      ? 'bg-[#F9F5FE] border-[#C9AEED]'
                      : 'bg-[#F5F2F8] border-[#E2D9EE] opacity-80'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${style.badge}`}
                      >
                        {uT.channels[promo.channel]}
                      </span>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => handleTogglePromoActive(promo)}
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold cursor-pointer ${
                          expired
                            ? 'bg-[#FDE8E8] text-[#A82424]'
                            : promo.active
                            ? 'bg-[#E2F3E8] text-[#1F6B3B]'
                            : 'bg-[#E9E3F2] text-[#6D4C94]'
                        }`}
                      >
                        {expired
                          ? uT.promoExpiredBadge
                          : promo.active
                          ? uT.promoActiveBadge
                          : uT.promoPausedBadge}
                      </button>
                    </div>

                    <div className="mt-3.5 flex items-center justify-between gap-2 rounded-2xl bg-white border border-dashed border-[#B08AE0] px-4 py-2.5">
                      <div>
                        <p className="font-mono text-lg font-extrabold tracking-wider text-[#391D59]">
                          {promo.code}
                        </p>
                        <p className="text-xs font-bold text-[#743FB8]">
                          {promo.storeName} · {promo.discountLabel}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyText(promo.code, `promo-${promo.id}`)}
                        className="w-9 h-9 rounded-full bg-[#EFE6FA] text-[#5B2D96] hover:bg-[#743FB8] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                        title={uT.copyLinkBtn}
                      >
                        {copiedKey === `promo-${promo.id}` ? (
                          <Check className="w-4 h-4" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    {promo.note && (
                      <p className="mt-2.5 text-xs text-[#5B3D80] leading-relaxed">{promo.note}</p>
                    )}
                    {promo.expiresAt && (
                      <p className="mt-1.5 text-[11px] text-[#7C6498] font-semibold">
                        → {promo.expiresAt}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-[#E5D6F7] flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3 text-xs">
                      <span className="inline-flex items-center gap-1 font-bold text-[#5B2D96] tabular-nums">
                        <Sparkles className="w-3.5 h-3.5 text-[#743FB8]" />
                        {promo.copies} {uT.promoCopies.toLowerCase()}
                      </span>
                      <span className="font-bold text-[#1F6B3B] tabular-nums">
                        {stats?.count || 0} {uT.promoOrders.toLowerCase()}
                        {stats && stats.uah > 0
                          ? ` (${formatPrice(stats.uah, stats.pln, lang)})`
                          : ''}
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEditPromo(promo)}
                        className="p-1.5 rounded-full border border-[#D4BEF0] text-[#4F3173] hover:bg-[#EFE6FA] cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => handleDeletePromo(promo.id)}
                        className="p-1.5 rounded-full border border-[#F0D5D5] text-[#8C3B3B] hover:bg-[#FDEFEF] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
