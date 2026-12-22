import type { Metadata } from "next";
import { Inter, IBM_Plex_Mono, Fraunces } from "next/font/google";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import NotificationToast from "@/components/notification-toast";
import {
  ISSN_ONLINE,
  ISSN_PRINT,
  PUBLISHER_NAME,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
  absoluteUrl,
} from "@/lib/site";
import "./globals.css";

// schema.org Periodical — lets crawlers (Google Scholar, DOAJ, etc.) resolve
// the journal's identity (title, ISSNs, publisher) independently of any one
// article page.
const PERIODICAL_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Periodical",
  name: SITE_NAME,
  alternateName: `${SITE_NAME}: ${SITE_TAGLINE}`,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  issn: [ISSN_ONLINE, ISSN_PRINT],
  publisher: {
    "@type": "Organization",
    name: PUBLISHER_NAME,
    url: SITE_URL,
  },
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
  alternates: {
    canonical: absoluteUrl(),
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${SITE_NAME}: ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
    url: absoluteUrl(),
  },
  other: {
    "citation_issn": [ISSN_ONLINE, ISSN_PRINT],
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
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <NotificationToast />
      </body>
    </html>
  );
}
