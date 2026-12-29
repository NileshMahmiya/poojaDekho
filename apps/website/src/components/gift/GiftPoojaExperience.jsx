"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  Gift,
  Heart,
  Sparkles,
  Sun,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { EASE_EDITORIAL, LotusOrnament } from "@/components/ui/motion";

const OCCASIONS = [
  {
    id: "parents",
    label: "Parents & Elders",
    icon: Heart,
    sanskrit: "आयुष्मान भव",
    suggested: "Satyanarayan Katha or Rudrabhishek",
    image: "/images/puja-thali.jpg",
    alt: "Brass puja thali arranged with marigolds, hibiscus, and a lit diya",
    desc: "Arrange a ceremony at your parents' home from any city and receive status updates by email.",
  },
  {
    id: "housewarming",
    label: "Housewarming",
    icon: Sun,
    sanskrit: "शुभं भवतु",
    suggested: "Griha Pravesh & Vastu Shanti",
    image: "/images/havan-ritual.jpg",
    alt: "Copper havan kund with lit fire and sacred kalash",
    desc: "Welcome loved ones into a new home or office with a traditional Griha Pravesh havan.",
  },
  {
    id: "festivals",
    label: "Festivals",
    icon: Sparkles,
    sanskrit: "तमसो मा ज्योतिर्गमय",
    suggested: "Lakshmi Ganesh Pooja or Navagraha Shanti",
    image: "/images/sacred-diya.jpg",
    alt: "Glowing brass diya lamp surrounded by marigold petals",
    desc: "Celebrate Diwali, Navratri, or sacred Purnima days with a dedicated family sankalp.",
  },
  {
    id: "milestones",
    label: "Milestones",
    icon: Calendar,
    sanskrit: "सदा कल्याणमस्तु",
    suggested: "Ayushya Havan or Ganesh Pooja",
    image: "/images/ganga-aarti.jpg",
    alt: "Sacred evening lamps glowing along temple ghats",
    desc: "Honor anniversaries, new ventures, or birthdays with a meaningful Vedic offering.",
  },
];

const GIFT_STEPS = [
  {
    num: "01",
    title: "Select ceremony & city",
    desc: "Pick the pooja that fits the occasion and enter your family's address and preferred date.",
  },
  {
    num: "02",
    title: "Pay securely online",
    desc: "Complete checkout via Razorpay as a guest or signed-in member. No account is required.",
  },
  {
    num: "03",
    title: "Share your booking ID",
    desc: "Forward the emailed booking ID so your family can track status updates anytime.",
  },
];

/**
 * Pure static-coordinate geometric lotus-diamond frame (zero hydration drift).
 */
function SacredGridBackdrop({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 600"
      fill="none"
      className={className}
    >
      <rect
        x="110"
        y="110"
        width="380"
        height="380"
        stroke="#C69A52"
        strokeWidth="0.9"
        transform="rotate(45 300 300)"
        opacity="0.35"
      />
      <rect
        x="160"
        y="160"
        width="280"
        height="280"
        stroke="#C69A52"
        strokeWidth="0.9"
        transform="rotate(45 300 300)"
        opacity="0.25"
      />
      <circle
        cx="300"
        cy="300"
        r="240"
        stroke="#C69A52"
        strokeWidth="0.8"
        strokeDasharray="4 12"
        opacity="0.35"
      />
      <circle
        cx="300"
        cy="300"
        r="170"
        stroke="#E65D20"
        strokeWidth="0.8"
        opacity="0.22"
      />
    </svg>
  );
}

export function GiftPoojaExperience() {
  const heroRef = useRef(null);
  const stepsRef = useRef(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgRotate = useTransform(heroScroll, [0, 1], [0, 40]);
  const mainImgY = useTransform(heroScroll, [0, 1], [0, 46]);
  const insetImgY = useTransform(heroScroll, [0, 1], [0, -28]);

  const { scrollYProgress: stepsScroll } = useScroll({
    target: stepsRef,
    offset: ["start 85%", "end 55%"],
  });
  const lineScale = useTransform(stepsScroll, [0, 1], [0, 1]);

  return (
    <main className="flex-1 overflow-x-clip bg-cream">
      {/* 1. ASYMMETRIC KINETIC PARALLAX HERO */}
      <section
        ref={heroRef}
        aria-label="Gift a Pooja hero"
        className="relative overflow-hidden bg-gradient-to-b from-sandstone/90 via-cream to-cream pt-12 pb-16 sm:pt-16 sm:pb-22"
      >
        <motion.div
          style={{ rotate: bgRotate }}
          className="pointer-events-none absolute top-1/2 -right-28 h-[560px] w-[560px] -translate-y-1/2 opacity-65 lg:right-[2%]"
        >
          <SacredGridBackdrop className="h-full w-full" />
        </motion.div>

        <Container className="relative z-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left expressive typography */}
          <div className="lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-ivory px-4 py-1.5 text-xs font-medium text-ink-muted shadow-sm"
            >
              <Gift className="h-3.5 w-3.5 text-saffron" strokeWidth={1.9} />
              <span>|| Subhamastu ||</span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.1, ease: EASE_EDITORIAL }}
              className="mt-5 font-display text-5xl leading-[1.03] font-semibold tracking-[-0.02em] text-charcoal sm:text-6xl lg:text-[4.35rem]"
            >
              Gift a Sacred
              <br />
              <span className="text-saffron">Ceremony.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EASE_EDITORIAL }}
              className="mt-5 max-w-[46ch] text-[15.5px] leading-relaxed text-ink sm:text-lg"
            >
              Arrange a Vedic pooja in the name of parents, elders, or loved
              ones, even from another city. We handle pandit coordination and
              send live booking ID updates by email.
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
                  <span>Choose a Pooja</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    strokeWidth={2}
                  />
                </Link>
              </motion.div>
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/consult-panditji"
                  className="sacred-focus inline-flex h-12 items-center rounded-full bg-forest px-6 text-sm font-semibold text-white transition-colors hover:bg-forest-deep"
                >
                  Consult a Panditji
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Right layered parallax devotional photography */}
          <div className="relative mx-auto w-full max-w-lg lg:col-span-6 lg:max-w-none">
            <motion.div
              style={{ y: mainImgY }}
              initial={{
                opacity: 0,
                clipPath: "inset(10% 0% 0% 0% round 28px)",
                scale: 1.05,
              }}
              animate={{
                opacity: 1,
                clipPath: "inset(0% 0% 0% 0% round 28px)",
                scale: 1,
              }}
              transition={{ duration: 0.95, delay: 0.16, ease: EASE_EDITORIAL }}
              className="relative aspect-[4/3] overflow-hidden rounded-[28px] border border-gold/30 bg-sandstone shadow-[0_30px_70px_-24px_rgba(36,29,24,0.3)]"
            >
              <Image
                src="/images/havan-ritual.jpg"
                alt="Copper havan kund with lit fire and sacred kalash"
                fill
                priority
                sizes="(min-width: 1024px) 46vw, 90vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
              />
            </motion.div>

            {/* Floating offset companion badge */}
            <motion.div
              style={{ y: insetImgY }}
              initial={{ opacity: 0, x: -20, y: 18 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.72, delay: 0.44, ease: EASE_EDITORIAL }}
              className="mt-4 flex items-center gap-3.5 rounded-[20px] border border-gold/35 bg-ivory/96 p-3.5 shadow-[0_24px_48px_-16px_rgba(36,29,24,0.22)] backdrop-blur-sm sm:absolute sm:-bottom-7 sm:-left-8 sm:mt-0 sm:max-w-[270px]"
            >
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-sandstone">
                <Image
                  src="/images/puja-thali.jpg"
                  alt="Brass puja thali with marigolds"
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-wide text-saffron uppercase">
                  From any city
                </p>
                <p className="font-display text-lg leading-snug font-semibold text-charcoal">
                  Arranged for family with email updates
                </p>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* 2. DIAGONAL SLANTED FOREST-GREEN SHOWCASE */}
      <section className="py-10 sm:py-14">
        <Container>
          <div className="overflow-hidden rounded-[28px] bg-forest px-6 py-10 text-white shadow-[var(--shadow-card)] sm:px-10 sm:py-12">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl font-semibold sm:text-4xl">
                  Four Ways Families Gift a Pooja
                </h2>
                <p className="mt-1.5 max-w-lg text-sm text-chalk/80">
                  Choose a meaningful occasion and complete booking directly
                  online with transparent pricing.
                </p>
              </div>
              <Link
                href="/book-pooja"
                className="sacred-focus group inline-flex h-10 items-center gap-2 rounded-full bg-gold-light px-5 text-xs font-semibold text-charcoal transition-colors hover:bg-white"
              >
                <span>Explore All Poojas</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="grid gap-4 md:grid-cols-4 md:gap-0">
              {OCCASIONS.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: EASE_EDITORIAL,
                  }}
                >
                  <Link
                    href="/book-pooja"
                    className="slant-panel group relative block h-64 overflow-hidden rounded-2xl md:-ml-3 md:h-72 md:rounded-none md:first:ml-0"
                  >
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 768px) 26vw, 100vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent transition-opacity group-hover:from-forest-deep/85"
                    />
                    <div className="absolute right-5 bottom-4 left-5 md:right-12 md:left-6">
                      <p className="font-devanagari text-xs text-gold-light">
                        {item.sanskrit}
                      </p>
                      <p className="mt-0.5 font-display text-2xl leading-tight font-semibold text-white">
                        {item.label}
                      </p>
                      <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-chalk/85">
                        {item.desc}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 3. FOUR BALANCED OCCASION CARDS */}
      <section className="py-10 sm:py-14">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
            className="text-center"
          >
            <h2 className="font-display text-3xl font-semibold text-charcoal sm:text-4xl">
              Suggested Ceremonies by Occasion
            </h2>
            <div className="mx-auto mt-3 flex justify-center">
              <LotusOrnament className="w-36" />
            </div>
          </motion.div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {OCCASIONS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.48,
                    delay: idx * 0.08,
                    ease: EASE_EDITORIAL,
                  }}
                  whileHover={{ y: -4 }}
                  className="flex h-full flex-col rounded-[22px] border border-gold/28 bg-ivory p-6 shadow-[var(--shadow-card)] transition-colors hover:border-saffron"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-saffron-soft text-saffron">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-charcoal">
                    {item.label}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {item.desc}
                  </p>
                  <p className="mt-4 border-t border-gold/20 pt-3 text-xs font-semibold text-forest">
                    {item.suggested}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 4. SCROLL-LINKED GIFTING STEPS */}
      <section ref={stepsRef} className="bg-ivory/70 py-14 sm:py-16">
        <Container>
          <div className="mb-10 text-center">
            <h2 className="font-display text-3xl font-semibold text-charcoal sm:text-4xl">
              From Selection to Blessing
            </h2>
          </div>

          <div className="relative grid gap-6 md:grid-cols-3 md:gap-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-7 right-[16%] left-[16%] hidden h-0.5 bg-rule md:block"
            >
              <motion.div
                style={{ scaleX: lineScale }}
                className="h-full origin-left bg-gradient-to-r from-saffron via-gold to-forest"
              />
            </div>

            {GIFT_STEPS.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.12,
                  ease: EASE_EDITORIAL,
                }}
                className="relative flex flex-col items-center text-center"
              >
                <span className="tabular-nums relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold bg-cream font-sans text-base font-bold text-charcoal shadow-[var(--shadow-card)]">
                  {step.num}
                </span>
                <h3 className="mt-4 font-display text-2xl font-semibold text-charcoal">
                  {step.title}
                </h3>
                <p className="mt-1.5 max-w-[30ch] text-sm leading-relaxed text-ink-muted">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. CLOSING INVITE */}
      <section className="py-14 sm:py-18">
        <Container>
          <div className="relative overflow-hidden rounded-[28px] bg-forest px-8 py-12 text-white shadow-[var(--shadow-card)] sm:px-12 sm:py-14">
            <Image
              src="/images/temple-sunrise.jpg"
              alt="Carved sandstone temple at sunrise"
              fill
              loading="lazy"
              sizes="(min-width: 1280px) 1280px, 100vw"
              className="object-cover object-right opacity-38"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-forest via-forest/92 to-forest/35"
            />

            <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <h2 className="font-display text-3xl font-semibold sm:text-5xl">
                  Ready to gift a ceremony?
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-chalk/85 sm:text-base">
                  Browse available Vedic poojas or ask our coordinator for help
                  choosing the right muhurat for your family.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/book-pooja"
                  className="sacred-focus group inline-flex h-12 items-center gap-2 rounded-full bg-saffron px-7 text-sm font-semibold text-white shadow-[var(--shadow-pill)] transition-colors hover:bg-saffron-deep"
                >
                  <span>Browse Poojas</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/consult-panditji"
                  className="sacred-focus inline-flex h-12 items-center rounded-full border border-gold-light/60 bg-white/8 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/16"
                >
                  Consult a Panditji
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
