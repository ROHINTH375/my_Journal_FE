"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import { PageLoadingSkeleton } from "@/components/loading-skeleton";
import KeywordPicker from "@/components/keyword-picker";
import { FieldWrapper, fieldBaseClasses, fieldBorderClasses } from "@/components/form-field";
import { userFetch, useUserSession } from "@/lib/user-api";

export default function ProfilePage() {
  const router = useRouter();
  const user = useUserSession();

  const [name, setName] = useState("");
  const [affiliation, setAffiliation] = useState("");
  const [country, setCountry] = useState("");
  const [bio, setBio] = useState("");
  const [keywords, setKeywords] = useState<string[]>([]);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [profileSaved, setProfileSaved] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [passwordSaved, setPasswordSaved] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  useEffect(() => {
    if (user === null) router.replace("/login?next=/dashboard/profile");
  }, [user, router]);

  useEffect(() => {
    if (!user) return;
    setName(user.name);
    setAffiliation(user.affiliation);
    setCountry(user.country);
    setBio(user.bio);
    setKeywords(user.keywords);
  }, [user]);

  async function handleProfileSubmit(e: React.FormEvent) {
    e.preventDefault();
    setProfileError(null);
    setProfileSaved(false);
    setSavingProfile(true);
    try {
      const res = await userFetch("/api/users/me", {
        method: "PATCH",
        body: JSON.stringify({ name, affiliation, country, bio, keywords }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setProfileError(data.msg || "Couldn't save your profile.");
        return;
      }
      setProfileSaved(true);
    } catch {
      setProfileError("Couldn't reach the server.");
    } finally {
      setSavingProfile(false);
    }
  }

  async function handlePasswordSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPasswordError(null);
    setPasswordSaved(false);
    setSavingPassword(true);
    try {
      const res = await userFetch("/api/users/me/password", {
        method: "PATCH",
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setPasswordError(data.msg || "Couldn't change your password.");
        return;
      }
      setPasswordSaved(true);
      setCurrentPassword("");
      setNewPassword("");
    } catch {
      setPasswordError("Couldn't reach the server.");
    } finally {
      setSavingPassword(false);
    }
  }

  if (user === undefined || !user) {
    return (
      <Container className="max-w-xl">
        <PageLoadingSkeleton rows={2} />
      </Container>
    );
  }

  return (
    <Container className="max-w-xl py-12">
      <SectionHeading as="h1" eyebrow="Account" title="Edit Profile" />

      <form onSubmit={handleProfileSubmit} className="mt-10 flex flex-col gap-6">
        <FieldWrapper label="Full Name" htmlFor="name" required>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={`${fieldBaseClasses} ${fieldBorderClasses(false)}`}
          />
        </FieldWrapper>

        <FieldWrapper label="Affiliation" htmlFor="affiliation">
          <input
            id="affiliation"
            type="text"
            value={affiliation}
            onChange={(e) => setAffiliation(e.target.value)}
            className={`${fieldBaseClasses} ${fieldBorderClasses(false)}`}
          />
        </FieldWrapper>

        <FieldWrapper label="Country" htmlFor="country">
          <input
            id="country"
            type="text"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className={`${fieldBaseClasses} ${fieldBorderClasses(false)}`}
          />
        </FieldWrapper>

        <FieldWrapper label="Bio" htmlFor="bio">
          <textarea
            id="bio"
            rows={4}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className={`${fieldBaseClasses} ${fieldBorderClasses(false)} resize-y`}
          />
        </FieldWrapper>

        <KeywordPicker selected={keywords} onChange={setKeywords} />

        {profileError ? (
          <p role="alert" className="text-sm text-burgundy">
            {profileError}
          </p>
        ) : null}
        {profileSaved ? <p className="text-sm text-teal">Profile saved.</p> : null}

        <button
          type="submit"
          disabled={savingProfile}
          className="self-start border border-teal bg-teal px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-teal-soft disabled:cursor-wait disabled:opacity-70"
        >
          {savingProfile ? "Saving…" : "Save Profile"}
        </button>
      </form>

      <div className="mt-14 border-t border-rule pt-10">
        <h2 className="font-serif text-lg font-semibold text-ink">Change Password</h2>
        <form onSubmit={handlePasswordSubmit} className="mt-6 flex flex-col gap-4">
          <FieldWrapper label="Current Password" htmlFor="currentPassword" required>
            <input
              id="currentPassword"
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className={`${fieldBaseClasses} ${fieldBorderClasses(false)}`}
            />
          </FieldWrapper>
          <FieldWrapper label="New Password" htmlFor="newPassword" required hint="At least 8 characters.">
            <input
              id="newPassword"
              type="password"
              required
              minLength={8}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className={`${fieldBaseClasses} ${fieldBorderClasses(false)}`}
            />
          </FieldWrapper>

          {passwordError ? (
            <p role="alert" className="text-sm text-burgundy">
              {passwordError}
            </p>
          ) : null}
          {passwordSaved ? <p className="text-sm text-teal">Password updated.</p> : null}

          <button
            type="submit"
            disabled={savingPassword}
            className="self-start border border-ink-soft px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-teal hover:text-teal disabled:cursor-wait disabled:opacity-70"
          >
            {savingPassword ? "Updating…" : "Update Password"}
          </button>
        </form>
      </div>
    </Container>
  );
}
