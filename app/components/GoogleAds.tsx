"use client";

import Script from "next/script";
import { GADS_ID, gadsConfigured } from "../lib/gtag";

// Loads the Google tag (gtag.js) for Google Ads. Renders nothing until
// NEXT_PUBLIC_GADS_ID is set, so there's zero third-party script on the page
// until you actually start running ads.
export default function GoogleAds() {
  if (!gadsConfigured) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GADS_ID}`}
        strategy="afterInteractive"
      />
      <Script id="gads-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GADS_ID}');`}
      </Script>
    </>
  );
}
