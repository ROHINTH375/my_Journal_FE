import type { Metadata } from "next";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import EditorialBoardView from "@/components/editorial-board-view";
import { getBoard } from "@/lib/content";
import { JOURNAL_FULL_TITLE } from "@/lib/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Editorial Board",
  description:
    "Editorial Board structure, senior faculty qualification standards, and verified institutional member directory for Crossfield.",
  path: "board",
});

export default async function BoardPage() {
  const initialMembers = await getBoard();

  return (
    <Container className="py-16">
      <SectionHeading
        as="h1"
        eyebrow="Editorial Governance"
        title="Editorial Board"
        description={`${JOURNAL_FULL_TITLE} is guided by senior faculty and subject experts appointed strictly on academic merit across the sciences, humanities, and social sciences.`}
      />
      <EditorialBoardView initialMembers={initialMembers} />
    </Container>
  );
}
