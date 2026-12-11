"use client";

import React, { useEffect, useState } from "react";
import { CalendarOff, Megaphone, X } from "lucide-react";
import { fetchStoreSettings, type StoreSettings } from "@/lib/store";

export function StoreAnnouncementBanner() {
  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    let active = true;
    fetchStoreSettings().then(({ settings: live, source }) => {
      if (!active || source !== "supabase") return;
      if (live.isHoliday || live.announcement.trim()) {
        setSettings(live);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  if (!settings || dismissed) return null;

  const isHoliday = settings.isHoliday;
  const text =
    settings.announcement.trim() ||
    "Mohon maaf, Warung Masakan Betawi ARKA sedang libur sementara hari ini. Terima kasih!";

  return (
    <div
      role="status"
      className={`no-print border-b px-4 py-2.5 text-center text-xs font-bold sm:text-sm ${
        isHoliday
          ? "border-[#C8321E]/40 bg-[#C8321E] text-white"
          : "border-[#D4A83A]/50 bg-[#1F5C3F] text-[#FFF8F0]"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2.5 pr-6 relative">
        {isHoliday ? (
          <CalendarOff className="h-4 w-4 shrink-0 text-[#FFE4A3]" />
        ) : (
          <Megaphone className="h-4 w-4 shrink-0 text-[#E8C97A]" />
        )}
        <span>{text}</span>

        {!isHoliday && (
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Tutup pengumuman"
            className="absolute right-0 top-1/2 -translate-y-1/2 rounded-lg p-1 text-[#FFF8F0]/80 transition-colors hover:bg-white/15 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
