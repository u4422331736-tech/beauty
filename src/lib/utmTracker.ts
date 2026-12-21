import { UtmLink, UtmSource, UtmTargetSection } from '../types';

const UTM_STORAGE_KEY = 'syaivo_active_utm_v1';
const UTM_SESSION_RECORDED_KEY = 'syaivo_utm_visit_recorded_v1';
const UTM_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days attribution window

export interface ActiveUtmAttribution {
  source: string;
  medium: string;
  campaign: string;
  promo?: string;
  capturedAt: number;
}

export function sanitizeCampaignSlug(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 64);
}

export function buildUtmUrl(
  baseOrigin: string,
  params: {
    source: UtmSource;
    medium: string;
    campaignSlug: string;
    targetSection: UtmTargetSection;
    promoCode?: string;
  }
): string {
  const cleanOrigin = (baseOrigin || window.location.origin).replace(/\/+$/, '');
  const query = new URLSearchParams();
  query.set('utm_source', params.source);
  if (params.medium.trim()) {
    query.set('utm_medium', params.medium.trim().toLowerCase());
  }
  query.set('utm_campaign', sanitizeCampaignSlug(params.campaignSlug) || 'campaign');
  if (params.promoCode?.trim()) {
    query.set('promo', params.promoCode.trim().toUpperCase());
  }
  const hash = params.targetSection && params.targetSection !== 'home' ? `#${params.targetSection}` : '';
  return `${cleanOrigin}/?${query.toString()}${hash}`;
}

export function captureUtmFromCurrentUrl(): ActiveUtmAttribution | null {
  try {
    const search = new URLSearchParams(window.location.search);
    const source = (search.get('utm_source') || '').trim().toLowerCase();
    const medium = (search.get('utm_medium') || '').trim().toLowerCase();
    const campaign = sanitizeCampaignSlug(search.get('utm_campaign') || '');
    const promo = (search.get('promo') || '').trim().toUpperCase();

    if (source || campaign) {
      const attribution: ActiveUtmAttribution = {
        source: source || 'other',
        medium: medium || 'social',
        campaign,
        promo: promo || undefined,
        capturedAt: Date.now(),
      };
      localStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(attribution));
      return attribution;
    }

    return getActiveUtmAttribution();
  } catch {
    return null;
  }
}

export function getActiveUtmAttribution(): ActiveUtmAttribution | null {
  try {
    const raw = localStorage.getItem(UTM_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ActiveUtmAttribution>;
    if (!parsed || typeof parsed.capturedAt !== 'number') return null;
    if (Date.now() - parsed.capturedAt > UTM_TTL_MS) {
      localStorage.removeItem(UTM_STORAGE_KEY);
      return null;
    }
    return {
      source: parsed.source || 'other',
      medium: parsed.medium || 'social',
      campaign: parsed.campaign || '',
      promo: parsed.promo,
      capturedAt: parsed.capturedAt,
    };
  } catch {
    return null;
  }
}

export function findMatchingUtmLink(
  utmLinks: UtmLink[],
  attribution: ActiveUtmAttribution | null
): UtmLink | null {
  if (!attribution || utmLinks.length === 0) return null;
  if (attribution.campaign) {
    const exact = utmLinks.find(
      (link) => link.campaignSlug.toLowerCase() === attribution.campaign.toLowerCase()
    );
    if (exact) return exact;
  }
  // Fallback: match the first campaign for that exact source if no campaign slug was provided
  if (attribution.source) {
    const bySource = utmLinks.find(
      (link) => link.source.toLowerCase() === attribution.source.toLowerCase()
    );
    if (bySource) return bySource;
  }
  return null;
}

export function hasRecordedSessionVisit(linkId: string): boolean {
  try {
    const raw = sessionStorage.getItem(UTM_SESSION_RECORDED_KEY);
    if (!raw) return false;
    const list = JSON.parse(raw) as string[];
    return Array.isArray(list) && list.includes(linkId);
  } catch {
    return false;
  }
}

export function markSessionVisitRecorded(linkId: string): void {
  try {
    const raw = sessionStorage.getItem(UTM_SESSION_RECORDED_KEY);
    const list = raw ? (JSON.parse(raw) as string[]) : [];
    if (!list.includes(linkId)) {
      list.push(linkId);
      sessionStorage.setItem(UTM_SESSION_RECORDED_KEY, JSON.stringify(list));
    }
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}
