"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Phone,
  Search,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { EASE_EDITORIAL } from "@/components/ui/motion";
import { CONTACT_INFO } from "@/data/contact";

function SignalRings({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 600"
      fill="none"
      className={className}
    >
      <circle cx="300" cy="300" r="280" stroke="#E5BE73" strokeWidth="0.9" strokeDasharray="3 12" opacity="0.4" />
      <circle cx="300" cy="300" r="210" stroke="#E5BE73" strokeWidth="0.9" opacity="0.3" />
      <circle cx="300" cy="300" r="140" stroke="#E65D20" strokeWidth="0.9" opacity="0.3" />
    </svg>
  );
}

/**
 * Tactile floating contact card with subtle pointer-reactive gold shimmer
 * and one-click copy feedback.
 */
function ContactChannelCard({
  icon: Icon,
  label,
  value,
  href,
  actionLabel,
  accentClass,
  delay = 0,
}) {
  const cardRef = useRef(null);
  const [copied, setCopied] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const sheenLeft = useSpring(useTransform(mouseX, [0, 1], ["0%", "100%"]), {
    stiffness: 200,
    damping: 26,
  });
  const sheenTop = useSpring(useTransform(mouseY, [0, 1], ["0%", "100%"]), {
    stiffness: 200,
    damping: 26,
  });

  const handleMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMove}
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.62, delay, ease: EASE_EDITORIAL }}
      whileHover={{ y: -5 }}
      className="group relative overflow-hidden rounded-[26px] border border-gold/30 bg-ivory p-7 shadow-[0_24px_56px_-22px_rgba(18,50,41,0.22)] transition-colors duration-300 hover:border-saffron sm:p-9"
    >
      {/* Subtle warm pointer-following glow */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          left: sheenLeft,
          top: sheenTop,
          background:
            "radial-gradient(circle, rgba(230,93,32,0.12) 0%, rgba(229,190,115,0.08) 45%, transparent 72%)",
        }}
      />

      <div className="relative z-10 flex h-full flex-col justify-between gap-7">
        <div className="flex items-start justify-between">
          <span
            className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-108 ${accentClass}`}
          >
            <Icon className="h-6 w-6" strokeWidth={1.8} />
          </span>

          <a
            href={href}
            aria-label={actionLabel}
            className="sacred-focus flex h-10 w-10 items-center justify-center rounded-full border border-gold/45 text-charcoal transition-colors duration-250 group-hover:border-saffron group-hover:bg-saffron group-hover:text-white"
          >
            <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
          </a>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-widest text-ink-muted uppercase">
            {label}
          </p>
          <a
            href={href}
            className="tabular-nums mt-2 block break-all font-sans text-xl font-bold tracking-[-0.015em] text-charcoal transition-colors hover:text-saffron sm:text-[1.45rem]"
          >
            {value}
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-gold/20 pt-5">
          <a
            href={href}
            className="sacred-focus inline-flex h-10 items-center gap-2 rounded-full bg-saffron px-5 text-xs font-semibold text-white shadow-[var(--shadow-pill)] transition-colors hover:bg-saffron-deep"
          >
            <span>{actionLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
          </a>

          <motion.button
            type="button"
            onClick={handleCopy}
            whileTap={{ scale: 0.96 }}
            className="sacred-focus inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-gold/45 bg-cream/70 px-4 text-xs font-semibold text-charcoal transition-colors hover:border-forest hover:bg-forest hover:text-white"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" strokeWidth={1.9} />
                <span>Copy</span>
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}

export function ContactExperience() {
  return (
    <main className="flex-1 overflow-x-clip bg-cream">
      {/* 1. DEEP FOREST GREEN SIGNAL STAGE (NO FORM — EMAIL & MOBILE ONLY) */}
      <section
        aria-label="Contact PoojaDekho"
        className="relative overflow-hidden bg-forest pt-14 pb-32 text-center text-white sm:pt-20 sm:pb-36"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-saffron/14 blur-[120px]"
        />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 84, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 opacity-40"
        >
          <SignalRings className="h-full w-full" />
        </motion.div>

        <Container className="relative z-10 max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
            className="inline-flex items-center gap-2 rounded-full border border-gold-light/40 bg-white/8 px-4 py-1.5 text-xs font-medium text-gold-light"
          >
            <motion.span
              animate={{ scale: [1, 1.35, 1], opacity: [0.65, 1, 0.65] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              className="h-1.5 w-1.5 rounded-full bg-saffron"
            />
            <span>Direct Support</span>
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.68, delay: 0.1, ease: EASE_EDITORIAL }}
            className="mt-5 font-display text-5xl leading-[1.04] font-semibold tracking-[-0.02em] text-white sm:text-6xl lg:text-[4.2rem]"
          >
            Reach PoojaDekho <span className="text-gold-light">Directly.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.22, ease: EASE_EDITORIAL }}
            className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-chalk/82 sm:text-base"
          >
            Call or email our team directly for support with PoojaDekho bookings
            and inquiries.
          </motion.p>
        </Container>

        {/* Smooth wave */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 52"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 -bottom-px block h-10 w-full sm:h-12"
        >
          <path
            d="M0 52C320 6 580 0 840 24C1080 44 1280 28 1440 0V52H0Z"
            fill="#FBF4E6"
          />
        </svg>
      </section>

      {/* 2. FLOATING SPLIT EMAIL & MOBILE CARDS OVERLAPPING THE WAVE */}
      <section className="relative z-20 -mt-22 pb-16 sm:-mt-26 sm:pb-20">
        <Container className="max-w-4xl space-y-6">
          <div className="grid gap-5 md:grid-cols-2">
            <ContactChannelCard
              icon={Mail}
              label="Email"
              value={CONTACT_INFO.email}
              href={`mailto:${CONTACT_INFO.email}`}
              actionLabel="Send email"
              accentClass="bg-saffron-soft text-saffron"
              delay={0.18}
            />
            <ContactChannelCard
              icon={Phone}
              label="Mobile Number"
              value={CONTACT_INFO.mobileDisplay}
              href={CONTACT_INFO.mobileHref}
              actionLabel="Call now"
              accentClass="bg-sandstone text-forest"
              delay={0.28}
            />
          </div>

          {/* Clean utility links strip (zero form) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE_EDITORIAL }}
            className="grid gap-4 sm:grid-cols-2"
          >
            <Link
              href="/consult-panditji"
              className="sacred-focus group flex items-center justify-between gap-4 rounded-[22px] border border-gold/25 bg-sandstone/75 px-6 py-5 transition-colors hover:border-saffron hover:bg-ivory"
            >
              <div>
                <p className="font-display text-2xl font-semibold text-charcoal">
                  Consult a Panditji
                </p>
                <p className="mt-0.5 text-xs text-ink-muted">
                  Request guidance on muhurat, vidhi, or custom ceremonies
                </p>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest text-white transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>

            <Link
              href="/track-booking"
              className="sacred-focus group flex items-center justify-between gap-4 rounded-[22px] border border-gold/25 bg-sandstone/75 px-6 py-5 transition-colors hover:border-saffron hover:bg-ivory"
            >
              <div>
                <p className="font-display text-2xl font-semibold text-charcoal">
                  Track Booking Status
                </p>
                <p className="mt-0.5 text-xs text-ink-muted">
                  Check progress anytime using your emailed booking ID
                </p>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-saffron text-white transition-transform group-hover:translate-x-0.5">
                <Search className="h-4 w-4" />
              </span>
            </Link>
          </motion.div>
        </Container>
      </section>
    </main>
  );
}
