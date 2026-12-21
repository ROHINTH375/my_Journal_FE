"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Container from "./container";
import LatticeMark from "./lattice-mark";
import NotificationBell from "./notification-bell";
import { getEnvOjsLinks } from "@/lib/ojs";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";
import { useUserSession } from "@/lib/user-api";
import { useEditorSession } from "@/lib/admin-api";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/board", label: "Editorial Board" },
  { href: "/issue/current", label: "Current Issue" },
  { href: "/archive", label: "Archive" },
  { href: "/submit", label: "Submit" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ojs = getEnvOjsLinks();
  const useOjsPortal = Boolean(ojs.loginUrl && ojs.editorialUrl);
  const user = useUserSession();
  const editor = useEditorSession();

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
      <Container className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-5">
        <Link href="/" className="flex items-center gap-3">
          <LatticeMark className="h-9 w-9 shrink-0" />
          <span className="flex flex-col leading-none">
            <span className="font-serif text-[1.7rem] font-semibold tracking-tight text-ink">
              {SITE_NAME}
            </span>
            <span className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft">
              {SITE_TAGLINE}
            </span>
          </span>
        </Link>

        <nav className="hidden lg:flex lg:items-center lg:gap-1" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative px-3 py-2 text-sm transition-colors ${
                  active ? "text-ink" : "text-ink-soft hover:text-ink"
                }`}
              >
                {link.label}
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 -bottom-[1px] h-[2px] bg-teal"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-5">
          {!useOjsPortal ? <NotificationBell active={Boolean(user || editor)} /> : null}

          {useOjsPortal && ojs.editorialUrl ? (
            <a
              href={ojs.editorialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden text-sm font-medium text-ink-soft hover:text-teal sm:inline"
            >
              Editor Login
            </a>
          ) : (
            <Link
              href="/admin/login"
              className="hidden text-sm font-medium text-ink-soft hover:text-teal sm:inline"
            >
              Editor Login
            </Link>
          )}

          {useOjsPortal && ojs.loginUrl ? (
            <a
              href={ojs.loginUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden text-sm font-medium text-teal hover:text-teal-soft sm:inline"
            >
              Log In
            </a>
          ) : user === undefined ? null : user ? (
            <Link
              href="/dashboard"
              className="hidden text-sm font-medium text-teal hover:text-teal-soft sm:inline"
            >
              Dashboard
            </Link>
          ) : (
            <Link href="/login" className="hidden text-sm font-medium text-teal hover:text-teal-soft sm:inline">
              Log In
            </Link>
          )}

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
                  open ? "translate-y-1.25 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 h-[1.5px] w-4 -translate-y-1/2 bg-current transition-opacity ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-[1.5px] w-4 bg-current transition-transform ${
                  open ? "-translate-y-1.25 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </Container>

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
            <li className="border-b border-rule last:border-b-0">
              {useOjsPortal && ojs.editorialUrl ? (
                <a
                  href={ojs.editorialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block py-3 text-base text-ink"
                >
                  Editor Login (OJS)
                </a>
              ) : (
                <Link href="/admin/login" className="block py-3 text-base text-ink">
                  Editor Login
                </Link>
              )}
            </li>
            {useOjsPortal && ojs.loginUrl ? (
              <li className="border-b border-rule last:border-b-0">
                <a
                  href={ojs.loginUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block py-3 text-base font-medium text-teal"
                >
                  Author / Reviewer Log In (OJS)
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </nav>
    </header>
  );
}
