import React from "react";
import Link from "next/link";

/**
 * Refined geometric diya / lotus-flame emblem crafted in thin single-color strokes
 * so the brand feels like heritage printwork rather than generic clip-art.
 */
export function SacredEmblem({ className = "h-8 w-8" }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle outer temple arch ring */}
      <circle
        cx="20"
        cy="20"
        r="17.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.45"
      />
      {/* Central diya flame */}
      <path
        d="M20 9.5C22.4 13.1 24.5 15.8 24.5 18.6C24.5 21.1 22.5 23 20 23C17.5 23 15.5 21.1 15.5 18.6C15.5 15.8 17.6 13.1 20 9.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Inner flame teardrop */}
      <path
        d="M20 14.5C21 16 21.8 17.3 21.8 18.6C21.8 19.7 21 20.5 20 20.5C19 20.5 18.2 19.7 18.2 18.6C18.2 17.3 19 16 20 14.5Z"
        fill="currentColor"
        fillOpacity="0.85"
      />
      {/* Brass diya bowl */}
      <path
        d="M9.5 23.5C11.8 27.6 15.7 29.5 20 29.5C24.3 29.5 28.2 27.6 30.5 23.5H9.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Subtle pedestal base */}
      <path
        d="M15.5 31.5H24.5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BrandLogo({ tone = "dark", href = "/", showTagline = false }) {
  const isLight = tone === "light";

  return (
    <Link
      href={href}
      className="sacred-focus group inline-flex items-center gap-2.5 rounded-sm"
    >
      <SacredEmblem
        className={`h-9 w-9 transition-transform duration-300 group-hover:scale-105 ${
          isLight ? "text-gold-light" : "text-saffron"
        }`}
      />
      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-2xl font-semibold tracking-wide ${
            isLight ? "text-cream" : "text-brown"
          }`}
        >
          Pooja<span className={isLight ? "text-gold-light" : "text-saffron"}>Dekho</span>
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[10px] tracking-[0.22em] uppercase ${
              isLight ? "text-cream/70" : "text-ink-muted"
            }`}
          >
            Vedic Rituals &amp; Tradition
          </span>
        )}
      </div>
    </Link>
  );
}

/**
 * Manuscript-style thin gold rule with a central lotus/diamond mark.
 */
export function LotusDivider({ className = "", tone = "gold" }) {
  const lineColor = tone === "light" ? "bg-gold-light/35" : "bg-gold/35";
  const strokeColor = tone === "light" ? "text-gold-light" : "text-gold";

  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span className={`h-px w-14 sm:w-20 ${lineColor}`} />
      <svg
        viewBox="0 0 28 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`h-4 w-7 ${strokeColor}`}
      >
        <path
          d="M14 2L17.5 8L14 14L10.5 8L14 2Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M14 5.2C11.2 6.8 8.5 8 4 8C8.5 8 11.2 9.2 14 10.8C16.8 9.2 19.5 8 24 8C19.5 8 16.8 6.8 14 5.2Z"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.65"
        />
        <circle cx="14" cy="8" r="1.4" fill="currentColor" />
      </svg>
      <span className={`h-px w-14 sm:w-20 ${lineColor}`} />
    </div>
  );
}

/**
 * Quiet geometric mandala linework used at low opacity behind dark or parchment bands.
 */
export function MandalaWatermark({ className = "" }) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="200" cy="200" r="185" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="200" cy="200" r="152" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="200" cy="200" r="118" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="200" cy="200" r="76" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="200" cy="200" r="32" stroke="currentColor" strokeWidth="0.8" />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const x1 = 200 + Math.cos(angle) * 32;
        const y1 = 200 + Math.sin(angle) * 32;
        const x2 = 200 + Math.cos(angle) * 185;
        const y2 = 200 + Math.sin(angle) * 185;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="currentColor"
            strokeWidth="0.6"
          />
        );
      })}
      {Array.from({ length: 12 }).map((_, i) => (
        <ellipse
          key={`p-${i}`}
          cx="200"
          cy="82"
          rx="18"
          ry="46"
          stroke="currentColor"
          strokeWidth="0.7"
          transform={`rotate(${i * 30} 200 200)`}
        />
      ))}
    </svg>
  );
}
