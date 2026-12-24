export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://crossfieldjournal.org").replace(
  /\/+$/,
  ""
);
export const SITE_NAME = "Crossfield";
export const PUBLISHER_NAME = "CrossField Publishers";
export const SITE_TAGLINE = "A Journal of Interdisciplinary Research";
export const JOURNAL_FULL_TITLE = `${SITE_NAME}: ${SITE_TAGLINE}`;
export const LICENSE_NAME = "CC BY 4.0";
export const LICENSE_URL = "https://creativecommons.org/licenses/by/4.0/";
export const CONTACT_EMAIL = "editor@crossfieldjournal.org";
export const PUBLISHER_URL = "https://publishers.crossfieldjournal.org";
export const PUBLISHER_ADDRESS = "Salem district, Tamil Nadu, India";
export const JOURNAL_FREQUENCY = "Quarterly (4 issues per year)";
export const JOURNAL_FORMAT = "Online (Open Access)";
export const JOURNAL_LANGUAGE = "English";
export const JOURNAL_STARTING_YEAR = "2027";
export const JOURNAL_SUBJECT = "Multidisciplinary / Interdisciplinary Research";
export const SITE_DESCRIPTION =
  "Crossfield: A Journal of Interdisciplinary Research is an open-access quarterly journal publishing peer-reviewed interdisciplinary research at the intersections of the sciences, humanities, and social sciences.";
export const ISSN_ONLINE: string = "";
export const ISSN_PRINT: string = "";
export const ISSNS: string[] = [ISSN_ONLINE, ISSN_PRINT].filter(Boolean);

// Absolute canonical URL for a site-relative path. trailingSlash is on for
// every route (next.config.ts), so callers pass paths without a leading
// slash and this always emits one trailing slash.
export function absoluteUrl(path: string = ""): string {
  const trimmed = path.replace(/^\/+|\/+$/g, "");
  return trimmed ? `${SITE_URL}/${trimmed}/` : `${SITE_URL}/`;
}

/**
 * Resolve a backend-returned fileUrl (either relative like `/api/files/...`
 * or an absolute OJS galley URL like `https://...`).
 */
export function resolveApiFileUrl(fileUrl?: string | null): string | null {
  if (!fileUrl) return null;
  if (/^https?:\/\//i.test(fileUrl)) return fileUrl;
  if (!fileUrl.startsWith("/")) return null;
  const base = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/+$/, "");
  return `${base}${fileUrl}`;
}

/** Allow only http:// or https:// external URLs (blocks javascript:, data:, etc.). */
export function safeExternalUrl(raw?: string | null): string | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw.trim());
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.toString() : null;
  } catch {
    return null;
  }
}

/** Serialize JSON-LD safely by escaping '<' so script tags cannot close prematurely. */
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
