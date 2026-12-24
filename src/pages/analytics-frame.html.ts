import type { APIRoute } from 'astro';
import { siteConfig } from '../config/site';

// A static endpoint keeps this document outside Astro's page sitemap.
export const GET: APIRoute = () => new Response(`<!doctype html>
<html lang="ja">
<head>
  <meta charset="utf-8">
  <meta name="robots" content="noindex, nofollow">
  <meta name="referrer" content="no-referrer">
  <title>アクセス解析</title>
</head>
<body>
  <script>
    (() => {
      const gaId = ${JSON.stringify(siteConfig.gaId)};
      const disableFlag = 'ga-disable-' + gaId;

      function mayMeasure() {
        try {
          return window.frameElement?.id === 'bandaijima-analytics-frame'
            && window.parent.location.origin === location.origin
            && localStorage.getItem('bandaijima.analytics-consent.v1') === 'granted'
            && !window[disableFlag];
        } catch {
          return false;
        }
      }

      if (!mayMeasure()) return;

      const page = window.parent.location;
      const pageLocation = page.origin + page.pathname;
      const pageTitle = window.parent.document.title;
      let pageReferrer = '';
      try {
        const referrer = new URL(window.parent.document.referrer);
        if (referrer.protocol === 'https:' || referrer.protocol === 'http:') {
          pageReferrer = referrer.origin === page.origin ? referrer.origin + referrer.pathname : referrer.origin;
        }
      } catch {
        // An empty referrer is normal for direct visits.
      }

      window.dataLayer = window.dataLayer || [];
      const tag = document.createElement('script');
      tag.async = true;
      tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gaId);
      tag.addEventListener('load', () => {
        if (!mayMeasure()) return;
        function gtag() { window.dataLayer.push(arguments); }
        gtag('js', new Date());
        gtag('config', gaId, {
          send_page_view: false,
          anonymize_ip: true,
          allow_google_signals: false,
          allow_ad_personalization_signals: false,
          page_location: pageLocation,
          page_title: pageTitle,
          page_referrer: pageReferrer,
        });
        gtag('event', 'page_view', { send_to: gaId });
      }, { once: true });
      document.head.append(tag);
    })();
  </script>
</body>
</html>
`, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
