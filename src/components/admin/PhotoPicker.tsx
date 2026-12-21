import React, { useRef, useState } from 'react';
import { Image as ImageIcon, Link2, Upload } from 'lucide-react';
import { Lang } from '../../types';
import { TRANSLATIONS } from '../../data/translations';
import { STUDIO_PHOTO_GALLERY } from '../../data/demoData';
import { compressImageFile } from '../../lib/firestoreService';
import { ResilientImage } from '../ResilientImage';

interface PhotoPickerProps {
  value: string;
  onChange: (url: string) => void;
  lang: Lang;
  label: string;
}

export const PhotoPicker: React.FC<PhotoPickerProps> = ({ value, onChange, lang, label }) => {
  const t = TRANSLATIONS[lang];
  const [mode, setMode] = useState<'url' | 'gallery' | 'upload'>('upload');
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadStatus('');
    try {
      const optimized = await compressImageFile(file);
      onChange(optimized);
      setUploadStatus(t.admin.uploadSuccess);
    } catch {
      setUploadStatus('Error processing image');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="text-xs font-bold uppercase tracking-[0.12em] text-[#633D94]">
          {label}
        </label>
        <div className="flex items-center gap-1 bg-[#EFE6FA] p-1 rounded-full border border-[#DECFF2]">
          <button
            type="button"
            onClick={() => setMode('upload')}
            className={`px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              mode === 'upload' ? 'bg-[#7C52B0] text-white shadow-xs' : 'text-[#5C437A]'
            }`}
          >
            <Upload className="w-3.5 h-3.5" />
            <span>{t.admin.photoUploadTab}</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('url')}
            className={`px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              mode === 'url' ? 'bg-[#7C52B0] text-white shadow-xs' : 'text-[#5C437A]'
            }`}
          >
            <Link2 className="w-3.5 h-3.5" />
            <span>{t.admin.photoUrlTab}</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('gallery')}
            className={`px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              mode === 'gallery' ? 'bg-[#7C52B0] text-white shadow-xs' : 'text-[#5C437A]'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span>{t.admin.photoGalleryTab}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
        {/* Live Preview */}
        <div className="sm:col-span-4 aspect-[4/3] rounded-2xl bg-[#EFE6FA] border border-[#DECFF2] overflow-hidden">
          <ResilientImage
            src={value}
            alt={label}
            className="w-full h-full object-cover"
            fallbackLabel={label}
          />
        </div>

        {/* Picker Controls */}
        <div className="sm:col-span-8">
          {mode === 'url' && (
            <input
              type="text"
              value={value.startsWith('data:') ? '' : value}
              onChange={(e) => onChange(e.target.value)}
              placeholder="https://... or /src/assets/images/..."
              className="w-full px-4 py-2.5 rounded-2xl bg-[#F9F5FE] border border-[#D4BEF0] text-sm text-[#472B66] focus:outline-none focus:border-[#7C52B0]"
            />
          )}

          {mode === 'upload' && (
            <div className="rounded-2xl border border-dashed border-[#BA9EE0] bg-[#F3ECFC] p-5 text-center">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelected}
                className="hidden"
                id={`photo-upload-${label.replace(/\s+/g, '-')}`}
              />
              <button
                type="button"
                disabled={uploading}
                onClick={() => fileInputRef.current?.click()}
                className="btn-shimmer px-5 py-2.5 rounded-full bg-[#7C52B0] text-[#FBF9FE] text-xs font-semibold hover:bg-[#633D94] transition-colors cursor-pointer disabled:opacity-50"
              >
                {uploading ? '...' : t.admin.photoUploadTab}
              </button>
              <p className="text-xs text-[#6C5489] mt-2.5 leading-relaxed">
                {t.admin.uploadDropHint}
              </p>
              {uploadStatus && (
                <p className="text-xs text-[#633D94] font-semibold mt-2">{uploadStatus}</p>
              )}
            </div>
          )}

          {mode === 'gallery' && (
            <div className="grid grid-cols-3 gap-2.5">
              {STUDIO_PHOTO_GALLERY.map((photo) => {
                const selected = value === photo.url;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => onChange(photo.url)}
                    className={`relative aspect-[4/3] rounded-2xl overflow-hidden border-2 transition-all cursor-pointer ${
                      selected ? 'border-[#7C52B0]' : 'border-transparent hover:border-[#C5AEE4]'
                    }`}
                    title={photo.label[lang]}
                  >
                    <ResilientImage
                      src={photo.url}
                      alt={photo.label[lang]}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
