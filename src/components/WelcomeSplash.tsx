"use client";

import React, { useEffect, useState } from "react";
import { RumahBetawiSvg } from "./RumahBetawiSvg";

const SPLASH_SESSION_KEY = "warung-arka-splash-seen-v1";

export function WelcomeSplash() {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(SPLASH_SESSION_KEY) === "true") {
        return;
      }
      window.sessionStorage.setItem(SPLASH_SESSION_KEY, "true");
    } catch {
      // Ignore sessionStorage errors
    }

    setVisible(true);

    const fadeTimer = window.setTimeout(() => {
      setLeaving(true);
    }, 2100);

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 2600);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  const handleSkip = () => {
    setLeaving(true);
    window.setTimeout(() => setVisible(false), 320);
  };

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-label="Selamat Datang di Warung Makan ARKA"
      onClick={handleSkip}
      className={`no-print fixed inset-0 z-[100] flex cursor-pointer items-center justify-center overflow-hidden bg-[#1F5C3F] px-6 text-center transition-all duration-500 ease-out ${
        leaving
          ? "pointer-events-none scale-105 opacity-0"
          : "scale-100 opacity-100"
      }`}
    >
      {/* Subtle Gold Frame Border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-3xl border border-[#D4A83A]/40 sm:inset-7"
      />

      {/* Decorative Betawi House Silhouette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-3 right-6 text-[#D4A83A]/15"
      >
        <RumahBetawiSvg className="h-32 w-44 sm:h-44 sm:w-60" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-3 left-6 hidden text-[#D4A83A]/15 sm:block"
      >
        <RumahBetawiSvg className="h-32 w-44 sm:h-44 sm:w-60" />
      </div>

      {/* Center Content */}
      <div className="relative z-10 mx-auto flex max-w-md flex-col items-center">
        {/* Emblem Logo ARKA */}
        <div className="animate-splash-logo mb-5 flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-2 border-[#D4A83A] bg-[#FFF8F0] p-1.5 shadow-2xl sm:h-28 sm:w-28">
          <img
            src="/images/logo-arka-icon.png"
            alt="Logo Warung Masakan Betawi ARKA"
            className="h-full w-full rounded-full object-contain"
          />
        </div>

        {/* Subtitle */}
        <p
          style={{ animationDelay: "180ms" }}
          className="animate-splash-up text-xs font-extrabold uppercase tracking-[0.22em] text-[#E8C97A] sm:text-sm"
        >
          Selamat Datang di
        </p>

        {/* Main Title */}
        <h1
          style={{ animationDelay: "320ms" }}
          className="animate-splash-up mt-2 font-[var(--font-bricolage)] text-3xl font-extrabold leading-tight text-[#FFF8F0] sm:text-4xl"
        >
          Warung Makan <span className="text-[#E8C97A]">ARKA</span>
        </h1>

        {/* Gold Expanding Line */}
        <div
          style={{ animationDelay: "460ms" }}
          className="animate-splash-line mt-4 h-[2px] w-24 rounded-full bg-gradient-to-r from-transparent via-[#D4A83A] to-transparent"
        />

        {/* Warm Tagline */}
        <p
          style={{ animationDelay: "560ms" }}
          className="animate-splash-up mt-3.5 text-xs font-semibold italic text-[#FFF8F0]/85 sm:text-sm"
        >
          &ldquo;Gurih, Sedap, Bumbu Melimpah!&rdquo;
        </p>

        <p
          style={{ animationDelay: "780ms" }}
          className="animate-splash-up mt-7 text-[11px] font-medium text-[#E8C97A]/70"
        >
          Ketuk di mana saja untuk masuk
        </p>
      </div>
    </div>
  );
}
