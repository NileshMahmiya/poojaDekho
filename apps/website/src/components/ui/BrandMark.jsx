import React from "react";
import Link from "next/link";

/**
 * Architectural monoline diya emblem for PoojaDekho.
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
      <path
        d="M16 4.5C18.8 8.8 21.5 11.9 21.5 15.2C21.5 18.2 19 20.5 16 20.5C13 20.5 10.5 18.2 10.5 15.2C10.5 11.9 13.2 8.8 16 4.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M16 11C17.2 12.6 18 13.9 18 15.2C18 16.4 17.1 17.3 16 17.3C14.9 17.3 14 16.4 14 15.2C14 13.9 14.8 12.6 16 11Z"
        fill="currentColor"
      />
      <path
        d="M6.5 21.8C9 25.3 12.3 26.8 16 26.8C19.7 26.8 23 25.3 25.5 21.8H6.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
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
        className={`h-7 w-7 transition-transform duration-300 group-hover:scale-105 ${
          isLight ? "text-gold-light" : "text-saffron"
        }`}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.42rem] font-medium tracking-[-0.02em] ${
            isLight ? "text-chalk" : "text-brown"
          }`}
        >
          PoojaDekho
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
