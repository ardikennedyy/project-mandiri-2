"use client";

import React, { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { fetchStoreSettings } from "@/lib/store";

interface OpenStatusBadgeProps {
  compact?: boolean;
}

function getJakartaHour(): number {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Jakarta",
    hour: "numeric",
    hour12: false,
  });
  return Number(formatter.format(new Date()));
}

export function OpenStatusBadge({ compact = false }: OpenStatusBadgeProps) {
  const [isOpen, setIsOpen] = useState<boolean | null>(null);
  const [isHoliday, setIsHoliday] = useState(false);

  useEffect(() => {
    let active = true;
    const updateStatus = () => {
      const hour = getJakartaHour();
      setIsOpen(hour >= 10 && hour < 17);
    };
    updateStatus();
    fetchStoreSettings().then(({ settings, source }) => {
      if (active && source === "supabase") {
        setIsHoliday(settings.isHoliday);
      }
    });
    const interval = window.setInterval(updateStatus, 60_000);
    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  // Neutral fallback before hydration to avoid mismatch
  if (isOpen === null) {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1F5C3F]">
        <Clock className="h-3.5 w-3.5" />
        <span>10.00 – 17.00 WIB</span>
      </span>
    );
  }

  const effectiveOpen = isOpen && !isHoliday;

  if (compact) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
          effectiveOpen
            ? "bg-[#25D366]/15 text-[#1F5C3F]"
            : "bg-[#C8321E]/10 text-[#C8321E]"
        }`}
      >
        <span className="relative flex h-2 w-2">
          {effectiveOpen && (
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75" />
          )}
          <span
            className={`relative inline-flex h-2 w-2 rounded-full ${
              effectiveOpen ? "bg-[#25D366]" : "bg-[#C8321E]"
            }`}
          />
        </span>
        <span>
          {isHoliday
            ? "Sedang Libur"
            : effectiveOpen
            ? "Sedang Buka"
            : "Tutup · Buka 10.00 WIB"}
        </span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold ${
        effectiveOpen
          ? "border-[#25D366]/45 bg-[#25D366]/12 text-[#1F5C3F]"
          : "border-[#D4A83A]/70 bg-[#FFF3D8] text-[#6E4A36]"
      }`}
    >
      <span className="relative flex h-2.5 w-2.5">
        {effectiveOpen && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75" />
        )}
        <span
          className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
            effectiveOpen ? "bg-[#25D366]" : "bg-[#C8321E]"
          }`}
        />
      </span>
      <span>
        {isHoliday
          ? "Sedang Libur Sementara"
          : effectiveOpen
          ? "Sedang Buka · 10.00 – 17.00 WIB"
          : "Sedang Tutup · Buka 10.00 WIB"}
      </span>
    </span>
  );
}
