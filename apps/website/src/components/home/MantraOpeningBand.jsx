"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { EASE_EDITORIAL } from "@/components/ui/motion";
import { SACRED_MANTRAS } from "@/data/mantras";

/**
 * Reference-matched bright sunlit temple hero:
 * warm cream left side fading seamlessly into Lord Ganesha & brass lamps on right,
 * rotating Sanskrit mantra pill, two pill CTAs, and gentle bottom wave.
 */
export function MantraOpeningBand() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const prevRaw = sessionStorage.getItem("pd_last_mantra_idx");
    const prev = prevRaw !== null ? Number(prevRaw) : -1;
    let next = Math.floor(Math.random() * SACRED_MANTRAS.length);
    if (SACRED_MANTRAS.length > 1 && next === prev) {
      next = (next + 1) % SACRED_MANTRAS.length;
    }
    sessionStorage.setItem("pd_last_mantra_idx", String(next));
    setIndex(next);
  }, []);

  const mantra = SACRED_MANTRAS[index] || SACRED_MANTRAS[0];

  return (
    <section
      aria-label="PoojaDekho hero"
      className="relative overflow-hidden bg-cream"
    >
      {/* Desktop right-anchored sacred photography fading seamlessly into warm cream on left */}
      <motion.div
        initial={{ scale: 1.05, opacity: 0.92 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.15, ease: EASE_EDITORIAL }}
        className="pointer-events-none absolute inset-0 hidden lg:block"
      >
        <Image
          src="/images/ganesha-hero.jpg"
          alt="Golden Lord Ganesha murti seated in a carved sandstone temple courtyard with lit brass lamps"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right"
        />
      </motion.div>

      {/* Smooth warm cream gradient mask for desktop text legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background:
            "linear-gradient(90deg, #FBF4E6 0%, #FBF4E6 34%, rgba(251,244,230,0.88) 49%, rgba(251,244,230,0.22) 68%, rgba(251,244,230,0) 100%)",
        }}
      />

      <Container className="relative z-10 flex items-center pt-10 pb-8 sm:pt-14 sm:pb-10 lg:min-h-[600px] lg:py-20">
        <div className="max-w-xl">
          {/* Sacred invocation pill */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05, ease: EASE_EDITORIAL }}
            className="inline-flex items-center rounded-full border border-gold/40 bg-ivory/90 px-4 py-1.5 text-xs font-medium text-ink-muted shadow-sm"
          >
            || Shree Ganeshay Namah ||
          </motion.p>

          {/* Main serif headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: EASE_EDITORIAL }}
            className="mt-5 font-display text-5xl leading-[1.03] font-semibold tracking-[-0.02em] text-charcoal sm:text-6xl lg:text-[4.35rem]"
          >
            Bring Divine Traditions{" "}
            <span className="block text-saffron">Closer to Home.</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: EASE_EDITORIAL }}
            className="mt-5 max-w-[44ch] text-[15.5px] leading-relaxed text-ink sm:text-lg"
          >
            Discover authentic poojas, consult experienced pandits, and check
            live daily Panchang for your family.
          </motion.p>

          {/* Pill CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.42, ease: EASE_EDITORIAL }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/book-pooja"
                className="sacred-focus group inline-flex h-12 items-center gap-2 rounded-full bg-saffron px-7 text-sm font-semibold text-white shadow-[var(--shadow-pill)] transition-colors hover:bg-saffron-deep"
              >
                <span>Explore Poojas</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={2}
                />
              </Link>
            </motion.div>
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/consult-panditji"
                className="sacred-focus inline-flex h-12 items-center rounded-full bg-forest px-7 text-sm font-semibold text-white transition-colors hover:bg-forest-deep"
              >
                Consult a Panditji
              </Link>
            </motion.div>
          </motion.div>

          {/* Rotating Sanskrit mantra line (changes on every refresh) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="mt-9 max-w-md border-t border-gold/35 pt-4"
          >
            <p className="font-devanagari text-sm leading-relaxed font-medium text-charcoal sm:text-[15px]">
              {mantra.sanskrit}
            </p>
            <p className="mt-1 text-xs text-ink-muted">
              {mantra.meaning} ({mantra.source})
            </p>
          </motion.div>
        </div>
      </Container>

      {/* Mobile & tablet unobstructed sacred photograph directly below the headline */}
      <div className="relative mx-auto mt-2 aspect-[16/10] w-full max-w-2xl overflow-hidden lg:hidden">
        <Image
          src="/images/ganesha-hero.jpg"
          alt="Golden Lord Ganesha murti seated in a carved sandstone temple courtyard with lit brass lamps"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[80%_22%]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-cream to-transparent"
        />
      </div>

      {/* Subtle warm cream bottom wave overlapping the lower edge of the hero photograph */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 48"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 -bottom-px z-20 block h-8 w-full sm:h-11"
      >
        <path
          d="M0 48C260 12 460 0 720 18C980 36 1210 22 1440 0V48H0Z"
          fill="#FBF4E6"
        />
      </svg>
    </section>
  );
}
