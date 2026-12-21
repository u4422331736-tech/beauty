import { Lang } from '../types';

export interface TranslateResponse {
  translations: Record<Lang, Record<string, string>>;
}

export async function autoTranslateFields(
  sourceLang: Lang,
  fields: Record<string, string>
): Promise<Record<Lang, Record<string, string>>> {
  const response = await fetch('/api/translate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sourceLang, fields }),
  });

  const data = (await response.json()) as TranslateResponse & { error?: string };
  if (!response.ok || !data.translations) {
    throw new Error(data.error || 'Auto-translation failed');
  }
  return data.translations;
}
