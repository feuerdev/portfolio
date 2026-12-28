type CaptureResult = { properties: Record<string, unknown> };
type PostHog = {
  init: (key: string, config: Record<string, unknown>) => void;
  capture: (event: string, properties: Record<string, unknown>, options: Record<string, unknown>) => void;
};

declare global {
  interface Window { posthog?: PostHog; doNotTrack?: string }
}

function trackingAllowed(): boolean {
  const optedOut = [navigator.doNotTrack, window.doNotTrack].some(value => value === '1' || value === 'yes');
  return location.protocol === 'https:' && location.hostname === 'feuer.dev'
    && ['/', '/index.html'].includes(location.pathname)
    && !optedOut
    && !(navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl;
}

function referringOrigin(referrer: unknown): string {
  try {
    const url = new URL(String(referrer));
    return ['http:', 'https:'].includes(url.protocol) ? url.origin : '$direct';
  } catch { return '$direct'; }
}

function sanitize(result: CaptureResult): CaptureResult | null {
  if (!trackingAllowed()) return null;
  result.properties.$current_url = 'https://feuer.dev/';
  result.properties.$pathname = '/';
  const referrer = referringOrigin(result.properties.$referrer);
  result.properties.$referrer = referrer;
  result.properties.$referring_domain = referrer === '$direct' ? referrer : new URL(referrer).host;
  delete result.properties.ph_keyword;
  return result;
}

if (trackingAllowed()) {
  const script = document.createElement('script');
  script.src = 'https://eu-assets.i.posthog.com/static/array.js';
  script.async = true;
  script.referrerPolicy = 'no-referrer';
  script.onload = () => {
    window.posthog?.init('phc_CBDTT8y2Z6GfTkCNwmxPNY4x3hQDHjeUqBDZCUm2QZ9w', {
      api_host: 'https://eu.i.posthog.com',
      cookieless_mode: 'always',
      capture_pageview: true,
      capture_pageleave: false,
      autocapture: false,
      save_campaign_params: false,
      advanced_disable_flags: true,
      before_send: sanitize,
    });
    for (const link of document.querySelectorAll<HTMLAnchorElement>('[data-analytics-link]')) {
      const activate = () => {
        try {
          window.posthog?.capture('link_click', { link: link.dataset.analyticsLink }, { send_instantly: true, transport: 'sendBeacon' });
        } catch {}
      };
      link.addEventListener('click', activate);
      link.addEventListener('auxclick', event => { if (event.button === 1) activate(); });
    }
  };
  document.head.append(script);
}

export {};
