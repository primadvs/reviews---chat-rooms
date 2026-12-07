// Google Ads conversion tracking.
//
// Nothing loads and nothing fires until these two env vars are set in Vercel,
// so this is safe to ship before the Ads account exists. No tenant data (email,
// university) is ever sent to Google - only an anonymous "someone converted"
// signal.
//
//   NEXT_PUBLIC_GADS_ID               e.g. "AW-123456789"   (the Google tag id)
//   NEXT_PUBLIC_GADS_CONVERSION_LABEL e.g. "aBcDeFgHiJ"     (the waitlist action label)

export const GADS_ID = process.env.NEXT_PUBLIC_GADS_ID ?? "";
export const GADS_CONVERSION_LABEL = process.env.NEXT_PUBLIC_GADS_CONVERSION_LABEL ?? "";

// The base tag loads as soon as we have an id (enables remarketing + pageviews).
export const gadsConfigured = GADS_ID.length > 0;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

// Fire once when someone actually joins the waitlist. No-op until BOTH the id
// and the conversion label are configured and the gtag script has loaded.
export function trackWaitlistConversion() {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  if (!GADS_ID || !GADS_CONVERSION_LABEL) return;
  window.gtag("event", "conversion", {
    send_to: `${GADS_ID}/${GADS_CONVERSION_LABEL}`,
  });
}
