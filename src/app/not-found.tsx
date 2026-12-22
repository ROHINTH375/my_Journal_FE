import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import LatticeMark from "@/components/lattice-mark";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <Container className="flex max-w-2xl flex-col items-center py-24 text-center sm:py-32">
      <LatticeMark className="h-14 w-14" />
      <p className="mt-8 font-mono text-sm uppercase tracking-[0.14em] text-teal">Error 404</p>
      <h1 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">
        This page isn&apos;t in the issue.
      </h1>
      <p className="mt-4 max-w-md text-ink-soft">
        The page you&apos;re looking for may have been moved, retracted, or
        never existed. Try the archive, or head back to the homepage.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="border border-teal bg-teal px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-teal-soft hover:border-teal-soft"
        >
          Back to Home
        </Link>
        <Link
          href="/archive"
          className="border border-ink-soft px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-teal hover:text-teal"
        >
          Browse the Archive
        </Link>
      </div>
    </Container>
  );
}
