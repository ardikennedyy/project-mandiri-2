"use client";

import React, { useEffect, useState } from "react";
import { fetchStoreSettings, type SiteImages } from "@/lib/store";

interface LiveSiteImageProps {
  slot: keyof SiteImages;
  fallbackSrc: string;
  alt: string;
  className?: string;
}

export function LiveSiteImage({
  slot,
  fallbackSrc,
  alt,
  className = "",
}: LiveSiteImageProps) {
  const [src, setSrc] = useState(fallbackSrc);

  useEffect(() => {
    let active = true;
    fetchStoreSettings().then(({ settings, source }) => {
      if (!active || source !== "supabase") return;
      const customUrl = settings.siteImages?.[slot];
      if (customUrl && customUrl.trim()) {
        setSrc(customUrl);
      }
    });
    return () => {
      active = false;
    };
  }, [slot]);

  return <img src={src} alt={alt} className={className} />;
}
