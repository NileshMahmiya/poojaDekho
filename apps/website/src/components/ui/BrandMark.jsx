import React from "react";
import Link from "next/link";

/**
 * Refined monoline diya mark in antique gold and saffron.
 */
export function SacredEmblem({ className = "h-6 w-6" }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="16"
        cy="16"
        r="13.5"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.45"
      />
      <path
        d="M16 6.5C18.5 10 20.6 12.6 20.6 15.2C20.6 17.8 18.6 19.8 16 19.8C13.4 19.8 11.4 17.8 11.4 15.2C11.4 12.6 13.5 10 16 6.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M16 11.5C17 12.9 17.6 14 17.6 15.2C17.6 16.2 16.9 17 16 17C15.1 17 14.4 16.2 14.4 15.2C14.4 14 15 12.9 16 11.5Z"
        fill="currentColor"
      />
      <path
        d="M8.5 21.2C10.7 24 13.2 25.3 16 25.3C18.8 25.3 21.3 24 23.5 21.2H8.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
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
      className="sacred-focus group inline-flex items-center gap-2.5 rounded-sm"
    >
      <SacredEmblem
        className={`h-8 w-8 transition-transform duration-300 group-hover:scale-105 ${
          isLight ? "text-gold-light" : "text-gold"
        }`}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.6rem] font-semibold tracking-[-0.01em] ${
            isLight ? "text-white" : "text-charcoal"
          }`}
        >
          Pooja<span className={isLight ? "text-gold-light" : "text-saffron"}>Dekho</span>
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[11px] font-medium ${
              isLight ? "text-mist" : "text-ink-muted"
            }`}
          >
            Vedic poojas and Panchang
          </span>
        )}
      </span>
    </Link>
  );
}
