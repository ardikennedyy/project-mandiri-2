"use client";

import React from "react";
import Link from "next/link";
import { Flame, MessageCircle, Minus, Plus, ShoppingBag, Star } from "lucide-react";
import type { MenuItem } from "@/data/menu";
import { buildMenuOrderUrl, formatRupiah } from "@/lib/whatsapp";
import { useCart } from "@/context/CartContext";

interface MenuCardProps {
  item: MenuItem;
  showDetailLink?: boolean;
}

export function MenuCard({ item, showDetailLink = false }: MenuCardProps) {
  const isPaket = item.category === "Paket";
  const isAvailable = item.isAvailable !== false;
  const { addItem, updateQuantity, getItemQuantity } = useCart();
  const quantity = getItemQuantity(item.id);

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-[#D4A83A]/65 bg-[#FFF3D8] shadow-warm transition-all duration-300 ${
        isAvailable
          ? "hover:-translate-y-1.5 hover:border-[#D4A83A] hover:shadow-warm-lg"
          : "opacity-80"
      }`}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F6E9CC]">
        <img
          src={item.image}
          alt={item.name}
          className={`h-full w-full object-cover transition-transform duration-700 ease-out ${
            isAvailable ? "group-hover:scale-105" : "grayscale-[45%]"
          }`}
          loading="lazy"
        />
        {!isAvailable && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#4A2A1A]/45 backdrop-blur-[1px]">
            <span className="rounded-full border border-[#D4A83A] bg-[#FFF8F0] px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#C8321E] shadow-md">
              Habis Hari Ini
            </span>
          </div>
        )}
        {/* Category Pill (Left) */}
        <span className="absolute left-3 top-3 rounded-full border border-[#D4A83A]/60 bg-[#FFF8F0]/88 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-[#4A2A1A] shadow-xs backdrop-blur-xs">
          {item.category}
        </span>

        {/* Subtle bottom photo gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#4A2A1A]/20 to-transparent"
        />

        {/* Badges (Right) */}
        <div className="absolute right-3 top-3 flex flex-wrap justify-end gap-1.5">
          {item.isSpicy && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#C8321E] px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
              <Flame className="h-3 w-3 fill-white" />
              Pedas
            </span>
          )}
          {item.isFavorite && !item.isSpicy && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#1F5C3F]/90 px-2.5 py-1 text-[11px] font-bold text-[#FFF8F0] shadow-sm">
              <Star className="h-3 w-3 fill-[#D4A83A] text-[#D4A83A]" />
              Favorit
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="mb-1 flex items-center justify-between gap-2">
          <h3 className="text-lg font-bold text-[#4A2A1A] transition-colors group-hover:text-[#1F5C3F]">
            {item.name}
          </h3>
        </div>
        <p className="mb-4 line-clamp-3 flex-1 text-xs leading-relaxed text-[#6E4A36] sm:text-sm">
          {item.description}
        </p>

        {/* Price + Action */}
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-[#D4A83A]/30 pt-3.5">
          <span className="font-[var(--font-bricolage)] text-base font-extrabold text-[#4A2A1A] sm:text-lg">
            {formatRupiah(item.price)}
          </span>

          {!isAvailable ? (
            <span className="inline-flex items-center rounded-xl border border-[#C8321E]/35 bg-[#C8321E]/10 px-3.5 py-2 text-xs font-bold text-[#C8321E]">
              Habis
            </span>
          ) : isPaket || showDetailLink ? (
            <Link
              href="/detail-paket"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1F5C3F] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#16442E] active:scale-95 sm:text-sm"
            >
              <span>Lihat Detail</span>
            </Link>
          ) : (
            <div className="flex items-center gap-1.5">
              {quantity > 0 ? (
                <div className="inline-flex items-center gap-1 rounded-xl border border-[#1F5C3F]/30 bg-[#FFF8F0] p-1 shadow-xs">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, quantity - 1)}
                    aria-label={`Kurangi ${item.name}`}
                    className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FFF3D8] text-[#1F5C3F] transition-colors hover:bg-[#1F5C3F] hover:text-white"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-5 text-center text-xs font-extrabold text-[#4A2A1A]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, quantity + 1)}
                    aria-label={`Tambah ${item.name}`}
                    className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#1F5C3F] text-white transition-colors hover:bg-[#16442E]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    addItem({
                      id: item.id,
                      name: item.name,
                      price: item.price,
                      image: item.image,
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#1F5C3F] px-3 py-2 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#16442E] active:scale-95"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>Tambah</span>
                </button>
              )}

              <a
                href={buildMenuOrderUrl(item.name, item.price)}
                target="_blank"
                rel="noopener noreferrer"
                title={`Pesan langsung ${item.name} via WhatsApp`}
                aria-label={`Pesan langsung ${item.name} via WhatsApp`}
                className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-xl bg-[#25D366] text-white shadow-sm transition-all hover:bg-[#1DB954] active:scale-95"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
