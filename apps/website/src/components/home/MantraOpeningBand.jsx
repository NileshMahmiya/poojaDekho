"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { LotusDivider, MandalaWatermark } from "@/components/ui/BrandMark";
import { SACRED_MANTRAS } from "@/data/mantras";

/**
 * Radiant, compact temple-sanctum opening banner displaying one of 10 hardcoded Sanskrit mantras.
 * Picks a new mantra on every client refresh without causing SSR hydration drift.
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
      className="temple-banner relative overflow-hidden py-12 text-cream sm:py-16"
    >
      {/* Warm radiant diya halo behind the mantra */}
      <div
        aria-hidden="true"
        className="animate-diya-glow pointer-events-none absolute top-1/2 left-1/2 h-[240px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-saffron/28 blur-3xl"
      />
      <MandalaWatermark className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 text-gold-light opacity-[0.1]" />

      {/* Subtle brass framing corner accents */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-4 left-4 h-7 w-7 border-t border-l border-gold-light/45 sm:top-6 sm:left-8 sm:h-9 sm:w-9"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-4 right-4 h-7 w-7 border-t border-r border-gold-light/45 sm:top-6 sm:right-8 sm:h-9 sm:w-9"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 left-4 h-7 w-7 border-b border-l border-gold-light/45 sm:bottom-6 sm:left-8 sm:h-9 sm:w-9"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-4 bottom-4 h-7 w-7 border-r border-b border-gold-light/45 sm:right-8 sm:bottom-6 sm:h-9 sm:w-9"
      />

      <Container className="relative z-10 text-center">
        <p className="inline-flex items-center rounded-full border border-gold-light/40 bg-brown-deep/45 px-4 py-1 text-[10px] font-semibold tracking-[0.26em] text-gold-light uppercase">
          {mantra.source}
        </p>

        <AnimatePresence mode="wait">
          <motion.div
            key={mantra.id}
            initial={{ opacity: ready ? 0 : 1, y: ready ? 8 : 0 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-4 max-w-3xl"
          >
            <p className="font-devanagari text-2xl leading-[1.7] font-semibold text-cream drop-shadow-[0_2px_10px_rgba(242,140,40,0.28)] sm:text-[1.85rem]">
              {mantra.sanskrit}
            </p>
            <LotusDivider tone="light" className="my-3.5" />
            <p className="font-display text-lg italic text-gold-light sm:text-xl">
              {mantra.meaning}
            </p>
          </motion.div>
        </AnimatePresence>
      </Container>

      <div className="toran-line absolute inset-x-0 bottom-0 h-[3px]" />
    </section>
  );
}
