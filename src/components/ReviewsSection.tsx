"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, MessageSquarePlus, Send, Star, X } from "lucide-react";
import { TESTIMONIALS } from "@/data/menu";
import { fetchReviews, submitReview, type ReviewItem } from "@/lib/store";
import { ScrollReveal } from "./ScrollReveal";

export function ReviewsSection() {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [quote, setQuote] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetchReviews().then(({ items, source }) => {
      if (!active) return;
      if (source === "supabase") {
        setReviews(items);
      } else {
        setReviews(TESTIMONIALS);
      }
      setLoadingReviews(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!name.trim() || !quote.trim()) {
      setErrorMsg("Mohon isi nama dan ulasan Anda terlebih dahulu.");
      return;
    }

    setSubmitting(true);
    const res = await submitReview({
      name: name.trim(),
      location: location.trim() || "Jakarta Timur",
      quote: quote.trim(),
      rating,
    });
    setSubmitting(false);

    if (!res.ok || !res.review) {
      setErrorMsg(
        res.error ||
          "Ulasan belum dapat disimpan. Pastikan tabel Supabase sudah dibuat."
      );
      return;
    }

    setReviews((prev) => [res.review!, ...prev]);
    setName("");
    setLocation("");
    setRating(5);
    setQuote("");
    setSuccessMsg("Terima kasih! Ulasan Anda sudah berhasil ditayangkan.");
    window.setTimeout(() => {
      setShowForm(false);
    }, 1400);
  };

  const displayRating = hoverRating ?? rating;

  return (
    <div>
      <ScrollReveal>
        <div className="mb-8 flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="text-3xl font-extrabold text-[#4A2A1A] sm:text-4xl">
              Kata Pelanggan Kami
            </h2>
            <p className="mt-2 max-w-lg text-sm text-[#6E4A36] sm:text-base">
              Rasa jujur dari dapur rumahan yang selalu bikin pelanggan kembali
              lagi.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setShowForm((prev) => !prev);
              setErrorMsg(null);
              setSuccessMsg(null);
            }}
            className="inline-flex items-center gap-2 rounded-xl border-2 border-[#1F5C3F] bg-[#FFF3D8] px-5 py-2.5 text-sm font-bold text-[#1F5C3F] shadow-xs transition-all hover:-translate-y-0.5 hover:bg-[#1F5C3F] hover:text-white"
          >
            {showForm ? (
              <>
                <X className="h-4 w-4" />
                <span>Tutup Formulir</span>
              </>
            ) : (
              <>
                <MessageSquarePlus className="h-4 w-4" />
                <span>Tulis Ulasan Anda</span>
              </>
            )}
          </button>
        </div>
      </ScrollReveal>

      {/* Form Kirim Ulasan */}
      {showForm && (
        <div className="mb-8 rounded-3xl border-2 border-[#D4A83A] bg-[#FFF3D8] p-6 shadow-warm-lg animate-page-in sm:p-8">
          <h3 className="font-[var(--font-bricolage)] text-xl font-extrabold text-[#4A2A1A]">
            Bagikan Pengalaman Anda di Warung ARKA
          </h3>
          <p className="mt-1 text-xs text-[#6E4A36] sm:text-sm">
            Ulasan Anda akan langsung tampil di halaman ini dan sangat berarti
            bagi dapur Mpok Tati.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {/* Rating Bintang Interaktif */}
            <div>
              <label className="block text-xs font-bold text-[#4A2A1A] sm:text-sm">
                Rating Anda
              </label>
              <div
                className="mt-1.5 flex items-center gap-1.5"
                onMouseLeave={() => setHoverRating(null)}
              >
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onMouseEnter={() => setHoverRating(star)}
                    onClick={() => setRating(star)}
                    aria-label={`Beri ${star} bintang`}
                    className="rounded-lg p-1 transition-transform hover:scale-110"
                  >
                    <Star
                      className={`h-7 w-7 transition-colors ${
                        star <= displayRating
                          ? "fill-[#D4A83A] text-[#D4A83A]"
                          : "text-[#D4A83A]/40"
                      }`}
                    />
                  </button>
                ))}
                <span className="ml-2 text-xs font-bold text-[#1F5C3F]">
                  {displayRating} / 5 Bintang
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="review-name"
                  className="block text-xs font-bold text-[#4A2A1A] sm:text-sm"
                >
                  Nama Anda *
                </label>
                <input
                  id="review-name"
                  type="text"
                  required
                  maxLength={60}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Ibu Dewi"
                  className="mt-1.5 w-full rounded-xl border border-[#D4A83A]/75 bg-[#FFF8F0] px-4 py-2.5 text-sm text-[#4A2A1A] placeholder:text-[#6E4A36]/60 focus:border-[#1F5C3F] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="review-location"
                  className="block text-xs font-bold text-[#4A2A1A] sm:text-sm"
                >
                  Area / Keterangan (Opsional)
                </label>
                <input
                  id="review-location"
                  type="text"
                  maxLength={60}
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Contoh: Cakung Barat / Kantor Pulogadung"
                  className="mt-1.5 w-full rounded-xl border border-[#D4A83A]/75 bg-[#FFF8F0] px-4 py-2.5 text-sm text-[#4A2A1A] placeholder:text-[#6E4A36]/60 focus:border-[#1F5C3F] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="review-quote"
                className="block text-xs font-bold text-[#4A2A1A] sm:text-sm"
              >
                Ulasan Anda *
              </label>
              <textarea
                id="review-quote"
                rows={3}
                required
                maxLength={350}
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                placeholder="Ceritakan menu favorit Anda dan bagaimana rasanya..."
                className="mt-1.5 w-full rounded-xl border border-[#D4A83A]/75 bg-[#FFF8F0] px-4 py-2.5 text-sm text-[#4A2A1A] placeholder:text-[#6E4A36]/60 focus:border-[#1F5C3F] focus:outline-none"
              />
            </div>

            {errorMsg && (
              <p className="rounded-xl border border-[#C8321E]/40 bg-[#C8321E]/10 px-4 py-2.5 text-xs font-bold text-[#C8321E]">
                {errorMsg}
              </p>
            )}

            {successMsg && (
              <p className="flex items-center gap-2 rounded-xl border border-[#1F5C3F]/35 bg-[#1F5C3F]/10 px-4 py-2.5 text-xs font-bold text-[#1F5C3F]">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{successMsg}</span>
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-xl bg-[#1F5C3F] px-6 py-3 text-sm font-extrabold text-white shadow-sm transition-all hover:bg-[#16442E] disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              <span>{submitting ? "Mengirim..." : "Kirim Ulasan"}</span>
            </button>
          </form>
        </div>
      )}

      {/* Daftar Kartu Ulasan */}
      {loadingReviews ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-44 animate-pulse rounded-2xl border border-[#D4A83A]/40 bg-[#FFF3D8]/70 p-6"
            />
          ))}
        </div>
      ) : reviews.length === 0 ? (
        <div className="rounded-2xl border border-[#D4A83A]/60 bg-[#FFF3D8] px-6 py-10 text-center shadow-warm">
          <p className="font-[var(--font-bricolage)] text-lg font-extrabold text-[#4A2A1A]">
            Belum ada ulasan pelanggan
          </p>
          <p className="mt-1.5 text-sm text-[#6E4A36]">
            Jadilah yang pertama membagikan pengalaman makan Anda di Warung
            Masakan Betawi ARKA!
          </p>
          {!showForm && (
            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#1F5C3F] px-5 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-[#16442E]"
            >
              <MessageSquarePlus className="h-4 w-4" />
              <span>Tulis Ulasan Pertama</span>
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {reviews.slice(0, 9).map((t, idx) => (
            <ScrollReveal key={t.id} delay={(idx % 3) * 90} className="h-full">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#D4A83A]/60 bg-[#FFF3D8] p-6 shadow-warm transition-all duration-300 hover:-translate-y-1 hover:shadow-warm-lg">
                <div>
                  <div className="mb-3 flex gap-1 text-[#D4A83A]">
                    {Array.from({ length: t.rating }).map((_, starIdx) => (
                      <Star key={starIdx} className="h-4 w-4 fill-[#D4A83A]" />
                    ))}
                  </div>
                  <p className="text-sm italic leading-relaxed text-[#4A2A1A]">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-4 border-t border-[#D4A83A]/30 pt-3">
                  <p className="text-sm font-bold text-[#1F5C3F]">{t.name}</p>
                  <p className="text-xs text-[#6E4A36]">{t.location}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      )}
    </div>
  );
}
