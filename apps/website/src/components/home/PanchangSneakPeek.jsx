"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Sunrise, Sunset } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LotusDivider, MandalaWatermark, SacredEmblem } from "@/components/ui/BrandMark";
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
    subtitle: "Choose a date, location, and language to inspect auspicious Vedic timings.",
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
    offline: "Live Panchang timings appear once the PoojaDekho API server is running.",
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
    <section className="jaali-surface border-y border-gold/25 py-20 sm:py-24">
      <Container>
        <div className="sacred-frame overflow-hidden rounded-sm">
          <div className="grid lg:grid-cols-12">
            {/* Left Almanac Controls Column */}
            <div className="relative flex flex-col justify-between overflow-hidden bg-brown p-8 text-cream sm:p-10 lg:col-span-4">
              <MandalaWatermark className="pointer-events-none absolute -bottom-24 -left-24 h-[340px] w-[340px] text-gold-light opacity-[0.07]" />
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3">
                  <SacredEmblem className="h-8 w-8 text-gold-light" />
                  {/* English / Hindi Switch */}
                  <div
                    role="group"
                    aria-label="Panchang language"
                    className="inline-flex rounded-sm border border-gold-light/40 bg-brown-deep/60 p-0.5 text-[11px] font-medium"
                  >
                    <button
                      type="button"
                      onClick={() => setLang("en")}
                      className={`cursor-pointer rounded-sm px-2.5 py-1 transition-colors ${
                        lang === "en"
                          ? "bg-saffron text-cream"
                          : "text-cream/75 hover:text-cream"
                      }`}
                    >
                      EN
                    </button>
                    <button
                      type="button"
                      onClick={() => setLang("hi")}
                      className={`font-devanagari cursor-pointer rounded-sm px-2.5 py-1 transition-colors ${
                        lang === "hi"
                          ? "bg-saffron text-cream"
                          : "text-cream/75 hover:text-cream"
                      }`}
                    >
                      हिन्दी
                    </button>
                  </div>
                </div>

                <p className="mt-6 text-[11px] tracking-[0.22em] text-gold-light uppercase">
                  {t.eyebrow}
                </p>
                <h2
                  className={`mt-2 text-3xl font-semibold text-cream sm:text-4xl ${
                    lang === "hi" ? "font-devanagari leading-snug" : "font-display leading-tight"
                  }`}
                >
                  {t.heading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-cream/75">
                  {t.subtitle}
                </p>
              </div>

              <div className="relative z-10 mt-8 space-y-3.5 text-brown">
                <div className="relative">
                  <Calendar
                    className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-saffron"
                    strokeWidth={1.7}
                  />
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    aria-label="Select Panchang date"
                    className="w-full rounded-sm border border-gold/45 bg-ivory py-2 pl-9 pr-3 text-sm text-brown focus:border-saffron focus:outline-none"
                  />
                </div>
                <LocationSearchInput
                  value={location}
                  onSelect={setLocation}
                  compact
                />
              </div>
            </div>

            {/* Right Readings Column */}
            <div className="relative z-10 flex flex-col justify-between p-8 sm:p-10 lg:col-span-8 lg:p-12">
              {loading ? (
                <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="space-y-2 border-t border-gold/25 pt-3.5">
                      <div className="h-2.5 w-16 animate-pulse rounded-sm bg-parchment" />
                      <div className="h-6 w-28 animate-pulse rounded-sm bg-parchment" />
                    </div>
                  ))}
                </div>
              ) : offline || !panchang ? (
                <div className="rounded-sm border border-gold/35 bg-parchment/45 p-6 text-sm text-ink-muted">
                  {t.offline}
                </div>
              ) : (
                <>
                  <dl
                    className={`grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3 ${
                      lang === "hi" ? "font-devanagari" : ""
                    }`}
                  >
                    {[
                      { label: t.vara, value: panchang.vara },
                      { label: t.tithi, value: panchang.tithi?.[0]?.name },
                      { label: t.nakshatra, value: panchang.nakshatra?.[0]?.name },
                      { label: t.paksha, value: panchang.paksha },
                      { label: t.masa, value: panchang.masa },
                      { label: t.yoga, value: panchang.yoga?.[0]?.name },
                    ].map((cell) => (
                      <div key={cell.label} className="border-t border-gold/30 pt-3.5">
                        <dt className="text-[11px] font-medium tracking-[0.14em] text-ink-muted uppercase">
                          {cell.label}
                        </dt>
                        <dd className="mt-1 font-display text-2xl font-semibold text-brown">
                          {safeText(cell.value)}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-gold/25 pt-5 text-sm text-brown">
                    <span className="inline-flex items-center gap-2">
                      <Sunrise className="h-4 w-4 text-saffron" strokeWidth={1.7} />
                      <span className="text-ink-muted">{t.sunrise}:</span>
                      <span className="font-medium">{panchang.sunrise || "—"}</span>
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Sunset className="h-4 w-4 text-saffron" strokeWidth={1.7} />
                      <span className="text-ink-muted">{t.sunset}:</span>
                      <span className="font-medium">{panchang.sunset || "—"}</span>
                    </span>
                    {panchang.abhijitMuhurta?.start && (
                      <span className="text-xs text-ink-muted">
                        {t.abhijit}:{" "}
                        <strong className="font-medium text-sacred-green">
                          {panchang.abhijitMuhurta.start} &ndash; {panchang.abhijitMuhurta.end}
                        </strong>
                      </span>
                    )}
                    {panchang.rahuKalam?.start && (
                      <span className="text-xs text-ink-muted">
                        {t.rahu}:{" "}
                        <strong className="font-medium text-sindoor">
                          {panchang.rahuKalam.start} &ndash; {panchang.rahuKalam.end}
                        </strong>
                      </span>
                    )}
                  </div>
                </>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-gold/25 pt-6">
                <p className="text-xs text-ink-muted">
                  {location.city}
                  {location.state ? `, ${location.state}` : ""} &middot; IST
                </p>
                <Link
                  href={fullPanchangHref}
                  className="sacred-focus inline-flex items-center gap-2 rounded-sm bg-saffron px-6 py-2.5 text-xs font-semibold tracking-[0.1em] text-cream uppercase shadow-[var(--shadow-btn)] transition-colors hover:bg-saffron-deep"
                >
                  <span>{t.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
