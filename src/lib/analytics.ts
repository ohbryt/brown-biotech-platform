// Lightweight client-side event tracking.
// No vendor SDK is installed yet; events are pushed to window.dataLayer
// (GA4 / GTM compatible) and dispatched as a DOM CustomEvent so any
// listener can forward them later without changing call sites.

export type AnalyticsEventName =
  | "hero_consultation_cta_click"
  | "hero_sample_cta_click"
  | "service_card_apply_click"
  | "sample_request_click"
  | "process_step_view"
  | "faq_item_expand"
  | "contact_form_submit"
  | "contact_form_submit_success"
  | "language_switch_click";

type AnalyticsParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function trackEvent(name: AnalyticsEventName, params: AnalyticsParams = {}) {
  if (typeof window === "undefined") return;

  const payload = { event: name, ...params };

  if (!window.dataLayer) window.dataLayer = [];
  window.dataLayer.push(payload);

  try {
    window.dispatchEvent(new CustomEvent("bb:analytics", { detail: payload }));
  } catch {
    // Older browsers: ignore — dataLayer still captured the event.
  }
}
