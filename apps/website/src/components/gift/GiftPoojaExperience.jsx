"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Calendar,
  Check,
  Copy,
  Gift,
  Heart,
  Sparkles,
  Sun,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { EASE_EDITORIAL, LotusOrnament } from "@/components/ui/motion";
import { SacredEmblem } from "@/components/ui/BrandMark";

const OCCASIONS = [
  {
    id: "parents",
    label: "Parents & Elders",
    icon: Heart,
    sanskrit: "आयुष्मान भव",
    translation: "May you be blessed with longevity and peace",
    suggested: "Satyanarayan Katha or Rudrabhishek",
    image: "/images/puja-thali.jpg",
    alt: "Brass puja thali arranged with marigolds, hibiscus, and a lit diya",
    defaultNote:
      "Booked a sacred ceremony in your name for good health, serenity, and continued blessings.",
    desc: "Arrange a ceremony at your parents' home from any city and receive status updates by email.",
  },
  {
    id: "housewarming",
    label: "Housewarming",
    icon: Sun,
    sanskrit: "शुभं भवतु",
    translation: "May this new home be filled with auspiciousness",
    suggested: "Griha Pravesh & Vastu Shanti",
    image: "/images/havan-ritual.jpg",
    alt: "Copper havan kund with lit fire and sacred kalash",
    defaultNote:
      "Wishing warmth, peace, and steady prosperity as you step into your new home.",
    desc: "Welcome loved ones into a new home or office with a traditional Griha Pravesh havan.",
  },
  {
    id: "festivals",
    label: "Festivals",
    icon: Sparkles,
    sanskrit: "तमसो मा ज्योतिर्गमय",
    translation: "From darkness, lead us toward light",
    suggested: "Lakshmi Ganesh Pooja or Navagraha Shanti",
    image: "/images/sacred-diya.jpg",
    alt: "Glowing brass diya lamp surrounded by marigold petals",
    defaultNote:
      "Sending festive light and prayers for joy and harmony across your household.",
    desc: "Celebrate Diwali, Navratri, or sacred Purnima days with a dedicated family sankalp.",
  },
  {
    id: "milestones",
    label: "Milestones",
    icon: Calendar,
    sanskrit: "सदा कल्याणमस्तु",
    translation: "May every new chapter bring lasting wellbeing",
    suggested: "Ayushya Havan or Ganesh Pooja",
    image: "/images/ganga-aarti.jpg",
    alt: "Sacred evening lamps glowing along temple ghats",
    defaultNote:
      "Marking this special milestone with prayers for strength, clarity, and gratitude.",
    desc: "Honor anniversaries, new ventures, or birthdays with a meaningful Vedic offering.",
  },
];

const CARD_THEMES = {
  forest: {
    id: "forest",
    label: "Forest & Gold",
    shell:
      "border-gold-light/45 bg-gradient-to-br from-[#163f33] via-[#123229] to-[#0b221b] text-white",
    tag: "bg-white/10 text-gold-light border-gold-light/30",
    muted: "text-chalk/75",
    accent: "text-gold-light",
    divider: "bg-gold-light/30",
  },
  ivory: {
    id: "ivory",
    label: "Ivory & Saffron",
    shell:
      "border-gold/45 bg-gradient-to-br from-[#fffdf8] via-[#fbf4e6] to-[#f2e2c4] text-charcoal",
    tag: "bg-saffron-soft text-saffron border-saffron/25",
    muted: "text-ink-muted",
    accent: "text-saffron",
    divider: "bg-gold/35",
  },
};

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
    title: "Share ID & blessing note",
    desc: "Forward the emailed booking ID along with your personalized invitation note below.",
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
      <circle cx="300" cy="300" r="240" stroke="#C69A52" strokeWidth="0.8" strokeDasharray="4 12" opacity="0.35" />
      <circle cx="300" cy="300" r="170" stroke="#E65D20" strokeWidth="0.8" opacity="0.22" />
    </svg>
  );
}

/**
 * Interactive 3D perspective-tilting Sacred Gift Card with live metallic shimmer.
 */
function InteractiveGiftCard({
  occasion,
  themeKey,
  recipient,
  sender,
  note,
  compact = false,
}) {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [9, -9]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-11, 11]), {
    stiffness: 220,
    damping: 22,
  });
  const sheenX = useSpring(useTransform(mouseX, [-0.5, 0.5], ["10%", "90%"]), {
    stiffness: 180,
    damping: 26,
  });
  const sheenY = useSpring(useTransform(mouseY, [-0.5, 0.5], ["10%", "90%"]), {
    stiffness: 180,
    damping: 26,
  });

  const handleMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const theme = CARD_THEMES[themeKey] || CARD_THEMES.forest;

  return (
    <div style={{ perspective: 1200 }} className="w-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={`relative overflow-hidden rounded-[28px] border shadow-[0_32px_70px_-24px_rgba(18,50,41,0.42)] transition-colors duration-300 ${theme.shell} ${
          compact ? "p-6" : "p-6 sm:p-8"
        }`}
      >
        {/* Dynamic pointer-reactive metallic sheen */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1/2 opacity-22 mix-blend-screen"
          style={{
            background:
              "radial-gradient(circle at center, rgba(229,190,115,0.65) 0%, transparent 55%)",
            left: sheenX,
            top: sheenY,
            translateX: "-50%",
            translateY: "-50%",
          }}
        />

        {/* Top row */}
        <div className="relative z-10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-full border ${theme.tag}`}
            >
              <SacredEmblem className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-lg leading-none font-semibold">
                PoojaDekho
              </p>
              <p className={`mt-0.5 text-[10px] tracking-widest uppercase ${theme.muted}`}>
                Sacred Gift Note
              </p>
            </div>
          </div>

          <span
            className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${theme.tag}`}
          >
            {occasion.label}
          </span>
        </div>

        {/* Artwork slice */}
        <div className="relative z-10 mt-5 aspect-[16/7] overflow-hidden rounded-[18px] border border-gold/30">
          <AnimatePresence mode="wait">
            <motion.div
              key={occasion.id}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
              className="relative h-full w-full"
            >
              <Image
                src={occasion.image}
                alt={occasion.alt}
                fill
                sizes="(min-width: 1024px) 44vw, 90vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
          />
          <AnimatePresence mode="wait">
            <motion.p
              key={`${occasion.id}-shloka`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35 }}
              className="font-devanagari absolute bottom-3 left-4 text-lg font-medium text-white sm:text-xl"
            >
              {occasion.sanskrit}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Live personalized message */}
        <div className="relative z-10 mt-5">
          <p className={`text-[11px] font-semibold tracking-wide uppercase ${theme.accent}`}>
            For {recipient.trim() || "Someone Special"}
          </p>
          <p className={`mt-2 min-h-[54px] text-sm leading-relaxed ${theme.muted}`}>
            &ldquo;{note.trim() || occasion.defaultNote}&rdquo;
          </p>

          <div className={`my-4 h-px ${theme.divider}`} />

          <div className="flex flex-wrap items-end justify-between gap-2 text-xs">
            <div>
              <span className={`block text-[10px] uppercase tracking-wider ${theme.muted}`}>
                Suggested ritual
              </span>
              <span className="font-display text-lg font-semibold">
                {occasion.suggested}
              </span>
            </div>
            <div className="text-right">
              <span className={`block text-[10px] uppercase tracking-wider ${theme.muted}`}>
                With prayers from
              </span>
              <span className="font-semibold">
                {sender.trim() || "Your Family"}
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function GiftPoojaExperience() {
  const [occasionId, setOccasionId] = useState(OCCASIONS[0].id);
  const [themeKey, setThemeKey] = useState("forest");
  const [recipient, setRecipient] = useState("Maa & Papa");
  const [sender, setSender] = useState("Aarav & Family");
  const [note, setNote] = useState(OCCASIONS[0].defaultNote);
  const [copied, setCopied] = useState(false);

  const heroRef = useRef(null);
  const studioRef = useRef(null);
  const stepsRef = useRef(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgRotate = useTransform(heroScroll, [0, 1], [0, 42]);
  const cardFloatY = useTransform(heroScroll, [0, 1], [0, -28]);

  const { scrollYProgress: stepsScroll } = useScroll({
    target: stepsRef,
    offset: ["start 85%", "end 55%"],
  });
  const lineScale = useTransform(stepsScroll, [0, 1], [0, 1]);

  const activeOccasion =
    OCCASIONS.find((o) => o.id === occasionId) || OCCASIONS[0];

  const handleOccasionChange = (item) => {
    setOccasionId(item.id);
    setNote(item.defaultNote);
  };

  const handleCopyNote = async () => {
    const formatted = `${activeOccasion.sanskrit} — For ${
      recipient.trim() || "Someone Special"
    }\n\n"${note.trim() || activeOccasion.defaultNote}"\n\nSuggested ceremony: ${
      activeOccasion.suggested
    }\nWith prayers from ${sender.trim() || "Your Family"}\nvia PoojaDekho`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const scrollToStudio = () => {
    studioRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="flex-1 overflow-x-clip bg-cream">
      {/* 1. ASYMMETRIC KINETIC HERO WITH LIVE 3D TILTING GIFT CARD */}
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

        <Container className="relative z-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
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
              className="mt-5 font-display text-5xl leading-[1.03] font-semibold tracking-[-0.02em] text-charcoal sm:text-6xl lg:text-[4.3rem]"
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
              ones, even from another city. Compose a personal blessing note and
              share the emailed booking ID.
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
              <motion.button
                type="button"
                onClick={scrollToStudio}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="sacred-focus group inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-forest px-6 text-sm font-semibold text-white transition-colors hover:bg-forest-deep"
              >
                <span>Personalize Gift Note</span>
                <ArrowDown
                  className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
                  strokeWidth={2}
                />
              </motion.button>
            </motion.div>
          </div>

          {/* Right live 3D tilting sacred gift card */}
          <motion.div
            style={{ y: cardFloatY }}
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.2, ease: EASE_EDITORIAL }}
            className="mx-auto w-full max-w-lg lg:col-span-6 lg:max-w-none"
          >
            <InteractiveGiftCard
              occasion={activeOccasion}
              themeKey={themeKey}
              recipient={recipient}
              sender={sender}
              note={note}
              compact
            />
            <p className="mt-3 text-center text-xs text-ink-muted">
              Move your cursor over the card to preview the gold shimmer.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* 2. INTERACTIVE LIVE GIFT NOTE & SANKALP STUDIO */}
      <section ref={studioRef} className="scroll-mt-24 py-14 sm:py-18">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
            className="text-center"
          >
            <h2 className="font-display text-4xl font-semibold text-charcoal sm:text-5xl">
              Personalize Your Blessing Note
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-ink-muted sm:text-base">
              Pick an occasion, switch the card style, and copy your note to
              share with family alongside the booking ID.
            </p>
            <div className="mx-auto mt-4 flex justify-center">
              <LotusOrnament className="w-36" />
            </div>
          </motion.div>

          <div className="mt-10 grid items-center gap-8 rounded-[28px] border border-gold/28 bg-ivory p-6 shadow-[var(--shadow-card)] sm:p-9 lg:grid-cols-12 lg:gap-10">
            {/* Left controls */}
            <div className="space-y-5 lg:col-span-6">
              <div>
                <p className="mb-2 text-xs font-semibold text-charcoal">
                  1. Occasion
                </p>
                <div className="flex flex-wrap gap-2">
                  {OCCASIONS.map((item) => {
                    const active = item.id === occasionId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleOccasionChange(item)}
                        className={`relative min-h-[38px] cursor-pointer rounded-full px-4 text-xs font-semibold transition-colors ${
                          active
                            ? "text-white"
                            : "border border-rule bg-cream/65 text-ink-muted hover:border-gold hover:text-charcoal"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="gift-occasion-pill"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 30,
                            }}
                            className="absolute inset-0 rounded-full bg-forest"
                          />
                        )}
                        <span className="relative z-10">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold text-charcoal">
                  2. Card finish
                </p>
                <div className="inline-flex rounded-full border border-rule bg-sandstone/65 p-1 text-xs font-semibold">
                  {Object.values(CARD_THEMES).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setThemeKey(t.id)}
                      className={`relative min-h-[32px] cursor-pointer rounded-full px-4 ${
                        themeKey === t.id ? "text-white" : "text-ink-muted"
                      }`}
                    >
                      {themeKey === t.id && (
                        <motion.span
                          layoutId="gift-theme-pill"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 30,
                          }}
                          className="absolute inset-0 rounded-full bg-saffron"
                        />
                      )}
                      <span className="relative z-10">{t.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="gift-recipient"
                    className="mb-1.5 block text-xs font-semibold text-charcoal"
                  >
                    Recipient name
                  </label>
                  <input
                    id="gift-recipient"
                    type="text"
                    maxLength={40}
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    placeholder="Maa & Papa"
                    className="min-h-[44px] w-full rounded-xl border border-rule bg-cream/55 px-4 text-sm text-charcoal focus:border-saffron focus:bg-white focus:ring-2 focus:ring-saffron/15 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="gift-sender"
                    className="mb-1.5 block text-xs font-semibold text-charcoal"
                  >
                    From
                  </label>
                  <input
                    id="gift-sender"
                    type="text"
                    maxLength={40}
                    value={sender}
                    onChange={(e) => setSender(e.target.value)}
                    placeholder="Your family"
                    className="min-h-[44px] w-full rounded-xl border border-rule bg-cream/55 px-4 text-sm text-charcoal focus:border-saffron focus:bg-white focus:ring-2 focus:ring-saffron/15 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="gift-note"
                  className="mb-1.5 block text-xs font-semibold text-charcoal"
                >
                  Personal blessing note
                </label>
                <textarea
                  id="gift-note"
                  rows={3}
                  maxLength={180}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full rounded-2xl border border-rule bg-cream/55 px-4 py-3 text-sm text-charcoal focus:border-saffron focus:bg-white focus:ring-2 focus:ring-saffron/15 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <motion.button
                  type="button"
                  onClick={handleCopyNote}
                  whileHover={{ y: -1.5 }}
                  whileTap={{ scale: 0.97 }}
                  className="sacred-focus inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-forest px-6 text-xs font-semibold text-white transition-colors hover:bg-forest-deep"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-gold-light" strokeWidth={2.5} />
                      <span>Note Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" strokeWidth={1.9} />
                      <span>Copy Gift Note</span>
                    </>
                  )}
                </motion.button>

                <Link
                  href="/book-pooja"
                  className="sacred-focus group inline-flex h-11 items-center gap-2 rounded-full bg-saffron px-6 text-xs font-semibold text-white shadow-[var(--shadow-pill)] transition-colors hover:bg-saffron-deep"
                >
                  <span>Book This Ceremony</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            {/* Right synchronized preview */}
            <div className="lg:col-span-6">
              <InteractiveGiftCard
                occasion={activeOccasion}
                themeKey={themeKey}
                recipient={recipient}
                sender={sender}
                note={note}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* 3. DIAGONAL SLANTED FOREST-GREEN SHOWCASE */}
      <section className="py-6 sm:py-10">
        <Container>
          <div className="overflow-hidden rounded-[28px] bg-forest px-6 py-10 text-white shadow-[var(--shadow-card)] sm:px-10 sm:py-12">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl font-semibold sm:text-4xl">
                  Four Ways Families Gift a Pooja
                </h2>
                <p className="mt-1.5 max-w-lg text-sm text-chalk/80">
                  Meaningful ceremonies coordinated with clear email updates and
                  online checkout.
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
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    handleOccasionChange(item);
                    scrollToStudio();
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: EASE_EDITORIAL,
                  }}
                  className="slant-panel group relative h-64 cursor-pointer overflow-hidden rounded-2xl text-left md:-ml-3 md:rounded-none md:first:ml-0 md:h-72"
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
                </motion.button>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 4. SCROLL-LINKED GIFTING STEPS */}
      <section ref={stepsRef} className="py-14 sm:py-18">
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
                <span className="tabular-nums relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold bg-ivory font-sans text-base font-bold text-charcoal shadow-[var(--shadow-card)]">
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
      <section className="pb-16 sm:pb-20">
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
