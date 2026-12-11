import React from "react";
import Link from "next/link";
import { Home, UtensilsCrossed } from "lucide-react";
import { RumahBetawiSvg } from "@/components/RumahBetawiSvg";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[72vh] max-w-3xl items-center justify-center px-4 py-14 sm:px-6">
      <div className="relative w-full overflow-hidden rounded-b-3xl rounded-t-[90px] border-2 border-[#D4A83A] bg-[#FFF3D8] px-6 py-12 text-center shadow-warm-lg sm:rounded-t-[140px] sm:px-12">
        <div className="pointer-events-none absolute -bottom-2 right-4 text-[#D4A83A]/25">
          <RumahBetawiSvg className="h-28 w-40" />
        </div>

        <div className="relative z-10 mx-auto max-w-md space-y-5">
          <div className="mx-auto flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-2 border-[#D4A83A] bg-[#FFF8F0] p-1 shadow-sm">
            <img
              src="/images/logo-arka-icon.png"
              alt="Logo Warung Masakan Betawi ARKA"
              className="h-full w-full rounded-full object-contain"
            />
          </div>

          <div>
            <span className="inline-block rounded-full border border-[#D4A83A]/70 bg-[#FFF8F0] px-3.5 py-1 text-xs font-extrabold tracking-widest text-[#1F5C3F]">
              404 · HALAMAN TIDAK DITEMUKAN
            </span>
            <h1 className="mt-3 font-[var(--font-bricolage)] text-3xl font-extrabold text-[#4A2A1A] sm:text-4xl">
              Waduh, Halamannya Nggak Ketemu Nih!
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-[#6E4A36] sm:text-base">
              Mungkin tautannya sudah berubah atau ada salah ketik. Yuk balik ke
              halaman utama dan intip masakan Betawi hangat racikan Mpok Tati!
            </p>
          </div>

          <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
            <Link
              href="/"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1F5C3F] px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#16442E] sm:w-auto"
            >
              <Home className="h-4 w-4" />
              <span>Kembali ke Beranda</span>
            </Link>
            <Link
              href="/menu"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#1F5C3F] bg-[#FFF8F0] px-6 py-3.5 text-sm font-bold text-[#1F5C3F] transition-all hover:bg-[#1F5C3F] hover:text-white sm:w-auto"
            >
              <UtensilsCrossed className="h-4 w-4" />
              <span>Lihat Daftar Menu</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
