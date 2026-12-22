import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import {
  AIM_PARAGRAPHS,
  ARTICLE_TYPES,
  EDITORIAL_STANDARDS_PARAGRAPHS,
  SCOPE_AREAS,
} from "@/data/aim-scope";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Aim and Scope",
  description:
    "Aim, multidisciplinary scope, accepted article types, and editorial standards for Crossfield Journal.",
  path: "aim-and-scope",
});

export default function AimAndScopePage() {
  return (
    <Container className="max-w-4xl py-16">
      <SectionHeading
        as="h1"
        eyebrow="The Journal"
        title="Aim and Scope"
        description="Crossfield Journal is an international, multidisciplinary, peer-reviewed scholarly journal advancing research across disciplines."
      />

      <div className="mt-12 flex flex-col gap-12 border-t border-rule pt-10 text-sm leading-relaxed text-ink-soft">
        <section>
          <h2 className="font-serif text-2xl text-ink">Aim</h2>
          <div className="mt-4 flex flex-col gap-4">
            {AIM_PARAGRAPHS.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-serif text-2xl text-ink">Scope</h2>
          <p className="mt-3">
            The journal welcomes high-quality submissions in, but not limited to, the following
            research areas:
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {SCOPE_AREAS.map((area) => (
              <div key={area.number} className="border border-rule bg-paper-alt/40 p-5">
                <h3 className="font-serif text-lg text-ink">
                  {area.number}. {area.title}
                </h3>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-soft">
                  {area.topics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-serif text-2xl text-ink">Types of Articles</h2>
          <p className="mt-3">Crossfield Journal considers the following manuscript categories:</p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-ink-soft">
            {ARTICLE_TYPES.map((type) => (
              <li key={type}>{type}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-2xl text-ink">Editorial and Research Standards</h2>
          <div className="mt-4 flex flex-col gap-4">
            {EDITORIAL_STANDARDS_PARAGRAPHS.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-6">
            <Link href="/submit" className="text-teal hover:text-teal-soft">
              Submit a manuscript
            </Link>{" "}
            or review our{" "}
            <Link href="/guidelines" className="text-teal hover:text-teal-soft">
              Author Guidelines
            </Link>{" "}
            and{" "}
            <Link href="/about" className="text-teal hover:text-teal-soft">
              About &amp; Policies
            </Link>
            .
          </p>
        </section>
      </div>
    </Container>
  );
}
