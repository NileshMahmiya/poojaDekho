"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Sunrise, Sunset } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/motion";
import { LocationSearchInput } from "@/components/panchang/LocationSearchInput";
import {
  DEFAULT_LOCATION,
  getTodayIsoIST,
  panchangService,
} from "@/services/panchang.service";

const LABELS = {
  en: {
    heading: "Today's Panchang",
    subtitle:
      "Select a date, city, and language to read Vedic timings before you book a ceremony.",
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
    cta: "View complete Panchang",
    offline:
      "Live Panchang timings load when the PoojaDekho API server is running.",
  },
  hi: {
    heading: "आज का पंचांग",
    subtitle: "तिथि, शहर और भाषा चुनकर आज का सटीक वैदिक समय देखें।",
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
    offline: "API सर्वर शुरू होने पर लाइव पंचांग यहाँ दिखेगा।",
  },
};

const safeText = (value) => {
  if (value === null || value === undefined || value === "") return "Not available";
  if (typeof value === "string" || typeof value === "number") return String(value);
  if (typeof value === "object" && value.name) return value.name;
  return "Not available";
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
    <section className="jaali-subtle bg-forest py-20 text-chalk sm:py-26">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2
                className={`text-4xl font-semibold tracking-[-0.01em] text-white sm:text-5xl ${
                  lang === "hi" ? "font-devanagari" : "font-display"
                }`}
              >
                {t.heading}
              </h2>

              <div
                role="group"
                aria-label="Panchang language"
                className="inline-flex rounded-full border border-gold-light/40 bg-forest-deep p-1 text-xs font-semibold"
              >
                {[
                  { code: "en", label: "EN" },
                  { code: "hi", label: "हिन्दी" },
                ].map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLang(opt.code)}
                    className={`relative min-h-[32px] cursor-pointer rounded-full px-3.5 transition-colors ${
                      opt.code === "hi" ? "font-devanagari" : ""
                    } ${lang === opt.code ? "text-white" : "text-mist hover:text-white"}`}
                  >
                    {lang === opt.code && (
                      <motion.span
                        layoutId="home-panchang-lang"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-saffron"
                      />
                    )}
                    <span className="relative z-10">{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-chalk/85">
              {t.subtitle}
            </p>

            <div className="mt-8 space-y-3.5 text-charcoal">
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
                  className="tabular-nums min-h-[46px] w-full rounded-[4px] border border-gold-light/40 bg-white py-2.5 pr-4 pl-10 text-sm font-medium text-charcoal focus:border-saffron focus:ring-2 focus:ring-saffron/30 focus:outline-none"
                />
              </div>

              <LocationSearchInput
                value={location}
                onSelect={setLocation}
                compact
              />
            </div>

            <p className="mt-5 text-xs text-gold-light">
              {location.city}
              {location.state ? `, ${location.state}` : ""}, IST
            </p>
          </Reveal>

          <div className="flex flex-col justify-between lg:col-span-7">
            {loading ? (
              <div className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="space-y-2 border-t border-gold-light/25 pt-4">
                    <div className="h-3 w-14 animate-pulse rounded bg-forest-deep" />
                    <div className="h-7 w-24 animate-pulse rounded bg-forest-deep" />
                  </div>
                ))}
              </div>
            ) : offline || !panchang ? (
              <div className="border-t border-gold-light/25 pt-6 text-sm leading-relaxed text-chalk/85">
                {t.offline}
              </div>
            ) : (
              <>
                <StaggerGroup
                  className={`grid grid-cols-2 gap-x-8 gap-y-7 sm:grid-cols-3 ${
                    lang === "hi" ? "font-devanagari" : ""
                  }`}
                  stagger={0.06}
                >
                  {[
                    { label: t.vara, value: panchang.vara },
                    { label: t.tithi, value: panchang.tithi?.[0]?.name },
                    { label: t.nakshatra, value: panchang.nakshatra?.[0]?.name },
                    { label: t.paksha, value: panchang.paksha },
                    { label: t.masa, value: panchang.masa },
                    { label: t.yoga, value: panchang.yoga?.[0]?.name },
                  ].map((cell) => (
                    <StaggerItem
                      key={cell.label}
                      className="border-t border-gold-light/35 pt-4"
                    >
                      <dt className="text-xs font-medium text-gold-light">
                        {cell.label}
                      </dt>
                      <dd className="mt-1.5 font-display text-2xl font-semibold text-white sm:text-[1.85rem]">
                        {safeText(cell.value)}
                      </dd>
                    </StaggerItem>
                  ))}
                </StaggerGroup>

                <Reveal
                  delay={0.2}
                  className="mt-10 grid gap-4 border-t border-gold-light/30 pt-6 text-sm sm:grid-cols-2"
                >
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                    <span className="tabular-nums inline-flex items-center gap-2 text-white">
                      <Sunrise className="h-4 w-4 text-gold-light" strokeWidth={1.8} />
                      <span className="text-chalk/80">{t.sunrise}</span>
                      <span className="font-semibold">
                        {panchang.sunrise || "Not available"}
                      </span>
                    </span>
                    <span className="tabular-nums inline-flex items-center gap-2 text-white">
                      <Sunset className="h-4 w-4 text-gold-light" strokeWidth={1.8} />
                      <span className="text-chalk/80">{t.sunset}</span>
                      <span className="font-semibold">
                        {panchang.sunset || "Not available"}
                      </span>
                    </span>
                  </div>

                  <div className="tabular-nums flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs sm:justify-end">
                    {panchang.abhijitMuhurta?.start && (
                      <span className="text-emerald-200">
                        {t.abhijit} {panchang.abhijitMuhurta.start} to{" "}
                        {panchang.abhijitMuhurta.end}
                      </span>
                    )}
                    {panchang.rahuKalam?.start && (
                      <span className="text-amber-200">
                        {t.rahu} {panchang.rahuKalam.start} to{" "}
                        {panchang.rahuKalam.end}
                      </span>
                    )}
                  </div>
                </Reveal>
              </>
            )}

            <Reveal delay={0.25} className="mt-10 flex sm:justify-end">
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href={fullPanchangHref}
                  className="sacred-focus group inline-flex min-h-[48px] items-center gap-2 rounded-[4px] bg-saffron px-7 text-sm font-semibold text-white transition-colors hover:bg-saffron-deep"
                >
                  <span>{t.cta}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={2}
                  />
                </Link>
              </motion.div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
