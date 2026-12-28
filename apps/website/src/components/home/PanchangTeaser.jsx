"use client";

import React, { useEffect, useState } from "react";
import { Sunrise, Sunset } from "lucide-react";
import { Container } from "@/components/ui/Container";
import {
  LotusDivider,
  MandalaWatermark,
  SacredEmblem,
} from "@/components/ui/BrandMark";
import {
  PANCHANG_CITIES,
  panchangService,
} from "@/services/panchang.service";

const VARA_NAMES = [
  "Ravivara (Sun)",
  "Somavara (Mon)",
  "Mangalavara (Tue)",
  "Budhavara (Wed)",
  "Guruvara (Thu)",
  "Shukravara (Fri)",
  "Shanivara (Sat)",
];

const formatVara = (vara) => {
  if (typeof vara === "number" && VARA_NAMES[vara]) return VARA_NAMES[vara];
  if (typeof vara === "string" && vara.trim()) return vara;
  if (vara && typeof vara === "object" && vara.name) return vara.name;
  return "—";
};

const formatPanchangValue = (value) => {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "string" || typeof value === "number") return String(value);
  if (typeof value === "object") {
    if (value.name) {
      return value.isAdhika ? `Adhika ${value.name}` : value.name;
    }
    return "—";
  }
  return "—";
};

function PanchangCell({ label, value }) {
  return (
    <div className="border-t border-gold/30 pt-3.5">
      <dt className="text-[10px] font-medium tracking-[0.18em] text-ink-muted uppercase">
        {label}
      </dt>
      <dd className="mt-1 font-display text-xl font-semibold text-brown">
        {formatPanchangValue(value)}
      </dd>
    </div>
  );
}

export function PanchangTeaser() {
  const [selectedCity, setSelectedCity] = useState(PANCHANG_CITIES[0].city);
  const [panchang, setPanchang] = useState(null);
  const [loading, setLoading] = useState(true);
  const [offline, setOffline] = useState(false);

  const locationObj =
    PANCHANG_CITIES.find((c) => c.city === selectedCity) || PANCHANG_CITIES[0];

  useEffect(() => {
    let active = true;
    setLoading(true);
    setOffline(false);

    panchangService
      .getTodayPanchang(locationObj)
      .then((res) => {
        if (!active) return;
        setPanchang(res?.panchang || null);
      })
      .catch(() => {
        if (!active) return;
        setPanchang(null);
        setOffline(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [locationObj]);

  const now = new Date();
  const dayNumber = new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    timeZone: "Asia/Kolkata",
  }).format(now);
  const weekday = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    timeZone: "Asia/Kolkata",
  }).format(now);
  const monthYear = new Intl.DateTimeFormat("en-IN", {
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(now);

  const firstTithi = panchang?.tithi?.[0]?.name;
  const firstNakshatra = panchang?.nakshatra?.[0]?.name;
  const firstYoga = panchang?.yoga?.[0]?.name;

  return (
    <section
      id="panchang"
      className="border-y border-gold/25 bg-parchment/70 py-20 sm:py-24"
    >
      <Container>
        <div className="sacred-frame overflow-hidden rounded-sm">
          <div className="grid lg:grid-cols-12">
            {/* Printed Almanac Folio Column */}
            <div className="relative flex min-h-[260px] flex-col items-center justify-center overflow-hidden bg-brown p-10 text-center lg:col-span-4">
              <MandalaWatermark className="pointer-events-none absolute -top-24 -left-24 h-[340px] w-[340px] text-gold-light opacity-[0.07]" />
              <div className="pointer-events-none absolute inset-4 border border-gold-light/25" />

              <div className="relative z-10 flex flex-col items-center">
                <SacredEmblem className="h-9 w-9 text-gold-light" />
                <p className="mt-4 text-[11px] tracking-[0.24em] text-gold-light uppercase">
                  Dainik Panchang
                </p>
                <p
                  suppressHydrationWarning
                  className="mt-3 font-display text-7xl leading-none font-normal text-cream"
                >
                  {dayNumber}
                </p>
                <p
                  suppressHydrationWarning
                  className="mt-2 font-display text-2xl font-medium text-gold-light"
                >
                  {monthYear}
                </p>
                <p
                  suppressHydrationWarning
                  className="mt-1 text-xs tracking-[0.14em] text-cream/75 uppercase"
                >
                  {weekday}
                </p>
                <LotusDivider tone="light" className="my-5" />
                <p className="text-[11px] text-cream/65">
                  Indian Standard Time (IST)
                </p>
              </div>
            </div>

            {/* Live Panchang Readings Column */}
            <div className="relative z-10 p-8 sm:p-10 lg:col-span-8 lg:p-12">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-3xl font-semibold text-brown sm:text-4xl">
                    Today&rsquo;s Auspicious Almanac
                  </h2>
                  <p className="mt-1 text-sm text-ink-muted">
                    Check key Vedic timings before scheduling your sankalp.
                  </p>
                </div>

                <div>
                  <label htmlFor="panchang-city" className="sr-only">
                    Select city
                  </label>
                  <select
                    id="panchang-city"
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="sacred-focus cursor-pointer rounded-sm border border-gold/50 bg-ivory px-3.5 py-2 text-xs font-medium tracking-[0.06em] text-brown"
                  >
                    {PANCHANG_CITIES.map((c) => (
                      <option key={c.city} value={c.city}>
                        {c.city}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {loading ? (
                <div className="mt-9 grid grid-cols-2 gap-6 sm:grid-cols-3">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div
                      key={i}
                      className="space-y-2 border-t border-gold/25 pt-3.5"
                    >
                      <div className="h-2.5 w-16 animate-pulse rounded-sm bg-parchment" />
                      <div className="h-6 w-24 animate-pulse rounded-sm bg-parchment" />
                    </div>
                  ))}
                </div>
              ) : offline || !panchang ? (
                <div className="mt-9 rounded-sm border border-gold/35 bg-cream/70 p-6 text-sm leading-relaxed text-ink-muted">
                  Live Panchang readings appear automatically when the PoojaDekho
                  API server is running on{" "}
                  <span className="font-medium text-brown">localhost:8000</span>.
                </div>
              ) : (
                <>
                  <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3">
                    <PanchangCell label="Vara (Day)" value={formatVara(panchang.vara)} />
                    <PanchangCell label="Tithi" value={firstTithi} />
                    <PanchangCell label="Nakshatra" value={firstNakshatra} />
                    <PanchangCell label="Paksha" value={panchang.paksha} />
                    <PanchangCell label="Masa" value={panchang.masa} />
                    <PanchangCell label="Yoga" value={firstYoga} />
                  </dl>

                  <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-gold/30 pt-5 text-sm text-brown">
                    <span className="inline-flex items-center gap-2">
                      <Sunrise
                        className="h-4 w-4 text-saffron"
                        strokeWidth={1.7}
                      />
                      <span className="text-ink-muted">Sunrise:</span>
                      <span className="font-medium">
                        {panchang.sunrise || "—"}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Sunset
                        className="h-4 w-4 text-saffron"
                        strokeWidth={1.7}
                      />
                      <span className="text-ink-muted">Sunset:</span>
                      <span className="font-medium">
                        {panchang.sunset || "—"}
                      </span>
                    </span>
                    {panchang.abhijitMuhurta?.start && (
                      <span className="text-xs text-ink-muted">
                        Abhijit Muhurta:{" "}
                        <strong className="font-medium text-brown">
                          {panchang.abhijitMuhurta.start} &ndash;{" "}
                          {panchang.abhijitMuhurta.end}
                        </strong>
                      </span>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
