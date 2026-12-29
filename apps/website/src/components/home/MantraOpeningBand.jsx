"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SACRED_MANTRAS } from "@/data/mantras";

/**
 * Futuristic celestial mantra hero — full-bleed Ganga Aarti blended seamlessly
 * into Solar Obsidian with slow-rotating Jantar Mantar orbital SVG rings.
 */
export function MantraOpeningBand() {
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const prevRaw = sessionStorage.getItem("pd_last_mantra_idx");
    const prev = prevRaw !== null ? Number(prevRaw) : -1;
    let next = Math.floor(Math.random() * SACRED_MANTRAS.length);
    if (SACRED_MANTRAS.length > 1 && next === prev) {
      next = (next + 1) % SACRED_MANTRAS.length;
    }
    sessionStorage.setItem("pd_last_mantra_idx", String(next));
    setIndex(next);
    setReady(true);
  }, []);

  const mantra = SACRED_MANTRAS[index] || SACRED_MANTRAS[0];

  return (
    <section
      aria-label="Daily Sacred Mantra"
      className="relative flex min-h-[460px] items-center overflow-hidden bg-void pt-28 pb-18 text-chalk sm:min-h-[540px] sm:pt-32 sm:pb-24"
    >
      {/* Full-bleed twilight photography blended into deep void */}
      <Image
        src="/images/ganga-aarti.jpg"
        alt="Evening Ganga aarti illuminated by glowing brass oil lamps"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#07080D]/80 via-[#07080D]/55 to-[#07080D]"
      />
      <div
        aria-hidden="true"
        className="aura-pulse pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-saffron/18 blur-3xl"
      />

      {/* Precision Jantar Mantar orbital astrolabe rings */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 800"
        className="orbit-cw pointer-events-none absolute top-1/2 left-1/2 h-[660px] w-[660px] -translate-x-1/2 -translate-y-1/2 text-white/[0.11] sm:h-[780px] sm:w-[780px]"
        fill="none"
      >
        <circle cx="400" cy="400" r="350" stroke="currentColor" strokeWidth="0.7" strokeDasharray="3 12" />
        <circle cx="400" cy="400" r="280" stroke="currentColor" strokeWidth="0.7" />
        <circle cx="750" cy="400" r="3.5" fill="#ff6b1a" />
        <circle cx="120" cy="400" r="2.5" fill="#22d3ee" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 600 600"
        className="orbit-ccw pointer-events-none absolute top-1/2 left-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 text-gold/25 sm:h-[520px] sm:w-[520px]"
        fill="none"
      >
        <circle cx="300" cy="300" r="230" stroke="currentColor" strokeWidth="0.7" strokeDasharray="1 10" />
        <circle cx="300" cy="70" r="3" fill="#f5b942" />
      </svg>

      <Container className="relative z-10 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={mantra.id}
            initial={{ opacity: ready ? 0 : 1, y: ready ? 16 : 0, filter: ready ? "blur(6px)" : "blur(0px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-4xl"
          >
            <p className="font-devanagari text-2xl leading-[1.68] font-semibold tracking-[0.01em] text-white drop-shadow-[0_4px_24px_rgba(255,107,26,0.35)] sm:text-4xl lg:text-[2.75rem]">
              {mantra.sanskrit}
            </p>
            <p className="mx-auto mt-6 max-w-[60ch] text-base leading-relaxed text-ink sm:text-xl">
              {mantra.meaning}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.06] px-4 py-1.5 text-xs font-medium text-gold-light backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-saffron" />
              <span>{mantra.source}</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
}
