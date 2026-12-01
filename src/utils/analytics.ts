/**
 * Privacy-preserving campaign attribution parser.
 * Safely captures UTM parameters into sessionStorage without storing PII or transmitting data.
 */

export interface UtmCampaignData {
  source?: string;
  medium?: string;
  campaign?: string;
  term?: string;
  content?: string;
  timestamp: string;
}

const STORAGE_KEY = 'srs_campaign_attribution';

export const initUtmTracking = (): UtmCampaignData | null => {
  try {
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get('utm_source');
    const utmMedium = params.get('utm_medium');
    const utmCampaign = params.get('utm_campaign');
    const utmTerm = params.get('utm_term');
    const utmContent = params.get('utm_content');

    if (utmSource || utmMedium || utmCampaign) {
      const data: UtmCampaignData = {
        source: utmSource || undefined,
        medium: utmMedium || undefined,
        campaign: utmCampaign || undefined,
        term: utmTerm || undefined,
        content: utmContent || undefined,
        timestamp: new Date().toISOString()
      };
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      return data;
    }

    const stored = sessionStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};

export const getStoredUtm = (): UtmCampaignData | null => {
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};
