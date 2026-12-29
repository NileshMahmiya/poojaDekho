"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Calendar, Moon, Printer, Sun } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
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
    print: "Print sheet",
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
    <SpotlightCard className="p-6">
      <h3 className="font-display text-2xl font-semibold text-chalk">{title}</h3>
      <div className="mt-4 divide-y divide-white/10">
        {Array.isArray(items) && items.length > 0 ? (
          items.map((item, idx) => (
            <div
              key={`${title}-${idx}`}
              className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
            >
              <span className="font-semibold text-chalk">{safeStr(item.name)}</span>
              <span className="tabular-nums text-xs text-mist">
                {item.startTime || "—"} &ndash; {item.endTime || "—"}
              </span>
            </div>
          ))
        ) : (
          <p className="py-3 text-sm text-mist">—</p>
        )}
      </div>
    </SpotlightCard>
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
    <section className={`bg-void py-12 sm:py-16 ${lang === "hi" ? "font-devanagari" : ""}`}>
      <Container className="print-full space-y-8">
        <div className="no-print glass-panel grid gap-4 p-4 sm:p-5 md:grid-cols-12 md:items-center">
          <div className="relative md:col-span-3">
            <Calendar className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-saffron" />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              aria-label="Select date"
              className="tabular-nums min-h-[44px] w-full rounded-xl border border-white/12 bg-[#080A12] py-2.5 pr-3 pl-10 text-sm text-chalk focus:border-saffron focus:outline-none"
            />
          </div>

          <div className="md:col-span-5">
            <LocationSearchInput value={location} onSelect={setLocation} />
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 md:col-span-4">
            <div className="inline-flex rounded-full border border-white/12 bg-[#080A12] p-1 text-xs font-semibold">
              {[
                { code: "en", label: "English" },
                { code: "hi", label: "हिन्दी" },
              ].map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLang(opt.code)}
                  className={`relative min-h-[32px] cursor-pointer rounded-full px-3.5 ${
                    opt.code === "hi" ? "font-devanagari" : ""
                  } ${lang === opt.code ? "text-white" : "text-mist"}`}
                >
                  {lang === opt.code && (
                    <motion.span
                      layoutId="full-panchang-lang"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-0 rounded-full bg-saffron"
                    />
                  )}
                  <span className="relative z-10">{opt.label}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="sacred-focus inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 text-xs font-semibold text-chalk hover:border-saffron"
            >
              <Printer className="h-3.5 w-3.5" />
              {t.print}
            </button>
          </div>
        </div>

        <div className="border-b border-white/10 pb-5">
          <h2 className="font-display text-3xl font-semibold text-chalk sm:text-4xl">
            {t.title}
          </h2>
          <p className="tabular-nums mt-1 text-sm text-mist">
            {date} &middot; {location.city}
            {location.state ? `, ${location.state}` : ""} (IST)
          </p>
        </div>

        {error && <AlertBanner type="error" message={error} />}

        {loading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="glass-panel h-24 animate-pulse" />
            ))}
          </div>
        ) : panchang ? (
          <>
            <div className="glass-panel p-6 sm:p-8">
              <h3 className="font-display text-2xl font-semibold text-chalk">
                {t.core}
              </h3>
              <dl className="mt-6 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4">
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
                  <div key={label} className="border-t border-white/10 pt-3.5">
                    <dt className="text-xs font-medium text-mist">{label}</dt>
                    <dd className="mt-1 font-display text-xl font-semibold text-gold-light">
                      {safeStr(val)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="glass-panel p-6 sm:p-8">
                <h3 className="font-display text-2xl font-semibold text-chalk">
                  {t.sunMoon}
                </h3>
                <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
                  {[
                    [t.sunrise, panchang.sunrise, Sun, "text-gold-light"],
                    [t.sunset, panchang.sunset, Sun, "text-saffron"],
                    [t.moonrise, panchang.moonrise, Moon, "text-cyan"],
                    [t.moonset, panchang.moonset, Moon, "text-mist"],
                  ].map(([label, val, Icon, color]) => (
                    <div
                      key={label}
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0A0D16] p-4"
                    >
                      <Icon className={`h-4 w-4 ${color}`} strokeWidth={2} />
                      <div>
                        <dt className="text-xs text-mist">{label}</dt>
                        <dd className="tabular-nums font-semibold text-chalk">
                          {safeStr(val)}
                        </dd>
                      </div>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="glass-panel p-6 sm:p-8">
                <h3 className="font-display text-2xl font-semibold text-chalk">
                  {t.muhurta}
                </h3>
                <dl className="mt-5 divide-y divide-white/10 text-sm">
                  {[
                    [t.abhijit, panchang.abhijitMuhurta, "text-sacred-green"],
                    [t.brahma, panchang.brahmaMuhurta, "text-sacred-green"],
                    [t.rahu, panchang.rahuKalam, "text-kumkum"],
                    [t.yamaganda, panchang.yamagandaKalam, "text-kumkum"],
                    [t.gulika, panchang.gulikaKalam, "text-ink"],
                  ].map(([label, win, color]) => (
                    <div key={label} className="flex items-center justify-between py-3">
                      <dt className="text-mist">{label}</dt>
                      <dd className={`tabular-nums font-semibold ${color}`}>
                        {win?.start ? `${win.start} – ${win.end}` : "—"}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <TransitionList title={t.tithi} items={panchang.tithi} />
              <TransitionList title={t.nakshatra} items={panchang.nakshatra} />
              <TransitionList title={t.yoga} items={panchang.yoga} />
              <TransitionList title={t.karana} items={panchang.karana} />
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {[
                { title: t.dayChogh, list: panchang.choghadiya?.day || [] },
                { title: t.nightChogh, list: panchang.choghadiya?.night || [] },
              ].map((block) => (
                <div key={block.title} className="glass-panel p-6">
                  <h3 className="font-display text-2xl font-semibold text-chalk">
                    {block.title}
                  </h3>
                  <div className="mt-4 divide-y divide-white/10 text-sm">
                    {block.list.map((row, idx) => (
                      <div key={idx} className="flex items-center justify-between py-3">
                        <div>
                          <span className="font-semibold text-chalk">
                            {safeStr(row.name)}
                          </span>
                          {row.rating && (
                            <span className="ml-2 text-xs text-mist">
                              ({safeStr(row.rating)})
                            </span>
                          )}
                        </div>
                        <span className="tabular-nums text-xs text-mist">
                          {row.startTime || "—"} &ndash; {row.endTime || "—"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {Array.isArray(panchang.festivals) && panchang.festivals.length > 0 && (
              <div className="glass-panel p-6">
                <h3 className="font-display text-2xl font-semibold text-chalk">
                  {t.festivals}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {panchang.festivals.map((fest, i) => (
                    <li
                      key={i}
                      className="rounded-full border border-gold/35 bg-gold/10 px-3.5 py-1.5 text-sm font-medium text-gold-light"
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
