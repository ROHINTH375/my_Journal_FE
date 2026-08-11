export const SITE_URL = "https://rohinth375.github.io/my_Journal_FE";
export const SITE_NAME = "Lattice";
export const SITE_TAGLINE = "A Journal of Interdisciplinary Research";
export const SITE_DESCRIPTION =
  "Lattice is an open-access journal publishing peer-reviewed interdisciplinary research at the intersections of the sciences, humanities, and social sciences.";
export const ISSN_ONLINE = "2999-1234";
export const ISSN_PRINT = "2999-1226";

// Absolute canonical URL for a site-relative path. trailingSlash is on for
// every route (next.config.ts), so callers pass paths without a leading
// slash and this always emits one trailing slash.
export function absoluteUrl(path: string = ""): string {
  const trimmed = path.replace(/^\/+|\/+$/g, "");
  return trimmed ? `${SITE_URL}/${trimmed}/` : `${SITE_URL}/`;
}
