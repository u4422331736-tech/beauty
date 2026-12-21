import React, { useState } from 'react';
import { ExternalLink, Film, Languages, Loader2, Pencil, Plus, Scale, Trash2 } from 'lucide-react';
import {
  Category,
  DupeComparison,
  Lang,
  LocalizedText,
  Product,
  VideoPlatform,
  VideoReel,
} from '../../types';
import { formatPrice, TRANSLATIONS } from '../../data/translations';
import { EDITORIAL_IMAGES } from '../../data/demoData';
import {
  removeDupe,
  removeVideo,
  saveDupe,
  saveVideo,
} from '../../lib/firestoreService';
import { autoTranslateFields } from '../../lib/translateClient';
import { ResilientImage } from '../ResilientImage';
import { PhotoPicker } from './PhotoPicker';

function emptyLocalized(): LocalizedText {
  return { ua: '', pl: '', ru: '' };
}

interface AdminDupesTabProps {
  lang: Lang;
  dupes: DupeComparison[];
  products: Product[];
  busy: boolean;
  setBusy: (b: boolean) => void;
  setStatusNotice: (msg: string) => void;
  onRefreshData: () => Promise<void>;
}

export const AdminDupesTab: React.FC<AdminDupesTabProps> = ({
  lang,
  dupes,
  products,
  busy,
  setBusy,
  setStatusNotice,
  onRefreshData,
}) => {
  const t = TRANSLATIONS[lang];
  const [formLang, setFormLang] = useState<Lang>(lang);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingCreatedAt, setEditingCreatedAt] = useState<unknown>(undefined);

  const createEmptyDupe = (): Omit<DupeComparison, 'id' | 'createdAt' | 'updatedAt'> => ({
    category: 'face',
    luxeBrand: '',
    luxeName: emptyLocalized(),
    luxePriceUAH: 4500,
    luxePricePLN: 480,
    budgetProductId: products[0]?.id || '',
    sharedActives: '',
    verdict: emptyLocalized(),
    similarityPct: 90,
  });

  const [form, setForm] = useState(createEmptyDupe);
  const [translating, setTranslating] = useState(false);

  const handleAutoTranslateDupe = async () => {
    setTranslating(true);
    setStatusNotice('');
    try {
      const translated = await autoTranslateFields(formLang, {
        luxeName: form.luxeName[formLang],
        verdict: form.verdict[formLang],
      });
      setForm((prev) => ({
        ...prev,
        luxeName: {
          ua: translated.ua.luxeName || prev.luxeName.ua,
          pl: translated.pl.luxeName || prev.luxeName.pl,
          ru: translated.ru.luxeName || prev.luxeName.ru,
        },
        verdict: {
          ua: translated.ua.verdict || prev.verdict.ua,
          pl: translated.pl.verdict || prev.verdict.pl,
          ru: translated.ru.verdict || prev.verdict.ru,
        },
      }));
      setStatusNotice(t.admin.autoTranslateDone);
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Auto-translation failed');
    } finally {
      setTranslating(false);
    }
  };

  const openNew = () => {
    setEditingId(null);
    setEditingCreatedAt(undefined);
    setForm(createEmptyDupe());
    setShowForm(true);
  };

  const openEdit = (dupe: DupeComparison) => {
    setEditingId(dupe.id);
    setEditingCreatedAt(dupe.createdAt);
    setForm({
      category: dupe.category,
      luxeBrand: dupe.luxeBrand,
      luxeName: { ...dupe.luxeName },
      luxePriceUAH: dupe.luxePriceUAH,
      luxePricePLN: dupe.luxePricePLN,
      budgetProductId: dupe.budgetProductId,
      sharedActives: dupe.sharedActives,
      verdict: { ...dupe.verdict },
      similarityPct: dupe.similarityPct,
    });
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setStatusNotice('');
    try {
      await saveDupe(form, editingId || undefined, editingCreatedAt);
      await onRefreshData();
      setShowForm(false);
      setEditingId(null);
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Error saving dupe comparison');
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (id: string) => {
    setBusy(true);
    try {
      await removeDupe(id);
      await onRefreshData();
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Error deleting dupe comparison');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mt-8">
      {!showForm ? (
        <>
          <div className="flex justify-end mb-5">
            <button
              type="button"
              onClick={openNew}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#743FB8] text-[#FBF8FF] text-sm font-medium hover:bg-[#5B2D96] transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{t.admin.newDupe}</span>
            </button>
          </div>

          <div className="space-y-4">
            {dupes.map((dupe) => {
              const budget = products.find((p) => p.id === dupe.budgetProductId);
              return (
                <div
                  key={dupe.id}
                  className="bg-[#F9F5FE] border border-[#DECFF2] rounded-3xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#6D4C94]">
                      <Scale className="w-3.5 h-3.5 text-[#743FB8]" />
                      <span className="uppercase tracking-wider font-semibold">
                        {t.categories[dupe.category]}
                      </span>
                      <span>·</span>
                      <span className="font-bold text-[#5B2D96]">{dupe.similarityPct}%</span>
                    </div>
                    <h3 className="text-base font-bold text-[#391D59] mt-1">
                      {dupe.luxeBrand} {dupe.luxeName[lang]}{' '}
                      <span className="text-[#743FB8] font-extrabold mx-1">vs</span>{' '}
                      {budget ? `${budget.brand} ${budget.name[lang]}` : dupe.budgetProductId}
                    </h3>
                    <p className="text-xs text-[#6C5489] mt-1">
                      {formatPrice(dupe.luxePriceUAH, dupe.luxePricePLN, lang)} →{' '}
                      {budget ? formatPrice(budget.priceUAH, budget.pricePLN, lang) : '—'}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEdit(dupe)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#D4BEF0] text-xs font-medium text-[#472B66] hover:bg-[#EFE6FA] cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span>{t.admin.editDupe}</span>
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => handleDelete(dupe.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#F0D5D5] text-xs font-medium text-[#8C3B3B] hover:bg-[#FDEFEF] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="bg-[#F9F5FE] border border-[#DECFF2] rounded-3xl p-6 sm:p-8 space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E5D6F7]">
            <h2 className="font-serif text-2xl text-[#391D59]">
              {editingId ? t.admin.editDupe : t.admin.newDupe}
            </h2>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                disabled={translating || busy}
                onClick={handleAutoTranslateDupe}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#391D59] text-[#FBF8FF] text-xs font-bold hover:bg-[#5B2D96] transition-colors cursor-pointer disabled:opacity-50"
              >
                {translating ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Languages className="w-3.5 h-3.5" />
                )}
                <span>{translating ? t.admin.autoTranslating : t.admin.autoTranslateBtn}</span>
              </button>
              <div className="flex items-center gap-1.5 bg-[#EFE6FA] p-1 rounded-full">
                {(['ua', 'pl', 'ru'] as Lang[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setFormLang(code)}
                    className={`px-3 py-1 rounded-full text-xs uppercase font-bold cursor-pointer ${
                      formLang === code ? 'bg-[#743FB8] text-white' : 'text-[#5C437A]'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
                {t.admin.fields.luxeBrand}
              </label>
              <input
                type="text"
                required
                value={form.luxeBrand}
                onChange={(e) => setForm((prev) => ({ ...prev, luxeBrand: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
                {t.admin.fields.luxeName} ({formLang.toUpperCase()})
              </label>
              <input
                type="text"
                required
                value={form.luxeName[formLang]}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    luxeName: { ...prev.luxeName, [formLang]: e.target.value },
                  }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
                {t.admin.fields.category}
              </label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, category: e.target.value as Category }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
              >
                <option value="face">{t.categories.face}</option>
                <option value="body">{t.categories.body}</option>
                <option value="hair">{t.categories.hair}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
                {t.admin.fields.luxePriceUAH}
              </label>
              <input
                type="number"
                min={0}
                max={150000}
                value={form.luxePriceUAH}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, luxePriceUAH: Number(e.target.value) || 0 }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
                {t.admin.fields.luxePricePLN}
              </label>
              <input
                type="number"
                min={0}
                max={40000}
                value={form.luxePricePLN}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, luxePricePLN: Number(e.target.value) || 0 }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
                {t.admin.fields.similarityPct}
              </label>
              <input
                type="number"
                min={50}
                max={100}
                value={form.similarityPct}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, similarityPct: Number(e.target.value) || 90 }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
              {t.admin.fields.budgetProduct}
            </label>
            <select
              required
              value={form.budgetProductId}
              onChange={(e) => setForm((prev) => ({ ...prev, budgetProductId: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.brand} — {p.name[lang]} ({formatPrice(p.priceUAH, p.pricePLN, lang)})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
              {t.admin.fields.sharedActives}
            </label>
            <input
              type="text"
              value={form.sharedActives}
              onChange={(e) => setForm((prev) => ({ ...prev, sharedActives: e.target.value }))}
              placeholder="Ceramides, Panthenol, Hyaluronic Acid..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
              {t.admin.fields.verdict} ({formLang.toUpperCase()})
            </label>
            <textarea
              rows={3}
              required
              value={form.verdict[formLang]}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  verdict: { ...prev.verdict, [formLang]: e.target.value },
                }))
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
            />
          </div>

          <div className="pt-4 border-t border-[#E5D6F7] flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-5 py-2.5 rounded-xl border border-[#D4BEF0] text-sm font-medium text-[#5C437A] hover:bg-[#EFE6FA] cursor-pointer"
            >
              {t.admin.cancel}
            </button>
            <button
              type="submit"
              disabled={busy}
              className="px-6 py-2.5 rounded-full bg-[#743FB8] text-[#FBF8FF] text-sm font-medium hover:bg-[#5B2D96] cursor-pointer disabled:opacity-50"
            >
              {busy ? t.admin.saving : t.admin.save}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

interface AdminVideosTabProps {
  lang: Lang;
  videos: VideoReel[];
  products: Product[];
  busy: boolean;
  setBusy: (b: boolean) => void;
  setStatusNotice: (msg: string) => void;
  onRefreshData: () => Promise<void>;
}

export const AdminVideosTab: React.FC<AdminVideosTabProps> = ({
  lang,
  videos,
  products,
  busy,
  setBusy,
  setStatusNotice,
  onRefreshData,
}) => {
  const t = TRANSLATIONS[lang];
  const [formLang, setFormLang] = useState<Lang>(lang);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingCreatedAt, setEditingCreatedAt] = useState<unknown>(undefined);

  const createEmptyVideo = (): Omit<VideoReel, 'id' | 'createdAt' | 'updatedAt'> => ({
    title: emptyLocalized(),
    caption: emptyLocalized(),
    platform: 'instagram',
    videoUrl: 'https://www.instagram.com/reels/',
    coverImage: EDITORIAL_IMAGES.koreanEssence,
    duration: '0:35',
    linkedProductId: products[0]?.id || '',
    publishedDate: new Date().toISOString().slice(0, 10),
  });

  const [form, setForm] = useState(createEmptyVideo);
  const [translating, setTranslating] = useState(false);

  const handleAutoTranslateVideo = async () => {
    setTranslating(true);
    setStatusNotice('');
    try {
      const translated = await autoTranslateFields(formLang, {
        title: form.title[formLang],
        caption: form.caption[formLang],
      });
      setForm((prev) => ({
        ...prev,
        title: {
          ua: translated.ua.title || prev.title.ua,
          pl: translated.pl.title || prev.title.pl,
          ru: translated.ru.title || prev.title.ru,
        },
        caption: {
          ua: translated.ua.caption || prev.caption.ua,
          pl: translated.pl.caption || prev.caption.pl,
          ru: translated.ru.caption || prev.caption.ru,
        },
      }));
      setStatusNotice(t.admin.autoTranslateDone);
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Auto-translation failed');
    } finally {
      setTranslating(false);
    }
  };

  const openNew = () => {
    setEditingId(null);
    setEditingCreatedAt(undefined);
    setForm(createEmptyVideo());
    setShowForm(true);
  };

  const openEdit = (video: VideoReel) => {
    setEditingId(video.id);
    setEditingCreatedAt(video.createdAt);
    setForm({
      title: { ...video.title },
      caption: { ...video.caption },
      platform: video.platform,
      videoUrl: video.videoUrl,
      coverImage: video.coverImage,
      duration: video.duration,
      linkedProductId: video.linkedProductId,
      publishedDate: video.publishedDate,
    });
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setStatusNotice('');
    try {
      await saveVideo(form, editingId || undefined, editingCreatedAt);
      await onRefreshData();
      setShowForm(false);
      setEditingId(null);
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Error saving video');
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (id: string) => {
    setBusy(true);
    try {
      await removeVideo(id);
      await onRefreshData();
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Error deleting video');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mt-8">
      {!showForm ? (
        <>
          <div className="flex justify-end mb-5">
            <button
              type="button"
              onClick={openNew}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#743FB8] text-[#FBF8FF] text-sm font-medium hover:bg-[#5B2D96] transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{t.admin.newVideo}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {videos.map((video) => {
              const linked = products.find((p) => p.id === video.linkedProductId);
              return (
                <div
                  key={video.id}
                  className="bg-[#F9F5FE] border border-[#DECFF2] rounded-3xl p-4 flex items-center gap-4"
                >
                  <div className="w-20 h-24 rounded-2xl overflow-hidden bg-[#E5D3F8] shrink-0">
                    <ResilientImage
                      src={video.coverImage}
                      alt={video.title[lang]}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-[11px] font-bold text-[#743FB8]">
                      <Film className="w-3.5 h-3.5" />
                      <span>{t.videos.platformLabels[video.platform]}</span>
                      <span className="text-[#6D4C94]">· {video.duration}</span>
                    </div>
                    <h3 className="text-sm font-bold text-[#391D59] mt-1 line-clamp-2">
                      {video.title[lang]}
                    </h3>
                    {linked && (
                      <p className="text-xs text-[#6C5489] truncate mt-0.5">
                        {linked.brand} · {linked.name[lang]}
                      </p>
                    )}
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <a
                        href={video.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#EFE6FA] text-[11px] font-semibold text-[#5B2D96] hover:bg-[#E2D1F7]"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span>URL</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => openEdit(video)}
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-lg border border-[#D4BEF0] text-[11px] font-semibold text-[#472B66] hover:bg-[#EFE6FA] cursor-pointer"
                      >
                        <Pencil className="w-3 h-3" />
                        <span>{t.admin.editVideo}</span>
                      </button>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => handleDelete(video.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#F0D5D5] text-[11px] font-semibold text-[#8C3B3B] hover:bg-[#FDEFEF] cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="bg-[#F9F5FE] border border-[#DECFF2] rounded-3xl p-6 sm:p-8 space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E5D6F7]">
            <h2 className="font-serif text-2xl text-[#391D59]">
              {editingId ? t.admin.editVideo : t.admin.newVideo}
            </h2>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                disabled={translating || busy}
                onClick={handleAutoTranslateVideo}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#391D59] text-[#FBF8FF] text-xs font-bold hover:bg-[#5B2D96] transition-colors cursor-pointer disabled:opacity-50"
              >
                {translating ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Languages className="w-3.5 h-3.5" />
                )}
                <span>{translating ? t.admin.autoTranslating : t.admin.autoTranslateBtn}</span>
              </button>
              <div className="flex items-center gap-1.5 bg-[#EFE6FA] p-1 rounded-full">
                {(['ua', 'pl', 'ru'] as Lang[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setFormLang(code)}
                    className={`px-3 py-1 rounded-full text-xs uppercase font-bold cursor-pointer ${
                      formLang === code ? 'bg-[#743FB8] text-white' : 'text-[#5C437A]'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
                {t.admin.fields.videoPlatform}
              </label>
              <select
                value={form.platform}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, platform: e.target.value as VideoPlatform }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
              >
                <option value="instagram">Instagram Reels</option>
                <option value="tiktok">TikTok</option>
                <option value="youtube">YouTube Shorts</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
                {t.admin.fields.videoDuration}
              </label>
              <input
                type="text"
                required
                value={form.duration}
                onChange={(e) => setForm((prev) => ({ ...prev, duration: e.target.value }))}
                placeholder="0:38"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
                {t.admin.fields.publishedDate}
              </label>
              <input
                type="date"
                required
                value={form.publishedDate}
                onChange={(e) => setForm((prev) => ({ ...prev, publishedDate: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
              {t.admin.fields.videoUrl}
            </label>
            <input
              type="url"
              required
              value={form.videoUrl}
              onChange={(e) => setForm((prev) => ({ ...prev, videoUrl: e.target.value }))}
              placeholder="https://www.instagram.com/reel/..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
              {t.admin.fields.title} ({formLang.toUpperCase()})
            </label>
            <input
              type="text"
              required
              value={form.title[formLang]}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  title: { ...prev.title, [formLang]: e.target.value },
                }))
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
              {t.admin.fields.videoCaption} ({formLang.toUpperCase()})
            </label>
            <textarea
              rows={3}
              required
              value={form.caption[formLang]}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  caption: { ...prev.caption, [formLang]: e.target.value },
                }))
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#633D94] mb-1.5">
              {t.admin.fields.linkedProduct}
            </label>
            <select
              value={form.linkedProductId}
              onChange={(e) => setForm((prev) => ({ ...prev, linkedProductId: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4BEF0] bg-white text-sm"
            >
              <option value="">{t.admin.fields.noLinkedProduct}</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.brand} — {p.name[lang]}
                </option>
              ))}
            </select>
          </div>

          <PhotoPicker
            value={form.coverImage}
            onChange={(url) => setForm((prev) => ({ ...prev, coverImage: url }))}
            lang={lang}
            label={t.admin.fields.coverImage}
          />

          <div className="pt-4 border-t border-[#E5D6F7] flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-5 py-2.5 rounded-xl border border-[#D4BEF0] text-sm font-medium text-[#5C437A] hover:bg-[#EFE6FA] cursor-pointer"
            >
              {t.admin.cancel}
            </button>
            <button
              type="submit"
              disabled={busy}
              className="px-6 py-2.5 rounded-full bg-[#743FB8] text-[#FBF8FF] text-sm font-medium hover:bg-[#5B2D96] cursor-pointer disabled:opacity-50"
            >
              {busy ? t.admin.saving : t.admin.save}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
