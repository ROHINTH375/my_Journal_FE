"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { adminFetch, type EditorialBoardRecord } from "@/lib/admin-api";
import { safeExternalUrl } from "@/lib/site";

const ROLE_LABELS: Record<EditorialBoardRecord["role"], string> = {
  "editor-in-chief": "Editor-in-Chief",
  "associate-editor": "Associate Editor",
  "board-member": "Editorial Board Member",
};

type BoardFormState = {
  name: string;
  role: EditorialBoardRecord["role"];
  designation: string;
  department: string;
  field: string;
  affiliation: string;
  country: string;
  email: string;
  profileUrl: string;
  joinedDate: string;
  active: boolean;
};

function makeEmptyForm(): BoardFormState {
  return {
    name: "",
    role: "board-member",
    designation: "",
    department: "",
    field: "",
    affiliation: "",
    country: "",
    email: "",
    profileUrl: "",
    joinedDate: new Date().toISOString().slice(0, 10),
    active: true,
  };
}

export default function EditorialBoardManager({
  members,
  onChanged,
}: {
  members: EditorialBoardRecord[];
  onChanged: () => Promise<void> | void;
}) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<BoardFormState>(makeEmptyForm);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "warn" | "err"; text: string } | null>(null);

  const activeMembers = members.filter((m) => m.active);
  const eicCount = activeMembers.filter((m) => m.role === "editor-in-chief").length;
  const assocCount = activeMembers.filter((m) => m.role === "associate-editor").length;
  const boardCount = activeMembers.filter((m) => m.role === "board-member").length;
  const issnReady = activeMembers.length >= 5 && eicCount >= 1;

  function openNew() {
    setEditingId(null);
    setForm(makeEmptyForm());
    setMsg(null);
    setShowForm(true);
  }

  function startEdit(m: EditorialBoardRecord) {
    setEditingId(m._id);
    setForm({
      name: m.name,
      role: m.role,
      designation: m.designation,
      department: m.department || "",
      field: m.field,
      affiliation: m.affiliation,
      country: m.country,
      email: m.email || "",
      profileUrl: m.profileUrl,
      joinedDate: m.joinedDate ? m.joinedDate.slice(0, 10) : new Date().toISOString().slice(0, 10),
      active: m.active,
    });
    setMsg(null);
    setShowForm(true);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setMsg(null);
    setSaving(true);
    try {
      const endpoint = editingId ? `/api/admin/board/${editingId}` : "/api/admin/board";
      const method = editingId ? "PUT" : "POST";
      const res = await adminFetch(endpoint, {
        method,
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setMsg({ type: "err", text: data.msg || "Could not save board member." });
        return;
      }
      setMsg({
        type: data.warning ? "warn" : "ok",
        text: data.warning
          ? `Saved ${data.member?.name || form.name}. ${data.warning}`
          : `${editingId ? "Updated" : "Added"} ${data.member?.name || form.name}. Live on /board/.`,
      });
      setEditingId(null);
      setForm(makeEmptyForm());
      setShowForm(false);
      await onChanged();
    } catch {
      setMsg({ type: "err", text: "Network error while saving board member." });
    } finally {
      setSaving(false);
    }
  }

  async function toggleActive(m: EditorialBoardRecord) {
    const res = await adminFetch(`/api/admin/board/${m._id}`, {
      method: "PUT",
      body: JSON.stringify({ active: !m.active }),
    });
    if (res.ok) await onChanged();
  }

  async function removeMember(m: EditorialBoardRecord) {
    if (!window.confirm(`Remove ${m.name} from the Editorial Board?`)) return;
    const res = await adminFetch(`/api/admin/board/${m._id}`, { method: "DELETE" });
    if (res.ok) {
      if (editingId === m._id) {
        setEditingId(null);
        setShowForm(false);
      }
      await onChanged();
    }
  }

  return (
    <section className="space-y-6">
      {/* Overview metrics */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <div className="border border-rule bg-paper p-4">
          <p className="font-mono text-[11px] uppercase text-ink-soft">Active Members</p>
          <p className="mt-1 font-mono text-2xl text-ink">{activeMembers.length}</p>
          <p className={`mt-1 text-[11px] ${issnReady ? "text-teal" : "text-gold"}`}>
            {issnReady ? "Meets ISSN min (5+ & EiC)" : `${Math.min(activeMembers.length, 5)}/5 for ISSN min`}
          </p>
        </div>
        <div className="border border-rule bg-paper p-4">
          <p className="font-mono text-[11px] uppercase text-ink-soft">Editor-in-Chief</p>
          <p className="mt-1 font-mono text-2xl text-teal">{eicCount}</p>
          <p className="mt-1 text-[11px] text-ink-soft">Required: min. 1</p>
        </div>
        <div className="border border-rule bg-paper p-4">
          <p className="font-mono text-[11px] uppercase text-ink-soft">Associate Editors</p>
          <p className="mt-1 font-mono text-2xl text-ink">{assocCount}</p>
          <p className="mt-1 text-[11px] text-ink-soft">Active on board</p>
        </div>
        <div className="border border-rule bg-paper p-4">
          <p className="font-mono text-[11px] uppercase text-ink-soft">Board Members</p>
          <p className="mt-1 font-mono text-2xl text-ink">{boardCount}</p>
          <p className="mt-1 text-[11px] text-ink-soft">Active on board</p>
        </div>
        <div className="flex flex-col justify-between border border-rule bg-paper-alt/40 p-4">
          <button
            type="button"
            onClick={openNew}
            className="w-full border border-teal bg-teal px-3 py-2 text-xs font-medium text-paper hover:bg-teal-soft"
          >
            + Add Board Member
          </button>
          <Link
            href="/board"
            target="_blank"
            className="mt-2 text-center font-mono text-[11px] text-teal hover:underline"
          >
            View live /board/ &rarr;
          </Link>
        </div>
      </div>

      {msg ? (
        <div
          className={`border p-3 text-xs ${
            msg.type === "err"
              ? "border-burgundy/40 bg-paper-alt text-burgundy"
              : msg.type === "warn"
                ? "border-gold/50 bg-paper-alt text-gold"
                : "border-teal/40 bg-paper-alt text-teal"
          }`}
        >
          {msg.text}
        </div>
      ) : null}

      {showForm ? (
        <form
          onSubmit={handleSubmit}
          className="space-y-4 border border-rule bg-paper-alt/40 p-6"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl font-semibold text-ink">
              {editingId ? "Edit Editorial Board Member" : "Add Verified Editorial Board Member"}
            </h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-xs text-ink-soft hover:text-ink"
            >
              Cancel
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block font-mono text-[11px] uppercase text-ink">Full Name *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Dr. Thirunavukkarasu Pathmathas"
                className="mt-1 w-full border border-ink-soft bg-paper px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase text-ink">Board Role *</label>
              <select
                value={form.role}
                onChange={(e) =>
                  setForm({ ...form, role: e.target.value as EditorialBoardRecord["role"] })
                }
                className="mt-1 w-full border border-ink-soft bg-paper px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none"
              >
                <option value="editor-in-chief">Editor-in-Chief</option>
                <option value="associate-editor">Associate Editor</option>
                <option value="board-member">Editorial Board Member</option>
              </select>
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase text-ink">
                Academic Designation *
              </label>
              <input
                type="text"
                required
                value={form.designation}
                onChange={(e) => setForm({ ...form, designation: e.target.value })}
                placeholder="Professor / Senior Lecturer"
                className="mt-1 w-full border border-ink-soft bg-paper px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase text-ink">Department</label>
              <input
                type="text"
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                placeholder="Department of ..."
                className="mt-1 w-full border border-ink-soft bg-paper px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase text-ink">
                Specialization / Field *
              </label>
              <input
                type="text"
                required
                value={form.field}
                onChange={(e) => setForm({ ...form, field: e.target.value })}
                placeholder="Interdisciplinary Computing"
                className="mt-1 w-full border border-ink-soft bg-paper px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase text-ink">Country *</label>
              <input
                type="text"
                required
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
                placeholder="Sri Lanka / India / UK"
                className="mt-1 w-full border border-ink-soft bg-paper px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase text-ink">
              Complete Institutional Postal Address *
            </label>
            <input
              type="text"
              required
              value={form.affiliation}
              onChange={(e) => setForm({ ...form, affiliation: e.target.value })}
              placeholder="University of Jaffna, Thirunelvely, Jaffna 40000, Sri Lanka"
              className="mt-1 w-full border border-ink-soft bg-paper px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block font-mono text-[11px] uppercase text-ink">
                Official Institutional Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Optional — name@univ.edu"
                className="mt-1 w-full border border-ink-soft bg-paper px-3 py-2 font-mono text-xs text-ink focus:border-teal focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase text-ink">
                Institutional Profile URL *
              </label>
              <input
                type="url"
                required
                value={form.profileUrl}
                onChange={(e) => setForm({ ...form, profileUrl: e.target.value })}
                placeholder="https://www.univ.edu/faculty/profile"
                className="mt-1 w-full border border-ink-soft bg-paper px-3 py-2 font-mono text-xs text-ink focus:border-teal focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase text-ink">
                Appointment Date
              </label>
              <input
                type="date"
                value={form.joinedDate}
                onChange={(e) => setForm({ ...form, joinedDate: e.target.value })}
                className="mt-1 w-full border border-ink-soft bg-paper px-3 py-2 text-sm text-ink focus:border-teal focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <label className="flex items-center gap-2 text-xs text-ink">
              <input
                type="checkbox"
                checked={form.active}
                onChange={(e) => setForm({ ...form, active: e.target.checked })}
              />
              Display publicly on /board/ (checked after member confirms consent)
            </label>

            <button
              type="submit"
              disabled={saving}
              className="border border-teal bg-teal px-5 py-2.5 text-xs font-medium text-paper hover:bg-teal-soft disabled:opacity-60"
            >
              {saving ? "Saving…" : editingId ? "Save Changes" : "Add to Editorial Board"}
            </button>
          </div>
        </form>
      ) : null}

      {/* Members Directory */}
      {members.length === 0 ? (
        <div className="border border-dashed border-rule bg-paper-alt/30 p-8 text-center text-sm text-ink-soft">
          No verified Editorial Board members added yet. Click{" "}
          <strong className="text-ink">+ Add Board Member</strong> when onboarding details and
          consent arrive.
        </div>
      ) : (
        <div className="space-y-3">
          {members.map((m) => (
            <div
              key={m._id}
              className="flex flex-col justify-between gap-4 border border-rule bg-paper p-5 sm:flex-row sm:items-start"
            >
              <div className="space-y-1 text-sm">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase">
                  <span className="bg-teal px-2 py-0.5 text-paper">{ROLE_LABELS[m.role]}</span>
                  <span
                    className={`px-2 py-0.5 ${
                      m.active ? "bg-paper-alt text-teal" : "bg-paper-alt text-ink-soft"
                    }`}
                  >
                    {m.active ? "Public on /board/" : "Hidden"}
                  </span>
                  <span className="text-ink-soft">{m.country}</span>
                </div>
                <p className="font-serif text-lg font-semibold text-ink">{m.name}</p>
                <p className="text-xs text-ink">
                  {m.designation}
                  {m.department ? ` · ${m.department}` : ""} ·{" "}
                  <span className="text-teal">{m.field}</span>
                </p>
                <p className="text-xs text-ink-soft">{m.affiliation}</p>
                <div className="flex flex-wrap gap-4 pt-1 font-mono text-[11px]">
                  {m.email ? (
                    <a href={`mailto:${m.email}`} className="text-ink hover:text-teal">
                      {m.email}
                    </a>
                  ) : null}
                  {(() => {
                    const safeProfile = safeExternalUrl(m.profileUrl);
                    return safeProfile ? (
                      <a
                        href={safeProfile}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-teal hover:underline"
                      >
                        Institutional Profile &rarr;
                      </a>
                    ) : null;
                  })()}
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => startEdit(m)}
                  className="border border-ink-soft px-3 py-1.5 text-xs text-ink hover:border-teal hover:text-teal"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => toggleActive(m)}
                  className="border border-rule bg-paper-alt px-3 py-1.5 text-xs text-ink-soft hover:text-ink"
                >
                  {m.active ? "Hide" : "Show"}
                </button>
                <button
                  type="button"
                  onClick={() => removeMember(m)}
                  className="border border-rule px-3 py-1.5 text-xs text-burgundy hover:border-burgundy"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
