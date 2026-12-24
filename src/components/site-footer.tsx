import Link from "next/link";
import LatticeMark from "./lattice-mark";
import Container from "./container";
import { getEnvOjsLinks } from "@/lib/ojs";
import { CONTACT_EMAIL, ISSN_ONLINE, PUBLISHER_NAME } from "@/lib/site";

const COLUMNS: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "About Crossfield",
    links: [
      { href: "/aim-and-scope", label: "Aim and Scope" },
      { href: "/about", label: "About & Policies" },
      { href: "/board", label: "Editorial Board" },
      { href: "/publisher", label: "CrossField Publishers" },
      { href: "/contact", label: "Contact Us" },
      { href: "/ethics", label: "Publication Ethics" },
    ],
  },
  {
    title: "For Authors",
    links: [
      { href: "/submit", label: "Submit a Manuscript" },
      { href: "/guidelines", label: "Author Guidelines" },
      { href: "/manuscript-template", label: "Manuscript Templates" },
      { href: "/publication-charges", label: "Publication Charges (APC)" },
      { href: "/peer-review", label: "Peer Review Policy" },
      { href: "/waivers", label: "Waivers & Discounts" },
    ],
  },
  {
    title: "The Journal",
    links: [
      { href: "/issue/current", label: "Current Issue" },
      { href: "/archive", label: "Archive" },
      { href: "/corrections", label: "Corrections & Retractions" },
      { href: "/archiving", label: "Preservation Policy" },
    ],
  },
  {
    title: "Policies",
    links: [
      { href: "/policies", label: "Publication Policies" },
      { href: "/terms", label: "Terms and Conditions" },
      { href: "/refund-policy", label: "Refund & Cancellation" },
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/complaints", label: "Complaints & Appeals" },
      { href: "/ai-policy", label: "AI-Use Policy" },
      { href: "/admin/login", label: "Sync Admin" },
    ],
  },
];

export default function SiteFooter() {
  const ojs = getEnvOjsLinks();
  return (
    <footer
      className="bg-ink text-paper"
      style={{
        backgroundImage: "radial-gradient(rgba(250,249,244,0.14) 1px, transparent 1.5px)",
        backgroundSize: "24px 24px",
      }}
    >
      <Container className="py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                {col.title}
              </h3>
              <ul className="mt-4 flex flex-col gap-3">
                {col.links.map((link, i) => (
                  <li key={`${link.href}-${i}`}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink-faint transition-colors hover:text-paper"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                {col.title === "Policies" && ojs.editorialUrl ? (
                  <li>
                    <a
                      href={ojs.editorialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-ink-faint transition-colors hover:text-paper"
                    >
                      OJS Editorial Manager
                    </a>
                  </li>
                ) : null}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-xs leading-relaxed text-ink-faint">
          <p>
            <strong className="font-medium text-paper">Author Services:</strong>{" "}
            Manuscript analysis services and template formatting services are also available.{" "}
            <Link href="/manuscript-template" className="text-gold transition-colors hover:text-paper">
              View templates
            </Link>{" "}
            or contact{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-gold transition-colors hover:text-paper"
            >
              {CONTACT_EMAIL}
            </a>{" "}
            (independent of peer review and editorial decisions).
          </p>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 sm:flex-row">
          <Link href="/" className="flex items-center gap-2">
            <LatticeMark className="h-6 w-6" />
            <span className="font-serif text-lg font-semibold tracking-tight text-paper">
              Crossfield
            </span>
          </Link>
          <p className="text-center text-xs leading-relaxed text-ink-faint sm:text-right">
            {ISSN_ONLINE ? `e-ISSN ${ISSN_ONLINE}` : "e-ISSN: Not yet received"}
            <br />
            &copy; {new Date().getFullYear()} {PUBLISHER_NAME}. Published under an open access license.
          </p>
        </Container>
      </div>
    </footer>
  );
}
