"use client";

import React, { useEffect, useState } from "react";
import { MENU_ITEMS, type MenuItem } from "@/data/menu";
import { fetchMenus } from "@/lib/store";
import { MenuCard } from "./MenuCard";
import { ScrollReveal } from "./ScrollReveal";

export function HomeFeaturedMenus() {
  const [menus, setMenus] = useState<MenuItem[]>(() =>
    MENU_ITEMS.filter((item) => item.isFeaturedHome)
  );

  useEffect(() => {
    let active = true;
    fetchMenus().then(({ items, source }) => {
      if (!active || source !== "supabase" || items.length === 0) return;
      const featured = items.filter((item) => item.isFeaturedHome);
      setMenus(featured.length > 0 ? featured : items.slice(0, 8));
    });
    return () => {
      active = false;
    };
  }, []);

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
