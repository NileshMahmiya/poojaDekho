"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Calendar, Moon, Printer, Sun } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { LocationSearchInput } from "@/components/panchang/LocationSearchInput";
import {
  DEFAULT_LOCATION,
  getTodayIsoIST,
  panchangService,
} from "@/services/panchang.service";

const COPY = {
  en: {
    title: "Complete daily Panchang",
    subtitle: "Tithi, nakshatra, yoga, karana, muhurta, and choghadiya timings.",
    print: "Print sheet",
    core: "Core almanac",
    vara: "Vara",
    masa: "Masa",
    paksha: "Paksha",
    ritu: "Ritu",
    ayana: "Ayana",
    sunRashi: "Sun rashi",
    moonRashi: "Moon rashi",
    sunNakshatra: "Sun nakshatra",
    sunMoon: "Sun and moon",
    sunrise: "Sunrise",
    sunset: "Sunset",
    moonrise: "Moonrise",
    moonset: "Moonset",
    muhurta: "Auspicious and inauspicious windows",
    abhijit: "Abhijit Muhurta",
    brahma: "Brahma Muhurta",
    rahu: "Rahu Kalam",
    yamaganda: "Yamaganda Kalam",
    gulika: "Gulika Kalam",
    tithi: "Tithi",
    nakshatra: "Nakshatra",
    yoga: "Yoga",
    karana: "Karana",
    dayChogh: "Day choghadiya",
    nightChogh: "Night choghadiya",
    festivals: "Festivals and observances",
  },
  hi: {
    title: "संपूर्ण दैनिक पंचांग",
    subtitle: "सटीक तिथि, नक्षत्र, योग, करण, शुभ मुहूर्त और चौघड़िया विवरण।",
    print: "प्रिंट करें",
    core: "मूल पंचांग",
    vara: "वार",
    masa: "मास",
    paksha: "पक्ष",
    ritu: "ऋतु",
    ayana: "अयन",
    sunRashi: "सूर्य राशि",
    moonRashi: "चन्द्र राशि",
    sunNakshatra: "सूर्य नक्षत्र",
    sunMoon: "सूर्य एवं चन्द्र",
    sunrise: "सूर्योदय",
    sunset: "सूर्यास्त",
    moonrise: "चन्द्रोदय",
    moonset: "चन्द्रास्त",
    muhurta: "शुभ एवं अशुभ काल",
    abhijit: "अभिजित मुहूर्त",
    brahma: "ब्रह्म मुहूर्त",
    rahu: "राहुकाल",
    yamaganda: "यमगंड काल",
    gulika: "गुलिक काल",
    tithi: "तिथि",
    nakshatra: "नक्षत्र",
    yoga: "योग",
    karana: "करण",
    dayChogh: "दिन का चौघड़िया",
    nightChogh: "रात्रि का चौघड़िया",
    festivals: "व्रत एवं त्यौहार",
  },
};

const safeStr = (v) => {
  if (v === null || v === undefined || v === "") return "Not available";
  if (typeof v === "string" || typeof v === "number") return String(v);
  if (typeof v === "object" && v.name) return v.name;
  return "Not available";
};

function TransitionList({ title, items }) {
  return (
    <div className="rounded-[22px] border border-gold/28 bg-ivory p-5 shadow-[var(--shadow-card)] sm:p-6">
      <h3 className="font-display text-2xl font-semibold text-charcoal">{title}</h3>
      <div className="mt-4 space-y-2.5">
        {Array.isArray(items) && items.length > 0 ? (
          items.map((item, idx) => (
            <div
              key={`${title}-${idx}`}
              className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-sandstone/55 px-4 py-3 text-sm"
            >
              <span className="font-semibold text-charcoal">{safeStr(item.name)}</span>
              <span className="tabular-nums text-xs font-medium text-ink-muted">
                {item.startTime || "Not available"} to {item.endTime || "Not available"}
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
          setError("Could not load Panchang timings. Check that the API server is running.");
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

  return (
    <section className={`bg-cream py-8 sm:py-12 ${lang === "hi" ? "font-devanagari" : ""}`}>
      <Container className="print-full space-y-6">
        <div className="no-print grid gap-3.5 rounded-[22px] border border-gold/28 bg-ivory p-4 shadow-[var(--shadow-card)] sm:p-5 md:grid-cols-12 md:items-center">
          <div className="relative md:col-span-3">
            <Calendar className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-saffron" />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              aria-label="Select date"
              className="tabular-nums min-h-[44px] w-full rounded-xl border border-rule bg-cream/60 py-2 pr-3 pl-10 text-sm text-charcoal focus:border-saffron focus:bg-white focus:outline-none"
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
                  className={`relative min-h-[30px] cursor-pointer rounded-full px-3.5 ${
                    opt.code === "hi" ? "font-devanagari" : ""
                  } ${lang === opt.code ? "text-white" : "text-ink-muted"}`}
                >
                  {lang === opt.code && (
                    <motion.span
                      layoutId="full-panchang-lang"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-forest"
                    />
                  )}
                  <span className="relative z-10">{opt.label}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="sacred-focus inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-gold/45 bg-ivory px-4 text-xs font-semibold text-charcoal transition-colors hover:border-saffron hover:text-saffron"
            >
              <Printer className="h-3.5 w-3.5" />
              {t.print}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-2 px-1">
          <div>
            <h2 className="font-display text-3xl font-semibold text-charcoal sm:text-4xl">
              {t.title}
            </h2>
            <p className="tabular-nums mt-0.5 text-sm text-ink-muted">
              {date}, {location.city}
              {location.state ? `, ${location.state}` : ""}, IST
            </p>
          </div>
        </div>

        {error && <AlertBanner type="error" message={error} />}

        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-24 animate-pulse rounded-[20px] bg-sandstone" />
            ))}
          </div>
        ) : panchang ? (
          <>
            <div className="rounded-[24px] border border-gold/28 bg-ivory p-6 shadow-[var(--shadow-card)] sm:p-7">
              <h3 className="font-display text-2xl font-semibold text-charcoal">
                {t.core}
              </h3>
              <dl className="mt-5 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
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
                    className="rounded-2xl border border-gold/20 bg-sandstone/55 px-4 py-3.5"
                  >
                    <dt className="text-[11px] font-semibold tracking-wide text-ink-muted uppercase">
                      {label}
                    </dt>
                    <dd className="mt-1 font-display text-xl font-semibold text-charcoal">
                      {safeStr(val)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              <div className="rounded-[24px] border border-gold/28 bg-ivory p-6 shadow-[var(--shadow-card)]">
                <h3 className="font-display text-2xl font-semibold text-charcoal">
                  {t.sunMoon}
                </h3>
                <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  {[
                    [t.sunrise, panchang.sunrise, Sun],
                    [t.sunset, panchang.sunset, Sun],
                    [t.moonrise, panchang.moonrise, Moon],
                    [t.moonset, panchang.moonset, Moon],
                  ].map(([label, val, Icon]) => (
                    <div
                      key={label}
                      className="flex items-center gap-3 rounded-2xl bg-sandstone/60 p-4"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-saffron-soft text-saffron">
                        <Icon className="h-4 w-4" strokeWidth={1.8} />
                      </span>
                      <div>
                        <dt className="text-xs text-ink-muted">{label}</dt>
                        <dd className="tabular-nums font-semibold text-charcoal">
                          {safeStr(val)}
                        </dd>
                      </div>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-[24px] border border-gold/28 bg-ivory p-6 shadow-[var(--shadow-card)]">
                <h3 className="font-display text-2xl font-semibold text-charcoal">
                  {t.muhurta}
                </h3>
                <dl className="mt-4 space-y-2.5 text-sm">
                  {[
                    [t.abhijit, panchang.abhijitMuhurta, "bg-sacred-green-bg text-forest"],
                    [t.brahma, panchang.brahmaMuhurta, "bg-sacred-green-bg text-forest"],
                    [t.rahu, panchang.rahuKalam, "bg-kumkum-bg text-kumkum"],
                    [t.yamaganda, panchang.yamagandaKalam, "bg-kumkum-bg text-kumkum"],
                    [t.gulika, panchang.gulikaKalam, "bg-sandstone text-charcoal"],
                  ].map(([label, win, badgeClass]) => (
                    <div
                      key={label}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-sandstone/40 px-4 py-2.5"
                    >
                      <dt className="font-medium text-charcoal">{label}</dt>
                      <dd className={`tabular-nums rounded-full px-3 py-0.5 text-xs font-semibold ${badgeClass}`}>
                        {win?.start ? `${win.start} to ${win.end}` : "Not available"}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <TransitionList title={t.tithi} items={panchang.tithi} />
              <TransitionList title={t.nakshatra} items={panchang.nakshatra} />
              <TransitionList title={t.yoga} items={panchang.yoga} />
              <TransitionList title={t.karana} items={panchang.karana} />
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              {[
                { title: t.dayChogh, list: panchang.choghadiya?.day || [] },
                { title: t.nightChogh, list: panchang.choghadiya?.night || [] },
              ].map((block) => (
                <div
                  key={block.title}
                  className="rounded-[22px] border border-gold/28 bg-ivory p-5 shadow-[var(--shadow-card)] sm:p-6"
                >
                  <h3 className="font-display text-2xl font-semibold text-charcoal">
                    {block.title}
                  </h3>
                  <div className="mt-4 space-y-2 text-sm">
                    {block.list.map((row, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between rounded-2xl bg-sandstone/45 px-4 py-2.5"
                      >
                        <div>
                          <span className="font-semibold text-charcoal">
                            {safeStr(row.name)}
                          </span>
                          {row.rating && (
                            <span className="ml-2 rounded-full bg-ivory px-2 py-0.5 text-[11px] font-medium text-ink-muted">
                              {safeStr(row.rating)}
                            </span>
                          )}
                        </div>
                        <span className="tabular-nums text-xs font-medium text-ink-muted">
                          {row.startTime || "Not available"} to {row.endTime || "Not available"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {Array.isArray(panchang.festivals) && panchang.festivals.length > 0 && (
              <div className="rounded-[22px] border border-gold/28 bg-ivory p-6 shadow-[var(--shadow-card)]">
                <h3 className="font-display text-2xl font-semibold text-charcoal">
                  {t.festivals}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {panchang.festivals.map((fest, i) => (
                    <li
                      key={i}
                      className="rounded-full bg-saffron-soft px-4 py-1.5 text-sm font-semibold text-charcoal"
                    >
                      {safeStr(fest)}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </>
        ) : null}
      </Container>
    </section>
  );
}
