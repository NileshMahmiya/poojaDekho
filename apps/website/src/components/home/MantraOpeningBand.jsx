"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { EASE_EDITORIAL } from "@/components/ui/motion";
import { SACRED_MANTRAS } from "@/data/mantras";

/**
 * Full-bleed hero with exact staggered choreography:
 * eyebrow (0.4s) -> heading (0.7s) -> description (0.5s) -> buttons (0.4s)
 * plus 1.2s smooth scale + clip-path hero image reveal and scroll parallax.
 */
export function MantraOpeningBand() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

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
      ref={sectionRef}
      aria-label="PoojaDekho introduction"
      className="relative flex min-h-[580px] max-h-[820px] flex-col justify-between overflow-hidden bg-charcoal text-white sm:min-h-[660px]"
    >
      {/* 1.2s full-bleed scale + subtle clip reveal with scroll parallax */}
      <motion.div
        initial={{ scale: 1.08, clipPath: "inset(0% 0% 4% 0%)" }}
        animate={{ scale: 1, clipPath: "inset(0% 0% 0% 0%)" }}
        transition={{ duration: 1.2, ease: EASE_EDITORIAL }}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <motion.div
          style={{ y: imageY }}
          className="relative h-full w-full will-change-transform"
        >
          <Image
            src="/images/ganga-aarti.jpg"
            alt="Priests perform evening Ganga aarti with lit brass oil lamps on carved stone steps"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/52 to-charcoal/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-transparent to-forest-deep/45"
      />

      {/* Subtle animated antique-gold corner detail */}
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.85, delay: 0.35, ease: EASE_EDITORIAL }}
        style={{ transformOrigin: "0% 50%" }}
        className="pointer-events-none absolute top-7 left-7 hidden h-px w-16 bg-gold-light/70 sm:block"
      />
      <motion.span
        aria-hidden="true"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.85, delay: 0.45, ease: EASE_EDITORIAL }}
        style={{ transformOrigin: "50% 0%" }}
        className="pointer-events-none absolute top-7 left-7 hidden h-16 w-px bg-gold-light/70 sm:block"
      />

      <Container className="relative z-10 flex flex-1 flex-col justify-center py-18 sm:py-24">
        <div className="max-w-3xl">
          {/* Eyebrow: 0.4s */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05, ease: EASE_EDITORIAL }}
            className="text-xs font-semibold tracking-[0.2em] text-gold-light uppercase"
          >
            PoojaDekho
          </motion.p>

          {/* Main Heading: 0.7s */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: EASE_EDITORIAL }}
            className="mt-3 font-display text-4xl leading-[1.05] font-semibold tracking-[-0.015em] text-white sm:text-6xl lg:text-[4.8rem]"
          >
            Bring divine traditions closer to home.
          </motion.h1>

          {/* Description: 0.5s */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: EASE_EDITORIAL }}
            className="mt-5 max-w-[54ch] text-base leading-relaxed text-white/92 sm:text-lg"
          >
            Book authentic Hindu poojas online, read daily Panchang in English
            and Hindi, and track each booking with a unique booking ID.
          </motion.p>

          {/* CTA Buttons: 0.4s */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.42, ease: EASE_EDITORIAL }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/book-pooja"
                className="sacred-focus group inline-flex min-h-[48px] items-center gap-2 rounded-[4px] bg-saffron px-7 text-sm font-semibold text-white transition-colors duration-250 hover:bg-saffron-deep"
              >
                <span>Explore poojas</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={2}
                />
              </Link>
            </motion.div>
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/consult-panditji"
                className="sacred-focus inline-flex min-h-[48px] items-center rounded-[4px] border border-gold-light/75 bg-forest/90 px-7 text-sm font-semibold text-white transition-colors duration-250 hover:bg-forest"
              >
                Consult a panditji
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </Container>

      {/* Bottom rotating Sanskrit mantra strip (no exit flash on hydration swap) */}
      <div className="relative z-10 border-t border-gold-light/35 bg-charcoal/92">
        <Container className="py-5">
          <div className="flex flex-col justify-between gap-2 md:flex-row md:items-baseline md:gap-8">
            <p className="font-devanagari break-words text-base leading-relaxed font-medium text-white sm:text-lg">
              {mantra.sanskrit}
            </p>
            <div className="min-w-0 shrink-0 md:max-w-md md:text-right">
              <p className="font-display text-base italic text-gold-light sm:text-lg">
                {mantra.meaning}
              </p>
              <p className="mt-0.5 text-xs text-mist">{mantra.source}</p>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
