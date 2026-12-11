"use client";

import React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      title={isDark ? "Beralih ke Tema Terang" : "Beralih ke Tema Gelap Hangat"}
      aria-label={
        isDark ? "Beralih ke Tema Terang" : "Beralih ke Tema Gelap Hangat"
      }
      className="relative inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-[#D4A83A]/70 bg-[#FFF3D8] text-[#1F5C3F] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4A83A] hover:bg-[#F6E9CC]"
    >
      <Sun
        className={`absolute h-4.5 w-4.5 text-[#E8C97A] transition-all duration-300 ${
          isDark
            ? "rotate-0 scale-100 opacity-100"
            : "-rotate-90 scale-0 opacity-0"
        }`}
      />
      <Moon
        className={`absolute h-4.5 w-4.5 text-[#1F5C3F] transition-all duration-300 ${
          isDark
            ? "rotate-90 scale-0 opacity-0"
            : "rotate-0 scale-100 opacity-100"
        }`}
      />
    </button>
  );
}
