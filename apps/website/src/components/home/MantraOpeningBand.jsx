"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { MandalaWatermark } from "@/components/ui/BrandMark";
import { SACRED_MANTRAS } from "@/data/mantras";

/**
 * Compact, serene opening section displaying one of 10 hardcoded Sanskrit mantras.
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
      className="relative overflow-hidden border-b border-gold/30 bg-brown py-10 text-cream sm:py-12"
    >
      <MandalaWatermark className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 text-gold-light opacity-[0.06]" />

      <Container className="relative text-center">
        <p className="text-[10px] font-semibold tracking-[0.28em] text-gold-light uppercase">
          {mantra.source}
        </p>

        <AnimatePresence mode="wait">
          <motion.div
            key={mantra.id}
            initial={{ opacity: ready ? 0 : 1, y: ready ? 6 : 0 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-3 max-w-3xl"
          >
            <p className="font-devanagari text-xl leading-[1.7] font-medium text-cream sm:text-[1.6rem]">
              {mantra.sanskrit}
            </p>
            <p className="mt-2 font-display text-base italic text-gold-light/90 sm:text-lg">
              {mantra.meaning}
            </p>
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
}
