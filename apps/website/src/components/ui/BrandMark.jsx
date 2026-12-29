import React from "react";
import Link from "next/link";

/**
 * Refined Om-inspired flame & lotus mark echoing the warm devotional logo.
 */
export function SacredEmblem({ className = "h-8 w-8" }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="18"
        cy="18"
        r="15.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.45"
      />
      <path
        d="M18 7.5C20.5 11.2 22.8 14 22.8 16.8C22.8 19.6 20.6 21.8 18 21.8C15.4 21.8 13.2 19.6 13.2 16.8C13.2 14 15.5 11.2 18 7.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M18 12.8C19 14.2 19.8 15.4 19.8 16.8C19.8 17.8 19 18.6 18 18.6C17 18.6 16.2 17.8 16.2 16.8C16.2 15.4 17 14.2 18 12.8Z"
        fill="currentColor"
      />
      <path
        d="M9.5 23.2C11.9 26.2 14.8 27.6 18 27.6C21.2 27.6 24.1 26.2 26.5 23.2H9.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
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
      className="sacred-focus group inline-flex items-center gap-2 rounded-lg"
    >
      <SacredEmblem
        className={`h-8 w-8 transition-transform duration-300 group-hover:scale-105 ${
          isLight ? "text-gold-light" : "text-saffron"
        }`}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.6rem] font-semibold tracking-[-0.015em] ${
            isLight ? "text-gold-light" : "text-charcoal"
          }`}
        >
          Pooja<span className={isLight ? "text-white" : "text-saffron"}>Dekho</span>
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[11px] font-medium ${
              isLight ? "text-mist" : "text-ink-muted"
            }`}
          >
            Faith. Tradition. Together.
          </span>
        )}
      </span>
    </Link>
  );
}
