"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { buildWhatsAppUrl, formatRupiah } from "@/lib/whatsapp";

export function CartDrawer() {
  const {
    items,
    totalItems,
    totalPrice,
    isOpen,
    toastMessage,
    cartPulseKey,
    openCart,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [notes, setNotes] = useState("");

  // Close drawer on Escape & lock scroll while open
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeCart]);

  const handleCheckoutWhatsApp = () => {
    if (items.length === 0) return;

    const itemLines = items.map(
      (item, idx) =>
        `${idx + 1}. *${item.name}* × ${item.quantity} = ${formatRupiah(
          item.price * item.quantity
        )}`
    );

    const message = [
      "Halo Mpok Tati, saya ingin memesan dari *Warung Masakan Betawi ARKA*:",
      "",
      ...itemLines,
      "",
      `• *Total Estimasi:* ${formatRupiah(totalPrice)}`,
      ...(customerName.trim() ? [`• *Nama Pemesan:* ${customerName.trim()}`] : []),
      ...(notes.trim() ? [`• *Catatan:* ${notes.trim()}`] : []),
      "",
      "Mohon konfirmasi ketersediaan dan estimasi pengantarannya ya Mpok. Terima kasih!",
    ].join("\n");

    const url = buildWhatsAppUrl(message);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      {/* Toast Notification saat item ditambahkan */}
      <div
        aria-live="polite"
        className={`pointer-events-none fixed left-1/2 top-20 z-50 -translate-x-1/2 transition-all duration-300 ${
          toastMessage
            ? "translate-y-0 opacity-100"
            : "-translate-y-3 opacity-0"
        }`}
      >
        <div className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-[#D4A83A] bg-[#1F5C3F] px-4 py-2.5 text-xs font-bold text-[#FFF8F0] shadow-lg sm:text-sm">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E8C97A]" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={openCart}
            className="ml-1 rounded-full bg-[#D4A83A] px-2.5 py-0.5 text-[11px] font-extrabold text-[#4A2A1A] transition-colors hover:bg-[#E8C97A]"
          >
            Lihat
          </button>
        </div>
      </div>

      {/* Floating Cart Pill di kiri bawah (Desktop; di mobile sudah ada di Bottom Nav) */}
      {totalItems > 0 && !isOpen && (
        <button
          key={`pill-cart-${cartPulseKey}`}
          type="button"
          onClick={openCart}
          className={`no-print fixed bottom-5 left-5 z-40 hidden items-center gap-3 rounded-full border-2 border-[#D4A83A] bg-[#1F5C3F] px-4 py-3 text-left text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#16442E] hover:shadow-xl md:flex ${
            cartPulseKey > 0 ? "animate-cart-pop" : ""
          }`}
          aria-label="Buka keranjang pesanan"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#D4A83A] text-[#4A2A1A]">
            <ShoppingBag className="h-4 w-4" />
            <span className="absolute -right-1 -top-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#C8321E] px-1 text-[10px] font-extrabold text-white">
              {totalItems}
            </span>
          </span>
          <div className="hidden pr-1 leading-tight sm:block">
            <p className="text-[11px] font-semibold text-[#E8C97A]">
              {totalItems} Menu Dipilih
            </p>
            <p className="font-[var(--font-bricolage)] text-sm font-extrabold">
              {formatRupiah(totalPrice)}
            </p>
          </div>
        </button>
      )}

      {/* Backdrop Overlay */}
      <div
        onClick={closeCart}
        aria-hidden="true"
        className={`fixed inset-0 z-[55] bg-[#4A2A1A]/45 backdrop-blur-xs transition-opacity duration-300 ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      {/* Slide-Over Cart Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Keranjang Pesanan Warung Betawi ARKA"
        style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
        className={`fixed right-0 top-0 z-[60] flex h-full w-full max-w-md flex-col border-l-2 border-[#D4A83A] bg-[#FFF8F0] shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#D4A83A]/40 bg-[#FFF3D8] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1F5C3F] text-white">
              <ShoppingBag className="h-4.5 w-4.5" />
            </span>
            <div>
              <h2 className="font-[var(--font-bricolage)] text-lg font-extrabold text-[#4A2A1A]">
                Keranjang Pesanan
              </h2>
              <p className="text-xs font-semibold text-[#6E4A36]">
                {totalItems} item · Kirim sekaligus via WhatsApp
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeCart}
            aria-label="Tutup keranjang"
            className="rounded-xl border border-[#D4A83A]/60 bg-[#FFF8F0] p-2 text-[#4A2A1A] transition-colors hover:bg-[#F6E9CC]"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D4A83A]/60 bg-[#FFF3D8] text-[#1F5C3F]">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <p className="font-[var(--font-bricolage)] text-lg font-bold text-[#4A2A1A]">
                Keranjang Masih Kosong
              </p>
              <p className="mt-1.5 max-w-xs text-sm text-[#6E4A36]">
                Pilih menu masakan Betawi favoritmu terlebih dahulu, lalu kirim
                semuanya sekaligus ke WhatsApp Mpok Tati.
              </p>
            </div>
          ) : (
            <div className="space-y-3.5">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3.5 rounded-2xl border border-[#D4A83A]/55 bg-[#FFF3D8] p-3 shadow-xs"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-16 shrink-0 rounded-xl border border-[#D4A83A]/50 object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-[var(--font-bricolage)] text-sm font-bold text-[#4A2A1A]">
                      {item.name}
                    </h3>
                    <p className="text-xs font-bold text-[#1F5C3F]">
                      {formatRupiah(item.price)}
                    </p>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center gap-1 rounded-lg border border-[#D4A83A]/70 bg-[#FFF8F0] p-0.5">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          aria-label={`Kurangi ${item.name}`}
                          className="flex h-6 w-6 items-center justify-center rounded-md text-[#4A2A1A] transition-colors hover:bg-[#1F5C3F] hover:text-white"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-6 text-center text-xs font-extrabold text-[#4A2A1A]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          aria-label={`Tambah ${item.name}`}
                          className="flex h-6 w-6 items-center justify-center rounded-md text-[#4A2A1A] transition-colors hover:bg-[#1F5C3F] hover:text-white"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Hapus ${item.name}`}
                        className="rounded-lg p-1.5 text-[#6E4A36] transition-colors hover:bg-[#C8321E]/10 hover:text-[#C8321E]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Opsional Nama & Catatan */}
              <div className="space-y-3 pt-2">
                <div>
                  <label
                    htmlFor="cart-name"
                    className="block text-xs font-bold text-[#4A2A1A]"
                  >
                    Nama Anda (Opsional)
                  </label>
                  <input
                    id="cart-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Contoh: Ibu Rina"
                    className="mt-1 w-full rounded-xl border border-[#D4A83A]/70 bg-[#FFF3D8]/60 px-3 py-2 text-sm text-[#4A2A1A] placeholder:text-[#6E4A36]/60 focus:border-[#1F5C3F] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cart-notes"
                    className="block text-xs font-bold text-[#4A2A1A]"
                  >
                    Catatan Pesanan (Opsional)
                  </label>
                  <input
                    id="cart-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Misal: sambal dipisah, antar jam 12.00"
                    className="mt-1 w-full rounded-xl border border-[#D4A83A]/70 bg-[#FFF3D8]/60 px-3 py-2 text-sm text-[#4A2A1A] placeholder:text-[#6E4A36]/60 focus:border-[#1F5C3F] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#D4A83A]/45 bg-[#FFF3D8] px-5 py-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-semibold text-[#6E4A36]">
                Total Estimasi
              </span>
              <span className="font-[var(--font-bricolage)] text-xl font-extrabold text-[#4A2A1A]">
                {formatRupiah(totalPrice)}
              </span>
            </div>

            <button
              type="button"
              onClick={handleCheckoutWhatsApp}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm font-extrabold text-white shadow-md transition-all hover:bg-[#1DB954] active:scale-[0.98]"
            >
              <MessageCircle className="h-4.5 w-4.5" />
              <span>Kirim Semua Pesanan via WhatsApp</span>
            </button>

            <button
              type="button"
              onClick={clearCart}
              className="mt-2.5 w-full text-center text-xs font-semibold text-[#6E4A36] transition-colors hover:text-[#C8321E]"
            >
              Kosongkan Keranjang
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
