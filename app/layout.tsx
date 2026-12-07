import type { Metadata } from "next";
import { Bagel_Fat_One, Hanken_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import GoogleAds from "./components/GoogleAds";

// preload + metric-matched fallbacks: the fallback occupies the same space as
// the real face, so swapping in Bagel / Hanken causes no layout shift - the
// branding never jumps on load.
const bagel = Bagel_Fat_One({
  variable: "--font-bagel",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  preload: true,
  adjustFontFallback: true,
  fallback: ["Arial Black", "Arial", "sans-serif"],
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
  preload: true,
  adjustFontFallback: true,
  fallback: ["system-ui", "-apple-system", "Segoe UI", "Arial", "sans-serif"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
  preload: true,
  adjustFontFallback: true,
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
});

const SITE_URL = "https://rentrant.co.uk";
const TITLE = "RentRant: read the review before you sign the lease";
const DESCRIPTION =
  "Look up any address and read past tenants' honest take on the landlord. Leave your bad landlord the review they earned. UK renters, rent with your eyes open.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "RentRant",
  keywords: [
    "landlord reviews",
    "rate my landlord",
    "UK renting",
    "tenant reviews",
    "renters rights UK",
    "deposit disputes",
    "check landlord before renting",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "RentRant",
    url: SITE_URL,
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_GB",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "RentRant: know your landlord before you sign.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bagel.variable} ${hanken.variable} ${spaceMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Hidden SVG filter that roughens torn-paper card edges */}
        <svg
          width="0"
          height="0"
          aria-hidden="true"
          focusable="false"
          style={{ position: "absolute" }}
        >
          <defs>
            <filter id="rr-rough">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.013"
                numOctaves="2"
                seed="7"
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale="11"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>

        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
        <GoogleAds />
      </body>
    </html>
  );
}
