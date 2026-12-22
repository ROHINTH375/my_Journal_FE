import type { Metadata } from "next";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import { getBoardByRole } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";
import type { BoardRole } from "@/data/types";

export const metadata: Metadata = buildPageMetadata({
  title: "Editorial Board",
  description: "Meet the editors and board members who guide Crossfield's peer review process.",
  path: "board",
});

const ROLE_ORDER: BoardRole[] = ["editor-in-chief", "associate-editor", "board-member"];

const ROLE_LABELS: Record<BoardRole, string> = {
  "editor-in-chief": "Editor-in-Chief",
  "associate-editor": "Associate Editors",
  "board-member": "Editorial Board Members",
};

export default function BoardPage() {
  return (
    <Container className="py-16">
      <SectionHeading
        as="h1"
        eyebrow="People"
        title="Editorial Board"
        description="Crossfield is guided by researchers working across the sciences, humanities, and social sciences."
      />

      <div className="mt-12 flex flex-col gap-14">
        {ROLE_ORDER.map((role) => {
          const members = getBoardByRole(role);
          if (!members.length) return null;
          return (
            <div key={role}>
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-teal">
                {ROLE_LABELS[role]}
              </h2>
              <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {members.map((member) => (
                  <div key={member.name} className="border border-rule p-5">
                    <p className="font-serif text-lg text-ink">{member.name}</p>
                    <p className="mt-1 text-sm text-ink-soft">{member.field}</p>
                    <p className="mt-2 text-sm text-ink-soft">{member.affiliation}</p>
                    <p className="mt-1 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-ink-soft">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                      {member.country}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Container>
  );
}
