import React from "react";
import Link from "next/link";
import { Clock, ExternalLink, Lock, MapPin, MessageCircle, Phone } from "lucide-react";
import { RumahBetawiSvg } from "./RumahBetawiSvg";
import { OpenStatusBadge } from "./OpenStatusBadge";
import {
  WA_PRIMARY_DISPLAY,
  WA_PRIMARY_NUMBER,
  WA_SECONDARY_DISPLAY,
  WA_SECONDARY_NUMBER,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="relative mt-20 border-t border-[#D4A83A]/45 bg-[#F6E9CC] text-[#4A2A1A]">
      {/* Subtle Decorative Betawi House */}
      <div className="pointer-events-none absolute right-8 top-6 hidden text-[#D4A83A]/25 xl:block">
        <RumahBetawiSvg className="h-24 w-32" />
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-24 pt-14 sm:px-6 md:pb-10 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
          {/* Kolom 1: Tentang Warung ARKA */}
          <div className="space-y-4 md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#D4A83A]/70 bg-[#FFF8F0] p-0.5 shadow-xs">
                <img
                  src="/images/logo-arka-icon.png"
                  alt="Logo Warung Masakan Betawi ARKA"
                  className="h-full w-full rounded-full object-contain"
                />
              </div>
              <div className="leading-snug">
                <h3 className="font-[var(--font-bricolage)] text-base font-extrabold tracking-tight text-[#1F5C3F] sm:text-lg">
                  Warung Masakan Betawi{" "}
                  <span className="text-[#4A2A1A]">ARKA</span>
                </h3>
                <p className="text-xs font-semibold text-[#6E4A36]">
                  Gurih, Sedap, Bumbu Melimpah!
                </p>
              </div>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#4A2A1A]/85">
              Masakan rumahan khas Betawi otentik di Cakung Barat, Jakarta
              Timur. Dimasak segar setiap hari dengan resep keluarga Mpok Tati
              yang hangat, higienis, dan penuh cita rasa tradisi.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={buildWhatsAppUrl(
                  "Halo Bang Arie, saya ingin memesan dari Warung Masakan Betawi ARKA.",
                  WA_PRIMARY_NUMBER
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#1F5C3F] px-3.5 py-2 text-xs font-bold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#16442E]"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{WA_PRIMARY_DISPLAY}</span>
              </a>
              <a
                href={buildWhatsAppUrl(
                  "Halo Mpok Tati, saya ingin tanya menu dan pesanan di Warung Betawi ARKA.",
                  WA_SECONDARY_NUMBER
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#D4A83A] bg-[#FFF8F0] px-3.5 py-2 text-xs font-bold text-[#4A2A1A] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFF3D8]"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#1F5C3F]" />
                <span>{WA_SECONDARY_DISPLAY}</span>
              </a>
            </div>
          </div>

          {/* Kolom 2: Navigasi */}
          <div className="space-y-4 md:col-span-3 md:pl-4">
            <div>
              <h4 className="font-[var(--font-bricolage)] text-base font-extrabold text-[#1F5C3F]">
                Navigasi
              </h4>
              <div className="mt-1.5 h-0.5 w-10 rounded-full bg-[#D4A83A]" />
            </div>
            <ul className="space-y-3 text-sm font-semibold">
              <li>
                <Link
                  href="/"
                  className="hover-underline text-[#4A2A1A]/85 transition-colors hover:text-[#1F5C3F]"
                >
                  Beranda
                </Link>
              </li>
              <li>
                <Link
                  href="/menu"
                  className="hover-underline text-[#4A2A1A]/85 transition-colors hover:text-[#1F5C3F]"
                >
                  Daftar Menu
                </Link>
              </li>
              <li>
                <Link
                  href="/detail-paket"
                  className="hover-underline text-[#4A2A1A]/85 transition-colors hover:text-[#1F5C3F]"
                >
                  Paket &amp; Catering
                </Link>
              </li>
              <li>
                <Link
                  href="/kontak"
                  className="hover-underline text-[#4A2A1A]/85 transition-colors hover:text-[#1F5C3F]"
                >
                  Kontak &amp; Lokasi
                </Link>
              </li>
            </ul>
          </div>

          {/* Kolom 3: Jam Buka & Lokasi + Peta Mini */}
          <div className="space-y-4 md:col-span-4">
            <div>
              <h4 className="font-[var(--font-bricolage)] text-base font-extrabold text-[#1F5C3F]">
                Jam Buka &amp; Lokasi
              </h4>
              <div className="mt-1.5 h-0.5 w-10 rounded-full bg-[#D4A83A]" />
            </div>

            <div className="space-y-2.5 text-sm leading-relaxed text-[#4A2A1A]/85">
              <div className="flex flex-wrap items-center gap-2">
                <p className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#1F5C3F]" />
                  <span>Setiap hari, 10.00 – 17.00 WIB</span>
                </p>
                <OpenStatusBadge compact />
              </div>
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1F5C3F]" />
                <span>
                  Depan Klinik Gardenia Medika, Jl. Tipar Cakung RT.2/RW.8,
                  Cakung Barat, Kec. Cakung, Jakarta Timur 13910
                </span>
              </p>
            </div>

            {/* Mini Map */}
            <div className="overflow-hidden rounded-xl border border-[#D4A83A]/75 bg-[#FFF8F0] shadow-xs">
              <iframe
                title="Peta Lokasi Warung Masakan Betawi ARKA - Depan Klinik Gardenia Medika"
                src="https://maps.google.com/maps?q=Klinik%20Gardenia%20Medika,%20Jl.%20Tipar%20Cakung,%20Cakung%20Barat,%20Jakarta%20Timur&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="h-32 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href="https://maps.google.com/?q=Klinik+Gardenia+Medika,+Jl.+Tipar+Cakung,+Cakung+Barat,+Jakarta+Timur"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border-t border-[#D4A83A]/35 bg-[#FFF3D8] px-3 py-2 text-xs font-bold text-[#1F5C3F] transition-colors hover:bg-[#FFF8F0]"
              >
                <span>Lihat di Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-2.5 border-t border-[#D4A83A]/40 pt-6 text-center text-xs text-[#6E4A36] md:flex-row md:text-left">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="font-bold text-[#4A2A1A]">
              Warung Masakan Betawi ARKA
            </span>{" "}
            · Cakung Barat, Jakarta Timur.
          </p>
          <p className="font-semibold text-[#4A2A1A]">
            Pemilik: <span className="text-[#1F5C3F]">Moch Sapari</span>
          </p>
          <div className="flex items-center gap-3">
            <p className="font-medium">
              Masakan Rumahan Otentik Penuh Kehangatan.
            </p>
            <span className="text-[#D4A83A]">·</span>
            <Link
              href="/admin"
              className="hover-underline inline-flex items-center gap-1 font-semibold text-[#6E4A36] transition-colors hover:text-[#1F5C3F]"
            >
              <Lock className="h-3 w-3" />
              <span>Pengelola</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
