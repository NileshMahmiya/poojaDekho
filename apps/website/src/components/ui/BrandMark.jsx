import React from "react";
import Link from "next/link";

/**
 * Futuristic celestial-flame mark drawn in crisp monoline geometry.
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
      <circle
        cx="16"
        cy="16"
        r="13"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeOpacity="0.45"
      />
      <path
        d="M16 6.5C18.6 10.4 21 13.1 21 16C21 18.7 18.8 20.8 16 20.8C13.2 20.8 11 18.7 11 16C11 13.1 13.4 10.4 16 6.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="16" r="2.2" fill="currentColor" />
      <path
        d="M8.5 22.2C10.8 24.4 13.3 25.3 16 25.3C18.7 25.3 21.2 24.4 23.5 22.2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BrandLogo({ href = "/", showTagline = false }) {
  return (
    <Link
      href={href}
      className="sacred-focus group inline-flex items-center gap-2.5 rounded-xl"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-saffron/40 bg-gradient-to-br from-saffron/25 to-gold/10 text-gold-light transition-all duration-300 group-hover:scale-105 group-hover:border-saffron group-hover:shadow-[0_0_20px_-4px_rgba(255,107,26,0.65)]">
        <SacredEmblem className="h-5 w-5" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.22rem] font-semibold tracking-[-0.03em] text-chalk">
          Pooja<span className="text-saffron">Dekho</span>
        </span>
        {showTagline && (
          <span className="mt-1 text-[10px] font-medium tracking-[0.14em] text-mist uppercase">
            Vedic Observatory
          </span>
        )}
      </span>
    </Link>
  );
}

export function LotusDivider({ className = "" }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-white/25" />
      <span className="h-1.5 w-1.5 rotate-45 rounded-[1px] bg-saffron" />
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-white/25" />
    </div>
  );
}

export function MandalaWatermark() {
  return null;
}
