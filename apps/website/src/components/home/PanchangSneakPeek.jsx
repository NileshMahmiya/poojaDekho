"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Sunrise, Sunset } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { LocationSearchInput } from "@/components/panchang/LocationSearchInput";
import {
  DEFAULT_LOCATION,
  getTodayIsoIST,
  panchangService,
} from "@/services/panchang.service";

const LABELS = {
  en: {
    heading: "Live Astronomical Panchang",
    subtitle:
      "Real-time Vedic ephemeris tuned to your chosen date, coordinates, and language.",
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
    cta: "Open full Panchang",
    offline:
      "Connect the PoojaDekho API server to stream live Panchang computations.",
  },
  hi: {
    heading: "लाइव खगोलीय पंचांग",
    subtitle: "तिथि, स्थान और भाषा के अनुसार सटीक वैदिक समय गणना।",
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
    cta: "पूर्ण पंचांग खोलें",
    offline: "API सर्वर शुरू होते ही लाइव पंचांग यहाँ दिखाई देगा।",
  },
};

const safeText = (value) => {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "string" || typeof value === "number") return String(value);
  if (typeof value === "object" && value.name) return value.name;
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
    <section className="relative overflow-hidden border-y border-white/10 bg-[#0A0D16] py-20 sm:py-26">
      <div
        aria-hidden="true"
        className="star-grid pointer-events-none absolute inset-0 opacity-22 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_50%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 h-[360px] w-[520px] rounded-full bg-cyan/10 blur-3xl"
      />

      <Container className="relative z-10">
        <MotionReveal className="grid gap-8 lg:grid-cols-12">
          {/* Left Cockpit Controls Bento */}
          <SpotlightCard className="flex flex-col justify-between p-7 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan-soft px-3 py-1 text-xs font-semibold text-cyan">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan" />
                  {location.city}
                </span>

                {/* Animated layoutId language switch */}
                <div
                  role="group"
                  aria-label="Panchang language"
                  className="inline-flex rounded-full border border-white/12 bg-[#080A12] p-1 text-xs font-semibold"
                >
                  {[
                    { code: "en", label: "EN" },
                    { code: "hi", label: "हिन्दी" },
                  ].map((opt) => (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => setLang(opt.code)}
                      className={`relative min-h-[30px] cursor-pointer rounded-full px-3.5 transition-colors ${
                        opt.code === "hi" ? "font-devanagari" : ""
                      } ${lang === opt.code ? "text-white" : "text-mist hover:text-chalk"}`}
                    >
                      {lang === opt.code && (
                        <motion.span
                          layoutId="panchang-lang-pill"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          className="absolute inset-0 -z-0 rounded-full bg-saffron"
                        />
                      )}
                      <span className="relative z-10">{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <h2
                className={`mt-6 text-3xl font-semibold tracking-[-0.03em] text-chalk sm:text-4xl ${
                  lang === "hi" ? "font-devanagari leading-snug" : "font-display leading-[1.1]"
                }`}
              >
                {t.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-mist">
                {t.subtitle}
              </p>

              <div className="mt-7 space-y-3.5">
                <div className="relative">
                  <Calendar
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-saffron"
                    strokeWidth={2}
                  />
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    aria-label="Select Panchang date"
                    className="tabular-nums min-h-[46px] w-full rounded-xl border border-white/12 bg-[#080A12] py-2.5 pr-4 pl-10 text-sm font-medium text-chalk focus:border-saffron focus:ring-2 focus:ring-saffron/20 focus:outline-none"
                  />
                </div>
                <LocationSearchInput
                  value={location}
                  onSelect={setLocation}
                  compact
                />
              </div>
            </div>

            <Link
              href={fullPanchangHref}
              className="solar-btn sacred-focus mt-8 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-6 text-sm font-semibold"
            >
              <span>{t.cta}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
          </SpotlightCard>

          {/* Right Astronomical Readings Bento */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-7">
            {loading ? (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="glass-panel h-28 animate-pulse p-5" />
                ))}
              </div>
            ) : offline || !panchang ? (
              <div className="glass-panel flex flex-1 items-center p-8 text-sm text-mist">
                {t.offline}
              </div>
            ) : (
              <>
                <div
                  className={`grid grid-cols-2 gap-4 sm:grid-cols-3 ${
                    lang === "hi" ? "font-devanagari" : ""
                  }`}
                >
                  {[
                    { label: t.vara, value: panchang.vara, tone: "text-gold-light" },
                    { label: t.tithi, value: panchang.tithi?.[0]?.name, tone: "text-chalk" },
                    { label: t.nakshatra, value: panchang.nakshatra?.[0]?.name, tone: "text-cyan" },
                    { label: t.paksha, value: panchang.paksha, tone: "text-chalk" },
                    { label: t.masa, value: panchang.masa, tone: "text-gold-light" },
                    { label: t.yoga, value: panchang.yoga?.[0]?.name, tone: "text-chalk" },
                  ].map((cell) => (
                    <SpotlightCard key={cell.label} className="p-5">
                      <p className="text-xs font-medium text-mist">
                        {cell.label}
                      </p>
                      <p className={`mt-2 font-display text-2xl font-semibold ${cell.tone}`}>
                        {safeText(cell.value)}
                      </p>
                    </SpotlightCard>
                  ))}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="glass-panel flex flex-wrap items-center justify-between gap-4 p-5">
                    <div className="flex items-center gap-2.5">
                      <Sunrise className="h-5 w-5 text-gold-light" strokeWidth={1.8} />
                      <div>
                        <p className="text-[11px] text-mist">{t.sunrise}</p>
                        <p className="tabular-nums text-sm font-semibold text-chalk">
                          {panchang.sunrise || "—"}
                        </p>
                      </div>
                    </div>
                    <div className="h-8 w-px bg-white/10" />
                    <div className="flex items-center gap-2.5">
                      <Sunset className="h-5 w-5 text-saffron" strokeWidth={1.8} />
                      <div>
                        <p className="text-[11px] text-mist">{t.sunset}</p>
                        <p className="tabular-nums text-sm font-semibold text-chalk">
                          {panchang.sunset || "—"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="glass-panel flex flex-col justify-center gap-2.5 p-5 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-mist">{t.abhijit}</span>
                      <span className="tabular-nums rounded-full bg-sacred-green-bg px-2.5 py-0.5 font-semibold text-sacred-green">
                        {panchang.abhijitMuhurta?.start
                          ? `${panchang.abhijitMuhurta.start} – ${panchang.abhijitMuhurta.end}`
                          : "—"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-mist">{t.rahu}</span>
                      <span className="tabular-nums rounded-full bg-kumkum-bg px-2.5 py-0.5 font-semibold text-kumkum">
                        {panchang.rahuKalam?.start
                          ? `${panchang.rahuKalam.start} – ${panchang.rahuKalam.end}`
                          : "—"}
                      </span>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
