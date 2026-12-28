import React from "react";
import Link from "next/link";

/**
 * Minimal architectural flame / diya mark drawn with crisp uniform strokes.
 */
export function SacredEmblem({ className = "h-7 w-7" }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 4.5C18.8 8.8 21.5 11.9 21.5 15.2C21.5 18.2 19 20.5 16 20.5C13 20.5 10.5 18.2 10.5 15.2C10.5 11.9 13.2 8.8 16 4.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M16 11C17.2 12.6 18 13.9 18 15.2C18 16.4 17.1 17.3 16 17.3C14.9 17.3 14 16.4 14 15.2C14 13.9 14.8 12.6 16 11Z"
        fill="currentColor"
      />
      <path
        d="M6 21.5C8.6 25.4 12.1 27 16 27C19.9 27 23.4 25.4 26 21.5H6Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BrandLogo({ tone = "dark", href = "/", showTagline = false }) {
  const isLight = tone === "light";

  return (
    <Link
      href={href}
      className="sacred-focus group inline-flex items-center gap-2.5 rounded-md"
    >
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-lg transition-transform duration-200 group-hover:scale-105 ${
          isLight
            ? "bg-saffron text-white"
            : "bg-twilight text-gold-light"
        }`}
      >
        <SacredEmblem className="h-5 w-5" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.35rem] font-semibold tracking-[-0.02em] ${
            isLight ? "text-chalk" : "text-brown"
          }`}
        >
          PoojaDekho
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[11px] font-medium tracking-[0.04em] ${
              isLight ? "text-mist" : "text-ink-muted"
            }`}
          >
            Vedic Rituals &amp; Panchang
          </span>
        )}
      </span>
    </Link>
  );
}

/**
 * Quiet minimal hairline divider used sparingly for editorial breaks.
 */
export function LotusDivider({ className = "", tone = "dark" }) {
  const line = tone === "light" ? "bg-chalk/25" : "bg-rule";
  const dot = tone === "light" ? "bg-gold-light" : "bg-saffron";

  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span className={`h-px w-10 ${line}`} />
      <span className={`h-1.5 w-1.5 rotate-45 ${dot}`} />
      <span className={`h-px w-10 ${line}`} />
    </div>
  );
}

export function MandalaWatermark({ className = "" }) {
  return null;
}
