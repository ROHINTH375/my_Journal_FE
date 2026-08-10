"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import LatticeMark from "./lattice-mark";
import ThemeToggle from "./theme-toggle";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/issue/current", label: "Current Issue" },
  { href: "/archive", label: "Archive" },
  { href: "/submit", label: "Submit" },
  { href: "/board", label: "Editorial Board" },
  { href: "/about", label: "About" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu whenever the route changes. Adjusting state during
  // render (rather than in an effect) avoids an extra post-navigation render.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 font-mono text-[11px] text-ink-soft sm:px-6">
        <span>ISSN 2999-1234 (Online)</span>
        <span className="hidden sm:inline">Open Access · Peer Reviewed</span>
      </div>
      <div className="border-t border-rule">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link href="/" className="flex items-center gap-3">
            <LatticeMark className="h-9 w-9 shrink-0" />
            <span className="flex flex-col leading-none">
              <span className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">
                Lattice
              </span>
              <span className="mt-1 hidden text-[11px] uppercase tracking-[0.14em] text-ink-soft sm:block">
                A Journal of Interdisciplinary Research
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <nav className="hidden lg:flex lg:items-center lg:gap-6" aria-label="Primary">
              {NAV_LINKS.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`text-sm transition-colors hover:text-teal ${
                      active ? "font-medium text-teal" : "text-ink-soft"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
            <ThemeToggle />
            <button
              type="button"
              className="flex h-8 w-8 items-center justify-center border border-ink-soft text-ink lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute left-0 top-0 h-[1.5px] w-4 bg-current transition-transform ${
                    open ? "translate-y-[5px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 top-1/2 h-[1.5px] w-4 -translate-y-1/2 bg-current transition-opacity ${
                    open ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-[1.5px] w-4 bg-current transition-transform ${
                    open ? "-translate-y-[5px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Primary"
        inert={!open}
        className={`grid overflow-hidden border-t border-rule bg-paper-alt transition-[grid-template-rows] duration-300 ease-in-out lg:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0">
          <ul className="mx-auto flex max-w-6xl flex-col px-4 sm:px-6">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href} className="border-b border-rule last:border-b-0">
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`block py-3 text-base ${active ? "font-medium text-teal" : "text-ink"}`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </header>
  );
}
