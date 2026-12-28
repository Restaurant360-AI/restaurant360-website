/**
 * Google tag / Search Console IDs for the marketing site.
 *
 * These IDs are public by nature (they ship in every page's HTML). They are read
 * at build time from PUBLIC_* environment variables, which the Pages workflow
 * fills from GitHub repository variables (Settings → Secrets and variables →
 * Actions → Variables). When an ID is empty, nothing for it is emitted, so local
 * builds and previews send no tracking data by default.
 *
 * To try tracking locally: PUBLIC_GA4_ID=G-TEST123 npm run dev
 */
const env = import.meta.env;

export const GA4_ID: string = (env.PUBLIC_GA4_ID ?? '').trim();
export const ADS_ID: string = (env.PUBLIC_ADS_ID ?? '').trim();
export const ADS_LEAD_LABEL: string = (env.PUBLIC_ADS_LEAD_LABEL ?? '').trim();
export const GSC_VERIFICATION: string = (env.PUBLIC_GSC_VERIFICATION ?? '').trim();

/** Any Google tag configured → load gtag.js and show the consent banner. */
export const TRACKING_ENABLED = Boolean(GA4_ID || ADS_ID);

/** The first configured ID is used in the gtag.js loader URL. */
export const GTAG_LOADER_ID = GA4_ID || ADS_ID;

/** Full send_to for the Google Ads lead conversion, or '' if not configured. */
export const ADS_LEAD_SEND_TO = ADS_ID && ADS_LEAD_LABEL ? `${ADS_ID}/${ADS_LEAD_LABEL}` : '';

/** localStorage key holding the visitor's cookie choice: 'granted' | 'denied'. */
export const CONSENT_KEY = 'r360_consent';

/**
 * ISO 3166-1 alpha-2 region codes where Consent Mode v2 defaults to 'denied'
 * until the visitor opts in (27 EU member states + IS, LI, NO + GB + CH).
 */
export const EEA_UK_CH_REGIONS: readonly string[] = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR',
  'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK',
  'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH',
];
