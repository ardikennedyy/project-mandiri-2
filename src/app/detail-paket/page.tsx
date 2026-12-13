"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Flame,
  Leaf,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Soup,
  Star,
} from "lucide-react";
import { MENU_ITEMS, PORTION_OPTIONS, type MenuItem } from "@/data/menu";
import { buildWhatsAppUrl, formatRupiah } from "@/lib/whatsapp";
import { fetchMenus, fetchStoreSettings } from "@/lib/store";
import { ScrollReveal } from "@/components/ScrollReveal";
import { LiveSiteImage } from "@/components/LiveSiteImage";
import { useCart } from "@/context/CartContext";

const MAIN_DISH_OPTIONS = [
  { id: "oblok-nila", label: "Oblok Nila Spesial" },
  { id: "ayam-goreng", label: "Ayam Goreng Betawi" },
  { id: "ayam-kecap", label: "Ayam Goreng Kecap" },
  { id: "semur-daging", label: "Semur Daging Betawi" },
];

export default function DetailPaketPage() {
  const { addItem } = useCart();
  const [selectedPortionId, setSelectedPortionId] = useState(
    PORTION_OPTIONS[0].id
  );
  const [selectedLaukId, setSelectedLaukId] = useState(MAIN_DISH_OPTIONS[0].id);
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");
  const [paketImageUrl, setPaketImageUrl] = useState("/images/paket-nasi-box.jpg");
  const [otherFavorites, setOtherFavorites] = useState<MenuItem[]>(() =>
    MENU_ITEMS.filter((item) =>
      ["oblok-nila", "semur-daging", "sayur-asem"].includes(item.id)
    )
  );

  useEffect(() => {
    let active = true;
    fetchMenus().then(({ items, source }) => {
      if (!active || source !== "supabase") return;
      const favs = items.filter((item) => item.category !== "Paket");
      const preferred = favs.filter((item) => item.isFavorite);
      setOtherFavorites((preferred.length >= 3 ? preferred : favs).slice(0, 3));
    });
    fetchStoreSettings().then(({ settings, source }) => {
      if (active && source === "supabase" && settings.siteImages?.paketImage) {
        setPaketImageUrl(settings.siteImages.paketImage);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const selectedPortion =
    PORTION_OPTIONS.find((p) => p.id === selectedPortionId) ??
    PORTION_OPTIONS[0];

  const selectedLauk =
    MAIN_DISH_OPTIONS.find((l) => l.id === selectedLaukId) ??
    MAIN_DISH_OPTIONS[0];

  const totalPrice = selectedPortion.price * quantity;

  const handleAddToCart = () => {
    const customId = `paket-${selectedPortion.id}-${selectedLauk.id}`;
    const customName = `Paket Betawi (${selectedPortion.label} · ${selectedLauk.label})`;
    addItem(
      {
        id: customId,
        name: customName,
        price: selectedPortion.price,
        image: paketImageUrl,
      },
      quantity
    );
  };

  const handleOrderWhatsApp = () => {
    const lines = [
      "Halo Bang Arie, saya ingin memesan dari *Warung Masakan Betawi ARKA*:",
      "",
      "• *Paket:* Paket Nasi Box Betawi Komplit",
      `• *Lauk Utama:* ${selectedLauk.label}`,
      `• *Ukuran Porsi:* ${selectedPortion.label} (${formatRupiah(selectedPortion.price)})`,
      `• *Jumlah:* ${quantity} porsi`,
      `• *Catatan Khusus:* ${notes.trim() ? notes.trim() : "-"}`,
      `• *Total Estimasi:* ${formatRupiah(totalPrice)}`,
      "",
      "Mohon konfirmasi ketersediaan dan estimasi pengantarannya ya. Terima kasih!",
    ];
    const url = buildWhatsAppUrl(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#6E4A36] sm:text-sm"
      >
        <Link
          href="/"
          className="hover-underline transition-colors hover:text-[#1F5C3F]"
        >
          Beranda
        </Link>
        <ChevronRight className="h-4 w-4 text-[#D4A83A]" />
        <Link
          href="/menu"
          className="hover-underline transition-colors hover:text-[#1F5C3F]"
        >
          Menu
        </Link>
        <ChevronRight className="h-4 w-4 text-[#D4A83A]" />
        <span className="font-bold text-[#4A2A1A]">
          Paket Nasi Box Betawi Komplit
        </span>
      </nav>

      {/* Main Product Section (Tampil instan tanpa delay) */}
      <section className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Arched Gold Frame Photo + 3 Info Chips */}
        <div className="space-y-4 lg:col-span-6">
          <div className="overflow-hidden rounded-b-3xl rounded-t-[120px] border-2 border-[#D4A83A] bg-[#FFF3D8] p-2.5 shadow-warm-lg sm:rounded-t-[170px]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-b-2xl rounded-t-[110px] sm:rounded-t-[160px]">
              <LiveSiteImage
                slot="paketImage"
                fallbackSrc="/images/paket-nasi-box.jpg"
                alt="Paket Nasi Box Betawi Komplit di atas daun pisang"
                className="h-full w-full object-cover"
              />
              {/* Badges */}
              <div className="absolute left-5 top-5 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#D4A83A] px-3 py-1 text-xs font-extrabold text-[#4A2A1A] shadow-sm">
                  <Star className="h-3.5 w-3.5 fill-[#4A2A1A]" />
                  Menu Favorit
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#C8321E] px-3 py-1 text-xs font-bold text-white shadow-sm">
                  <Flame className="h-3.5 w-3.5 fill-white" />
                  Pedas
                </span>
              </div>
            </div>
          </div>

          {/* 3 Info Chips */}
          <div className="grid grid-cols-3 gap-3">
            <div className="flex flex-col items-center justify-center rounded-2xl border border-[#D4A83A]/60 bg-[#FFF3D8] px-3 py-3.5 text-center shadow-xs">
              <Leaf className="mb-1.5 h-5 w-5 text-[#1F5C3F]" />
              <span className="text-xs font-bold text-[#4A2A1A]">
                Alas Daun Pisang
              </span>
            </div>
            <div className="flex flex-col items-center justify-center rounded-2xl border border-[#D4A83A]/60 bg-[#FFF3D8] px-3 py-3.5 text-center shadow-xs">
              <Soup className="mb-1.5 h-5 w-5 text-[#1F5C3F]" />
              <span className="text-xs font-bold text-[#4A2A1A]">
                Masak Dadakan
              </span>
            </div>
            <div className="flex flex-col items-center justify-center rounded-2xl border border-[#D4A83A]/60 bg-[#FFF3D8] px-3 py-3.5 text-center shadow-xs">
              <CheckCircle2 className="mb-1.5 h-5 w-5 text-[#1F5C3F]" />
              <span className="text-xs font-bold text-[#4A2A1A]">
                100% Halal
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Order Calculator */}
        <div className="rounded-3xl border border-[#D4A83A] bg-[#FFF3D8] p-6 shadow-warm-lg sm:p-8 lg:col-span-6">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#1F5C3F]">
            Hidangan Khas Betawi
          </span>
          <h1 className="mt-1.5 font-[var(--font-bricolage)] text-3xl font-extrabold text-[#4A2A1A] sm:text-4xl">
            Paket Nasi Box Betawi Komplit
          </h1>

          <div className="mt-3 flex items-baseline gap-1.5">
            <span className="font-[var(--font-bricolage)] text-2xl font-extrabold text-[#1F5C3F] sm:text-3xl">
              {formatRupiah(selectedPortion.price)}
            </span>
            <span className="text-sm font-semibold text-[#6E4A36]">/ porsi</span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#6E4A36]">
            Sajian lengkap masakan rumahan Betawi otentik racikan Mpok Tati.
            Berisi nasi putih pulen hangat, pilihan lauk utama{" "}
            <strong className="text-[#4A2A1A]">{selectedLauk.label}</strong>,
            Sayur Asem Betawi segar, tempe-tahu goreng kuning renyah, lalapan
            segar, dan sambal terasi dadakan yang menggugah selera.
          </p>

          {/* Rincian Isi Dalam 1 Paket */}
          <div className="mt-5 rounded-2xl border border-[#D4A83A]/55 bg-[#FFF8F0] p-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#1F5C3F]">
              Isi Dalam 1 Paket
            </p>
            <ul className="mt-2.5 grid grid-cols-1 gap-2 text-xs font-semibold text-[#4A2A1A] sm:grid-cols-2">
              {[
                "Nasi Putih Pulen Hangat",
                `Lauk Utama: ${selectedLauk.label}`,
                "Sayur Asem Betawi Segar",
                "Tempe & Tahu Goreng Kuning",
                "Lalapan Timun & Kemangi",
                "Sambal Terasi Dadakan",
              ].map((itemText) => (
                <li key={itemText} className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#1F5C3F]" />
                  <span>{itemText}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pilih Lauk Utama */}
          <div className="mt-5">
            <label className="block text-sm font-bold text-[#4A2A1A]">
              Pilih Lauk Utama
            </label>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {MAIN_DISH_OPTIONS.map((lauk) => {
                const isSelected = lauk.id === selectedLauk.id;
                return (
                  <button
                    key={lauk.id}
                    type="button"
                    onClick={() => setSelectedLaukId(lauk.id)}
                    className={`rounded-xl border px-3 py-2.5 text-left text-xs font-bold transition-all ${
                      isSelected
                        ? "border-[#1F5C3F] bg-[#1F5C3F] text-white shadow-xs"
                        : "border-[#D4A83A]/70 bg-[#FFF8F0] text-[#4A2A1A] hover:border-[#1F5C3F]"
                    }`}
                  >
                    {lauk.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Pilih Ukuran Porsi */}
          <div className="mt-5">
            <label className="block text-sm font-bold text-[#4A2A1A]">
              Pilih Ukuran Porsi
            </label>
            <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {PORTION_OPTIONS.map((option) => {
                const isSelected = option.id === selectedPortion.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedPortionId(option.id)}
                    className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-all ${
                      isSelected
                        ? "border-[#1F5C3F] bg-[#1F5C3F] text-white shadow-sm"
                        : "border-[#D4A83A]/70 bg-[#FFF8F0] text-[#4A2A1A] hover:border-[#1F5C3F]"
                    }`}
                  >
                    <span className="text-xs font-extrabold">
                      {option.label}
                    </span>
                    <span
                      className={`mt-0.5 text-xs font-semibold ${
                        isSelected ? "text-[#E8C97A]" : "text-[#1F5C3F]"
                      }`}
                    >
                      {formatRupiah(option.price)}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-xs text-[#6E4A36]">
              {selectedPortion.subtitle}
            </p>
          </div>

          {/* Jumlah & Catatan Khusus */}
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-12">
            <div className="sm:col-span-5">
              <label className="block text-sm font-bold text-[#4A2A1A]">
                Jumlah
              </label>
              <div className="mt-2 inline-flex w-full items-center justify-between rounded-xl border border-[#D4A83A]/75 bg-[#FFF8F0] p-1.5">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Kurangi jumlah pesanan"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFF3D8] text-[#4A2A1A] transition-colors hover:bg-[#1F5C3F] hover:text-white"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="font-[var(--font-bricolage)] text-base font-extrabold text-[#4A2A1A]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Tambah jumlah pesanan"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFF3D8] text-[#4A2A1A] transition-colors hover:bg-[#1F5C3F] hover:text-white"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="sm:col-span-7">
              <label
                htmlFor="catatan-khusus"
                className="block text-sm font-bold text-[#4A2A1A]"
              >
                Catatan Khusus
              </label>
              <input
                id="catatan-khusus"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Misal: sambal dipisah, tanpa jengkol"
                className="mt-2 w-full rounded-xl border border-[#D4A83A]/75 bg-[#FFF8F0] px-3.5 py-3 text-sm text-[#4A2A1A] placeholder:text-[#6E4A36]/65 focus:border-[#1F5C3F] focus:outline-none focus:ring-2 focus:ring-[#1F5C3F]/20"
              />
            </div>
          </div>

          {/* Total Estimasi */}
          <div className="mt-6 flex items-center justify-between border-t border-[#D4A83A]/45 pt-5">
            <div>
              <p className="text-xs font-semibold text-[#6E4A36]">
                Total Estimasi
              </p>
              <p className="text-xs text-[#6E4A36]">
                {quantity} × {selectedPortion.label} ({selectedLauk.label})
              </p>
            </div>
            <span className="font-[var(--font-bricolage)] text-2xl font-extrabold text-[#4A2A1A] sm:text-3xl">
              {formatRupiah(totalPrice)}
            </span>
          </div>

          {/* Dual Actions: Tambah ke Keranjang + Pesan Langsung via WA */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleAddToCart}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#1F5C3F] bg-[#FFF8F0] px-5 py-3.5 text-sm font-extrabold text-[#1F5C3F] shadow-xs transition-all hover:bg-[#1F5C3F] hover:text-white active:scale-[0.98]"
            >
              <ShoppingBag className="h-4.5 w-4.5" />
              <span>Tambah ke Keranjang</span>
            </button>

            <button
              type="button"
              onClick={handleOrderWhatsApp}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm font-extrabold text-white shadow-md transition-all hover:bg-[#1DB954] hover:shadow-lg active:scale-[0.98]"
            >
              <MessageCircle className="h-4.5 w-4.5" />
              <span>Pesan via WhatsApp</span>
            </button>
          </div>
        </div>
      </section>

      {/* Pilihan Menu Favorit Lainnya */}
      <section className="mt-16">
        <ScrollReveal>
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-[var(--font-bricolage)] text-2xl font-extrabold text-[#4A2A1A] sm:text-3xl">
                Pilihan Menu Favorit Lainnya
              </h2>
              <p className="mt-1 text-sm text-[#6E4A36]">
                Lengkapi pesanan Anda dengan lauk khas Betawi lainnya.
              </p>
            </div>
            <Link
              href="/menu"
              className="hover-underline inline-flex items-center gap-1.5 text-sm font-bold text-[#1F5C3F]"
            >
              <span>Lihat Semua Menu</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {otherFavorites.map((item, idx) => (
            <ScrollReveal key={item.id} delay={idx * 100} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#D4A83A]/65 bg-[#FFF3D8] shadow-warm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-warm-lg">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F6E9CC]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                  {item.isSpicy && (
                    <span className="absolute left-3 top-3 rounded-full bg-[#C8321E] px-2.5 py-0.5 text-[11px] font-bold text-white">
                      Pedas
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-bold text-[#4A2A1A]">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[#6E4A36]">
                    {item.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-[#D4A83A]/30 pt-3.5">
                    <span className="font-[var(--font-bricolage)] text-base font-extrabold text-[#4A2A1A]">
                      {formatRupiah(item.price)}
                    </span>
                    <a
                      href={buildWhatsAppUrl(
                        `Halo Bang Arie, saya ingin memesan *${item.name}* (${formatRupiah(item.price)}) dari Warung Masakan Betawi ARKA.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl border border-[#1F5C3F] bg-[#FFF8F0] px-3.5 py-1.5 text-xs font-bold text-[#1F5C3F] transition-colors hover:bg-[#1F5C3F] hover:text-white"
                    >
                      Pesan Menu
                    </a>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
