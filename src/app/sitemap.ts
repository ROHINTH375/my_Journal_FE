import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

const STATIC_ROUTES = [
  "",
  "about",
  "aim-and-scope",
  "archive",
  "board",
  "issue/current",
  "submit",
  "guidelines",
  "manuscript-template",
  "publication-charges",
  "peer-review",
  "policies",
  "waivers",
  "terms",
  "refund-policy",
  "ethics",
  "corrections",
  "complaints",
  "ai-policy",
  "archiving",
  "privacy",
  "publisher",
  "contact",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: absoluteUrl(route),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.6,
  }));

  const articles = await getArticles();
  const articleEntries: MetadataRoute.Sitemap = articles.map((article) => ({
    url: absoluteUrl(`article/${article.slug}`),
    lastModified: new Date(article.publishedDate),
    changeFrequency: "yearly",
    priority: 0.8,
  }));

  return [...staticEntries, ...articleEntries];
}
