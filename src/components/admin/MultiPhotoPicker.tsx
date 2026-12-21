import React, { useState } from 'react';
import { Images, Plus, Star, Trash2 } from 'lucide-react';
import { Lang } from '../../types';
import { TRANSLATIONS } from '../../data/translations';
import { ResilientImage } from '../ResilientImage';
import { PhotoPicker } from './PhotoPicker';

interface MultiPhotoPickerProps {
  images: string[];
  onChange: (nextImages: string[]) => void;
  lang: Lang;
}

export const MultiPhotoPicker: React.FC<MultiPhotoPickerProps> = ({
  images,
  onChange,
  lang,
}) => {
  const t = TRANSLATIONS[lang];
  const slots = [0, 1, 2];
  const [activeSlot, setActiveSlot] = useState(0);

  const normalized = images.filter(Boolean).slice(0, 3);
  const currentUrl = normalized[activeSlot] || '';

  const handleSlotChange = (url: string) => {
    const next = [...normalized];
    if (activeSlot < next.length) {
      if (url.trim()) {
        next[activeSlot] = url.trim();
      } else {
        next.splice(activeSlot, 1);
      }
    } else if (url.trim()) {
      next.push(url.trim());
    }
    onChange(next.slice(0, 3));
  };

  const handleRemoveSlot = (idx: number) => {
    const next = normalized.filter((_, i) => i !== idx);
    onChange(next);
    if (activeSlot >= next.length && activeSlot > 0) {
      setActiveSlot(Math.max(0, next.length - 1));
    }
  };

  const handleMakeMain = (idx: number) => {
    if (idx <= 0 || idx >= normalized.length) return;
    const chosen = normalized[idx];
    const rest = normalized.filter((_, i) => i !== idx);
    onChange([chosen, ...rest]);
    setActiveSlot(0);
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#633D94]">
          <Images className="w-4 h-4" />
          <span>{t.admin.multiPhotoLabel}</span>
        </label>
        <p className="text-xs text-[#6C5489] mt-1">{t.admin.multiPhotoHint}</p>
      </div>

      {/* 3 Visual Photo Slots */}
      <div className="grid grid-cols-3 gap-3">
        {slots.map((slotIdx) => {
          const url = normalized[slotIdx];
          const isSelected = activeSlot === slotIdx;
          const canAddHere = slotIdx <= normalized.length;

          return (
            <div
              key={slotIdx}
              onClick={() => {
                if (canAddHere) setActiveSlot(slotIdx);
              }}
              className={`relative rounded-2xl border-2 overflow-hidden transition-all ${
                isSelected
                  ? 'border-[#743FB8] ring-2 ring-[#743FB8]/25 bg-[#F5EEFE]'
                  : 'border-[#D4BEF0] bg-white hover:border-[#9E73D8]'
              } ${canAddHere ? 'cursor-pointer' : 'opacity-50 cursor-not-allowed'}`}
            >
              <div className="aspect-[4/3] w-full bg-[#EFE6FA] flex items-center justify-center overflow-hidden">
                {url ? (
                  <ResilientImage
                    src={url}
                    alt={t.admin.photoSlot(slotIdx + 1)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-1 text-[#7C52B0]">
                    <Plus className="w-5 h-5" />
                    <span className="text-[11px] font-semibold">
                      {t.admin.photoSlot(slotIdx + 1)}
                    </span>
                  </div>
                )}
              </div>

              {/* Slot Controls */}
              <div className="px-2.5 py-2 flex items-center justify-between gap-1 bg-[#F9F5FE] border-t border-[#E5D6F7]">
                <span className="text-[10.5px] font-bold text-[#4F3173] truncate">
                  {slotIdx === 0 && url ? t.admin.mainPhotoBadge : t.admin.photoSlot(slotIdx + 1)}
                </span>

                {url && (
                  <div className="flex items-center gap-1 shrink-0">
                    {slotIdx > 0 && (
                      <button
                        type="button"
                        title={t.admin.makeMainPhoto}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMakeMain(slotIdx);
                        }}
                        className="p-1 rounded-md text-[#743FB8] hover:bg-[#E5D3F8] cursor-pointer"
                      >
                        <Star className="w-3.5 h-3.5" />
                      </button>
                    )}
                    {normalized.length > 1 && (
                      <button
                        type="button"
                        title={t.admin.delete}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemoveSlot(slotIdx);
                        }}
                        className="p-1 rounded-md text-[#8C3B3B] hover:bg-[#FDEFEF] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* PhotoPicker for the Selected Slot */}
      <div className="p-4 rounded-2xl bg-white border border-[#DECFF2]">
        <PhotoPicker
          value={currentUrl}
          onChange={handleSlotChange}
          lang={lang}
          label={`${t.admin.photoSlot(activeSlot + 1)}${activeSlot === 0 ? ` (${t.admin.mainPhotoBadge})` : ''}`}
        />
      </div>
    </div>
  );
};
