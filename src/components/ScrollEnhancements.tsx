"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useCart } from "@/context/CartContext";

export function ScrollEnhancements() {
  const { isOpen } = useCart();
  const [progress, setProgress] = useState(0);
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;

      window.requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

        setProgress(pct);
        setShowTopBtn(scrollTop > 420);
        ticking = false;
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Gold Scroll Progress Bar di bagian paling atas */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed left-0 top-0 z-50 h-[3px] w-full bg-transparent"
      >
        <div
          style={{ width: `${progress}%` }}
          className="h-full bg-gradient-to-r from-[#D4A83A] via-[#E8C97A] to-[#1F5C3F] transition-[width] duration-100 ease-out"
        />
      </div>

      {/* Tombol Kembali ke Atas (diposisikan rapi di atas tombol WA mengambang) */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Kembali ke atas"
        className={`no-print fixed bottom-36 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#D4A83A] bg-[#FFF3D8] text-[#1F5C3F] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1F5C3F] hover:text-white hover:shadow-lg active:scale-95 md:bottom-20 md:right-5 ${
          showTopBtn && !isOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </>
  );
}
