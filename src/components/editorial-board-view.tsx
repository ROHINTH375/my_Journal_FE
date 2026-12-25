"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LoadingSpinner } from "@/components/loading-skeleton";
import { CONTACT_EMAIL, JOURNAL_FULL_TITLE, PUBLISHER_NAME, safeExternalUrl } from "@/lib/site";
import type { BoardMember, BoardRole } from "@/data/types";

const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/+$/, "");

const ROLE_ORDER: BoardRole[] = ["editor-in-chief", "associate-editor", "board-member"];

const ROLE_LABELS: Record<BoardRole, string> = {
  "editor-in-chief": "Editor-in-Chief",
  "associate-editor": "Associate Editors",
  "board-member": "Editorial Board Members",
};

export default function EditorialBoardView({
  initialMembers,
}: {
  initialMembers: BoardMember[];
}) {
  const [members, setMembers] = useState<BoardMember[]>(initialMembers);
  const [loadingLive, setLoadingLive] = useState(Boolean(API_URL) && initialMembers.length === 0);

  useEffect(() => {
    if (!API_URL) return;
    let active = true;
    fetch(`${API_URL}/api/board`)
      .then(async (res) => {
        if (!res.ok) return;
        const data: BoardMember[] = await res.json();
        if (active && Array.isArray(data)) {
          setMembers(data);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoadingLive(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (members.length === 0) {
    return (
      <div className="mt-10 border border-rule bg-paper-alt/40 p-8">
        {loadingLive ? (
          <div className="mb-4">
            <LoadingSpinner label="Checking live Editorial Board directory…" />
          </div>
        ) : null}
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">
          Founding Board Constitution in Progress
        </p>
        <h2 className="mt-2 font-serif text-2xl font-semibold text-ink">
          Editorial Board Appointments Under Verification
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-soft">
          {PUBLISHER_NAME} is currently finalizing the founding Editorial Board for{" "}
          <strong className="font-medium text-ink">{JOURNAL_FULL_TITLE}</strong>. We list board
          members publicly only after receiving documented consent, verified institutional
          affiliation, official institutional email confirmation, and live institutional faculty
          profile links.
        </p>

        <div className="mt-6 grid gap-6 border-t border-rule pt-6 sm:grid-cols-2">
          <div>
            <h3 className="font-serif text-base font-semibold text-ink">Appointment Standards</h3>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-ink-soft">
              <li>Minimum five verified senior faculty members prior to ISSN submission</li>
              <li>Dedicated Editor-in-Chief, Associate Editors, and international board members</li>
              <li>
                Full name, academic designation, department, complete institutional postal
                address, institutional email ID, and affiliated institutional profile link
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-serif text-base font-semibold text-ink">
              Expressions of Interest
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-soft">
              Senior faculty and established researchers interested in serving on the Editorial
              Board or Reviewer Panel may contact the Editorial Office at{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="font-mono text-teal hover:underline">
                {CONTACT_EMAIL}
              </a>
              .
            </p>
            <p className="mt-3 text-xs">
              <Link
                href="/policies/#editorial-board-membership-policy"
                className="text-teal hover:underline"
              >
                Editorial Board Membership Policy &rarr;
              </Link>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-12 flex flex-col gap-14">
      {ROLE_ORDER.map((role) => {
        const list = members.filter((m) => m.role === role);
        if (!list.length) return null;
        return (
          <div key={role}>
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-teal">
              {ROLE_LABELS[role]}
            </h2>
            <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((member) => (
                <article
                  key={`${member.name}-${member.profileUrl}`}
                  className="flex flex-col justify-between border border-rule bg-paper p-5"
                >
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wide text-gold">
                      {ROLE_LABELS[member.role]}
                    </p>
                    <h3 className="mt-1 font-serif text-lg font-semibold text-ink">{member.name}</h3>
                    <p className="mt-1 text-sm font-medium text-ink">{member.designation}</p>
                    {member.department ? (
                      <p className="mt-1 text-xs text-ink-soft">{member.department}</p>
                    ) : null}
                    <p className="mt-2 text-xs leading-relaxed text-ink-soft">
                      {member.affiliation}
                    </p>
                    <p className="mt-2 text-xs text-teal">Specialization: {member.field}</p>
                  </div>

                  <div className="mt-4 border-t border-rule pt-3 text-xs">
                    <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-ink-soft">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                        aria-hidden="true"
                      />
                      {member.country}
                    </p>
                    {member.email ? (
                      <p className="mt-1.5 break-all font-mono text-[11px] text-ink">
                        <a href={`mailto:${member.email}`} className="hover:text-teal">
                          {member.email}
                        </a>
                      </p>
                    ) : null}
                    {(() => {
                      const safeProfile = safeExternalUrl(member.profileUrl);
                      return safeProfile ? (
                        <p className="mt-1">
                          <a
                            href={safeProfile}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-teal hover:text-teal-soft"
                          >
                            Institutional Profile &rarr;
                          </a>
                        </p>
                      ) : null;
                    })()}
                  </div>
                </article>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
