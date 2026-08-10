import Link from "next/link";
import LatticeMark from "./lattice-mark";

const COLUMNS: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Journal",
    links: [
      { href: "/issue/current", label: "Current Issue" },
      { href: "/archive", label: "Archive" },
      { href: "/board", label: "Editorial Board" },
    ],
  },
  {
    title: "Authors",
    links: [
      { href: "/submit", label: "Submit a Manuscript" },
      { href: "/about", label: "Policies & Ethics" },
    ],
  },
  {
    title: "About",
    links: [
      { href: "/about", label: "About Lattice" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-rule bg-paper-alt">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <LatticeMark className="h-7 w-7" />
              <span className="font-serif text-xl text-ink">Lattice</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm text-ink-soft">
              An open-access journal publishing peer-reviewed interdisciplinary
              research at the intersections of the sciences, humanities, and
              social sciences.
            </p>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-ink-soft">
                {col.title}
              </h3>
              <ul className="mt-3 flex flex-col gap-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink-soft transition-colors hover:text-teal"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-rule pt-6 font-mono text-xs text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <span>ISSN 2999-1234 (Online) · ISSN 2999-1226 (Print)</span>
          <span>&copy; {new Date().getFullYear()} Lattice. Published under an open access license.</span>
        </div>
      </div>
    </footer>
  );
}
