"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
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
    title: "Complete Daily Panchang",
    subtitle: "Accurate tithi, nakshatra, yoga, karana, muhurta, and choghadiya timings.",
    print: "Print Sheet",
    core: "Core Almanac",
    vara: "Vara (Day)",
    masa: "Masa (Month)",
    paksha: "Paksha",
    ritu: "Ritu (Season)",
    ayana: "Ayana",
    sunRashi: "Sun Rashi",
    moonRashi: "Moon Rashi",
    sunNakshatra: "Sun Nakshatra",
    sunMoon: "Sun & Moon",
    sunrise: "Sunrise",
    sunset: "Sunset",
    moonrise: "Moonrise",
    moonset: "Moonset",
    muhurta: "Auspicious & Inauspicious Windows",
    abhijit: "Abhijit Muhurta",
    brahma: "Brahma Muhurta",
    rahu: "Rahu Kalam",
    yamaganda: "Yamaganda Kalam",
    gulika: "Gulika Kalam",
    tithi: "Tithi",
    nakshatra: "Nakshatra",
    yoga: "Yoga",
    karana: "Karana",
    dayChogh: "Day Choghadiya",
    nightChogh: "Night Choghadiya",
    festivals: "Festivals & Observances",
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
  if (v === null || v === undefined || v === "") return "—";
  if (typeof v === "string" || typeof v === "number") return String(v);
  if (typeof v === "object" && v.name) return v.name;
  return "—";
};

function TransitionList({ title, items }) {
  return (
    <div className="sacred-frame rounded-sm p-6">
      <h3 className="font-display text-2xl font-semibold text-brown">{title}</h3>
      <div className="mt-4 space-y-3">
        {Array.isArray(items) && items.length > 0 ? (
          items.map((item, idx) => (
            <div
              key={`${title}-${idx}`}
              className="flex flex-wrap items-center justify-between gap-2 border-t border-gold/25 pt-3 text-sm"
            >
              <span className="font-semibold text-brown">{safeStr(item.name)}</span>
              <span className="text-xs text-ink-muted">
                {item.startTime || "—"} &ndash; {item.endTime || "—"}
              </span>
            </div>
          ))
        ) : (
          <p className="text-sm text-ink-muted">—</p>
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
          setError("Could not load Panchang timings. Please ensure the API is running.");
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
    <section className={`py-12 sm:py-16 ${lang === "hi" ? "font-devanagari" : ""}`}>
      <Container className="print-full space-y-8">
        {/* Controls Toolbar */}
        <div className="no-print sacred-frame grid gap-4 rounded-sm p-5 md:grid-cols-12 md:items-center">
          <div className="relative md:col-span-3">
            <Calendar className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-saffron" />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              aria-label="Select date"
              className="w-full rounded-sm border border-gold/45 bg-ivory py-2.5 pl-9 pr-3 text-sm text-brown focus:border-saffron focus:outline-none"
            />
          </div>

          <div className="md:col-span-5">
            <LocationSearchInput value={location} onSelect={setLocation} />
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 md:col-span-4">
            <div className="inline-flex rounded-sm border border-gold/45 bg-ivory p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`cursor-pointer rounded-sm px-3 py-1.5 ${
                  lang === "en" ? "bg-brown text-cream" : "text-ink-muted"
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLang("hi")}
                className={`font-devanagari cursor-pointer rounded-sm px-3 py-1.5 ${
                  lang === "hi" ? "bg-brown text-cream" : "text-ink-muted"
                }`}
              >
                हिन्दी
              </button>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="sacred-focus inline-flex cursor-pointer items-center gap-2 rounded-sm border border-gold/55 bg-parchment px-4 py-2 text-xs font-semibold text-brown hover:border-saffron hover:text-saffron"
            >
              <Printer className="h-3.5 w-3.5" />
              {t.print}
            </button>
          </div>
        </div>

        {/* Printable Summary Header */}
        <div className="border-b border-gold/30 pb-4 text-center">
          <h2 className="font-display text-3xl font-semibold text-brown sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            {date} &middot; {location.city}
            {location.state ? `, ${location.state}` : ""} (IST)
          </p>
        </div>

        {error && <AlertBanner type="error" message={error} />}

        {loading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-24 animate-pulse rounded-sm bg-parchment" />
            ))}
          </div>
        ) : panchang ? (
          <>
            {/* Core Almanac Grid */}
            <div className="sacred-frame rounded-sm p-6 sm:p-8">
              <h3 className="font-display text-2xl font-semibold text-brown">
                {t.core}
              </h3>
              <dl className="mt-5 grid grid-cols-2 gap-6 sm:grid-cols-4">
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
                  <div key={label} className="border-t border-gold/25 pt-3">
                    <dt className="text-[11px] font-medium tracking-[0.12em] text-ink-muted uppercase">
                      {label}
                    </dt>
                    <dd className="mt-1 font-display text-xl font-semibold text-brown">
                      {safeStr(val)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Sun & Moon + Muhurta */}
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="sacred-frame rounded-sm p-6 sm:p-8">
                <h3 className="font-display text-2xl font-semibold text-brown">
                  {t.sunMoon}
                </h3>
                <dl className="mt-5 grid grid-cols-2 gap-5 text-sm">
                  {[
                    [t.sunrise, panchang.sunrise, Sun],
                    [t.sunset, panchang.sunset, Sun],
                    [t.moonrise, panchang.moonrise, Moon],
                    [t.moonset, panchang.moonset, Moon],
                  ].map(([label, val, Icon]) => (
                    <div key={label} className="flex items-center gap-3 rounded-sm border border-gold/25 bg-cream/70 p-3.5">
                      <Icon className="h-4 w-4 text-saffron" strokeWidth={1.7} />
                      <div>
                        <dt className="text-[11px] text-ink-muted uppercase">{label}</dt>
                        <dd className="font-semibold text-brown">{safeStr(val)}</dd>
                      </div>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="sacred-frame rounded-sm p-6 sm:p-8">
                <h3 className="font-display text-2xl font-semibold text-brown">
                  {t.muhurta}
                </h3>
                <dl className="mt-5 space-y-3 text-sm">
                  {[
                    [t.abhijit, panchang.abhijitMuhurta, "text-sacred-green"],
                    [t.brahma, panchang.brahmaMuhurta, "text-sacred-green"],
                    [t.rahu, panchang.rahuKalam, "text-sindoor"],
                    [t.yamaganda, panchang.yamagandaKalam, "text-sindoor"],
                    [t.gulika, panchang.gulikaKalam, "text-ink"],
                  ].map(([label, win, color]) => (
                    <div
                      key={label}
                      className="flex items-center justify-between border-t border-gold/20 pt-2.5"
                    >
                      <dt className="text-ink-muted">{label}</dt>
                      <dd className={`font-semibold ${color}`}>
                        {win?.start ? `${win.start} – ${win.end}` : "—"}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Transitions */}
            <div className="grid gap-6 md:grid-cols-2">
              <TransitionList title={t.tithi} items={panchang.tithi} />
              <TransitionList title={t.nakshatra} items={panchang.nakshatra} />
              <TransitionList title={t.yoga} items={panchang.yoga} />
              <TransitionList title={t.karana} items={panchang.karana} />
            </div>

            {/* Choghadiya */}
            <div className="grid gap-6 lg:grid-cols-2">
              {[
                { title: t.dayChogh, list: panchang.choghadiya?.day || [] },
                { title: t.nightChogh, list: panchang.choghadiya?.night || [] },
              ].map((block) => (
                <div key={block.title} className="sacred-frame rounded-sm p-6">
                  <h3 className="font-display text-2xl font-semibold text-brown">
                    {block.title}
                  </h3>
                  <div className="mt-4 divide-y divide-gold/20 text-sm">
                    {block.list.map((row, idx) => (
                      <div key={idx} className="flex items-center justify-between py-2.5">
                        <div>
                          <span className="font-semibold text-brown">{safeStr(row.name)}</span>
                          {row.rating && (
                            <span className="ml-2 text-xs text-ink-muted">
                              ({safeStr(row.rating)})
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-ink-muted">
                          {row.startTime || "—"} &ndash; {row.endTime || "—"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {Array.isArray(panchang.festivals) && panchang.festivals.length > 0 && (
              <div className="sacred-frame rounded-sm p-6">
                <h3 className="font-display text-2xl font-semibold text-brown">
                  {t.festivals}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {panchang.festivals.map((fest, i) => (
                    <li
                      key={i}
                      className="rounded-sm border border-gold/40 bg-parchment/70 px-3 py-1 text-sm text-brown"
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
