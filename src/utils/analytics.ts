import { SITE } from "../seo/site";

/**
 * Conversion events from the SEO brief. A CTA click is not a lead: leads are only the *_success events,
 * which fire after the server accepts a submission. Never pass names, emails, phone numbers or other
 * personal data as parameters.
 */
export type AnalyticsEvent =
  | "primary_cta_click"
  | "demo_open"
  | "demo_form_start"
  | "demo_form_success"
  | "contact_form_start"
  | "contact_form_success";

export const track = (event: AnalyticsEvent, params: Record<string, string> = {}) => {
  window.gtag?.("event", event, { page_path: window.location.pathname, ...params });
};

/** Loads GA4 when VITE_GA_MEASUREMENT_ID is set and tracks CTA and demo-link clicks site-wide. */
export const initAnalytics = () => {
  const id = import.meta.env.VITE_GA_MEASUREMENT_ID;
  if (!id) return;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js expects the Arguments object itself.
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", id, { allow_google_signals: false, allow_ad_personalization_signals: false });

  const demoHost = new URL(SITE.demoUrl).host;
  document.addEventListener("click", (e) => {
    const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
    if (!a) return;
    const url = new URL(a.href, window.location.href);
    const linkText = (a.textContent ?? "").trim().slice(0, 100);
    if (url.host === demoHost) {
      track("demo_open", { link_text: linkText });
    } else if (url.origin === window.location.origin && url.pathname === "/book-a-demo" && window.location.pathname !== "/book-a-demo") {
      track("primary_cta_click", { link_text: linkText });
    }
  });
};
