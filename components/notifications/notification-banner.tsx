"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { useNotificationStore } from "@/store/notification-store";

export function NotificationBanner() {
  const banner = useNotificationStore((state) => state.banner);
  const clearBanner = useNotificationStore((state) => state.clearBanner);

  if (!banner) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-xl rounded-lg border border-slate-200 bg-white p-4 shadow-soft">
      <div className="flex items-start gap-3">
        <div className="mt-1 h-2.5 w-2.5 rounded-full bg-red-500" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-slate-950">{banner.title}</p>
          <p className="mt-1 text-sm text-slate-600">{banner.body}</p>
          {banner.url ? (
            <Link className="mt-2 inline-flex text-sm font-medium text-accent-700 hover:text-accent-600" href={banner.url} onClick={clearBanner}>
              Open patient record
            </Link>
          ) : null}
        </div>
        <button className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700" onClick={clearBanner} aria-label="Dismiss notification">
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
