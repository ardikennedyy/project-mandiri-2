"use client";

import React, { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";
import { fetchStoreSettings } from "@/lib/store";

interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

interface GalleryLightboxProps {
  items: GalleryItem[];
}

export function GalleryLightbox({ items }: GalleryLightboxProps) {
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(items);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    fetchStoreSettings().then(({ settings, source }) => {
      if (
        active &&
        source === "supabase" &&
        settings.galleryItems &&
        settings.galleryItems.length > 0
      ) {
        setGalleryItems(settings.galleryItems);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const close = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + galleryItems.length) % galleryItems.length
    );
  }, [galleryItems.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % galleryItems.length
    );
  }, [galleryItems.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeIndex, close, showPrev, showNext]);

  const activePhoto = activeIndex !== null ? galleryItems[activeIndex] : null;

  return (
    <>
      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-4">
        {galleryItems.map((photo, idx) => (
          <ScrollReveal key={photo.id} direction="scale" delay={(idx % 4) * 70}>
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Perbesar foto ${photo.caption}`}
              className="group relative block aspect-square w-full overflow-hidden rounded-2xl border border-[#D4A83A]/60 bg-[#F6E9CC] text-left shadow-warm transition-all duration-300 hover:-translate-y-1 hover:border-[#D4A83A] hover:shadow-warm-lg focus:outline-none focus:ring-2 focus:ring-[#1F5C3F]"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                loading="lazy"
              />
              {/* Zoom icon overlay */}
              <span className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#4A2A1A]/65 text-white opacity-0 backdrop-blur-xs transition-all duration-300 group-hover:opacity-100">
                <ZoomIn className="h-4 w-4" />
              </span>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#4A2A1A]/85 via-[#4A2A1A]/35 to-transparent px-3 py-2.5">
                <p className="text-xs font-bold text-[#FFF8F0]">
                  {photo.caption}
                </p>
              </div>
            </button>
          </ScrollReveal>
        ))}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Foto galeri: ${activePhoto.caption}`}
          onClick={close}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A160D]/85 p-4 backdrop-blur-sm animate-page-in sm:p-8"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={close}
            aria-label="Tutup pratinjau foto"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-[#D4A83A]/60 bg-[#FFF8F0]/15 text-white backdrop-blur-md transition-colors hover:bg-[#D4A83A] hover:text-[#4A2A1A] sm:right-6 sm:top-6"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Prev Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            aria-label="Foto sebelumnya"
            className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#D4A83A]/60 bg-[#FFF8F0]/15 text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-[#D4A83A] hover:text-[#4A2A1A] sm:left-6"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          {/* Image Card */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[85vh] w-full max-w-3xl overflow-hidden rounded-3xl border-2 border-[#D4A83A] bg-[#FFF8F0] shadow-2xl"
          >
            <div className="relative bg-[#2A160D]">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="mx-auto max-h-[68vh] w-full object-contain"
              />
            </div>
            <div className="flex items-center justify-between gap-4 bg-[#FFF3D8] px-5 py-3.5">
              <div>
                <p className="font-[var(--font-bricolage)] text-base font-extrabold text-[#4A2A1A]">
                  {activePhoto.caption}
                </p>
                <p className="text-xs text-[#6E4A36]">{activePhoto.alt}</p>
              </div>
              <span className="shrink-0 rounded-full border border-[#D4A83A]/60 bg-[#FFF8F0] px-3 py-1 text-xs font-bold text-[#1F5C3F]">
                {activeIndex + 1} / {galleryItems.length}
              </span>
            </div>
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            aria-label="Foto berikutnya"
            className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#D4A83A]/60 bg-[#FFF8F0]/15 text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-[#D4A83A] hover:text-[#4A2A1A] sm:right-6"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </>
  );
}
