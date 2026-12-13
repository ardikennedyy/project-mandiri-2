"use client";

import React, { useState } from "react";
import {
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Store,
} from "lucide-react";
import {
  WA_PRIMARY_DISPLAY,
  WA_PRIMARY_NUMBER,
  WA_SECONDARY_DISPLAY,
  WA_SECONDARY_NUMBER,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function KontakPage() {
  const [nama, setNama] = useState("");
  const [tanggalAcara, setTanggalAcara] = useState("");
  const [jumlahPorsi, setJumlahPorsi] = useState("");
  const [catatan, setCatatan] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const formattedDate = tanggalAcara
      ? new Date(tanggalAcara + "T00:00:00").toLocaleDateString("id-ID", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      : "Belum ditentukan";

    const message = [
      "Halo Bang Arie, saya ingin mengirim pesanan / tanya catering ke *Warung Masakan Betawi ARKA*:",
      "",
      `• *Nama:* ${nama.trim() || "-"}`,
      `• *Tanggal Acara:* ${formattedDate}`,
      `• *Jumlah Porsi:* ${jumlahPorsi.trim() ? `${jumlahPorsi.trim()} porsi` : "-"}`,
      `• *Catatan:* ${catatan.trim() || "-"}`,
      "",
      "Mohon informasinya ya. Terima kasih!",
    ].join("\n");

    const url = buildWhatsAppUrl(message, WA_PRIMARY_NUMBER);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header Arched Banner */}
      <ScrollReveal direction="scale" duration={750}>
        <section className="rounded-b-2xl rounded-t-[84px] border-2 border-[#D4A83A] bg-[#FFF3D8] px-6 py-10 text-center shadow-warm sm:rounded-t-[150px] sm:px-12 sm:py-12">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A83A]/70 bg-[#FFF8F0] px-4 py-1 text-xs font-bold text-[#1F5C3F]">
          <MapPin className="h-3.5 w-3.5" />
          Cakung Barat, Jakarta Timur
        </span>
        <h1 className="mt-4 font-[var(--font-bricolage)] text-3xl font-extrabold text-[#1F5C3F] sm:text-5xl">
          Hubungi &amp; Kunjungi Kami
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#6E4A36] sm:text-base">
          Ingin memesan hidangan Betawi rumahan untuk makan siang keluarga,
          arisan, atau acara kantor? Mpok Tati dan tim siap melayani Anda dengan
          hangat.
        </p>
      </section>
      </ScrollReveal>

      {/* Two Columns */}
      <section className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Kolom Kiri: Peta, Alamat, Jam Operasional, Tombol WA */}
        <ScrollReveal direction="right" delay={100} className="space-y-6 lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-[#D4A83A] bg-[#FFF3D8] shadow-warm">
            {/* Embedded Map Klinik Gardenia Medika, Jl. Tipar Cakung */}
            <div className="relative h-64 w-full border-b border-[#D4A83A]/50 bg-[#F6E9CC]">
              <iframe
                title="Peta Warung Masakan Betawi ARKA - Depan Klinik Gardenia Medika, Jl. Tipar Cakung"
                src="https://maps.google.com/maps?q=Klinik%20Gardenia%20Medika,%20Jl.%20Tipar%20Cakung,%20Cakung%20Barat,%20Jakarta%20Timur&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href="https://maps.google.com/?q=Klinik+Gardenia+Medika,+Jl.+Tipar+Cakung,+Cakung+Barat,+Jakarta+Timur"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-lg border border-[#D4A83A]/80 bg-[#FFF8F0]/95 px-3 py-1.5 text-xs font-bold text-[#4A2A1A] shadow-sm transition-colors hover:bg-[#1F5C3F] hover:text-white"
              >
                <MapPin className="h-3.5 w-3.5 text-[#1F5C3F]" />
                Depan Klinik Gardenia Medika · Buka Maps
              </a>
            </div>

            {/* Alamat & Jam Buka */}
            <div className="divide-y divide-[#D4A83A]/35 p-6">
              <div className="flex items-start gap-3.5 pb-4">
                <Store className="mt-0.5 h-5 w-5 shrink-0 text-[#1F5C3F]" />
                <div>
                  <h2 className="text-base font-bold text-[#4A2A1A]">
                    Alamat Lengkap
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-[#6E4A36]">
                    Depan Klinik Gardenia Medika, Jl. Tipar Cakung RT.2/RW.8,
                    Cakung Barat, Kec. Cakung, Kota Jakarta Timur, DKI Jakarta
                    13910
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#1F5C3F]" />
                <div>
                  <h2 className="text-base font-bold text-[#4A2A1A]">
                    Jam Operasional
                  </h2>
                  <p className="mt-1 text-sm text-[#6E4A36]">
                    Setiap hari (Senin – Minggu), pukul{" "}
                    <strong className="text-[#4A2A1A]">10.00 – 17.00 WIB</strong>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Direct WhatsApp Card */}
          <div className="rounded-2xl border border-[#D4A83A] bg-[#FFF3D8] p-6 shadow-warm">
            <h2 className="text-lg font-extrabold text-[#4A2A1A]">
              Pesan Langsung via WhatsApp
            </h2>
            <p className="mt-1 text-sm text-[#6E4A36]">
              Klik salah satu nomor di bawah ini untuk terhubung langsung dengan
              dapur kami:
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={buildWhatsAppUrl(
                  "Halo Bang Arie, saya ingin memesan dari Warung Masakan Betawi ARKA.",
                  WA_PRIMARY_NUMBER
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-xs font-extrabold text-white shadow-sm transition-colors hover:bg-[#1DB954] sm:text-sm"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>{WA_PRIMARY_DISPLAY}</span>
              </a>
              <a
                href={buildWhatsAppUrl(
                  "Halo Mpok Tati, saya ingin tanya menu & pesanan di Warung Masakan Betawi ARKA.",
                  WA_SECONDARY_NUMBER
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1F5C3F] px-4 py-3 text-xs font-extrabold text-white shadow-sm transition-colors hover:bg-[#16442E] sm:text-sm"
              >
                <Phone className="h-4 w-4 shrink-0" />
                <span>{WA_SECONDARY_DISPLAY}</span>
              </a>
            </div>
          </div>
        </ScrollReveal>

        {/* Kolom Kanan: Formulir Pemesanan Cepat */}
        <ScrollReveal direction="left" delay={180} className="rounded-2xl border border-[#D4A83A] bg-[#FFF3D8] p-6 shadow-warm sm:p-8 lg:col-span-6">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#1F5C3F]">
            Formulir Pemesanan Cepat
          </span>
          <h2 className="mt-1.5 font-[var(--font-bricolage)] text-2xl font-extrabold text-[#4A2A1A] sm:text-3xl">
            Kirim Pesanan atau Tanya Catering
          </h2>
          <p className="mt-2 text-sm text-[#6E4A36]">
            Isi detail di bawah ini, lalu klik tombol kirim untuk meneruskan
            pesanan Anda langsung ke WhatsApp pemesanan Warung ARKA (Arie).
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="nama"
                className="block text-sm font-bold text-[#4A2A1A]"
              >
                Nama Lengkap
              </label>
              <input
                id="nama"
                type="text"
                required
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                placeholder="Contoh: Ibu Siti Aminah"
                className="mt-1.5 w-full rounded-xl border border-[#D4A83A]/75 bg-[#FFF8F0] px-4 py-3 text-sm text-[#4A2A1A] placeholder:text-[#6E4A36]/65 focus:border-[#1F5C3F] focus:outline-none focus:ring-2 focus:ring-[#1F5C3F]/20"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="tanggal-acara"
                  className="block text-sm font-bold text-[#4A2A1A]"
                >
                  Tanggal Acara / Pengantaran
                </label>
                <input
                  id="tanggal-acara"
                  type="date"
                  required
                  value={tanggalAcara}
                  onChange={(e) => setTanggalAcara(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#D4A83A]/75 bg-[#FFF8F0] px-4 py-3 text-sm text-[#4A2A1A] focus:border-[#1F5C3F] focus:outline-none focus:ring-2 focus:ring-[#1F5C3F]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="jumlah-porsi"
                  className="block text-sm font-bold text-[#4A2A1A]"
                >
                  Jumlah Porsi
                </label>
                <input
                  id="jumlah-porsi"
                  type="number"
                  min={1}
                  required
                  value={jumlahPorsi}
                  onChange={(e) => setJumlahPorsi(e.target.value)}
                  placeholder="Contoh: 25"
                  className="mt-1.5 w-full rounded-xl border border-[#D4A83A]/75 bg-[#FFF8F0] px-4 py-3 text-sm text-[#4A2A1A] placeholder:text-[#6E4A36]/65 focus:border-[#1F5C3F] focus:outline-none focus:ring-2 focus:ring-[#1F5C3F]/20"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="catatan"
                className="block text-sm font-bold text-[#4A2A1A]"
              >
                Catatan Menu &amp; Permintaan Khusus
              </label>
              <textarea
                id="catatan"
                rows={4}
                value={catatan}
                onChange={(e) => setCatatan(e.target.value)}
                placeholder="Contoh: Pesan Paket Nasi Box Betawi Komplit lauk Oblok Nila + Jengkol Balado, sambal dipisah, antar jam 11.30 WIB..."
                className="mt-1.5 w-full rounded-xl border border-[#D4A83A]/75 bg-[#FFF8F0] px-4 py-3 text-sm text-[#4A2A1A] placeholder:text-[#6E4A36]/65 focus:border-[#1F5C3F] focus:outline-none focus:ring-2 focus:ring-[#1F5C3F]/20"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-6 py-4 text-sm font-extrabold text-white shadow-md transition-all hover:bg-[#1DB954] hover:shadow-lg active:scale-[0.99] sm:text-base"
            >
              <Send className="h-4.5 w-4.5" />
              <span>Kirim Pesanan via WhatsApp</span>
            </button>
          </form>
        </ScrollReveal>
      </section>
    </div>
  );
}
