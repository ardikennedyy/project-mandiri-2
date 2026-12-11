import React from "react";

interface GigiBalangDividerProps {
  className?: string;
}

export function GigiBalangDivider({ className = "" }: GigiBalangDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`mx-auto flex max-w-6xl items-center justify-center gap-3 px-4 py-2 ${className}`}
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D4A83A]/45 to-[#D4A83A]/70" />
      <svg
        viewBox="0 0 88 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-3 w-20 shrink-0 text-[#D4A83A]"
      >
        <path
          d="M2 7L8 2L14 7L20 2L26 7L32 2L38 7L44 12L50 7L56 2L62 7L68 2L74 7L80 2L86 7"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="44" cy="4" r="1.8" fill="currentColor" />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#D4A83A]/45 to-[#D4A83A]/70" />
    </div>
  );
}
