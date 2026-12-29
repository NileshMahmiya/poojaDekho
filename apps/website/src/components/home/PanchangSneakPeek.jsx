"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Sunrise, Sunset } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LotusOrnament, Reveal } from "@/components/ui/motion";
import { LocationSearchInput } from "@/components/panchang/LocationSearchInput";
import {
  DEFAULT_LOCATION,
  getTodayIsoIST,
  panchangService,
} from "@/services/panchang.service";

const LABELS = {
  en: {
    heading: "Today's Panchang",
    subtitle: "Live Vedic timings tuned to your date, city, and language",
    vara: "Vara",
    tithi: "Tithi",
    nakshatra: "Nakshatra",
    paksha: "Paksha",
    masa: "Masa",
    yoga: "Yoga",
    sunrise: "Sunrise",
    sunset: "Sunset",
    abhijit: "Abhijit Muhurta",
    rahu: "Rahu Kalam",
    cta: "View Full Panchang",
    offline: "Start the PoojaDekho API server to view live Panchang timings.",
  },
  hi: {
    heading: "आज का पंचांग",
    subtitle: "तिथि, शहर और भाषा के अनुसार सटीक वैदिक समय",
    vara: "वार",
    tithi: "तिथि",
    nakshatra: "नक्षत्र",
    paksha: "पक्ष",
    masa: "मास",
    yoga: "योग",
    sunrise: "सूर्योदय",
    sunset: "सूर्यास्त",
    abhijit: "अभिजित मुहूर्त",
    rahu: "राहुकाल",
    cta: "पूर्ण पंचांग देखें",
    offline: "लाइव पंचांग देखने के लिए API सर्वर शुरू करें।",
  },
};

const safeText = (v) => {
  if (v === null || v === undefined || v === "") return "—";
  if (typeof v === "string" || typeof v === "number") return String(v);
  if (typeof v === "object" && v.name) return v.name;
  return "—";
};

export function PanchangSneakPeek() {
  const [date, setDate] = useState(getTodayIsoIST());
  const [location, setLocation] = useState(DEFAULT_LOCATION);
  const [lang, setLang] = useState("en");
  const [panchang, setPanchang] = useState(null);
  const [loading, setLoading] = useState(true);
  const [offline, setOffline] = useState(false);

  const t = LABELS[lang];

  useEffect(() => {
    let active = true;
    setLoading(true);
    setOffline(false);

    panchangService
      .getPanchang({ date, location, lang })
      .then((res) => {
        if (active) setPanchang(res?.panchang || null);
      })
      .catch(() => {
        if (active) {
          setPanchang(null);
          setOffline(true);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [date, location, lang]);

  const fullPanchangHref = `/panchang?date=${encodeURIComponent(
    date
  )}&city=${encodeURIComponent(location.city)}&state=${encodeURIComponent(
    location.state || ""
  )}&lat=${encodeURIComponent(location.latitude)}&lng=${encodeURIComponent(
    location.longitude
  )}&lang=${lang}`;

  return (
    <section className="bg-cream py-14 sm:py-18">
      <Container>
        <Reveal className="text-center">
          <h2
            className={`text-4xl font-semibold text-charcoal sm:text-[2.85rem] ${
              lang === "hi" ? "font-devanagari" : "font-display"
            }`}
          >
            {t.heading}
          </h2>
          <p className="mt-1 text-sm text-ink-muted">{t.subtitle}</p>
          <LotusOrnament className="mt-3" />
        </Reveal>

        <Reveal delay={0.1} className="editorial-panel mt-9 overflow-hidden p-6 sm:p-8">
          {/* Top toolbar */}
          <div className="flex flex-col gap-3 border-b border-rule pb-5 md:flex-row md:items-center md:justify-between">
            <div className="grid flex-1 gap-3 sm:grid-cols-2 md:max-w-xl">
              <div className="relative">
                <Calendar className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-saffron" />
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  aria-label="Select Panchang date"
                  className="tabular-nums h-11 w-full rounded-xl border border-gold/40 bg-white pr-3 pl-10 text-sm font-medium text-charcoal focus:border-saffron focus:outline-none"
                />
              </div>
              <LocationSearchInput
                value={location}
                onSelect={setLocation}
                compact
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="group"
                aria-label="Panchang language"
                className="inline-flex rounded-full border border-gold/40 bg-sandstone/70 p-1 text-xs font-semibold"
              >
                {[
                  { code: "en", label: "EN" },
                  { code: "hi", label: "हिन्दी" },
                ].map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLang(opt.code)}
                    className={`relative min-h-[30px] cursor-pointer rounded-full px-3.5 ${
                      opt.code === "hi" ? "font-devanagari" : ""
                    } ${lang === opt.code ? "text-white" : "text-ink-muted"}`}
                  >
                    {lang === opt.code && (
                      <motion.span
                        layoutId="ref-panchang-lang"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-forest"
                      />
                    )}
                    <span className="relative z-10">{opt.label}</span>
                  </button>
                ))}
              </div>

              <Link
                href={fullPanchangHref}
                className="sacred-focus inline-flex items-center gap-1 text-xs font-semibold text-saffron hover:underline"
              >
                <span>{t.cta}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Readings grid */}
          <div className="mt-6">
            {loading ? (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-20 animate-pulse rounded-2xl bg-sandstone" />
                ))}
              </div>
            ) : offline || !panchang ? (
              <div className="rounded-2xl bg-sandstone/65 px-5 py-6 text-center text-sm text-ink-muted">
                {t.offline}
              </div>
            ) : (
              <>
                <dl
                  className={`grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6 ${
                    lang === "hi" ? "font-devanagari" : ""
                  }`}
                >
                  {[
                    [t.vara, panchang.vara],
                    [t.tithi, panchang.tithi?.[0]?.name],
                    [t.nakshatra, panchang.nakshatra?.[0]?.name],
                    [t.paksha, panchang.paksha],
                    [t.masa, panchang.masa],
                    [t.yoga, panchang.yoga?.[0]?.name],
                  ].map(([label, val]) => (
                    <div
                      key={label}
                      className="rounded-2xl border border-gold/25 bg-sandstone/50 px-4 py-3.5 text-center"
                    >
                      <dt className="text-[11px] font-semibold text-ink-muted">
                        {label}
                      </dt>
                      <dd className="mt-1 font-display text-xl font-semibold text-charcoal">
                        {safeText(val)}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-4 text-xs">
                  <div className="flex flex-wrap items-center gap-5 text-charcoal">
                    <span className="tabular-nums inline-flex items-center gap-1.5">
                      <Sunrise className="h-4 w-4 text-saffron" />
                      {t.sunrise}: <strong>{panchang.sunrise || "—"}</strong>
                    </span>
                    <span className="tabular-nums inline-flex items-center gap-1.5">
                      <Sunset className="h-4 w-4 text-forest" />
                      {t.sunset}: <strong>{panchang.sunset || "—"}</strong>
                    </span>
                  </div>
                  <div className="tabular-nums flex flex-wrap items-center gap-3 font-sans">
                    {panchang.abhijitMuhurta?.start && (
                      <span className="inline-flex items-center gap-2 rounded-full border border-gold/55 bg-gradient-to-r from-[#f8efdd] to-ivory px-3.5 py-1 font-semibold text-charcoal">
                        <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                        {t.abhijit}: {panchang.abhijitMuhurta.start} &ndash;{" "}
                        {panchang.abhijitMuhurta.end}
                      </span>
                    )}
                    {panchang.rahuKalam?.start && (
                      <span className="inline-flex items-center gap-2 rounded-full border border-rule bg-ivory px-3.5 py-1 font-semibold text-ink-muted">
                        <span className="h-1.5 w-1.5 rounded-full bg-charcoal/45" />
                        {t.rahu}: {panchang.rahuKalam.start} &ndash;{" "}
                        {panchang.rahuKalam.end}
                      </span>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
