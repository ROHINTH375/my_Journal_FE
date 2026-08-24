"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { userFetch, type Notification } from "@/lib/user-api";
import { getSocket } from "@/lib/socket";

export default function NotificationBell({ active }: { active: boolean }) {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active) return;
    userFetch("/api/notifications")
      .then((res) => res.json())
      .then((data) => {
        setNotifications(data.notifications || []);
        setUnreadCount(data.unreadCount || 0);
      })
      .catch(() => {});

    // Connection is idempotent and shared with notification-toast.tsx — it's
    // never torn down here, only on an explicit logout, so whichever of the
    // two mounts first doesn't matter.
    const socket = getSocket();
    socket.connect();
    function onNew(n: Notification) {
      setNotifications((prev) => [n, ...prev].slice(0, 30));
      setUnreadCount((c) => c + 1);
    }
    socket.on("notification:new", onNew);
    return () => {
      socket.off("notification:new", onNew);
    };
  }, [active]);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  async function markAllRead() {
    setUnreadCount(0);
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    await userFetch("/api/notifications/read-all", { method: "PATCH" });
  }

  async function markRead(id: string) {
    setNotifications((prev) => prev.map((n) => (n._id === id ? { ...n, read: true } : n)));
    setUnreadCount((c) => Math.max(0, c - 1));
    await userFetch(`/api/notifications/${id}/read`, { method: "PATCH" });
  }

  if (!active) return null;

  return (
    <div className="relative" ref={panelRef}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Notifications"
        aria-expanded={open}
        className="relative flex h-8 w-8 items-center justify-center text-ink-soft hover:text-teal"
      >
        <svg viewBox="0 0 20 20" className="h-5 w-5 fill-current" aria-hidden="true">
          <path d="M10 2a5 5 0 0 0-5 5v2.4c0 .5-.15.99-.44 1.4L3.2 12.9c-.5.72.02 1.7.9 1.7h11.8c.88 0 1.4-.98.9-1.7l-1.36-2.1a2.5 2.5 0 0 1-.44-1.4V7a5 5 0 0 0-5-5Zm0 16a2.5 2.5 0 0 0 2.45-2h-4.9A2.5 2.5 0 0 0 10 18Z" />
        </svg>
        {unreadCount > 0 ? (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center bg-burgundy px-1 font-mono text-[9px] font-semibold text-paper">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        ) : null}
      </button>

      {open ? (
        <div className="absolute right-0 top-full z-50 mt-2 w-80 border border-rule bg-paper shadow-lg">
          <div className="flex items-center justify-between border-b border-rule px-4 py-3">
            <h3 className="text-sm font-semibold text-ink">Notifications</h3>
            {unreadCount > 0 ? (
              <button type="button" onClick={markAllRead} className="text-xs text-teal hover:text-teal-soft">
                Mark all read
              </button>
            ) : null}
          </div>
          <div className="max-h-96 overflow-y-auto">
            {notifications.length === 0 ? (
              <p className="p-4 text-sm text-ink-soft">No notifications yet.</p>
            ) : (
              <ul className="flex flex-col divide-y divide-rule">
                {notifications.map((n) => (
                  <li key={n._id}>
                    <Link
                      href={n.link || "#"}
                      onClick={() => !n.read && markRead(n._id)}
                      className={`block px-4 py-3 hover:bg-paper-alt ${n.read ? "" : "bg-paper-alt"}`}
                    >
                      <p className="text-sm font-medium text-ink">{n.title}</p>
                      {n.body ? <p className="mt-0.5 text-xs text-ink-soft">{n.body}</p> : null}
                      <p className="mt-1 font-mono text-[10px] text-ink-soft">
                        {new Date(n.createdAt).toLocaleString()}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
