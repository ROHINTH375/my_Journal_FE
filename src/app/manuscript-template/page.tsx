import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Manuscript Templates",
  description:
    "Official Microsoft Word (.docx) manuscript templates and formatting guidance for Crossfield Journal submissions.",
  path: "manuscript-template",
});

const TEMPLATES: {
  title: string;
  guidance: string;
  href: string;
  filename: string;
}[] = [
  {
    title: "Original Research Article Template",
    guidance:
      "4,000–8,000 words; abstract 200–300 words; 4–8 keywords; Introduction, Background, Materials and methods, Results, Discussion, Conclusion, declarations, and APA 7th edition references. Author identities remain visible to reviewers.",
    href: "/templates/Crossfield_Original_Research_Article_Template.docx",
    filename: "Crossfield_Original_Research_Article_Template.docx",
  },
  {
    title: "Review Article Template",
    guidance:
      "5,000–12,000 words; abstract 200–300 words; 4–8 keywords; Review methodology (PRISMA guidance for systematic reviews), Literature synthesis, Critical discussion, Research gaps, Conclusion, declarations, and APA 7th edition references. Author identities remain visible to reviewers.",
    href: "/templates/Crossfield_Review_Article_Template.docx",
    filename: "Crossfield_Review_Article_Template.docx",
  },
  {
    title: "Perspective Article Template",
    guidance:
      "2,000–4,000 words; abstract 150–250 words; 4–6 keywords; APA 7th edition references; CRediT roles and declarations included. Author identities remain visible to reviewers.",
    href: "/templates/Crossfield_Perspective_Article_Template.docx",
    filename: "Crossfield_Perspective_Article_Template.docx",
  },
];

export default function ManuscriptTemplatePage() {
  return (
    <Container className="max-w-4xl py-16">
      <SectionHeading
        as="h1"
        eyebrow="For Authors"
        title="Manuscript Templates"
        description="Use our official Microsoft Word (.docx) templates to prepare your submission. Replace all bracketed instructions, use editable tables and equations, and cite all figures and tables."
      />

      <div className="mt-10 grid gap-6 border-t border-rule pt-10">
        {TEMPLATES.map((tpl) => (
          <section
            key={tpl.title}
            className="flex flex-col justify-between gap-5 border border-rule bg-paper-alt/40 p-6 sm:flex-row sm:items-center"
          >
            <div className="max-w-xl">
              <h2 className="font-serif text-xl text-ink">{tpl.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{tpl.guidance}</p>
            </div>

            <a
              href={tpl.href}
              download={tpl.filename}
              className="shrink-0 border border-teal bg-teal px-5 py-2.5 text-center text-sm font-medium text-paper transition-colors hover:border-teal-soft hover:bg-teal-soft"
            >
              Download .docx
            </a>
          </section>
        ))}
      </div>

      <div className="mt-10 border-t border-rule pt-8 text-sm text-ink-soft">
        <p>
          Before submitting, review{" "}
          <Link href="/guidelines" className="text-teal hover:text-teal-soft">
            Author Guidelines
          </Link>{" "}
          and{" "}
          <Link href="/peer-review" className="text-teal hover:text-teal-soft">
            Peer Review Policy
          </Link>
          , or proceed to{" "}
          <Link href="/submit" className="text-teal hover:text-teal-soft">
            Submit a Manuscript
          </Link>
          .
        </p>
      </div>
    </Container>
  );
}
