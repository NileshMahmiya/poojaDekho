"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Sunrise, Sunset } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MandalaWatermark, SacredEmblem } from "@/components/ui/BrandMark";
import { LocationSearchInput } from "@/components/panchang/LocationSearchInput";
import {
  DEFAULT_LOCATION,
  getTodayIsoIST,
  panchangService,
} from "@/services/panchang.service";

const LABELS = {
  en: {
    eyebrow: "Dainik Panchang",
    heading: "Today's Panchang at a Glance",
    subtitle:
      "Choose a date, location, and language to inspect auspicious Vedic timings.",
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
    cta: "View Complete Panchang",
    offline:
      "Live Panchang timings appear once the PoojaDekho API server is running.",
  },
  hi: {
    eyebrow: "दैनिक पंचांग",
    heading: "आज का संक्षिप्त पंचांग",
    subtitle: "शुभ वैदिक समय देखने के लिए तिथि, स्थान और भाषा चुनें।",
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
    <section className="jaali-surface border-y border-gold/35 py-20 sm:py-24">
      <Container>
        <div className="overflow-hidden rounded-sm border border-gold/50 bg-ivory shadow-[var(--shadow-sacred)]">
          <div className="toran-line h-[4px] w-full" />
          <div className="grid lg:grid-cols-12">
            {/* Left Radiant Sindoor-Teak Almanac Panel */}
            <div className="temple-banner relative flex flex-col justify-between overflow-hidden p-8 text-cream sm:p-10 lg:col-span-4">
              <MandalaWatermark className="pointer-events-none absolute -bottom-24 -left-24 h-[350px] w-[350px] text-gold-light opacity-[0.1]" />
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3">
                  <SacredEmblem className="h-9 w-9 text-gold-light" />
                  <div
                    role="group"
                    aria-label="Panchang language"
                    className="inline-flex rounded-sm border border-gold-light/45 bg-brown-deep/65 p-0.5 text-[11px] font-semibold"
                  >
                    <button
                      type="button"
                      onClick={() => setLang("en")}
                      className={`cursor-pointer rounded-sm px-3 py-1 transition-colors ${
                        lang === "en"
                          ? "bg-saffron text-cream shadow-sm"
                          : "text-cream/75 hover:text-cream"
                      }`}
                    >
                      EN
                    </button>
                    <button
                      type="button"
                      onClick={() => setLang("hi")}
                      className={`font-devanagari cursor-pointer rounded-sm px-3 py-1 transition-colors ${
                        lang === "hi"
                          ? "bg-saffron text-cream shadow-sm"
                          : "text-cream/75 hover:text-cream"
                      }`}
                    >
                      हिन्दी
                    </button>
                  </div>
                </div>

                <p className="mt-6 text-[11px] font-semibold tracking-[0.22em] text-gold-light uppercase">
                  {t.eyebrow}
                </p>
                <h2
                  className={`mt-2 text-3xl font-semibold text-cream sm:text-[2.35rem] ${
                    lang === "hi"
                      ? "font-devanagari leading-snug"
                      : "font-display leading-tight"
                  }`}
                >
                  {t.heading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-cream/80">
                  {t.subtitle}
                </p>
              </div>

              <div className="relative z-10 mt-8 space-y-3.5 text-brown">
                <div className="relative">
                  <Calendar
                    className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-saffron"
                    strokeWidth={1.8}
                  />
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    aria-label="Select Panchang date"
                    className="w-full rounded-sm border border-gold-light/60 bg-ivory py-2.5 pl-9 pr-3 text-sm font-medium text-brown shadow-sm focus:border-saffron focus:outline-none"
                  />
                </div>
                <LocationSearchInput
                  value={location}
                  onSelect={setLocation}
                  compact
                />
              </div>
            </div>

            {/* Right Color-Coded Readings Column */}
            <div className="relative z-10 flex flex-col justify-between p-8 sm:p-10 lg:col-span-8 lg:p-11">
              {loading ? (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div
                      key={i}
                      className="space-y-2 rounded-sm border border-gold/25 bg-cream p-4"
                    >
                      <div className="h-2.5 w-14 animate-pulse rounded-sm bg-parchment" />
                      <div className="h-6 w-24 animate-pulse rounded-sm bg-parchment" />
                    </div>
                  ))}
                </div>
              ) : offline || !panchang ? (
                <div className="rounded-sm border border-gold/40 bg-saffron-soft/60 p-6 text-sm text-brown">
                  {t.offline}
                </div>
              ) : (
                <>
                  <dl
                    className={`grid grid-cols-2 gap-4 sm:grid-cols-3 ${
                      lang === "hi" ? "font-devanagari" : ""
                    }`}
                  >
                    {[
                      { label: t.vara, value: panchang.vara, accent: "border-t-sindoor" },
                      { label: t.tithi, value: panchang.tithi?.[0]?.name, accent: "border-t-saffron" },
                      { label: t.nakshatra, value: panchang.nakshatra?.[0]?.name, accent: "border-t-gold" },
                      { label: t.paksha, value: panchang.paksha, accent: "border-t-gold" },
                      { label: t.masa, value: panchang.masa, accent: "border-t-saffron" },
                      { label: t.yoga, value: panchang.yoga?.[0]?.name, accent: "border-t-sindoor" },
                    ].map((cell) => (
                      <div
                        key={cell.label}
                        className={`rounded-sm border border-gold/30 border-t-[3px] bg-cream/75 p-4 ${cell.accent}`}
                      >
                        <dt className="text-[10px] font-semibold tracking-[0.16em] text-ink-muted uppercase">
                          {cell.label}
                        </dt>
                        <dd className="mt-1.5 font-display text-2xl font-semibold text-brown">
                          {safeText(cell.value)}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-sm border border-saffron/30 bg-saffron-soft/65 px-4 py-3 text-sm text-brown">
                      <span className="inline-flex items-center gap-2">
                        <Sunrise className="h-4 w-4 text-saffron" strokeWidth={1.9} />
                        <span className="text-ink-muted">{t.sunrise}:</span>
                        <span className="font-semibold">{panchang.sunrise || "—"}</span>
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <Sunset className="h-4 w-4 text-sindoor" strokeWidth={1.9} />
                        <span className="text-ink-muted">{t.sunset}:</span>
                        <span className="font-semibold">{panchang.sunset || "—"}</span>
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 rounded-sm border border-gold/30 bg-ivory px-4 py-3 text-xs">
                      {panchang.abhijitMuhurta?.start && (
                        <span className="inline-flex items-center gap-1.5 rounded-sm bg-sacred-green-bg px-2.5 py-1 font-medium text-sacred-green">
                          {t.abhijit}: {panchang.abhijitMuhurta.start} &ndash;{" "}
                          {panchang.abhijitMuhurta.end}
                        </span>
                      )}
                      {panchang.rahuKalam?.start && (
                        <span className="inline-flex items-center gap-1.5 rounded-sm bg-sindoor-soft px-2.5 py-1 font-medium text-sindoor">
                          {t.rahu}: {panchang.rahuKalam.start} &ndash;{" "}
                          {panchang.rahuKalam.end}
                        </span>
                      )}
                    </div>
                  </div>
                </>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-gold/30 pt-6">
                <p className="text-xs font-medium text-ink-muted">
                  {location.city}
                  {location.state ? `, ${location.state}` : ""} &middot; IST
                </p>
                <Link
                  href={fullPanchangHref}
                  className="sacred-focus inline-flex items-center gap-2 rounded-sm bg-gradient-to-r from-sindoor to-saffron px-6 py-2.5 text-xs font-semibold tracking-[0.12em] text-cream uppercase shadow-[var(--shadow-btn)] transition-opacity hover:opacity-95"
                >
                  <span>{t.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.9} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
