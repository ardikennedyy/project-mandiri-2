"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { buildGeneralOrderUrl } from "@/lib/whatsapp";
import { useCart } from "@/context/CartContext";

export function FloatingWhatsApp() {
  const { isOpen } = useCart();

  return (
    <a
      href={buildGeneralOrderUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp Mpok Tati Warung Masakan Betawi ARKA"
      aria-hidden={isOpen}
      tabIndex={isOpen ? -1 : 0}
      className={`no-print group fixed bottom-20 right-4 z-40 flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-lg shadow-[#1F5C3F]/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1DB954] hover:shadow-xl active:scale-95 md:bottom-5 md:right-5 ${
        isOpen
          ? "pointer-events-none translate-y-4 scale-90 opacity-0"
          : "pointer-events-auto translate-y-0 scale-100 opacity-100"
      }`}
    >
      <MessageCircle className="h-5 w-5 fill-white/15" />
      <span className="hidden sm:inline">Tanya Mpok Tati</span>
    </a>
  );
}
