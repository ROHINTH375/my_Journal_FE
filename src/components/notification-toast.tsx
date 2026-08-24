"use client";

import { useEffect, useState } from "react";
import { useUserSession, type Notification } from "@/lib/user-api";
import { useEditorSession } from "@/lib/admin-api";
import { getSocket } from "@/lib/socket";

type Toast = Notification & { toastId: string };

export default function NotificationToast() {
  const user = useUserSession();
  const editor = useEditorSession();
  const active = Boolean(user || editor);
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    if (!active) return;
    const socket = getSocket();
    socket.connect();
    function onNew(n: Notification) {
      const toastId = `${n._id}-${Date.now()}`;
      setToasts((prev) => [...prev, { ...n, toastId }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.toastId !== toastId));
      }, 6000);
    }
    socket.on("notification:new", onNew);
    return () => {
      socket.off("notification:new", onNew);
    };
  }, [active]);

  if (toasts.length === 0) return null;

  return (
    <div className="pointer-events-none fixed right-4 top-4 z-[60] flex w-full max-w-sm flex-col gap-2 sm:right-6 sm:top-6">
      {toasts.map((t) => (
        <div
          key={t.toastId}
          role="status"
          className="pointer-events-auto flex items-start gap-3 border border-rule bg-paper p-4 shadow-lg"
        >
          <span aria-hidden="true" className="mt-1 h-2 w-2 shrink-0 rotate-45 bg-teal" />
          <div className="flex-1">
            <p className="text-sm font-medium text-ink">{t.title}</p>
            {t.body ? <p className="mt-0.5 text-xs text-ink-soft">{t.body}</p> : null}
          </div>
          <button
            type="button"
            onClick={() => setToasts((prev) => prev.filter((x) => x.toastId !== t.toastId))}
            aria-label="Dismiss"
            className="text-ink-soft hover:text-ink"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
