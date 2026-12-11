"use client";

import React, { useState } from "react";
import { Check, Share2 } from "lucide-react";

interface ShareButtonProps {
  title?: string;
  text?: string;
  className?: string;
  label?: string;
}

export function ShareButton({
  title = "Warung Masakan Betawi ARKA",
  text = "Coba deh masakan rumahan khas Betawi ARKA di Cakung Barat! Gurih, sedap, bumbu melimpah!",
  className = "",
  label = "Bagikan",
}: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareUrl = window.location.href;

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title,
          text,
          url: shareUrl,
        });
        return;
      } catch {
        // User cancelled or share failed; fall back to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for older browsers
      const input = document.createElement("input");
      input.value = shareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className={`inline-flex items-center justify-center gap-2 rounded-xl border border-[#D4A83A] bg-[#FFF8F0] px-4 py-2.5 text-xs font-bold text-[#4A2A1A] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFF3D8] active:scale-[0.98] sm:text-sm ${className}`}
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-[#1F5C3F]" />
          <span className="text-[#1F5C3F]">Link Disalin!</span>
        </>
      ) : (
        <>
          <Share2 className="h-4 w-4 text-[#1F5C3F]" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
