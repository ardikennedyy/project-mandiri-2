import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  ChefHat,
  Flame,
  MapPin,
  MessageCircle,
  Package,
  Sparkles,
  Star,
  Utensils,
  UtensilsCrossed,
} from "lucide-react";
import {
  CATERING_SERVICES,
  FAQ_ITEMS,
  GALLERY_ITEMS,
  ORDER_STEPS,
} from "@/data/menu";
import {
  WA_PRIMARY_DISPLAY,
  WA_SECONDARY_DISPLAY,
  buildCateringOrderUrl,
  buildGeneralOrderUrl,
} from "@/lib/whatsapp";
import { FaqAccordion } from "@/components/FaqAccordion";
import { RumahBetawiSvg } from "@/components/RumahBetawiSvg";
import { ScrollReveal } from "@/components/ScrollReveal";
import { OpenStatusBadge } from "@/components/OpenStatusBadge";
import { GalleryLightbox } from "@/components/GalleryLightbox";
import { ShareButton } from "@/components/ShareButton";
import { HomeFeaturedMenus } from "@/components/HomeFeaturedMenus";
import { ReviewsSection } from "@/components/ReviewsSection";
import { GigiBalangDivider } from "@/components/GigiBalangDivider";
import { LiveSiteImage } from "@/components/LiveSiteImage";

const SERVICE_ICONS = {
  utensils: Utensils,
  package: Package,
  chefHat: ChefHat,
};

export default function HomePage() {
  return (
    <div className="pb-6">
      {/* 1. HERO SECTION DALAM BINGKAI LENGKUNG EMAS */}
      <section className="mx-auto max-w-6xl px-3.5 pt-5 sm:px-6 sm:pt-10 lg:px-8">
        <div className="relative rounded-b-3xl rounded-t-[68px] border-2 border-[#D4A83A] bg-gradient-to-b from-[#FFF3D8] via-[#FFF6E3] to-[#FFF3D8] px-4 py-8 shadow-warm-lg sm:rounded-t-[140px] sm:px-10 sm:py-14 lg:rounded-t-[180px] lg:px-14 lg:py-16">
          {/* Ornamen Belah Ketupat Emas di Puncak Lengkung */}
          <div
            className="absolute -top-3 left-1/2 h-6 w-6 -translate-x-1/2 rotate-45 rounded-sm border-2 border-[#D4A83A] bg-[#FFF8F0]"
            aria-hidden="true"
          >
            <span className="absolute inset-1.5 rounded-xs bg-[#D4A83A]" />
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Kolom Teks Kiri */}
            <div className="space-y-5 text-center lg:col-span-6 lg:text-left">
              <div className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
                <OpenStatusBadge />
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A83A]/60 bg-[#FFF8F0] px-3.5 py-1 text-xs font-semibold text-[#4A2A1A] shadow-xs">
                  <MapPin className="h-3.5 w-3.5 text-[#1F5C3F]" />
                  <span>Cakung Barat, Jakarta Timur</span>
                </span>
              </div>

              <div className="space-y-1">
                <p className="font-[var(--font-bricolage)] text-lg font-bold tracking-wide text-[#1F5C3F] sm:text-xl">
                  Warung Masakan Betawi
                </p>
                <h1 className="font-[var(--font-bricolage)] text-4xl font-extrabold tracking-tight text-[#4A2A1A] sm:text-6xl lg:text-7xl">
                  ARKA
                </h1>
              </div>

              <p className="font-[var(--font-bricolage)] text-xl font-bold italic text-[#1F5C3F] sm:text-2xl">
                &ldquo;Gurih, Sedap, Bumbu Melimpah!&rdquo;
              </p>

              <p className="mx-auto max-w-lg text-sm leading-relaxed text-[#6E4A36] sm:text-base lg:mx-0">
                Nikmati kehangatan masakan rumahan khas Betawi otentik racikan
                Mpok Tati. Dimasak segar setiap pagi dengan rempah melimpah,
                cocok untuk makan siang keluarga hingga pesanan acara spesial.
              </p>

              <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row lg:justify-start">
                <a
                  href={buildGeneralOrderUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#1DB954] hover:shadow-lg active:scale-[0.98] sm:w-auto"
                >
                  <MessageCircle className="h-4.5 w-4.5" />
                  <span>Pesan via WhatsApp</span>
                </a>
                <Link
                  href="/menu"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#1F5C3F] bg-[#FFF8F0] px-6 py-3.5 text-sm font-bold text-[#1F5C3F] transition-all hover:bg-[#1F5C3F] hover:text-white active:scale-[0.98] sm:w-auto"
                >
                  <UtensilsCrossed className="h-4 w-4" />
                  <span>Lihat Menu</span>
                </Link>
                <ShareButton className="w-full py-3.5 sm:w-auto" />
              </div>
            </div>

            {/* Kolom Foto Kanan (Oblok Nila di atas daun pisang) */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Pendar cahaya emas super halus di belakang bingkai */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-t-[130px] bg-[#D4A83A]/12 blur-2xl"
                />
                <div className="relative overflow-hidden rounded-b-3xl rounded-t-[72px] border-2 border-[#D4A83A] bg-[#F6E9CC] p-2 shadow-warm-lg sm:rounded-t-[110px]">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-b-2xl rounded-t-[64px] sm:rounded-t-[100px]">
                    <LiveSiteImage
                      slot="heroImage"
                      fallbackSrc="/images/oblok-nila.jpg"
                      alt="Oblok Nila khas Betawi di atas daun pisang"
                      className="h-full w-full object-cover"
                    />
                    {/* Rating Badge Halus di Pojok Kanan Atas */}
                    <div className="absolute right-4 top-4 hidden sm:block">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A83A]/80 bg-[#FFF8F0]/92 px-3 py-1 text-[11px] font-extrabold text-[#4A2A1A] shadow-sm backdrop-blur-xs">
                        <Star className="h-3.5 w-3.5 fill-[#D4A83A] text-[#D4A83A]" />
                        <span>4.9 · Resep Mpok Tati</span>
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 sm:right-auto">
                      <div className="inline-flex items-center gap-2 rounded-xl border border-[#D4A83A]/70 bg-[#FFF8F0]/95 px-3.5 py-2 shadow-md backdrop-blur-xs">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#1F5C3F] text-[#FFF8F0]">
                          <Sparkles className="h-4 w-4" />
                        </span>
                        <div className="text-left leading-tight">
                          <p className="text-xs font-extrabold text-[#4A2A1A]">
                            Menu Andalan: Oblok Nila
                          </p>
                          <p className="text-[11px] font-medium text-[#6E4A36]">
                            Bumbu kuning segar &amp; daun kemangi
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST ROW (3 POIN KEUNGGULAN) */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <ScrollReveal delay={0}>
            <div className="flex h-full items-start gap-4 rounded-2xl border border-[#D4A83A]/60 bg-[#FFF3D8] p-5 shadow-warm transition-all duration-300 hover:-translate-y-1 hover:shadow-warm-lg">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1F5C3F]/10 text-[#1F5C3F]">
                <Flame className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-[#4A2A1A]">
                  Bumbu Melimpah
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#6E4A36] sm:text-sm">
                  Racikan rempah asli Betawi tanpa pelit bumbu, meresap sempurna
                  di setiap gigitan.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="flex h-full items-start gap-4 rounded-2xl border border-[#D4A83A]/60 bg-[#FFF3D8] p-5 shadow-warm transition-all duration-300 hover:-translate-y-1 hover:shadow-warm-lg">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1F5C3F]/10 text-[#1F5C3F]">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-[#4A2A1A]">
                  Dimasak Segar Setiap Hari
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#6E4A36] sm:text-sm">
                  Bahan pasar segar pilihan, dimasak hangat setiap pagi untuk
                  menjaga rasa terbaik.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="flex h-full items-start gap-4 rounded-2xl border border-[#D4A83A]/60 bg-[#FFF3D8] p-5 shadow-warm transition-all duration-300 hover:-translate-y-1 hover:shadow-warm-lg">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1F5C3F]/10 text-[#1F5C3F]">
                <CalendarCheck className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-[#4A2A1A]">
                  Menerima Pesanan Acara
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#6E4A36] sm:text-sm">
                  Siap melayani Nasi Box, arisan, pengajian, rapat kantor, hingga
                  catering keluarga.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. MENU ANDALAN (GRID 8 KARTU) */}
      <GigiBalangDivider />
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-8 text-center">
            <span className="inline-block rounded-full border border-[#D4A83A]/70 bg-[#FFF3D8] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1F5C3F]">
              Sajian Rumahan
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#4A2A1A] sm:text-4xl">
              Menu Andalan Kami
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-[#6E4A36] sm:text-base">
              Hidangan otentik khas Betawi yang paling dicari pelanggan setia
              Warung ARKA setiap harinya.
            </p>
          </div>
        </ScrollReveal>

        <HomeFeaturedMenus />

        <ScrollReveal delay={120}>
          <div className="mt-9 text-center">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-[#1F5C3F] bg-[#FFF8F0] px-6 py-3 text-sm font-bold text-[#1F5C3F] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1F5C3F] hover:text-white hover:shadow-md"
            >
              <span>Lihat Semua Daftar Menu</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </ScrollReveal>
      </section>

      {/* 4. MENERIMA PESANAN (3 KARTU LAYANAN) */}
      <section className="my-8 bg-[#F6E9CC]/75 py-14 border-y border-[#D4A83A]/35">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mb-10 text-center">
              <span className="inline-block rounded-full border border-[#D4A83A]/70 bg-[#FFF8F0] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1F5C3F]">
                Layanan Kami
              </span>
              <h2 className="mt-3 text-3xl font-extrabold text-[#4A2A1A] sm:text-4xl">
                Menerima Pesanan
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-sm text-[#6E4A36] sm:text-base">
                Dari makan siang harian hingga jamuan acara besar, dapur Mpok Tati
                siap menyajikan yang terbaik.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {CATERING_SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[service.iconName];
              return (
                <ScrollReveal key={service.id} delay={idx * 110} className="h-full">
                  <div className="relative flex h-full flex-col rounded-2xl border border-[#D4A83A] bg-[#FFF3D8] p-6 shadow-warm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-warm-lg">
                    {service.badge && (
                      <span className="absolute -top-3 right-5 rounded-full bg-[#D4A83A] px-3 py-1 text-xs font-extrabold text-[#4A2A1A] shadow-xs">
                        {service.badge}
                      </span>
                    )}

                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#1F5C3F] text-[#FFF8F0]">
                      <Icon className="h-6 w-6" />
                    </div>

                    <h3 className="text-xl font-extrabold text-[#4A2A1A]">
                      {service.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#6E4A36]">
                      {service.description}
                    </p>

                    <div className="my-5 space-y-1 rounded-xl border border-[#D4A83A]/40 bg-[#FFF8F0] p-3.5">
                      <p className="font-[var(--font-bricolage)] text-base font-extrabold text-[#1F5C3F]">
                        {service.startPrice}
                      </p>
                      <p className="text-xs font-semibold text-[#6E4A36]">
                        {service.minOrder}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <a
                        href={buildCateringOrderUrl(service.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-[#1DB954] hover:shadow-md active:scale-[0.98]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Pesan</span>
                      </a>
                      {service.id === "nasi-box" && (
                        <Link
                          href="/detail-paket"
                          className="inline-flex items-center justify-center rounded-xl border border-[#1F5C3F] px-3.5 py-2.5 text-xs font-bold text-[#1F5C3F] transition-colors hover:bg-[#1F5C3F] hover:text-white"
                        >
                          Hitung Paket
                        </Link>
                      )}
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. CARA PESAN MUDAH (4 LANGKAH) */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-extrabold text-[#4A2A1A] sm:text-4xl">
              Cara Pesan Mudah
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm text-[#6E4A36] sm:text-base">
              Cukup 4 langkah praktis untuk menikmati hidangan Betawi hangat di
              meja makan Anda.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ORDER_STEPS.map((item, idx) => (
            <ScrollReveal key={item.step} delay={idx * 90} className="h-full">
              <div className="relative h-full rounded-2xl border border-[#D4A83A]/60 bg-[#FFF3D8] p-6 text-center shadow-warm transition-all duration-300 hover:-translate-y-1 hover:shadow-warm-lg">
                <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#1F5C3F] font-[var(--font-bricolage)] text-lg font-extrabold text-[#FFF8F0] shadow-sm">
                  {item.step}
                </div>
                <h3 className="text-base font-bold text-[#4A2A1A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#6E4A36] sm:text-sm">
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 6. CERITA KAMI (DENGAN ILUSTRASI RUMAH BETAWI) */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <ScrollReveal duration={800}>
          <div className="relative overflow-hidden rounded-3xl border border-[#D4A83A] bg-[#FFF3D8] p-6 shadow-warm-lg sm:p-10">
            {/* Ilustrasi Line-Art Rumah Tradisional Betawi */}
            <div className="pointer-events-none absolute -bottom-2 right-4 text-[#D4A83A]/35">
              <RumahBetawiSvg className="h-28 w-40 sm:h-36 sm:w-52" />
            </div>

            <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <ScrollReveal direction="right" delay={100} className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border-2 border-[#D4A83A]/80 shadow-md">
                  <LiveSiteImage
                    slot="storyImage"
                    fallbackSrc="/images/dapur-mpok-tati.jpg"
                    alt="Mpok Tati memasak di dapur keluarga Warung Masakan Betawi ARKA di Cakung Barat"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </ScrollReveal>

              <ScrollReveal direction="left" delay={180} className="space-y-4 lg:col-span-7">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1F5C3F]">
                  <RumahBetawiSvg className="h-6 w-8 text-[#1F5C3F]" />
                  <span>Cerita Kami</span>
                </div>
                <h2 className="text-2xl font-extrabold text-[#4A2A1A] sm:text-3xl">
                  Dari Dapur Keluarga di Cakung Barat
                </h2>
                <p className="text-sm leading-relaxed text-[#6E4A36] sm:text-base">
                  Warung Masakan Betawi ARKA bermula dari kecintaan keluarga kami
                  pada warisan kuliner Betawi di Cakung Barat, Jakarta Timur.
                  Berawal dari dapur rumah Mpok Tati yang selalu ramai oleh
                  tetangga dan kerabat, kami menjaga resep turun-temurun dengan
                  bumbu ulek segar dan bahan pilihan tanpa kompromi.
                </p>
                <p className="text-sm leading-relaxed text-[#6E4A36] sm:text-base">
                  Setiap porsi Oblok Nila, Sayur Bandeng Pucung, hingga Jengkol
                  Balado kami masak sepenuh hati — agar setiap suapan membawa rasa
                  pulang ke rumah yang hangat dan akrab.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 7. TESTIMONI & GALERI */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <ReviewsSection />

        {/* Galeri Foto Masakan & Nasi Box */}
        <div className="mt-16">
          <ScrollReveal>
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-extrabold text-[#4A2A1A] sm:text-4xl">
                Galeri Dapur &amp; Pesanan
              </h2>
              <p className="mx-auto mt-2 max-w-lg text-sm text-[#6E4A36] sm:text-base">
                Intip kehangatan hidangan dan pesanan nasi box langsung dari dapur
                ARKA.
              </p>
            </div>
          </ScrollReveal>

          <GalleryLightbox items={GALLERY_ITEMS} />
        </div>
      </section>

      {/* 8. FAQ ACCORDION */}
      <GigiBalangDivider />
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-extrabold text-[#4A2A1A] sm:text-4xl">
              Pertanyaan yang Sering Diajukan
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm text-[#6E4A36] sm:text-base">
              Informasi seputar jam buka, pesanan acara, area pengantaran, dan
              pembayaran.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <FaqAccordion items={FAQ_ITEMS} />
        </ScrollReveal>
      </section>

      {/* 9. BANNER CTA AKHIR */}
      <section className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 lg:px-8">
        <ScrollReveal direction="scale" duration={750}>
          <div className="relative overflow-hidden rounded-3xl border-2 border-[#D4A83A] bg-[#1F5C3F] px-6 py-12 text-center text-[#FFF8F0] shadow-warm-lg sm:px-12 sm:py-14">
          <div className="pointer-events-none absolute -left-6 bottom-0 text-[#D4A83A]/15">
            <RumahBetawiSvg className="h-36 w-48" />
          </div>
          <div className="pointer-events-none absolute -right-6 bottom-0 text-[#D4A83A]/15">
            <RumahBetawiSvg className="h-36 w-48" />
          </div>

          <div className="relative z-10 mx-auto max-w-2xl space-y-4">
            <span className="inline-block rounded-full border border-[#D4A83A]/70 bg-[#16442E] px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#E8C97A]">
              Dapur Betawi Siap Melayani
            </span>
            <h2 className="font-[var(--font-bricolage)] text-3xl font-extrabold tracking-wide text-white sm:text-5xl">
              MENERIMA PESANAN
            </h2>
            <p className="text-sm text-[#FFF8F0]/90 sm:text-base">
              Makan Harian · Nasi Box Arisan · Pengajian · Rapat Kantor ·
              Catering Acara
            </p>
            <p className="font-[var(--font-bricolage)] text-base font-bold text-[#E8C97A] sm:text-lg">
              {WA_PRIMARY_DISPLAY} &nbsp;·&nbsp; {WA_SECONDARY_DISPLAY}
            </p>
            <div className="pt-3">
              <a
                href={buildGeneralOrderUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#25D366] px-8 py-4 text-base font-extrabold text-white shadow-lg transition-all hover:bg-[#1DB954] hover:shadow-xl active:scale-[0.98]"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Pesan Sekarang via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
