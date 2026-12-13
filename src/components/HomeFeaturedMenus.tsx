"use client";

import React, { useEffect, useState } from "react";
import { MENU_ITEMS, type MenuItem } from "@/data/menu";
import { fetchMenus } from "@/lib/store";
import { MenuCard } from "./MenuCard";
import { ScrollReveal } from "./ScrollReveal";

export function HomeFeaturedMenus() {
  const [menus, setMenus] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchMenus().then(({ items, source }) => {
      if (!active) return;
      if (source === "supabase") {
        const featured = items.filter((item) => item.isFeaturedHome);
        setMenus(featured.length > 0 ? featured : items.slice(0, 8));
      } else {
        setMenus(MENU_ITEMS.filter((item) => item.isFeaturedHome));
      }
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-80 animate-pulse rounded-2xl border border-[#D4A83A]/40 bg-[#FFF3D8]/70"
          />
        ))}
      </div>
    );
  }

  if (menus.length === 0) {
    return (
      <div className="rounded-2xl border border-[#D4A83A]/60 bg-[#FFF3D8] px-6 py-12 text-center shadow-warm">
        <p className="font-[var(--font-bricolage)] text-lg font-extrabold text-[#4A2A1A]">
          Daftar menu sedang diperbarui
        </p>
        <p className="mt-1.5 text-sm text-[#6E4A36]">
          Silakan hubungi kami via WhatsApp untuk info menu segar hari ini.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {menus.map((item, idx) => (
        <ScrollReveal key={item.id} delay={(idx % 4) * 80} className="h-full">
          <MenuCard item={item} />
        </ScrollReveal>
      ))}
    </div>
  );
}
