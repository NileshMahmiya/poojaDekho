"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  Clock,
  Compass,
  Moon,
  Printer,
  Sparkles,
  Sun,
  Sunrise,
  Sunset,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { EASE_EDITORIAL, LotusOrnament } from "@/components/ui/motion";
import { LocationSearchInput } from "@/components/panchang/LocationSearchInput";
import {
  DEFAULT_LOCATION,
  getTodayIsoIST,
  panchangService,
} from "@/services/panchang.service";

const COPY = {
  en: {
    pill: "|| Shree Panchangam ||",
    heroTitleTop: "Daily Vedic",
    heroTitleAccent: "Panchang.",
    heroSubtitle:
      "Astronomical tithi, nakshatra, yoga, karana, muhurta windows, and choghadiya timings computed for your city.",
    print: "Print PDF Almanac",
    activeTithi: "Active Tithi",
    activeNakshatra: "Active Nakshatra",
    core: "Core Almanac",
    vara: "Vara",
    masa: "Masa",
    paksha: "Paksha",
    ritu: "Ritu",
    ayana: "Ayana",
    sunRashi: "Sun Rashi",
    moonRashi: "Moon Rashi",
    sunNakshatra: "Sun Nakshatra",
    celestial: "Sun & Moon Cycle",
    sunrise: "Sunrise",
    sunset: "Sunset",
    moonrise: "Moonrise",
    moonset: "Moonset",
    muhurta: "Muhurta & Daily Windows",
    muhurtaNote: "Auspicious gold windows vs. quiet caution periods",
    auspiciousTag: "Auspicious",
    cautionTag: "Caution",
    neutralTag: "Observance",
    abhijit: "Abhijit Muhurta",
    brahma: "Brahma Muhurta",
    rahu: "Rahu Kalam",
    yamaganda: "Yamaganda Kalam",
    gulika: "Gulika Kalam",
    tithi: "Tithi Transitions",
    nakshatra: "Nakshatra Transitions",
    yoga: "Yoga Transitions",
    karana: "Karana Transitions",
    choghadiya: "Choghadiya Periods",
    dayLabel: "Day",
    nightLabel: "Night",
    dayChogh: "Day Choghadiya",
    nightChogh: "Night Choghadiya",
    festivals: "Festivals & Observances",
    printFooter: "Generated via PoojaDekho • Timings in Indian Standard Time (IST)",
  },
  hi: {
    pill: "|| श्री पंचांगम् ||",
    heroTitleTop: "दैनिक वैदिक",
    heroTitleAccent: "पंचांग.",
    heroSubtitle:
      "आपके शहर एवं तिथि के अनुसार सटीक तिथि, नक्षत्र, योग, करण, मुहूर्त और चौघड़िया गणना।",
    print: "पीडीएफ प्रिंट करें",
    activeTithi: "प्रमुख तिथि",
    activeNakshatra: "प्रमुख नक्षत्र",
    core: "मूल पंचांग",
    vara: "वार",
    masa: "मास",
    paksha: "पक्ष",
    ritu: "ऋतु",
    ayana: "अयन",
    sunRashi: "सूर्य राशि",
    moonRashi: "चन्द्र राशि",
    sunNakshatra: "सूर्य नक्षत्र",
    celestial: "सूर्य एवं चन्द्र चक्र",
    sunrise: "सूर्योदय",
    sunset: "सूर्यास्त",
    moonrise: "चन्द्रोदय",
    moonset: "चन्द्रास्त",
    muhurta: "मुहूर्त एवं दैनिक काल",
    muhurtaNote: "शुभ स्वर्ण काल एवं सावधानी समय",
    auspiciousTag: "शुभ",
    cautionTag: "सावधानी",
    neutralTag: "सामान्य",
    abhijit: "अभिजित मुहूर्त",
    brahma: "ब्रह्म मुहूर्त",
    rahu: "राहुकाल",
    yamaganda: "यमगंड काल",
    gulika: "गुलिक काल",
    tithi: "तिथि विवरण",
    nakshatra: "नक्षत्र विवरण",
    yoga: "योग विवरण",
    karana: "करण विवरण",
    choghadiya: "चौघड़िया",
    dayLabel: "दिन",
    nightLabel: "रात्रि",
    dayChogh: "दिन का चौघड़िया",
    nightChogh: "रात्रि का चौघड़िया",
    festivals: "व्रत एवं त्यौहार",
    printFooter: "पूजादेखो द्वारा निर्मित • सभी समय भारतीय मानक समय (IST) में",
  },
};

const safeStr = (v) => {
  if (v === null || v === undefined || v === "") return "Not available";
  if (typeof v === "string" || typeof v === "number") return String(v);
  if (typeof v === "object" && v.name) return v.name;
  return "Not available";
};

function ObservatoryOrbits({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 680 680"
      fill="none"
      className={className}
    >
      <circle
        cx="340"
        cy="340"
        r="322"
        stroke="#E5BE73"
        strokeWidth="0.9"
        strokeDasharray="3 12"
        opacity="0.4"
      />
      <circle
        cx="340"
        cy="340"
        r="268"
        stroke="#E5BE73"
        strokeWidth="1"
        opacity="0.3"
      />
      <circle
        cx="340"
        cy="340"
        r="204"
        stroke="#E5BE73"
        strokeWidth="0.8"
        strokeDasharray="2 8"
        opacity="0.35"
      />
      <ellipse
        cx="340"
        cy="340"
        rx="268"
        ry="92"
        stroke="#E5BE73"
        strokeWidth="0.8"
        opacity="0.35"
        transform="rotate(-24 340 340)"
      />
      <ellipse
        cx="340"
        cy="340"
        rx="268"
        ry="92"
        stroke="#E65D20"
        strokeWidth="0.8"
        opacity="0.28"
        transform="rotate(34 340 340)"
      />
      <circle cx="340" cy="72" r="4.5" fill="#E5BE73" opacity="0.9" />
      <circle cx="608" cy="340" r="4" fill="#E65D20" opacity="0.85" />
      <circle cx="136" cy="340" r="3.5" fill="#E5BE73" opacity="0.7" />
    </svg>
  );
}

function SolarArcGraphic() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 118"
      fill="none"
      className="no-print mx-auto w-full max-w-sm"
    >
      <path
        d="M24 98 H336"
        stroke="#C69A52"
        strokeWidth="1"
        opacity="0.45"
      />
      <path
        d="M44 98 A136 108 0 0 1 316 98"
        stroke="#C69A52"
        strokeWidth="1.5"
        strokeDasharray="4 6"
        opacity="0.55"
      />
      <path
        d="M44 98 A136 108 0 0 1 206 16"
        stroke="#E65D20"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="206" cy="16" r="10" fill="#E65D20" opacity="0.18" />
      <circle cx="206" cy="16" r="5.5" fill="#E65D20" />
      <circle cx="44" cy="98" r="3.5" fill="#C69A52" />
      <circle cx="316" cy="98" r="3.5" fill="#123229" />
    </svg>
  );
}

function TransitionCard({ title, items }) {
  return (
    <div className="print-card print-compact rounded-[24px] border border-gold/28 bg-ivory p-5 shadow-[var(--shadow-card)] sm:p-6">
      <div className="flex items-center justify-between border-b border-gold/20 pb-3 print:pb-1.5">
        <h3 className="font-display text-2xl font-semibold text-charcoal print:text-base">
          {title}
        </h3>
        <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
      </div>
      <div className="mt-3.5 space-y-2.5 print:mt-1.5 print:space-y-1">
        {Array.isArray(items) && items.length > 0 ? (
          items.map((item, idx) => (
            <div
              key={`${title}-${idx}`}
              className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-sandstone/55 px-4 py-2.5 text-sm print:rounded-md print:bg-sandstone/35 print:py-1.5"
            >
              <span className="flex items-center gap-2 font-semibold text-charcoal">
                <span className="h-1.5 w-1.5 rounded-full bg-saffron" />
                <span>{safeStr(item.name)}</span>
              </span>
              <span className="tabular-nums font-sans text-xs font-medium text-ink-muted">
                {item.startTime || "Not available"} &ndash;{" "}
                {item.endTime || "Not available"}
              </span>
            </div>
          ))
        ) : (
          <p className="rounded-2xl bg-sandstone/40 px-4 py-3 text-sm text-ink-muted">
            Not available
          </p>
        )}
      </div>
    </div>
  );
}

export function FullPanchangClient() {
  const params = useSearchParams();

  const initialLocation =
    params.get("lat") && params.get("lng")
      ? {
          city: params.get("city") || DEFAULT_LOCATION.city,
          state: params.get("state") || "",
          country: "India",
          latitude: Number(params.get("lat")),
          longitude: Number(params.get("lng")),
        }
      : DEFAULT_LOCATION;

  const [date, setDate] = useState(params.get("date") || getTodayIsoIST());
  const [location, setLocation] = useState(initialLocation);
  const [lang, setLang] = useState(params.get("lang") === "hi" ? "hi" : "en");
  const [choghTab, setChoghTab] = useState("day");
  const [panchang, setPanchang] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const t = COPY[lang];

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    panchangService
      .getPanchang({ date, location, lang })
      .then((res) => {
        if (active) setPanchang(res?.panchang || null);
      })
      .catch(() => {
        if (active) {
          setError(
            "Could not load Panchang timings. Check that the API server is running."
          );
          setPanchang(null);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [date, location, lang]);

  const primaryTithi = panchang?.tithi?.[0] || null;
  const primaryNakshatra = panchang?.nakshatra?.[0] || null;

  const muhurtaRows = panchang
    ? [
        {
          label: t.abhijit,
          win: panchang.abhijitMuhurta,
          tone: "auspicious",
          tag: t.auspiciousTag,
          icon: Sparkles,
        },
        {
          label: t.brahma,
          win: panchang.brahmaMuhurta,
          tone: "auspicious",
          tag: t.auspiciousTag,
          icon: Sun,
        },
        {
          label: t.rahu,
          win: panchang.rahuKalam,
          tone: "caution",
          tag: t.cautionTag,
          icon: Clock,
        },
        {
          label: t.yamaganda,
          win: panchang.yamagandaKalam,
          tone: "caution",
          tag: t.cautionTag,
          icon: Clock,
        },
        {
          label: t.gulika,
          win: panchang.gulikaKalam,
          tone: "neutral",
          tag: t.neutralTag,
          icon: Compass,
        },
      ]
    : [];

  return (
    <main
      className={`flex-1 overflow-x-clip bg-cream ${
        lang === "hi" ? "font-devanagari" : ""
      }`}
    >
      {/* 1. CELESTIAL OBSERVATORY HERO (Screen Only) */}
      <section className="no-print relative overflow-hidden bg-forest pt-14 pb-28 text-center text-white sm:pt-18 sm:pb-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/2 h-[460px] w-[460px] -translate-x-1/2 rounded-full bg-saffron/12 blur-[120px]"
        />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 110, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute top-1/2 left-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 opacity-45"
        >
          <ObservatoryOrbits className="h-full w-full" />
        </motion.div>

        <Container className="relative z-10 max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
            className="inline-flex items-center gap-2 rounded-full border border-gold-light/40 bg-white/8 px-4 py-1.5 text-xs font-medium text-gold-light"
          >
            <motion.span
              animate={{ scale: [1, 1.35, 1], opacity: [0.65, 1, 0.65] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className="h-1.5 w-1.5 rounded-full bg-saffron"
            />
            <span>{t.pill}</span>
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE_EDITORIAL }}
            className="mt-5 font-display text-5xl leading-[1.03] font-semibold tracking-[-0.02em] text-white sm:text-6xl lg:text-[4.35rem]"
          >
            {t.heroTitleTop}{" "}
            <span className="text-gold-light">{t.heroTitleAccent}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: EASE_EDITORIAL }}
            className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-chalk/82 sm:text-base"
          >
            {t.heroSubtitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.34 }}
            className="tabular-nums mt-5 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-gold-light/25 bg-white/6 px-4 py-1 font-sans text-xs font-medium text-gold-light"
          >
            <span>{date}</span>
            <span>&middot;</span>
            <span>
              {location.city}
              {location.state ? `, ${location.state}` : ""}
            </span>
            <span>&middot;</span>
            <span>IST</span>
          </motion.p>
        </Container>

        <svg
          aria-hidden="true"
          viewBox="0 0 1440 52"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 -bottom-px block h-10 w-full sm:h-12"
        >
          <path
            d="M0 52C320 8 580 0 840 24C1080 44 1280 28 1440 0V52H0Z"
            fill="#FBF4E6"
          />
        </svg>
      </section>

      {/* 2. FLOATING CONTROL DOCK (Screen Only) */}
      <section className="no-print relative z-20 -mt-18 pb-6 sm:-mt-20">
        <Container>
          <div className="grid gap-3.5 rounded-[24px] border border-gold/30 bg-ivory p-4 shadow-[0_22px_50px_-20px_rgba(18,50,41,0.22)] sm:p-5 md:grid-cols-12 md:items-center">
            <div className="relative md:col-span-3">
              <Calendar className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-saffron" />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                aria-label="Select date"
                className="tabular-nums min-h-[46px] w-full rounded-xl border border-rule bg-cream/65 py-2 pr-3 pl-10 font-sans text-sm font-medium text-charcoal focus:border-saffron focus:bg-white focus:outline-none"
              />
            </div>

            <div className="md:col-span-5">
              <LocationSearchInput value={location} onSelect={setLocation} />
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2.5 md:col-span-4">
              <div className="inline-flex rounded-full border border-rule bg-sandstone/70 p-1 text-xs font-semibold">
                {[
                  { code: "en", label: "EN" },
                  { code: "hi", label: "हिन्दी" },
                ].map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLang(opt.code)}
                    className={`relative min-h-[32px] cursor-pointer rounded-full px-3.5 ${
                      opt.code === "hi" ? "font-devanagari" : ""
                    } ${lang === opt.code ? "text-white" : "text-ink-muted"}`}
                  >
                    {lang === opt.code && (
                      <motion.span
                        layoutId="obs-panchang-lang"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-forest"
                      />
                    )}
                    <span className="relative z-10">{opt.label}</span>
                  </button>
                ))}
              </div>

              <motion.button
                type="button"
                whileHover={{ y: -1.5 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => window.print()}
                className="sacred-focus inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-saffron px-5 text-xs font-semibold text-white shadow-[var(--shadow-pill)] transition-colors hover:bg-saffron-deep"
              >
                <Printer className="h-3.5 w-3.5" strokeWidth={2} />
                <span>{t.print}</span>
              </motion.button>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. MAIN ALMANAC CONTENT (Also formatted as Ceremonial A4 Print Patra!) */}
      <section className="pb-16 pt-2 sm:pb-20">
        <Container className="print-full print-patra space-y-6 print:space-y-0">
          {/* Dedicated Print-Only Ceremonial Masthead */}
          <div className="print-only hidden border-b-2 border-gold pb-2 text-center">
            <p className="text-[9px] font-semibold tracking-[0.22em] text-saffron uppercase">
              {t.pill}
            </p>
            <h1 className="mt-0.5 font-display text-2xl font-bold text-charcoal">
              PoojaDekho &mdash; {t.heroTitleTop} {t.heroTitleAccent.replace(/\.$/, "")}
            </h1>
            <p className="tabular-nums mt-0.5 font-sans text-[10px] font-medium text-ink-muted">
              {date} &bull; {location.city}
              {location.state ? `, ${location.state}` : ""} &bull; IST
            </p>
          </div>

          {error && <AlertBanner type="error" message={error} />}

          {loading ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="h-28 animate-pulse rounded-[22px] bg-sandstone"
                />
              ))}
            </div>
          ) : panchang ? (
            <>
              {/* Hero Active Tithi & Nakshatra Split */}
              <div className="print-grid-2 grid gap-5 lg:grid-cols-12">
                <motion.article
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
                  className="print-card-tinted print-compact relative overflow-hidden rounded-[26px] bg-forest p-7 text-white shadow-[var(--shadow-card)] lg:col-span-6"
                >
                  <div
                    aria-hidden="true"
                    className="no-print pointer-events-none absolute -right-12 -bottom-12 h-44 w-44 rounded-full bg-gold/18 blur-3xl"
                  />
                  <div className="relative flex items-center justify-between">
                    <span className="text-[11px] font-semibold tracking-widest text-gold-light uppercase print:text-charcoal">
                      {t.activeTithi}
                    </span>
                    <Moon
                      className="h-5 w-5 text-gold-light print:text-charcoal"
                      strokeWidth={1.6}
                    />
                  </div>
                  <p className="relative mt-3 font-display text-4xl leading-tight font-semibold text-white sm:text-5xl print:text-2xl print:text-charcoal">
                    {safeStr(primaryTithi?.name)}
                  </p>
                  {primaryTithi && (
                    <p className="tabular-nums relative mt-3 inline-flex rounded-full bg-white/10 px-3.5 py-1 font-sans text-xs font-medium text-gold-light print:bg-transparent print:px-0 print:text-ink-muted">
                      {primaryTithi.startTime} &ndash; {primaryTithi.endTime}
                    </p>
                  )}
                </motion.article>

                <motion.article
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.08,
                    ease: EASE_EDITORIAL,
                  }}
                  className="print-card print-compact relative overflow-hidden rounded-[26px] border border-gold/30 bg-ivory p-7 shadow-[var(--shadow-card)] lg:col-span-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold tracking-widest text-saffron uppercase">
                      {t.activeNakshatra}
                    </span>
                    <Compass
                      className="h-5 w-5 text-gold"
                      strokeWidth={1.7}
                    />
                  </div>
                  <p className="mt-3 font-display text-4xl leading-tight font-semibold text-charcoal sm:text-5xl print:text-2xl">
                    {safeStr(primaryNakshatra?.name)}
                  </p>
                  {primaryNakshatra && (
                    <p className="tabular-nums mt-3 inline-flex rounded-full bg-sandstone px-3.5 py-1 font-sans text-xs font-medium text-charcoal print:bg-transparent print:px-0 print:text-ink-muted">
                      {primaryNakshatra.startTime} &ndash;{" "}
                      {primaryNakshatra.endTime}
                    </p>
                  )}
                </motion.article>
              </div>

              {/* 8-Tile Core Almanac Grid */}
              <div className="print-card print-compact rounded-[26px] border border-gold/28 bg-ivory p-6 shadow-[var(--shadow-card)] sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-2xl font-semibold text-charcoal sm:text-3xl print:text-xl">
                    {t.core}
                  </h2>
                  <LotusOrnament className="no-print w-28" />
                </div>

                <dl className="print-grid-4 mt-5 grid grid-cols-2 gap-3.5 sm:grid-cols-4 print:mt-3">
                  {[
                    [t.vara, panchang.vara],
                    [t.masa, panchang.masa],
                    [t.paksha, panchang.paksha],
                    [t.ritu, panchang.ritu],
                    [t.ayana, panchang.ayana],
                    [t.sunRashi, panchang.sunRashi],
                    [t.moonRashi, panchang.moonRashi],
                    [t.sunNakshatra, panchang.sunNakshatra],
                  ].map(([label, val]) => (
                    <div
                      key={label}
                      className="rounded-2xl border border-gold/20 bg-sandstone/55 px-4 py-3.5 print:rounded-md print:bg-sandstone/30 print:px-2.5 print:py-2"
                    >
                      <dt className="text-[11px] font-semibold tracking-wide text-ink-muted uppercase">
                        {label}
                      </dt>
                      <dd className="mt-1 font-display text-xl font-semibold text-charcoal print:text-base">
                        {safeStr(val)}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Celestial Sun/Moon Arc + Refined Editorial Muhurta (NO AI green/red!) */}
              <div className="print-grid-2 grid gap-5 lg:grid-cols-12">
                <div className="print-card print-compact rounded-[26px] border border-gold/28 bg-ivory p-6 shadow-[var(--shadow-card)] lg:col-span-5">
                  <h2 className="font-display text-2xl font-semibold text-charcoal print:text-xl">
                    {t.celestial}
                  </h2>

                  <div className="mt-4">
                    <SolarArcGraphic />
                  </div>

                  <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                    {[
                      [t.sunrise, panchang.sunrise, Sunrise],
                      [t.sunset, panchang.sunset, Sunset],
                      [t.moonrise, panchang.moonrise, Moon],
                      [t.moonset, panchang.moonset, Moon],
                    ].map(([label, val, Icon]) => (
                      <div
                        key={label}
                        className="flex items-center gap-3 rounded-2xl bg-sandstone/55 p-3.5 print:rounded-md print:p-2"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ivory text-saffron print:hidden">
                          <Icon className="h-4 w-4" strokeWidth={1.8} />
                        </span>
                        <div>
                          <dt className="text-[11px] font-medium text-ink-muted">
                            {label}
                          </dt>
                          <dd className="tabular-nums font-sans text-sm font-bold text-charcoal">
                            {safeStr(val)}
                          </dd>
                        </div>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Refined Gold / Bronze / Charcoal Muhurta Schedule */}
                <div className="print-card print-compact rounded-[26px] border border-gold/28 bg-ivory p-6 shadow-[var(--shadow-card)] lg:col-span-7">
                  <div className="border-b border-gold/20 pb-3.5">
                    <h2 className="font-display text-2xl font-semibold text-charcoal print:text-xl">
                      {t.muhurta}
                    </h2>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      {t.muhurtaNote}
                    </p>
                  </div>

                  <dl className="mt-4 space-y-2.5 print:mt-3 print:space-y-1.5">
                    {muhurtaRows.map((row) => {
                      const Icon = row.icon;
                      const isAuspicious = row.tone === "auspicious";
                      const isCaution = row.tone === "caution";
                      return (
                        <div
                          key={row.label}
                          className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3 print:rounded-md print:px-3 print:py-2 ${
                            isAuspicious
                              ? "border-gold/50 bg-gradient-to-r from-[#f8efdd] via-ivory to-ivory"
                              : isCaution
                              ? "border-rule bg-cream/70"
                              : "border-rule/70 bg-ivory"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl print:hidden ${
                                isAuspicious
                                  ? "bg-gold/20 text-charcoal"
                                  : "bg-sandstone text-ink-muted"
                              }`}
                            >
                              <Icon className="h-4 w-4" strokeWidth={1.8} />
                            </span>
                            <div>
                              <dt className="font-display text-lg leading-tight font-semibold text-charcoal print:text-sm">
                                {row.label}
                              </dt>
                              <span
                                className={`text-[10px] font-semibold tracking-wider uppercase ${
                                  isAuspicious
                                    ? "text-gold"
                                    : "text-ink-muted"
                                }`}
                              >
                                {row.tag}
                              </span>
                            </div>
                          </div>

                          <dd
                            className={`tabular-nums rounded-full px-3.5 py-1 font-sans text-xs font-bold print:px-2 print:py-0.5 ${
                              isAuspicious
                                ? "bg-forest text-gold-light print:border print:border-gold print:bg-sandstone print:text-charcoal"
                                : "border border-gold/35 bg-ivory text-charcoal"
                            }`}
                          >
                            {row.win?.start
                              ? `${row.win.start} – ${row.win.end}`
                              : "Not available"}
                          </dd>
                        </div>
                      );
                    })}
                  </dl>
                </div>
              </div>

              {/* 4 Transition Cards */}
              <div className="print-grid-2 grid gap-5 md:grid-cols-2">
                <TransitionCard title={t.tithi} items={panchang.tithi} />
                <TransitionCard title={t.nakshatra} items={panchang.nakshatra} />
                <TransitionCard title={t.yoga} items={panchang.yoga} />
                <TransitionCard title={t.karana} items={panchang.karana} />
              </div>

              {/* Interactive Choghadiya Switcher (Screen) */}
              <div className="no-print rounded-[26px] border border-gold/28 bg-ivory p-6 shadow-[var(--shadow-card)] sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gold/20 pb-4">
                  <h2 className="font-display text-2xl font-semibold text-charcoal sm:text-3xl">
                    {t.choghadiya}
                  </h2>

                  <div className="inline-flex rounded-full border border-rule bg-sandstone/70 p-1 text-xs font-semibold">
                    {[
                      { id: "day", label: t.dayLabel },
                      { id: "night", label: t.nightLabel },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setChoghTab(tab.id)}
                        className={`relative min-h-[32px] cursor-pointer rounded-full px-5 ${
                          choghTab === tab.id ? "text-white" : "text-ink-muted"
                        }`}
                      >
                        {choghTab === tab.id && (
                          <motion.span
                            layoutId="chogh-tab-pill"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 32,
                            }}
                            className="absolute inset-0 rounded-full bg-forest"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={choghTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                    className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
                  >
                    {(panchang.choghadiya?.[choghTab] || []).map((row, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl border border-gold/20 bg-sandstone/45 p-4 transition-colors hover:border-gold"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-display text-xl font-semibold text-charcoal">
                            {safeStr(row.name)}
                          </span>
                          {row.rating && (
                            <span className="rounded-full border border-gold/40 bg-ivory px-2.5 py-0.5 text-[10px] font-semibold text-ink-muted">
                              {safeStr(row.rating)}
                            </span>
                          )}
                        </div>
                        <p className="tabular-nums mt-2 font-sans text-xs font-medium text-ink-muted">
                          {row.startTime || "Not available"} &ndash;{" "}
                          {row.endTime || "Not available"}
                        </p>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Print-Only Side-by-Side Full Day + Night Choghadiya */}
              <div className="print-only print-grid-2 hidden gap-4">
                {[
                  { title: t.dayChogh, list: panchang.choghadiya?.day || [] },
                  { title: t.nightChogh, list: panchang.choghadiya?.night || [] },
                ].map((block) => (
                  <div
                    key={block.title}
                    className="print-card print-compact rounded-md p-3"
                  >
                    <h3 className="font-display text-lg font-semibold text-charcoal">
                      {block.title}
                    </h3>
                    <div className="mt-2 space-y-1 text-xs">
                      {block.list.map((row, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between border-b border-rule/60 py-1 last:border-0"
                        >
                          <span className="font-semibold text-charcoal">
                            {safeStr(row.name)}{" "}
                            {row.rating && (
                              <span className="font-normal text-ink-muted">
                                ({safeStr(row.rating)})
                              </span>
                            )}
                          </span>
                          <span className="tabular-nums font-sans text-ink-muted">
                            {row.startTime} &ndash; {row.endTime}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Festivals */}
              {Array.isArray(panchang.festivals) &&
                panchang.festivals.length > 0 && (
                  <div className="print-card print-compact rounded-[24px] border border-gold/28 bg-ivory p-6 shadow-[var(--shadow-card)]">
                    <h2 className="font-display text-2xl font-semibold text-charcoal print:text-lg">
                      {t.festivals}
                    </h2>
                    <ul className="mt-4 flex flex-wrap gap-2 print:mt-2">
                      {panchang.festivals.map((fest, i) => (
                        <li
                          key={i}
                          className="rounded-full border border-gold/35 bg-sandstone px-4 py-1.5 text-sm font-semibold text-charcoal print:py-0.5 print:text-xs"
                        >
                          {safeStr(fest)}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

              {/* Print-Only Footer */}
              <p className="print-only hidden border-t border-gold/50 pt-2 text-center text-[9.5px] font-medium text-ink-muted">
                {t.printFooter}
              </p>
            </>
          ) : null}
        </Container>
      </section>
    </main>
  );
}
