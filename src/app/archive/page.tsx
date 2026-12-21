import type { Metadata } from "next";
import ArchiveBrowser from "@/components/archive-browser";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import { getArticles, getIssues } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Archive",
  description: "Browse every issue Crossfield has published, filterable by keyword, author, or issue.",
  alternates: { canonical: absoluteUrl("archive") },
};

export default async function ArchivePage() {
  const articles = await getArticles();
  const issues = await getIssues();

  return (
    <Container className="py-16">
      <SectionHeading
        eyebrow="Browse"
        title="Archive"
        description="Search and browse every issue Crossfield has published, filterable by keyword, author, or issue."
      />
      <div className="mt-10">
        <ArchiveBrowser articles={articles} issues={issues} />
      </div>
    </Container>
  );
}
