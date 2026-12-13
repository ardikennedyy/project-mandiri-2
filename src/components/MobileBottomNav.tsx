"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, MapPin, Package, ShoppingBag, UtensilsCrossed } from "lucide-react";
import { useCart } from "@/context/CartContext";

const MOBILE_TABS = [
  { href: "/", label: "Beranda", icon: Home },
  { href: "/menu", label: "Menu", icon: UtensilsCrossed },
  { href: "/detail-paket", label: "Paket", icon: Package },
  { href: "/kontak", label: "Kontak", icon: MapPin },
];

export function MobileBottomNav() {
  const pathname = usePathname();
  const { totalItems, isOpen, openCart } = useCart();

  // Hide while CartDrawer is open or on /admin
  if (isOpen || pathname.startsWith("/admin")) return null;

  return (
    <nav
      aria-label="Navigasi Bawah Mobile"
      className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-[#D4A83A]/55 bg-[#FFF8F0]/95 pb-[env(safe-area-inset-bottom,0px)] backdrop-blur-md shadow-[0_-4px_20px_-6px_rgba(74,42,26,0.12)] md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-5 px-1 py-1.5">
        {MOBILE_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive =
            tab.href === "/"
              ? pathname === "/"
              : pathname.startsWith(tab.href);

          return (
            <Link
              key={tab.href}
              href={tab.href}
              prefetch={true}
              className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-bold transition-colors ${
                isActive
                  ? "text-[#1F5C3F]"
                  : "text-[#6E4A36] hover:text-[#1F5C3F]"
              }`}
            >
              <span
                className={`flex h-7 w-10 items-center justify-center rounded-full transition-colors ${
                  isActive ? "bg-[#1F5C3F]/12" : ""
                }`}
              >
                <Icon className="h-4.5 w-4.5" />
              </span>
              <span>{tab.label}</span>
            </Link>
          );
        })}

        {/* Cart Tab */}
        <button
          type="button"
          onClick={openCart}
          className="relative flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-bold text-[#6E4A36] transition-colors hover:text-[#1F5C3F]"
        >
          <span className="relative flex h-7 w-10 items-center justify-center rounded-full">
            <ShoppingBag className="h-4.5 w-4.5" />
            {totalItems > 0 && (
              <span className="absolute right-0.5 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C8321E] px-1 text-[9px] font-extrabold text-white">
                {totalItems}
              </span>
            )}
          </span>
          <span>Keranjang</span>
        </button>
      </div>
    </nav>
  );
}
