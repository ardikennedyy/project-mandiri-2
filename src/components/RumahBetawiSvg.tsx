import React from "react";

interface RumahBetawiSvgProps {
  className?: string;
}

export function RumahBetawiSvg({ className = "w-24 h-20" }: RumahBetawiSvgProps) {
  return (
    <svg
      viewBox="0 0 180 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Atap Rumah Kebaya Betawi */}
      <path
        d="M36 44L90 14L144 44"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 58L36 44H144L164 58"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Lisplang Gigi Balang khas Betawi */}
      <path
        d="M16 58L24 66L32 58L40 66L48 58L56 66L64 58L72 66L80 58L88 66L96 58L104 66L112 58L120 66L128 58L136 66L144 58L152 66L164 58"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Ornamen puncak atap */}
      <circle cx="90" cy="11" r="3" stroke="currentColor" strokeWidth="2" />
      <path d="M74 34H106" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />

      {/* Dinding & Teras Depan */}
      <path
        d="M32 66V106H148V66"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Tiang Teras */}
      <path d="M52 66V106" stroke="currentColor" strokeWidth="2" />
      <path d="M128 66V106" stroke="currentColor" strokeWidth="2" />

      {/* Pintu Tengah Melengkung */}
      <path
        d="M78 106V83C78 76.5 83.5 72 90 72C96.5 72 102 76.5 102 83V106"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M90 72V106" stroke="currentColor" strokeWidth="1.6" />

      {/* Jendela Kiri & Kanan */}
      <rect
        x="38"
        y="76"
        width="10"
        height="14"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <rect
        x="132"
        y="76"
        width="10"
        height="14"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.8"
      />

      {/* Pagar Langkan Teras */}
      <path d="M52 94H78" stroke="currentColor" strokeWidth="1.8" />
      <path d="M102 94H128" stroke="currentColor" strokeWidth="1.8" />
      <path d="M60 94V106M68 94V106M112 94V106M120 94V106" stroke="currentColor" strokeWidth="1.5" />

      {/* Garis Dasar */}
      <path
        d="M14 106H166"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
