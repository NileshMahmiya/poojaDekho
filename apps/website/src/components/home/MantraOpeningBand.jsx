"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SACRED_MANTRAS } from "@/data/mantras";

/**
 * Full-bleed twilight Ganga Aarti opening band featuring one of 10 hardcoded
 * Sanskrit mantras. Rotates cleanly on every page refresh.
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
      className="relative flex min-h-[380px] items-center overflow-hidden bg-twilight py-16 text-chalk sm:min-h-[450px] sm:py-22"
    >
      <Image
        src="/images/ganga-aarti.jpg"
        alt="Evening Ganga aarti performed with lit brass oil lamps on carved sandstone ghat steps"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-twilight/75 via-twilight/55 to-twilight/85"
      />

      <Container className="relative z-10 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={mantra.id}
            initial={{ opacity: ready ? 0 : 1, y: ready ? 8 : 0 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-3xl"
          >
            <p className="font-devanagari text-2xl leading-[1.68] font-semibold tracking-[0.01em] text-white sm:text-4xl">
              {mantra.sanskrit}
            </p>
            <p className="mx-auto mt-5 max-w-[58ch] font-display text-lg italic text-chalk/92 sm:text-2xl">
              {mantra.meaning}
            </p>
            <p className="mt-4 text-xs font-medium tracking-[0.04em] text-gold-light">
              {mantra.source}
            </p>
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
}
