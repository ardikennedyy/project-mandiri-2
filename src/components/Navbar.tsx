"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Lock, Menu, MessageCircle, ShoppingBag, X } from "lucide-react";
import { buildGeneralOrderUrl } from "@/lib/whatsapp";
import { useCart } from "@/context/CartContext";
import { ThemeToggle } from "./ThemeToggle";
import { CreatorProfileModal } from "./CreatorProfileModal";

const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/menu", label: "Menu" },
  { href: "/detail-paket", label: "Paket & Catering" },
  { href: "/kontak", label: "Kontak" },
  { href: "/admin", label: "Admin", isAdmin: true },
];

export function Navbar() {
  const pathname = usePathname();
  const { totalItems, cartPulseKey, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [creatorOpen, setCreatorOpen] = useState(false);
  const [pendingHref, setPendingHref] = useState<string | null>(null);
  const [isHidden, setIsHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const lastScrollY = useRef(0);

  // Clear pending navigation indicator once route changes
  useEffect(() => {
    setPendingHref(null);
  }, [pathname]);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;

      window.requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const delta = currentY - lastScrollY.current;

        setIsScrolled(currentY > 12);

        if (mobileOpen || currentY < 50) {
          setIsHidden(false);
        } else if (delta > 6 && currentY > 90) {
          setIsHidden(true);
        } else if (delta < -6) {
          setIsHidden(false);
        }

        lastScrollY.current = currentY;
        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileOpen]);

  return (
    <>
    <header
      style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
      className={`sticky top-0 z-40 border-b border-[#D4A83A]/35 bg-[#FFF8F0]/95 backdrop-blur-md transition-all duration-300 ${
        isHidden ? "-translate-y-full" : "translate-y-0"
      } ${isScrolled ? "shadow-warm" : ""}`}
    >
      {/* Instant Navigation Loading Shimmer Bar */}
      {pendingHref && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] overflow-hidden bg-[#D4A83A]/20"
        >
          <div className="animate-nav-shimmer h-full w-1/3 rounded-full bg-gradient-to-r from-[#D4A83A] via-[#1F5C3F] to-[#D4A83A]" />
        </div>
      )}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3.5 py-3 sm:gap-4 sm:px-6 sm:py-3.5 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="group flex min-w-0 shrink items-center gap-2 text-[#1F5C3F] transition-opacity hover:opacity-90 sm:shrink-0 sm:gap-2.5"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#D4A83A]/70 bg-[#FFF8F0] p-0.5 shadow-xs transition-transform duration-300 group-hover:scale-105">
            <img
              src="/images/logo-arka-icon.png"
              alt="Logo Warung Masakan Betawi ARKA"
              className="h-full w-full rounded-full object-contain"
            />
          </span>
          <div className="min-w-0 leading-tight">
            {/* Compact title on very small phones (< sm) */}
            <span className="block truncate font-[var(--font-bricolage)] text-[11px] font-bold text-[#1F5C3F] sm:hidden">
              Warung Betawi
            </span>
            <span className="block font-[var(--font-bricolage)] text-sm font-extrabold tracking-tight text-[#4A2A1A] sm:hidden">
              ARKA
            </span>
            {/* Full title on sm+ */}
            <span className="hidden whitespace-nowrap font-[var(--font-bricolage)] text-base font-extrabold tracking-tight text-[#1F5C3F] sm:block xl:text-lg">
              Warung Masakan Betawi <span className="text-[#4A2A1A]">ARKA</span>
            </span>
          </div>
        </Link>

        {/* Center Navigation (Desktop) dengan Underline Hover */}
        <nav className="hidden items-center gap-5 lg:flex xl:gap-7" aria-label="Navigasi Utama">
          {NAV_LINKS.map((link) => {
            const isActive =
              pendingHref !== null
                ? pendingHref === link.href
                : link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                prefetch={true}
                onClick={() => {
                  if (link.href !== pathname) setPendingHref(link.href);
                }}
                data-active={isActive ? "true" : "false"}
                className={`hover-underline inline-flex items-center gap-1.5 whitespace-nowrap py-1 text-sm font-semibold transition-colors duration-150 ${
                  isActive
                    ? "text-[#1F5C3F]"
                    : "text-[#4A2A1A]/80 hover:text-[#1F5C3F]"
                }`}
              >
                {"isAdmin" in link && link.isAdmin && (
                  <Lock className="h-3.5 w-3.5 text-[#D4A83A]" />
                )}
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right CTA + Theme + Cart + Profil Pembuat (Desktop) */}
        <div className="hidden shrink-0 items-center gap-2.5 lg:flex xl:gap-3">
          <ThemeToggle />

          <button
            key={`desktop-cart-${cartPulseKey}`}
            type="button"
            onClick={openCart}
            aria-label="Buka keranjang pesanan"
            className={`relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4A83A]/70 bg-[#FFF3D8] text-[#1F5C3F] shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:border-[#D4A83A] hover:bg-[#F6E9CC] ${
              cartPulseKey > 0 ? "animate-cart-pop" : ""
            }`}
          >
            <ShoppingBag className="h-4.5 w-4.5" />
            {totalItems > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C8321E] px-1 text-[10px] font-extrabold text-white shadow-xs">
                {totalItems}
              </span>
            )}
          </button>

          <span
            aria-hidden="true"
            className="mx-0.5 hidden h-5 w-px bg-[#D4A83A]/45 xl:inline-block"
          />

          <a
            href={buildGeneralOrderUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-xl bg-[#25D366] px-3.5 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1DB954] hover:shadow-md active:scale-[0.98] xl:px-4 xl:text-sm"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span className="xl:hidden">Pesan WA</span>
            <span className="hidden xl:inline">Pesan via WhatsApp</span>
          </a>

          {/* Tombol Profil Pembuat (Foto Ardi + Teks "Profil Pembuat") */}
          <button
            type="button"
            onClick={() => setCreatorOpen(true)}
            title="Profil Pembuat Website — Mochamad Ardiansyah"
            aria-label="Buka profil pembuat website"
            className="group inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-xl border border-[#D4A83A] bg-[#FFF3D8] pl-1.5 pr-3 text-xs font-bold text-[#4A2A1A] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1F5C3F] hover:bg-[#F6E9CC] hover:text-[#1F5C3F] hover:shadow-sm"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#D4A83A] bg-[#FFF8F0]">
              <img
                src="/images/creator-ardi-avatar.jpg"
                alt="Ardi"
                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-110"
              />
            </span>
            <span>Profil Pembuat</span>
          </button>
        </div>

        {/* Mobile/Tablet Theme + Cart + Profil Pembuat + Menu Toggle */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:hidden">
          <ThemeToggle />

          <button
            key={`mobile-cart-${cartPulseKey}`}
            type="button"
            onClick={openCart}
            aria-label="Buka keranjang pesanan"
            className={`relative inline-flex items-center justify-center rounded-xl border border-[#D4A83A]/60 bg-[#FFF3D8] p-2 text-[#1F5C3F] ${
              cartPulseKey > 0 ? "animate-cart-pop" : ""
            }`}
          >
            <ShoppingBag className="h-5 w-5" />
            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#C8321E] px-1 text-[10px] font-extrabold text-white">
                {totalItems}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setCreatorOpen(true)}
            title="Profil Pembuat Website (Ardi)"
            aria-label="Buka profil pembuat website"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4A83A] bg-[#FFF3D8] py-1 pl-1 pr-2 text-[11px] font-bold text-[#4A2A1A] shadow-xs sm:pr-2.5"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#D4A83A]">
              <img
                src="/images/creator-ardi-avatar.jpg"
                alt="Ardi"
                className="h-full w-full object-cover object-top"
              />
            </span>
            <span className="hidden sm:inline">Profil Pembuat</span>
          </button>

          <Link
            href="/admin"
            prefetch={true}
            title="Masuk Admin / Pengelola"
            aria-label="Masuk Admin Pengelola"
            className={`inline-flex h-9 items-center gap-1 rounded-xl border px-2 text-[11px] font-bold shadow-xs transition-colors ${
              pathname.startsWith("/admin")
                ? "border-[#1F5C3F] bg-[#1F5C3F] text-white"
                : "border-[#D4A83A]/70 bg-[#FFF3D8] text-[#4A2A1A] hover:bg-[#F6E9CC]"
            }`}
          >
            <Lock className="h-3.5 w-3.5 text-[#D4A83A]" />
            <span className="hidden sm:inline">Admin</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-xl border border-[#D4A83A]/50 bg-[#FFF3D8] p-2 text-[#4A2A1A] transition-colors hover:bg-[#F6E9CC]"
            aria-label="Buka menu navigasi"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`grid transition-all duration-300 ease-out lg:hidden ${
          mobileOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-[#D4A83A]/30 bg-[#FFF8F0] px-4 pb-5 pt-3">
            <nav className="flex flex-col gap-1.5" aria-label="Navigasi Mobile">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    prefetch={true}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-[#1F5C3F] text-white"
                        : "text-[#4A2A1A] hover:bg-[#FFF3D8]"
                    }`}
                  >
                    {"isAdmin" in link && link.isAdmin && (
                      <Lock className="h-4 w-4 text-[#D4A83A]" />
                    )}
                    <span>
                      {"isAdmin" in link && link.isAdmin
                        ? "Masuk Admin (Pengelola)"
                        : link.label}
                    </span>
                  </Link>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setCreatorOpen(true);
                }}
                className="flex items-center gap-2.5 rounded-xl border border-[#D4A83A]/60 bg-[#FFF3D8] px-3.5 py-2.5 text-left text-sm font-bold text-[#4A2A1A] transition-colors hover:bg-[#F6E9CC]"
              >
                <img
                  src="/images/creator-ardi-avatar.jpg"
                  alt="Ardi"
                  className="h-6 w-6 rounded-full border border-[#D4A83A] object-cover object-top"
                />
                <span>Profil Pembuat (Ardi)</span>
              </button>
              <a
                href={buildGeneralOrderUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#1DB954]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Pesan via WhatsApp</span>
              </a>
            </nav>
          </div>
        </div>
      </div>
    </header>
    <CreatorProfileModal
      isOpen={creatorOpen}
      onClose={() => setCreatorOpen(false)}
    />
    </>
  );
}
