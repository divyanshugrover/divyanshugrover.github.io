/**
 * Google Analytics 4 measurement ID ("G-..."). Empty means analytics is off and no Google code
 * is put on any page. The PUBLIC_GA4_ID build variable, if set, wins over the value here.
 */
const GA4_ID = "G-R81RLWP22N";

const raw = String(import.meta.env.PUBLIC_GA4_ID || GA4_ID).trim();
export const GA4_MEASUREMENT_ID = /^G-[A-Z0-9]{4,16}$/.test(raw) ? raw : "";

declare global {
  interface Window {
    /** Set by src/components/Analytics.astro when GA4 is on; absent otherwise. */
    trackEvent?: (name: string, params?: Record<string, string | number>) => void;
  }
}
