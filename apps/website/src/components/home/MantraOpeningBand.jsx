"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SACRED_MANTRAS } from "@/data/mantras";

/**
 * Full-bleed editorial hero with gentle scroll parallax and a rotating
 * Sanskrit mantra strip anchored at the lower edge.
 */
export function MantraOpeningBand() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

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
      ref={sectionRef}
      aria-label="PoojaDekho introduction"
      className="relative flex min-h-[82vh] flex-col justify-between overflow-hidden bg-charcoal text-chalk"
    >
      {/* Parallax photograph */}
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <Image
          src="/images/ganga-aarti.jpg"
          alt="Priests perform evening Ganga aarti with lit brass oil lamps on stone temple steps"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/42 to-charcoal/45"
      />

      {/* Main hero statement */}
      <Container className="relative z-10 flex flex-1 flex-col justify-center py-20 sm:py-26">
        <div className="max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl leading-[1.06] font-normal tracking-[-0.02em] text-white sm:text-6xl lg:text-[4.5rem]"
          >
            Bring divine traditions closer to home.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-[54ch] text-base leading-relaxed text-chalk/90 sm:text-lg"
          >
            Book authentic Hindu poojas online, read daily Panchang in English
            and Hindi, and track each booking with a unique booking ID.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/book-pooja"
              className="sacred-focus inline-flex min-h-[48px] items-center gap-2 rounded-[4px] bg-saffron px-7 text-sm font-semibold text-white transition-colors hover:bg-saffron-deep"
            >
              <span>Explore poojas</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
            <Link
              href="/consult-panditji"
              className="sacred-focus inline-flex min-h-[48px] items-center rounded-[4px] border border-chalk/45 bg-charcoal/35 px-7 text-sm font-semibold text-white transition-colors hover:bg-chalk/15"
            >
              Consult a panditji
            </Link>
          </motion.div>
        </div>
      </Container>

      {/* Quiet rotating Sanskrit mantra strip along bottom edge */}
      <div className="relative z-10 border-t border-chalk/18 bg-charcoal/65 backdrop-blur-sm">
        <Container className="py-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={mantra.id}
              initial={{ opacity: ready ? 0 : 1, y: ready ? 6 : 0 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-between gap-2 md:flex-row md:items-baseline md:gap-8"
            >
              <p className="font-devanagari text-base leading-relaxed font-medium text-white sm:text-lg">
                {mantra.sanskrit}
              </p>
              <div className="shrink-0 md:max-w-md md:text-right">
                <p className="font-display text-sm italic text-gold-light sm:text-base">
                  {mantra.meaning}
                </p>
                <p className="mt-0.5 text-xs text-mist">{mantra.source}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </Container>
      </div>
    </section>
  );
}
