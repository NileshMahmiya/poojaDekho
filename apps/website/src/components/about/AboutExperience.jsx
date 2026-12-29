"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  CalendarCheck,
  Compass,
  ShieldCheck,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { EASE_EDITORIAL, LotusOrnament } from "@/components/ui/motion";

const PRINCIPLES = [
  {
    num: "01",
    icon: BookOpen,
    title: "Authentic procedure",
    desc: "Pandits follow established Vedic vidhi and respect the customs of your household.",
  },
  {
    num: "02",
    icon: ShieldCheck,
    title: "Clear booking details",
    desc: "Every booking lists ceremony details, Razorpay checkout, and a unique emailed booking ID.",
  },
  {
    num: "03",
    icon: Compass,
    title: "Bilingual Panchang",
    desc: "Check tithi, nakshatra, yoga, karana, and muhurta timings in English or Hindi for any city.",
  },
  {
    num: "04",
    icon: CalendarCheck,
    title: "Guest-friendly access",
    desc: "Book a ceremony or check booking status anytime without creating an account.",
  },
];

const BUILT_FOR = [
  {
    title: "Families across cities",
    detail:
      "Arrange ceremonies at a parent's or relative's residence while tracking status online.",
  },
  {
    title: "Clear daily timings",
    detail:
      "Switch smoothly between English and Hindi Panchang computed for your selected city and date.",
  },
  {
    title: "Direct human support",
    detail:
      "Reach our team directly by email or phone, or submit a callback request for pandit guidance.",
  },
];

function TempleGeometry({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 560 560"
      fill="none"
      className={className}
    >
      <circle cx="280" cy="280" r="258" stroke="#E5BE73" strokeWidth="0.9" strokeDasharray="3 11" opacity="0.45" />
      <circle cx="280" cy="280" r="208" stroke="#E5BE73" strokeWidth="0.9" opacity="0.35" />
      <rect
        x="140"
        y="140"
        width="280"
        height="280"
        stroke="#E5BE73"
        strokeWidth="0.9"
        transform="rotate(45 280 280)"
        opacity="0.28"
      />
      <rect
        x="140"
        y="140"
        width="280"
        height="280"
        stroke="#E5BE73"
        strokeWidth="0.9"
        opacity="0.22"
      />
      <circle cx="280" cy="280" r="102" stroke="#E65D20" strokeWidth="0.9" opacity="0.35" />
    </svg>
  );
}

export function AboutExperience() {
  const heroRef = useRef(null);
  const storyRef = useRef(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const photoY = useTransform(heroScroll, [0, 1], [0, 48]);
  const geoRotate = useTransform(heroScroll, [0, 1], [0, 36]);

  const { scrollYProgress: storyScroll } = useScroll({
    target: storyRef,
    offset: ["start end", "end start"],
  });
  const layerFrontY = useTransform(storyScroll, [0, 1], [24, -24]);
  const layerBackY = useTransform(storyScroll, [0, 1], [-18, 18]);

  return (
    <main className="flex-1 overflow-x-clip bg-cream">
      {/* 1. ARCHITECTURAL DEEP-FOREST SPLIT HERO */}
      <section
        ref={heroRef}
        aria-label="About PoojaDekho hero"
        className="relative overflow-hidden bg-forest text-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -left-24 h-80 w-80 rounded-full bg-gold/14 blur-[100px]"
        />
        <motion.div
          style={{ rotate: geoRotate }}
          className="pointer-events-none absolute top-1/2 left-[-90px] h-[460px] w-[460px] -translate-y-1/2 opacity-40"
        >
          <TempleGeometry className="h-full w-full" />
        </motion.div>

        <Container className="relative z-10 grid items-center gap-10 pt-14 pb-20 sm:pt-18 lg:grid-cols-12 lg:gap-12 lg:pb-24">
          <div className="lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
              className="inline-flex items-center gap-2 rounded-full border border-gold-light/40 bg-white/8 px-4 py-1.5 text-xs font-medium text-gold-light"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-saffron" />
              <span>Our Purpose</span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.1, ease: EASE_EDITORIAL }}
              className="mt-5 font-display text-5xl leading-[1.03] font-semibold tracking-[-0.02em] text-white sm:text-6xl lg:text-[4.25rem]"
            >
              Rooted in Tradition.
              <br />
              <span className="text-gold-light">Built for Today.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EASE_EDITORIAL }}
              className="mt-5 max-w-[46ch] text-[15.5px] leading-relaxed text-chalk/82 sm:text-lg"
            >
              PoojaDekho brings authentic Hindu religious services, bilingual
              daily Panchang, and clear online booking into one calm, dependable
              platform for families across India.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.36, ease: EASE_EDITORIAL }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/book-pooja"
                  className="sacred-focus group inline-flex h-12 items-center gap-2 rounded-full bg-saffron px-7 text-sm font-semibold text-white shadow-[var(--shadow-pill)] transition-colors hover:bg-saffron-deep"
                >
                  <span>Explore Poojas</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/consult-panditji"
                  className="sacred-focus inline-flex h-12 items-center rounded-full border border-gold-light/55 bg-white/6 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/14"
                >
                  Consult a Panditji
                </Link>
              </motion.div>
            </motion.div>
          </div>

          <div className="lg:col-span-6">
            <motion.div
              style={{ y: photoY }}
              initial={{
                opacity: 0,
                clipPath: "inset(0% 0% 100% 0% round 28px)",
                scale: 1.05,
              }}
              animate={{
                opacity: 1,
                clipPath: "inset(0% 0% 0% 0% round 28px)",
                scale: 1,
              }}
              transition={{ duration: 1.0, delay: 0.14, ease: EASE_EDITORIAL }}
              className="relative aspect-[16/10] overflow-hidden rounded-[28px] border border-gold-light/35 shadow-[0_32px_70px_-24px_rgba(0,0,0,0.55)]"
            >
              <Image
                src="/images/temple-sunrise.jpg"
                alt="Carved sandstone Indian temple courtyard at sunrise"
                fill
                priority
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover"
              />
            </motion.div>
          </div>
        </Container>

        {/* Bottom wave into cream */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 52"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 -bottom-px block h-9 w-full sm:h-12"
        >
          <path
            d="M0 52C300 10 560 0 820 22C1080 42 1280 28 1440 0V52H0Z"
            fill="#FBF4E6"
          />
        </svg>
      </section>

      {/* 2. LAYERED PARALLAX STORY BAND */}
      <section ref={storyRef} className="py-14 sm:py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="relative mx-auto w-full max-w-lg lg:col-span-6 lg:max-w-none">
            <motion.div
              style={{ y: layerBackY }}
              className="relative aspect-[4/3] w-[86%] overflow-hidden rounded-[26px] border border-gold/25 bg-sandstone shadow-[var(--shadow-card)]"
            >
              <Image
                src="/images/havan-ritual.jpg"
                alt="Copper havan kund prepared for Vedic ceremony"
                fill
                sizes="(min-width: 1024px) 42vw, 85vw"
                className="object-cover"
              />
            </motion.div>

            <motion.div
              style={{ y: layerFrontY }}
              className="relative -mt-20 ml-auto aspect-[4/3] w-[54%] overflow-hidden rounded-[22px] border-4 border-cream bg-sandstone shadow-[0_24px_48px_-18px_rgba(36,29,24,0.32)] sm:-mt-28"
            >
              <Image
                src="/images/sacred-diya.jpg"
                alt="Lit brass diya lamp surrounded by marigolds"
                fill
                sizes="(min-width: 1024px) 26vw, 55vw"
                className="object-cover"
              />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
            className="space-y-6 lg:col-span-6"
          >
            <h2 className="font-display text-4xl leading-[1.08] font-semibold text-charcoal sm:text-5xl">
              Why We Built PoojaDekho
            </h2>
            <p className="max-w-[54ch] text-[15.5px] leading-relaxed text-ink-muted">
              Many families live in different cities from their parents or
              ancestral homes. Coordinating a pandit, checking the right tithi,
              and keeping track of booking details shouldn&apos;t require endless
              phone calls.
            </p>

            <div className="space-y-3 pt-1">
              {BUILT_FOR.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: EASE_EDITORIAL,
                  }}
                  className="rounded-[18px] border border-gold/25 bg-ivory px-5 py-4 shadow-[var(--shadow-card)]"
                >
                  <h3 className="font-display text-xl font-semibold text-charcoal">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-sm leading-relaxed text-ink-muted">
                    {item.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      {/* 3. MONUMENTAL SHLOKA BAND */}
      <section className="py-4 sm:py-6">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
            className="relative overflow-hidden rounded-[28px] bg-forest px-8 py-14 text-center text-white shadow-[var(--shadow-card)] sm:px-14 sm:py-18"
          >
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
              className="mx-auto mb-7 h-px w-48 origin-center bg-gradient-to-r from-transparent via-gold-light to-transparent"
            />
            <p className="font-devanagari text-3xl font-medium text-white sm:text-5xl">
              श्रद्धावान् लभते ज्ञानम्
            </p>
            <div className="mx-auto mt-5 flex justify-center">
              <LotusOrnament className="w-40" />
            </div>
            <p className="mx-auto mt-4 max-w-md text-sm text-chalk/82">
              Bhagavad Gita 4.39. A person with steady faith gains knowledge.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* 4. FOUR INTERACTIVE PRINCIPLE CARDS */}
      <section className="py-14 sm:py-18">
        <Container>
          <div className="mb-9 text-center">
            <h2 className="font-display text-4xl font-semibold text-charcoal sm:text-5xl">
              How We Serve
            </h2>
            <p className="mt-2 text-sm text-ink-muted sm:text-base">
              Practical commitments behind every ceremony and Panchang lookup
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.08,
                    ease: EASE_EDITORIAL,
                  }}
                  whileHover={{ y: -5 }}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-gold/28 bg-ivory p-6 shadow-[var(--shadow-card)] transition-colors hover:border-saffron"
                >
                  <div className="flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-saffron-soft text-saffron transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <span className="tabular-nums font-sans text-xs font-bold text-gold">
                      {item.num}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-semibold text-charcoal">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                    {item.desc}
                  </p>

                  <span
                    aria-hidden="true"
                    className="mt-5 block h-0.5 w-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-saffron to-gold transition-transform duration-300 group-hover:scale-x-100"
                  />
                </motion.article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 5. CLOSING INVITE */}
      <section className="pb-16 sm:pb-20">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 rounded-[28px] border border-gold/30 bg-sandstone/85 px-8 py-10 shadow-[var(--shadow-card)] sm:flex-row sm:items-center sm:px-12">
            <div className="max-w-lg">
              <h2 className="font-display text-3xl font-semibold text-charcoal sm:text-4xl">
                Explore authentic poojas for your home
              </h2>
              <p className="mt-1.5 text-sm text-ink-muted">
                Browse offerings with online booking or request a callback from
                our coordinator.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/book-pooja"
                className="sacred-focus group inline-flex h-11 items-center gap-2 rounded-full bg-saffron px-6 text-sm font-semibold text-white shadow-[var(--shadow-pill)] transition-colors hover:bg-saffron-deep"
              >
                <span>Browse Poojas</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/panchang"
                className="sacred-focus inline-flex h-11 items-center rounded-full bg-forest px-6 text-sm font-semibold text-white transition-colors hover:bg-forest-deep"
              >
                Today&apos;s Panchang
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
