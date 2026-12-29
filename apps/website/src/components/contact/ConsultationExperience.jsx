"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Calendar,
  Check,
  Compass,
  Flame,
  Gift,
  Mail,
  Phone,
  PhoneCall,
  Plus,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { EASE_EDITORIAL, LotusOrnament } from "@/components/ui/motion";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { CONTACT_INFO } from "@/data/contact";

const TOPICS = [
  {
    value: "Pandit Consultation",
    label: "Pandit Consultation",
    shortDesc: "Speak on vidhi, sequence, and home traditions.",
    icon: PhoneCall,
    summary:
      "Discuss ceremony procedures, family customs, duration, and whether a single pandit or group recitation suits your occasion.",
    checklist: [
      "Your city and whether the ceremony is at home or a venue",
      "Any regional tradition or preferred language",
      "Approximate date window that works for your family",
    ],
  },
  {
    value: "Muhurat Guidance",
    label: "Muhurat Guidance",
    shortDesc: "Find an auspicious date and time window.",
    icon: Compass,
    summary:
      "Ask for suitable Panchang dates and time windows for Griha Pravesh, naming ceremonies, marriages, or new office openings.",
    checklist: [
      "Type of ceremony or milestone you are planning",
      "City where the ceremony will take place",
      "Optional birth nakshatra or rashi if you want it considered",
    ],
  },
  {
    value: "Pooja Inquiry",
    label: "Pooja Inquiry",
    shortDesc: "Confirm pricing, duration, and arrangements.",
    icon: Flame,
    summary:
      "Clarify inclusions, setup requirements, and preparation steps before booking a listed pooja online.",
    checklist: [
      "Name of the pooja you are considering",
      "Expected number of family members attending",
      "Questions about samagri preparation at home",
    ],
  },
  {
    value: "Gift a Pooja",
    label: "Gift a Pooja",
    shortDesc: "Arrange a ceremony for parents or elders.",
    icon: Gift,
    summary:
      "Coordinate a ceremony in the name of parents, relatives, or friends even when you live in another city.",
    checklist: [
      "Recipient city and preferred occasion",
      "Name for the sankalp if you want to share it",
      "How you prefer status updates to be shared",
    ],
  },
  {
    value: "Custom Anushthan",
    label: "Custom Anushthan",
    shortDesc: "Plan multi-day jaap, havan, or special rituals.",
    icon: Sparkles,
    summary:
      "Plan multi-day chants, Graha Shanti, or family anushthans requiring tailored pandit coordination and schedule planning.",
    checklist: [
      "Preferred start month or festival window",
      "Duration in days and desired recitation count",
      "Home or temple venue details",
    ],
  },
];

const JOURNEY_STEPS = [
  {
    step: "01",
    title: "Share your occasion",
    desc: "Pick a topic and submit your city, ceremony type, and preferred callback details.",
  },
  {
    step: "02",
    title: "Coordinator confirms time",
    desc: "Our team reviews your note and arranges a phone call at a convenient hour.",
  },
  {
    step: "03",
    title: "Receive clear guidance",
    desc: "Speak directly with a pandit about muhurat, vidhi, and next booking steps.",
  },
];

const FAQS = [
  {
    q: "Do I need an account to request a consultation?",
    a: "No. Submit the consultation form directly with your name, mobile number, and email address without signing in.",
  },
  {
    q: "What details help select a muhurat faster?",
    a: "Sharing your city, the type of ceremony, and a preferred week or month helps narrow down accurate Panchang timings right away.",
  },
  {
    q: "Can I consult for a ceremony in my parents' city?",
    a: "Yes. Mention the city where the ceremony will take place so our coordinator aligns the right pandit and local sunrise timings.",
  },
  {
    q: "How is a consultation different from booking a pooja?",
    a: "Use consultation when you need advice on dates, vidhi, or custom rituals first. If you already know the ceremony, you can book directly on the Book Pooja page.",
  },
];

/**
 * Pure static-coordinate geometric mandala SVG (zero floating-point SSR/CSR drift).
 */
function AstrolabeRings({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 600"
      fill="none"
      className={className}
    >
      <circle cx="300" cy="300" r="286" stroke="#E5BE73" strokeWidth="0.9" strokeDasharray="4 10" />
      <circle cx="300" cy="300" r="244" stroke="#E5BE73" strokeWidth="1" opacity="0.7" />
      <circle cx="300" cy="300" r="196" stroke="#E5BE73" strokeWidth="0.8" strokeDasharray="2 8" opacity="0.55" />
      <circle cx="300" cy="300" r="144" stroke="#E5BE73" strokeWidth="0.9" opacity="0.45" />
      <ellipse cx="300" cy="300" rx="244" ry="88" stroke="#E5BE73" strokeWidth="0.7" opacity="0.4" />
      <ellipse
        cx="300"
        cy="300"
        rx="244"
        ry="88"
        stroke="#E5BE73"
        strokeWidth="0.7"
        opacity="0.4"
        transform="rotate(60 300 300)"
      />
      <ellipse
        cx="300"
        cy="300"
        rx="244"
        ry="88"
        stroke="#E5BE73"
        strokeWidth="0.7"
        opacity="0.4"
        transform="rotate(120 300 300)"
      />
      <circle cx="300" cy="56" r="4" fill="#E5BE73" opacity="0.85" />
      <circle cx="544" cy="300" r="3.5" fill="#E65D20" opacity="0.85" />
      <circle cx="300" cy="544" r="4" fill="#E5BE73" opacity="0.85" />
      <circle cx="56" cy="300" r="3.5" fill="#E5BE73" opacity="0.7" />
    </svg>
  );
}

export function ConsultationExperience() {
  const [activeTopicValue, setActiveTopicValue] = useState(TOPICS[0].value);
  const [openFaq, setOpenFaq] = useState(0);

  const heroRef = useRef(null);
  const timelineRef = useRef(null);
  const formRef = useRef(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroImageY = useTransform(heroScroll, [0, 1], [0, 56]);
  const floatingCardY = useTransform(heroScroll, [0, 1], [0, -34]);
  const ringScale = useTransform(heroScroll, [0, 1], [1, 1.1]);

  const { scrollYProgress: timelineScroll } = useScroll({
    target: timelineRef,
    offset: ["start 85%", "end 55%"],
  });
  const lineScale = useTransform(timelineScroll, [0, 1], [0, 1]);

  const activeTopic =
    TOPICS.find((item) => item.value === activeTopicValue) || TOPICS[0];

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="flex-1 overflow-x-clip bg-cream">
      {/* 1. IMMERSIVE DEEP FOREST GREEN SANCTUARY HERO */}
      <section
        ref={heroRef}
        aria-label="Consult a Panditji hero"
        className="relative overflow-hidden bg-forest text-white"
      >
        {/* Soft ambient radial warmth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 h-[520px] w-[520px] rounded-full bg-saffron/16 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-[420px] w-[420px] rounded-full bg-gold/14 blur-[100px]"
        />

        {/* Slowly rotating concentric astrolabe mandala rings */}
        <motion.div
          style={{ scale: ringScale }}
          animate={{ rotate: 360 }}
          transition={{ duration: 96, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute top-1/2 right-[-120px] h-[540px] w-[540px] -translate-y-1/2 opacity-30 sm:right-[-40px] lg:right-[3%] lg:h-[640px] lg:w-[640px]"
        >
          <AstrolabeRings className="h-full w-full" />
        </motion.div>

        <Container className="relative z-10 grid items-center gap-10 pt-14 pb-20 sm:pt-18 sm:pb-24 lg:grid-cols-12 lg:gap-12 lg:pt-20 lg:pb-28">
          {/* Left expressive editorial copy */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
              className="inline-flex items-center gap-2 rounded-full border border-gold-light/40 bg-white/8 px-4 py-1.5 text-xs font-medium text-gold-light backdrop-blur-xs"
            >
              <motion.span
                animate={{ scale: [1, 1.35, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                className="h-1.5 w-1.5 rounded-full bg-saffron"
              />
              <span>|| Guruve Namah ||</span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.1, ease: EASE_EDITORIAL }}
              className="mt-5 font-display text-5xl leading-[1.03] font-semibold tracking-[-0.02em] text-white sm:text-6xl lg:text-[4.25rem]"
            >
              Speak With an
              <br />
              Experienced{" "}
              <span className="text-gold-light">Panditji.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EASE_EDITORIAL }}
              className="mt-5 max-w-[46ch] text-[15.5px] leading-relaxed text-chalk/82 sm:text-lg"
            >
              Request personal guidance on auspicious muhurat, ceremony vidhi,
              family customs, or multi-day anushthans before you book.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.36, ease: EASE_EDITORIAL }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <motion.button
                type="button"
                onClick={scrollToForm}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="sacred-focus group inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-saffron px-7 text-sm font-semibold text-white shadow-[var(--shadow-pill)] transition-colors hover:bg-saffron-deep"
              >
                <span>Request Callback</span>
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  strokeWidth={2}
                />
              </motion.button>

              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/panchang"
                  className="sacred-focus inline-flex h-12 items-center gap-2 rounded-full border border-gold-light/55 bg-white/6 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/14"
                >
                  <Calendar className="h-4 w-4 text-gold-light" strokeWidth={1.8} />
                  <span>Check Panchang</span>
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Right layered parallax visual composition */}
          <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <motion.div
              style={{ y: heroImageY }}
              initial={{ opacity: 0, clipPath: "inset(12% 0% 0% 0% round 28px)", scale: 1.04 }}
              animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 28px)", scale: 1 }}
              transition={{ duration: 0.95, delay: 0.16, ease: EASE_EDITORIAL }}
              className="relative aspect-[4/3] overflow-hidden rounded-[28px] border border-gold-light/35 shadow-[0_30px_70px_-24px_rgba(0,0,0,0.55)]"
            >
              <Image
                src="/images/puja-thali.jpg"
                alt="Brass puja thali prepared with marigolds, hibiscus, and a lit diya"
                fill
                priority
                sizes="(min-width: 1024px) 42vw, 90vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-forest-deep/55 via-transparent to-transparent"
              />
            </motion.div>

            {/* Floating companion diya card with counter-parallax */}
            <motion.div
              style={{ y: floatingCardY }}
              initial={{ opacity: 0, x: -24, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease: EASE_EDITORIAL }}
              className="mt-4 flex items-center gap-3.5 rounded-[20px] border border-gold/40 bg-ivory/96 p-3.5 text-charcoal shadow-[0_24px_48px_-16px_rgba(0,0,0,0.38)] backdrop-blur-sm sm:absolute sm:-bottom-7 sm:-left-8 sm:mt-0 sm:max-w-[270px]"
            >
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-sandstone">
                <Image
                  src="/images/sacred-diya.jpg"
                  alt="Lit brass diya lamp"
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-wide text-saffron uppercase">
                  Direct guidance
                </p>
                <p className="font-display text-lg leading-snug font-semibold text-charcoal">
                  Muhurat, vidhi &amp; sankalp clarity
                </p>
              </div>
            </motion.div>
          </div>
        </Container>

        {/* Smooth wave transition into warm cream */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 52"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 -bottom-px block h-9 w-full sm:h-12"
        >
          <path
            d="M0 52C320 6 580 0 840 24C1080 44 1280 28 1440 0V52H0Z"
            fill="#FBF4E6"
          />
        </svg>
      </section>

      {/* 2. INTERACTIVE ANIMATED CONSULTATION TOPIC SELECTOR */}
      <section className="py-14 sm:py-18">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
            className="text-center"
          >
            <h2 className="font-display text-4xl font-semibold text-charcoal sm:text-5xl">
              Choose What You Need Guidance On
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-ink-muted sm:text-base">
              Select a topic to preview what to keep ready and pre-fill your
              consultation request below.
            </p>
            <div className="mx-auto mt-4 flex justify-center">
              <LotusOrnament className="w-36" />
            </div>
          </motion.div>

          {/* 5 Interactive Topic Cards */}
          <div className="mt-9 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
            {TOPICS.map((topic, idx) => {
              const Icon = topic.icon;
              const isActive = topic.value === activeTopicValue;
              return (
                <motion.button
                  key={topic.value}
                  type="button"
                  onClick={() => setActiveTopicValue(topic.value)}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.48,
                    delay: idx * 0.06,
                    ease: EASE_EDITORIAL,
                  }}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  className={`sacred-focus relative flex h-full cursor-pointer flex-col items-start overflow-hidden rounded-[20px] border p-5 text-left transition-colors ${
                    isActive
                      ? "border-forest bg-forest text-white shadow-[0_18px_36px_-16px_rgba(18,50,41,0.45)]"
                      : "border-gold/28 bg-ivory text-charcoal shadow-[var(--shadow-card)] hover:border-saffron"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="consult-topic-active-ring"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="pointer-events-none absolute inset-0 rounded-[20px] border-2 border-gold-light/70"
                    />
                  )}

                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl transition-colors ${
                      isActive
                        ? "bg-white/14 text-gold-light"
                        : "bg-saffron-soft text-saffron"
                    }`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>

                  <span className="mt-4 font-display text-xl leading-snug font-semibold">
                    {topic.label}
                  </span>
                  <span
                    className={`mt-1 text-xs leading-relaxed ${
                      isActive ? "text-chalk/80" : "text-ink-muted"
                    }`}
                  >
                    {topic.shortDesc}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Animated Dynamic Topic Brief Panel */}
          <div className="mt-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTopic.value}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
                className="grid items-center gap-6 rounded-[24px] border border-gold/30 bg-sandstone/75 p-6 sm:p-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-6">
                  <p className="text-[11px] font-semibold tracking-wide text-saffron uppercase">
                    Selected topic
                  </p>
                  <h3 className="mt-1 font-display text-3xl font-semibold text-charcoal">
                    {activeTopic.label}
                  </h3>
                  <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-ink">
                    {activeTopic.summary}
                  </p>
                  <motion.button
                    type="button"
                    onClick={scrollToForm}
                    whileHover={{ x: 2 }}
                    className="sacred-focus group mt-5 inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-saffron px-5 text-xs font-semibold text-white shadow-[var(--shadow-pill)] hover:bg-saffron-deep"
                  >
                    <span>Continue with this topic</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </motion.button>
                </div>

                <div className="rounded-[20px] border border-gold/25 bg-ivory p-5 lg:col-span-6">
                  <p className="text-xs font-semibold text-charcoal">
                    Helpful details to share
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {activeTopic.checklist.map((point, idx) => (
                      <motion.li
                        key={point}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: 0.08 + idx * 0.07,
                          duration: 0.3,
                          ease: EASE_EDITORIAL,
                        }}
                        className="flex items-start gap-2.5 text-sm text-ink"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sacred-green-bg text-forest">
                          <Check className="h-3 w-3" strokeWidth={2.5} />
                        </span>
                        <span>{point}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Container>
      </section>

      {/* 3. SCROLL-LINKED ANIMATED 3-STEP TIMELINE */}
      <section ref={timelineRef} className="bg-ivory/75 py-14 sm:py-16">
        <Container>
          <div className="mb-10 text-center">
            <h2 className="font-display text-3xl font-semibold text-charcoal sm:text-4xl">
              How Your Consultation Works
            </h2>
          </div>

          <div className="relative grid gap-6 md:grid-cols-3 md:gap-8">
            {/* Animated drawing golden track behind the desktop steps */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-7 right-[16%] left-[16%] hidden h-0.5 bg-rule md:block"
            >
              <motion.div
                style={{ scaleX: lineScale }}
                className="h-full origin-left bg-gradient-to-r from-forest via-gold to-saffron"
              />
            </div>

            {JOURNEY_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.52,
                  delay: idx * 0.12,
                  ease: EASE_EDITORIAL,
                }}
                className="relative flex flex-col items-center text-center"
              >
                <motion.span
                  whileHover={{ scale: 1.08 }}
                  className="tabular-nums relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold bg-cream font-sans text-base font-bold text-charcoal shadow-[var(--shadow-card)]"
                >
                  {item.step}
                </motion.span>
                <h3 className="mt-4 font-display text-2xl font-semibold text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-1.5 max-w-[30ch] text-sm leading-relaxed text-ink-muted">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. SPLIT CONSULTATION FORM STUDIO */}
      <section ref={formRef} className="scroll-mt-24 py-14 sm:py-18">
        <Container className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Sticky Forest-Green Sacred Guidance Pass */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
            className="relative overflow-hidden rounded-[26px] bg-forest p-7 text-white shadow-[var(--shadow-card)] lg:sticky lg:top-28 lg:col-span-5 sm:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -bottom-20 h-56 w-56 rounded-full bg-gold/14 blur-3xl"
            />

            <div className="relative z-10">
              <div className="flex items-center gap-2 text-xs font-medium text-gold-light">
                <motion.span
                  animate={{ scale: [1, 1.4, 1], opacity: [0.65, 1, 0.65] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                  className="h-2 w-2 rounded-full bg-saffron"
                />
                <span>Active consultation brief</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTopic.value}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                  className="mt-4"
                >
                  <h2 className="font-display text-3xl font-semibold text-white">
                    {activeTopic.label}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-chalk/80">
                    {activeTopic.summary}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="my-6 h-px bg-gold-light/25" />

              <p className="text-xs font-semibold tracking-wide text-gold-light uppercase">
                Quick direct contact
              </p>
              <div className="mt-3 space-y-2.5 text-sm">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-center gap-2.5 text-chalk/90 transition-colors hover:text-gold-light"
                >
                  <Mail className="h-4 w-4 text-gold-light" strokeWidth={1.8} />
                  <span className="break-all">{CONTACT_INFO.email}</span>
                </a>
                <a
                  href={CONTACT_INFO.mobileHref}
                  className="tabular-nums flex items-center gap-2.5 text-chalk/90 transition-colors hover:text-gold-light"
                >
                  <Phone className="h-4 w-4 text-gold-light" strokeWidth={1.8} />
                  <span>{CONTACT_INFO.mobileDisplay}</span>
                </a>
              </div>
            </div>
          </motion.aside>

          {/* Animated Consultation Request Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE_EDITORIAL }}
            className="lg:col-span-7"
          >
            <EnquiryForm
              selectedQueryType={activeTopicValue}
              onQueryTypeChange={setActiveTopicValue}
              queryOptions={TOPICS.map((t) => t.value)}
              submitLabel="Submit consultation request"
            />
          </motion.div>
        </Container>
      </section>

      {/* 5. ANIMATED FAQ ACCORDION */}
      <section className="pb-18 sm:pb-22">
        <Container className="max-w-3xl">
          <div className="mb-8 text-center">
            <h2 className="font-display text-3xl font-semibold text-charcoal sm:text-4xl">
              Common Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-[20px] border border-gold/28 bg-ivory shadow-[var(--shadow-card)]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="sacred-focus flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left"
                  >
                    <span className="font-display text-xl font-semibold text-charcoal">
                      {item.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? "border-saffron bg-saffron text-white"
                          : "border-gold/45 text-charcoal"
                      }`}
                    >
                      <Plus className="h-4 w-4" strokeWidth={2} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-gold/20 px-6 pt-3.5 pb-5 text-sm leading-relaxed text-ink-muted">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Container>
      </section>
    </main>
  );
}
