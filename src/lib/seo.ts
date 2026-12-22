import type { Metadata } from "next";
import { SITE_NAME, SITE_TAGLINE, SITE_URL, absoluteUrl } from "@/lib/site";

export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;

export const DEFAULT_OG_IMAGE = {
  url: OG_IMAGE_URL,
  width: 1200,
  height: 630,
  alt: `${SITE_NAME}: ${SITE_TAGLINE}`,
};

export function buildPageMetadata({
  title,
  description,
  path,
  noIndex = false,
}: {
  title: string;
  description: string;
  path?: string;
  noIndex?: boolean;
}): Metadata {
  const fullTitle = path === "" ? title : `${title} — ${SITE_NAME}`;
  const url = path !== undefined ? absoluteUrl(path) : undefined;

  return {
    title,
    description,
    ...(noIndex
      ? { robots: { index: false, follow: false } }
      : url
        ? { alternates: { canonical: url } }
        : {}),
    openGraph: {
      type: "website",
      siteName: `${SITE_NAME} Journal`,
      title: fullTitle,
      description,
      ...(url ? { url } : {}),
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE_URL],
    },
  };
}
