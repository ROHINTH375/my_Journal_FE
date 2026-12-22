import type { Metadata } from "next";
import { Inter, IBM_Plex_Mono, Fraunces } from "next/font/google";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import NotificationToast from "@/components/notification-toast";
import {
  CONTACT_EMAIL,
  ISSN_ONLINE,
  ISSNS,
  JOURNAL_FULL_TITLE,
  LICENSE_URL,
  PUBLISHER_NAME,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
  absoluteUrl,
} from "@/lib/site";
import { DEFAULT_OG_IMAGE, OG_IMAGE_URL } from "@/lib/seo";
import "./globals.css";

const PUBLISHER_JSON_LD = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: PUBLISHER_NAME,
  url: absoluteUrl("publisher"),
  email: CONTACT_EMAIL,
  logo: `${SITE_URL}/logo-mark.png`,
};

// schema.org Periodical + WebSite — lets search engines & academic crawlers
// clearly distinguish Crossfield Journal from unrelated brand names.
const PERIODICAL_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Periodical",
  "@id": `${SITE_URL}/#periodical`,
  name: `${SITE_NAME} Journal`,
  alternateName: [SITE_NAME, `${SITE_NAME}: ${SITE_TAGLINE}`],
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  inLanguage: "en",
  isAccessibleForFree: true,
  license: "https://creativecommons.org/licenses/by/4.0/",
  publishingPrinciples: absoluteUrl("policies"),
  ...(ISSNS.length ? { issn: ISSNS } : {}),
  publisher: PUBLISHER_JSON_LD,
};

const WEBSITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: `${SITE_NAME} Journal`,
  alternateName: [SITE_NAME, `${SITE_NAME}: ${SITE_TAGLINE}`],
  url: SITE_URL,
  inLanguage: "en",
  publisher: PUBLISHER_JSON_LD,
};

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

// Display face for headings/wordmark only — optical-size axis gives it real
// character at large sizes without needing a second family for body text.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME}: ${SITE_TAGLINE}`,
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Crossfield Journal",
    "Crossfield",
    "interdisciplinary research journal",
    "open access peer reviewed journal",
    "CrossField Publishers",
    "scholarly publishing",
  ],
  openGraph: {
    type: "website",
    siteName: `${SITE_NAME} Journal`,
    title: `${SITE_NAME}: ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
    url: absoluteUrl(),
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME}: ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE_URL],
  },
  other: {
    citation_journal_title: JOURNAL_FULL_TITLE,
    citation_publisher: PUBLISHER_NAME,
    "DC.Title": JOURNAL_FULL_TITLE,
    "DC.Publisher": PUBLISHER_NAME,
    "DC.Language": "en",
    "DC.Rights": LICENSE_URL,
    ...(ISSNS.length ? { citation_issn: ISSNS } : {}),
    ...(ISSN_ONLINE ? { citation_online_issn: ISSN_ONLINE } : {}),
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plexMono.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERIODICAL_JSON_LD) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_JSON_LD) }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <NotificationToast />
      </body>
    </html>
  );
}
