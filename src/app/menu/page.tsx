"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpDown,
  Check,
  ChevronDown,
  Clock,
  Leaf,
  MapPin,
  Printer,
  Search,
  UtensilsCrossed,
} from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
  type MenuItem,
} from "@/data/menu";
import { fetchMenus } from "@/lib/store";
import { MenuCard } from "@/components/MenuCard";
import { RumahBetawiSvg } from "@/components/RumahBetawiSvg";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ShareButton } from "@/components/ShareButton";
import { LiveSiteImage } from "@/components/LiveSiteImage";
import {
  WA_PRIMARY_DISPLAY,
  WA_SECONDARY_DISPLAY,
  formatRupiah,
} from "@/lib/whatsapp";

type SortOption = "default" | "favorite" | "price-asc" | "price-desc";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "default", label: "Rekomendasi" },
  { value: "favorite", label: "Menu Favorit" },
  { value: "price-asc", label: "Harga Termurah" },
  { value: "price-desc", label: "Harga Termahal" },
];

export default function MenuPage() {
  const [menuList, setMenuList] = useState<MenuItem[]>([]);
  const [loadingMenu, setLoadingMenu] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("Semua");
  const [nonSpicyOnly, setNonSpicyOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [sortOpen, setSortOpen] = useState(false);
  const [hoveredSortIndex, setHoveredSortIndex] = useState<number | null>(null);
  const sortRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let active = true;
    fetchMenus().then(({ items, source }) => {
      if (!active) return;
      if (source === "supabase") {
        setMenuList(items);
      } else {
        setMenuList(MENU_ITEMS);
      }
      setLoadingMenu(false);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!sortOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setSortOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSortOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [sortOpen]);

  const activeSortIndex = Math.max(
    0,
    SORT_OPTIONS.findIndex((opt) => opt.value === sortBy)
  );
  const highlightedSortIndex =
    hoveredSortIndex !== null ? hoveredSortIndex : activeSortIndex;
  const activeSortLabel = SORT_OPTIONS[activeSortIndex]?.label ?? "Rekomendasi";

  const filteredMenu = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = menuList.filter((item) => {
      const matchesCategory =
        activeCategory === "Semua" || item.category === activeCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      const matchesSpice = !nonSpicyOnly || !item.isSpicy;
      return matchesCategory && matchesQuery && matchesSpice;
    });

    if (sortBy === "price-asc") {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    if (sortBy === "favorite") {
      return [...filtered].sort(
        (a, b) => Number(Boolean(b.isFavorite)) - Number(Boolean(a.isFavorite))
      );
    }
    return filtered;
  }, [menuList, searchQuery, activeCategory, nonSpicyOnly, sortBy]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header Khusus Cetak / PDF (Hanya muncul saat print) */}
      <div className="print-only mb-6 hidden border-b-2 border-[#D4A83A] pb-4 text-center">
        <img
          src="/images/logo-arka-full.png"
          alt="Warung Masakan Betawi ARKA"
          className="mx-auto mb-2 h-16 w-auto object-contain"
        />
        <p className="text-xs font-semibold text-[#4A2A1A]">
          Depan Klinik Gardenia Medika, Jl. Tipar Cakung RT.2/RW.8, Cakung
          Barat, Jakarta Timur 13910 · Buka setiap hari 10.00 – 17.00 WIB
        </p>
        <p className="mt-1 text-xs font-bold text-[#1F5C3F]">
          WhatsApp: {WA_PRIMARY_DISPLAY} · {WA_SECONDARY_DISPLAY}
        </p>

        {/* Tabel Ringkas Daftar Harga untuk PDF */}
        <div className="mt-5 text-left">
          <h2 className="mb-2 text-base font-extrabold text-[#1F5C3F]">
            Daftar Harga Menu Masakan Betawi ARKA
          </h2>
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#D4A83A] bg-[#FFF3D8]">
                <th className="px-2 py-1.5 text-left font-bold">Nama Menu</th>
                <th className="px-2 py-1.5 text-left font-bold">Kategori</th>
                <th className="px-2 py-1.5 text-left font-bold">Keterangan</th>
                <th className="px-2 py-1.5 text-right font-bold">Harga</th>
              </tr>
            </thead>
            <tbody>
              {menuList.map((item) => (
                <tr key={item.id} className="border-b border-[#D4A83A]/30">
                  <td className="px-2 py-1.5 font-bold">{item.name}</td>
                  <td className="px-2 py-1.5">{item.category}</td>
                  <td className="px-2 py-1.5">
                    {item.isSpicy ? "Pedas" : "Tidak Pedas"}
                  </td>
                  <td className="px-2 py-1.5 text-right font-bold">
                    {formatRupiah(item.price)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Header Banner (Tampil instan tanpa delay) */}
      <section className="no-print relative overflow-hidden rounded-3xl border-2 border-[#D4A83A] bg-[#FFF3D8] px-6 py-8 shadow-warm-lg sm:px-10 sm:py-10">
          <div className="pointer-events-none absolute right-5 top-5 text-[#D4A83A]/35">
            <RumahBetawiSvg className="h-20 w-28" />
          </div>

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A83A]/70 bg-[#FFF8F0] px-3.5 py-1 text-xs font-bold text-[#1F5C3F]">
                <UtensilsCrossed className="h-3.5 w-3.5" />
                Resep Turun-Temurun Cakung Barat
              </span>

              <h1 className="font-[var(--font-bricolage)] text-3xl font-extrabold leading-tight text-[#4A2A1A] sm:text-4xl lg:text-5xl">
                Daftar Menu Masakan Betawi ARKA
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-[#6E4A36] sm:text-base">
                Nikmati kelezatan masakan rumahan khas Betawi yang dimasak segar
                setiap hari dengan bumbu rempah pilihan. Pesan mudah langsung
                lewat WhatsApp untuk makan siang keluarga atau acara spesial
                Anda.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold text-[#4A2A1A] sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[#1F5C3F]" />
                  Buka 10.00 – 17.00 WIB
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#1F5C3F]" />
                  Cakung Barat, Jakarta Timur
                </span>
              </div>

              {/* Tombol Bagikan & Cetak PDF */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <ShareButton
                  title="Daftar Menu — Warung Masakan Betawi ARKA"
                  text="Lihat daftar menu & harga Warung Masakan Betawi ARKA di Cakung Barat!"
                  label="Bagikan Daftar Menu"
                />
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#1F5C3F]/30 bg-[#1F5C3F] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#16442E] active:scale-[0.98] sm:text-sm"
                >
                  <Printer className="h-4 w-4" />
                  <span>Cetak / Simpan PDF</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="mx-auto max-w-sm overflow-hidden rounded-b-2xl rounded-t-[96px] border-2 border-[#D4A83A] bg-[#F6E9CC] p-1.5 shadow-md">
                <LiveSiteImage
                  slot="paketImage"
                  fallbackSrc="/images/paket-nasi-box.jpg"
                  alt="Sajian lengkap menu masakan Betawi ARKA"
                  className="aspect-[4/3] w-full rounded-b-xl rounded-t-[88px] object-cover"
                />
              </div>
            </div>
          </div>
        </section>

      {/* Search Bar, Category Tabs, Filter Tidak Pedas & Sort */}
      <section className="no-print relative z-20 mt-8 space-y-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            {/* Search Input */}
            <div className="relative w-full md:max-w-sm">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[#6E4A36]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari masakan Betawi favoritmu..."
                aria-label="Cari menu masakan Betawi"
                className="w-full rounded-xl border border-[#D4A83A]/75 bg-[#FFF3D8] py-3 pl-10 pr-4 text-sm text-[#4A2A1A] placeholder:text-[#6E4A36]/70 focus:border-[#1F5C3F] focus:outline-none focus:ring-2 focus:ring-[#1F5C3F]/20"
              />
            </div>

            {/* Category Tabs */}
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter kategori menu"
            >
              {MENU_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-xl px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                      isActive
                        ? "bg-[#1F5C3F] text-white shadow-sm"
                        : "border border-[#D4A83A]/60 bg-[#FFF3D8] text-[#4A2A1A] hover:border-[#D4A83A] hover:bg-[#F6E9CC]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filter Tidak Pedas + Sort Harga */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D4A83A]/45 bg-[#FFF3D8]/70 px-4 py-3">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setNonSpicyOnly((prev) => !prev)}
                aria-pressed={nonSpicyOnly}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition-all sm:text-sm ${
                  nonSpicyOnly
                    ? "border-[#1F5C3F] bg-[#1F5C3F] text-white shadow-xs"
                    : "border-[#D4A83A]/70 bg-[#FFF8F0] text-[#4A2A1A] hover:border-[#1F5C3F]"
                }`}
              >
                <Leaf className="h-4 w-4" />
                <span>Tidak Pedas (Ramah Anak)</span>
              </button>

              <span className="text-xs font-semibold text-[#6E4A36]">
                Menampilkan{" "}
                <strong className="text-[#4A2A1A]">
                  {filteredMenu.length}
                </strong>{" "}
                menu
              </span>
            </div>

            {/* Custom Styled Sort Dropdown */}
            <div ref={sortRef} className="relative">
              <button
                type="button"
                onClick={() => setSortOpen((prev) => !prev)}
                aria-haspopup="listbox"
                aria-expanded={sortOpen}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold shadow-xs transition-all duration-150 sm:text-sm ${
                  sortOpen
                    ? "border-[#1F5C3F] bg-[#FFF8F0] text-[#1F5C3F] ring-2 ring-[#1F5C3F]/15"
                    : "border-[#D4A83A]/75 bg-[#FFF8F0] text-[#4A2A1A] hover:border-[#1F5C3F]"
                }`}
              >
                <ArrowUpDown className="h-4 w-4 text-[#1F5C3F]" />
                <span>
                  <span className="font-semibold text-[#6E4A36]">Urutkan:</span>{" "}
                  {activeSortLabel}
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-[#1F5C3F] transition-transform duration-200 ${
                    sortOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {sortOpen && (
                <div
                  role="listbox"
                  aria-label="Pilihan urutan menu"
                  onMouseLeave={() => setHoveredSortIndex(null)}
                  className="absolute left-0 z-30 mt-2 w-56 origin-top-left overflow-hidden rounded-2xl border border-[#D4A83A] bg-[#FFF8F0] p-1.5 shadow-warm-lg animate-page-in sm:left-auto sm:right-0 sm:origin-top-right"
                >
                  <div className="relative">
                    {/* Sliding Forest Green Highlight Pill yang mengikuti arah pointer */}
                    <div
                      aria-hidden="true"
                      style={{
                        transform: `translateY(${highlightedSortIndex * 40}px)`,
                        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                      className="pointer-events-none absolute left-0 top-0 h-10 w-full rounded-xl bg-[#1F5C3F] shadow-sm transition-transform duration-200"
                    />

                    {SORT_OPTIONS.map((opt, idx) => {
                      const isSelected = opt.value === sortBy;
                      const isHighlighted = idx === highlightedSortIndex;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onMouseEnter={() => setHoveredSortIndex(idx)}
                          onFocus={() => setHoveredSortIndex(idx)}
                          onTouchStart={() => setHoveredSortIndex(idx)}
                          onClick={() => {
                            setSortBy(opt.value);
                            setHoveredSortIndex(null);
                            setSortOpen(false);
                          }}
                          className={`relative z-10 flex h-10 w-full items-center justify-between rounded-xl px-3 text-left text-xs font-bold transition-colors duration-150 sm:text-sm ${
                            isHighlighted ? "text-white" : "text-[#4A2A1A]"
                          }`}
                        >
                          <span>{opt.label}</span>
                          {isSelected && (
                            <Check
                              className={`h-4 w-4 shrink-0 transition-colors duration-150 ${
                                isHighlighted ? "text-[#E8C97A]" : "text-[#1F5C3F]"
                              }`}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

      {/* Menu Grid */}
      <section className="no-print relative z-10 mt-8">
        {loadingMenu ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="h-80 animate-pulse rounded-2xl border border-[#D4A83A]/40 bg-[#FFF3D8]/70"
              />
            ))}
          </div>
        ) : filteredMenu.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMenu.map((item, idx) => (
              <ScrollReveal
                key={item.id}
                delay={(idx % 3) * 80}
                className="h-full"
              >
                <MenuCard item={item} />
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#D4A83A]/60 bg-[#FFF3D8] px-6 py-14 text-center shadow-warm">
            <p className="font-[var(--font-bricolage)] text-xl font-bold text-[#4A2A1A]">
              Menu yang dicari belum ditemukan
            </p>
            <p className="mt-2 text-sm text-[#6E4A36]">
              Coba kata kunci lain atau reset filter untuk melihat seluruh
              hidangan kami.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("Semua");
                setNonSpicyOnly(false);
                setSortBy("default");
              }}
              className="mt-5 rounded-xl bg-[#1F5C3F] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#16442E]"
            >
              Reset Semua Filter
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
