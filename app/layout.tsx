import type { Metadata, Viewport } from "next";
import { Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { assetPath } from "@/lib/basePath";
import { contact } from "@/lib/content";
import { IntroGate } from "@/components/IntroGate";
import "./globals.css";

// Primary face: Instrument Sans -- body copy, interactive elements, names,
// and the large statements (it replaces both Inter and the former Archivo
// display substitute, so the site runs on exactly two families). Loaded as a
// variable font through next/font: self-hosted, preloaded, and paired with
// an automatically metric-matched fallback so the swap causes no layout
// shift.
const instrumentSans = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  display: "swap",
});

// Technical voice: section titles, indexes, numbers, metadata, small nav.
const jbMono = JetBrains_Mono({
  variable: "--font-jbmono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://p32.ltd";
const ogTitle = "P32 — Defense Solution Architects";
// Kept to ~160 chars and strictly to the firm's own positioning: no invented
// capabilities, clients, certifications, or metrics.
const description =
  "P32 — Defense Solution Architects. An objective, trusted executor that bridges complex operational needs with cutting-edge execution, without conflict of interest.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: ogTitle,
    template: "%s · P32",
  },
  description,
  applicationName: "P32",
  keywords: [
    "P32",
    "Defense Solution Architects",
    "defense technology integration",
    "trusted executor",
    "objective integrator",
    "intelligence solutions",
    "national security technology",
    "defense technology lifecycle",
  ],
  authors: [{ name: "P32", url: siteUrl }],
  creator: "P32",
  publisher: "P32",
  category: "technology",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: assetPath("/icon.png?v=star"),
    apple: assetPath("/apple-icon.png?v=star"),
  },
  openGraph: {
    title: ogTitle,
    description,
    url: siteUrl,
    siteName: "P32",
    images: [{ url: "/og/p32-og.png", width: 1200, height: 630, alt: ogTitle }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: ogTitle,
    description,
    images: ["/og/p32-og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0b0c",
  colorScheme: "dark",
};

// Organization structured data, built only from the firm's own published
// contact details. Rendered server-side into the static HTML so crawlers and
// AI answer engines see it; not injected client-side.
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "P32",
  url: siteUrl,
  logo: `${siteUrl}/brand/p32-lockup-black.png`,
  image: `${siteUrl}/og/p32-og.png`,
  description,
  email: contact.email,
  telephone: "+972-3-653-0997",
  address: {
    "@type": "PostalAddress",
    streetAddress: "HaNechoshet 3",
    addressLocality: "Tel Aviv",
    addressCountry: "IL",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: contact.email,
    telephone: "+972-3-653-0997",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${jbMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {/* Synchronous, before-paint: adds `js-reveal` to <html> unless the
            visitor prefers reduced motion. CSS in globals.css only hides
            [data-reveal] elements when this class is present, so content
            stays fully visible if JS fails to load or run, and reduced-
            motion visitors never see anything wait to appear. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js-reveal')}}catch(e){}",
          }}
        />
        {/* Before-paint as well: holds the site behind the entry gate until
            this tab session has entered once. No JS, no gate. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(!sessionStorage.getItem('p32-entered')){document.documentElement.classList.add('p32-gated')}}catch(e){}",
          }}
        />
        <IntroGate />
        {children}
      </body>
    </html>
  );
}
