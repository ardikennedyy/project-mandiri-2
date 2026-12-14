"use client";

import React, { useEffect, useState } from "react";
import { Download, X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const DISMISS_KEY = "warung-arka-pwa-dismissed-v1";

export function PwaInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Register Service Worker and check for updates immediately
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then((reg) => {
          reg.update().catch(() => {});
        })
        .catch(() => {
          // Ignore SW registration failure
        });
    }

    // Do not show if already installed as standalone app or previously dismissed
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone ===
        true;
    if (isStandalone) return;

    try {
      if (window.localStorage.getItem(DISMISS_KEY) === "true") return;
    } catch {
      // Ignore storage error
    }

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setVisible(true);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    return () =>
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === "accepted") {
      setVisible(false);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setVisible(false);
    try {
      window.localStorage.setItem(DISMISS_KEY, "true");
    } catch {
      // Ignore storage error
    }
  };

  if (!visible || !deferredPrompt) return null;

  return (
    <div className="no-print fixed bottom-[4.5rem] left-3 right-3 z-40 mx-auto max-w-sm animate-page-in md:bottom-5 md:left-5 md:right-auto md:mx-0">
      <div className="flex items-center gap-3 rounded-2xl border-2 border-[#D4A83A] bg-[#FFF3D8] p-3 shadow-warm-lg">
        <img
          src="/icons/icon-192.png"
          alt="Ikon Aplikasi Warung ARKA"
          className="h-11 w-11 shrink-0 rounded-xl border border-[#D4A83A]/70 object-cover"
        />
        <div className="min-w-0 flex-1">
          <p className="truncate font-[var(--font-bricolage)] text-xs font-extrabold text-[#4A2A1A]">
            Pasang Aplikasi Warung ARKA
          </p>
          <p className="text-[11px] text-[#6E4A36]">
            Akses menu lebih cepat dari layar HP
          </p>
        </div>
        <button
          type="button"
          onClick={handleInstall}
          className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#1F5C3F] px-3 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-[#16442E]"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Pasang</span>
        </button>
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Tutup ajakan pasang aplikasi"
          className="rounded-lg p-1 text-[#6E4A36] hover:bg-[#F6E9CC]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
