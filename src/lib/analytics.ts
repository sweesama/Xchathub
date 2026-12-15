/**
 * analytics.ts — Single client-side entry point for GA4 + Consent Mode v2.
 *
 * Guarantees deterministic execution order regardless of Astro script bundling:
 *   1. window.dataLayer + window.gtag shim (pushes real Arguments objects)
 *   2. gtag('consent', 'default', ...) from localStorage
 *   3. gtag('js', new Date()) + gtag('config', GA_ID)
 *   4. Async load of https://www.googletagmanager.com/gtag/js
 *
 * Every consent update or custom event calls initAnalytics() first so
 * `consent default` always precedes `consent update` and `event`.
 */

export const GA_MEASUREMENT_ID = 'G-3J5D4C9DPK';
export const CONSENT_STORAGE_KEY = 'xchat-cookie-consent';

type GaWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

let initialized = false;

function readSavedConsent(): string | null {
  try {
    return localStorage.getItem(CONSENT_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function initAnalytics(): void {
  if (typeof window === 'undefined' || initialized) return;
  initialized = true;

  const w = window as GaWindow;
  w.dataLayer = w.dataLayer || [];
  if (typeof w.gtag !== 'function') {
    // gtag.js requires real Arguments objects in dataLayer, not plain arrays.
    w.gtag = function gtag() {
      w.dataLayer!.push(arguments);
    };
  }

  const analyticsGranted = readSavedConsent() === 'accepted';
  w.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: analyticsGranted ? 'granted' : 'denied',
    wait_for_update: 500,
  });

  w.gtag('js', new Date());
  w.gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true });

  if (!document.querySelector(`script[src*="googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}"]`)) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);
  }
}

export function updateAnalyticsConsent(granted: boolean): void {
  if (typeof window === 'undefined') return;
  initAnalytics();
  const w = window as GaWindow;
  w.gtag?.('consent', 'update', {
    analytics_storage: granted ? 'granted' : 'denied',
  });
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>,
): void {
  if (typeof window === 'undefined') return;
  initAnalytics();
  const w = window as GaWindow;
  w.gtag?.('event', eventName, params ?? {});
}
