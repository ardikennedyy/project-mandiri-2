"use client";

import React, { useEffect } from "react";
import {
  ArrowUpRight,
  Code2,
  Gamepad2,
  GraduationCap,
  Instagram,
  Music2,
  X,
} from "lucide-react";

interface CreatorProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CreatorProfileModal({
  isOpen,
  onClose,
}: CreatorProfileModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Profil Pembuat Website — Mochamad Ardiansyah"
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#2A160D]/70 p-4 backdrop-blur-sm animate-page-in sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border-2 border-[#D4A83A] bg-[#FFF8F0] shadow-2xl"
      >
        {/* Top Bar — Creator Pass Header */}
        <div className="flex items-center justify-between border-b border-[#D4A83A]/35 bg-[#FFF3D8] px-5 py-3.5 sm:px-7">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg border border-[#D4A83A]/70 bg-[#FFF8F0] p-0.5">
              <img
                src="/images/logo-arka-icon.png"
                alt="Logo ARKA"
                className="h-full w-full rounded-md object-contain"
              />
            </span>
            <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#4A2A1A] sm:text-xs">
              WARUNG BETAWI ARKA{" "}
              <span className="mx-1 text-[#D4A83A]">·</span>{" "}
              <span className="text-[#1F5C3F]">CREATOR PASS NO. 001</span>
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup profil pembuat"
            className="rounded-xl p-1.5 text-[#6E4A36] transition-colors hover:bg-[#F6E9CC] hover:text-[#4A2A1A]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Main Card Body */}
        <div className="grid grid-cols-1 items-center gap-7 p-6 sm:p-8 md:grid-cols-12">
          {/* Left: Polaroid Photo Card */}
          <div className="flex justify-center md:col-span-5">
            <div className="relative rounded-2xl bg-[#F6E9CC]/70 p-4 sm:p-5">
              {/* Subtle Tape Strip at Top */}
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1.5 z-10 h-5 w-16 -translate-x-1/2 rounded-xs border border-[#D4A83A]/40 bg-[#FFF3D8]/90 shadow-xs"
              />

              {/* Polaroid Frame */}
              <div className="-rotate-1 rounded-sm border border-[#D4A83A]/40 bg-white p-3 pb-4 shadow-warm-lg transition-transform duration-300 hover:rotate-0">
                <div className="aspect-[4/5] w-52 max-w-[70vw] overflow-hidden rounded-xs bg-[#F6E9CC] sm:w-60">
                  <img
                    src="/images/creator-ardi.jpg"
                    alt="Foto Mochamad Ardiansyah (Ardi)"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="mt-3 flex items-baseline justify-between px-1">
                  <span
                    style={{ color: "#4A2A1A" }}
                    className="font-[var(--font-bricolage)] text-base font-bold italic"
                  >
                    Ardi — Founder
                  </span>
                  <span
                    style={{ color: "#6E4A36" }}
                    className="font-mono text-xs font-semibold"
                  >
                    #001
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Creator Details */}
          <div className="space-y-4 md:col-span-7">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1F5C3F]/25 bg-[#1F5C3F]/10 px-3 py-1 text-xs font-extrabold text-[#1F5C3F]">
                <span className="h-2 w-2 rounded-full bg-[#1F5C3F]" />
                Pembuat Warung Betawi ARKA
              </span>

              <h2 className="mt-2.5 font-[var(--font-bricolage)] text-2xl font-extrabold text-[#4A2A1A] sm:text-3xl">
                Mochamad Ardiansyah
              </h2>
              <p className="mt-1 text-sm italic text-[#6E4A36]">
                &ldquo;Aku Pembuat Website Warung Masakan Betawi ARKA&rdquo;
              </p>
            </div>

            {/* Info Rows */}
            <div className="divide-y divide-[#D4A83A]/30 border-y border-[#D4A83A]/30 text-sm">
              <div className="flex items-center justify-between gap-4 py-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#6E4A36]">
                  Panggilan
                </span>
                <span className="font-extrabold text-[#4A2A1A]">Ardi</span>
              </div>

              <div className="flex items-center justify-between gap-4 py-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#6E4A36]">
                  <GraduationCap className="h-4 w-4 text-[#D4A83A]" />
                  Universitas
                </span>
                <span className="text-right font-extrabold text-[#4A2A1A]">
                  Universitas Esa Unggul
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 py-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#6E4A36]">
                  Hobi
                </span>
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A83A]/55 bg-[#FFF3D8] px-3 py-1 text-xs font-bold text-[#4A2A1A]">
                    <Code2 className="h-3.5 w-3.5 text-[#1F5C3F]" />
                    Membuat Website
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A83A]/55 bg-[#FFF3D8] px-3 py-1 text-xs font-bold text-[#4A2A1A]">
                    <Gamepad2 className="h-3.5 w-3.5 text-[#1F5C3F]" />
                    Bermain Game
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 py-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#6E4A36]">
                  Sosial Media
                </span>
                <div className="flex flex-wrap gap-2">
                  <a
                    href="https://instagram.com/ardikennedy_"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A83A]/60 bg-[#FFF3D8] px-3 py-1 text-xs font-bold text-[#4A2A1A] transition-colors hover:border-[#1F5C3F] hover:text-[#1F5C3F]"
                  >
                    <Instagram className="h-3.5 w-3.5 text-[#C8321E]" />
                    <span>@ardikennedy_</span>
                  </a>
                  <a
                    href="https://tiktok.com/@ardi.navarrette"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A83A]/60 bg-[#FFF3D8] px-3 py-1 text-xs font-bold text-[#4A2A1A] transition-colors hover:border-[#1F5C3F] hover:text-[#1F5C3F]"
                  >
                    <Music2 className="h-3.5 w-3.5 text-[#1F5C3F]" />
                    <span>@ardi.navarrette</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom Row: Barcode + GitHub & Tutup */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <div>
                {/* Minimal Decorative Barcode */}
                <div
                  aria-hidden="true"
                  className="flex h-6 items-stretch gap-[2px] opacity-65"
                >
                  {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 2, 1, 2].map(
                    (w, i) => (
                      <span
                        key={i}
                        style={{ width: `${w * 2}px` }}
                        className="rounded-[1px] bg-[#6E4A36]"
                      />
                    )
                  )}
                </div>
                <p className="mt-1 font-mono text-[10px] font-semibold tracking-widest text-[#6E4A36]">
                  @ARDIKENNEDYY
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href="https://github.com/ardikennedyy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#1F5C3F] px-5 py-2.5 text-sm font-extrabold text-white shadow-sm transition-all hover:bg-[#16442E]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-[#D4A83A]/70 bg-[#FFF3D8] px-5 py-2.5 text-sm font-bold text-[#4A2A1A] transition-colors hover:bg-[#F6E9CC]"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
