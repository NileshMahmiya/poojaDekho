"use client";

import React, { useCallback, useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MandalaWatermark } from "@/components/ui/BrandMark";
import { poojaService } from "@/services/pooja.service";

const FALLBACK_MANTRA =
  "Om Sarve Bhavantu Sukhinah, Sarve Santu Niramayah. Sarve Bhadrani Pashyantu, Ma Kashchid Duhkhabhag Bhavet.";

export function DailyMantraBanner() {
  const [mantra, setMantra] = useState("");
  const [loading, setLoading] = useState(true);
  const [isFallback, setIsFallback] = useState(false);

  const loadMantra = useCallback(async () => {
    setLoading(true);
    try {
      const data = await poojaService.getRandomMantra();
      const text = data?.mantra?.mantra;
      if (text) {
        setMantra(text);
        setIsFallback(false);
      } else {
        setMantra(FALLBACK_MANTRA);
        setIsFallback(true);
      }
    } catch {
      setMantra(FALLBACK_MANTRA);
      setIsFallback(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMantra();
  }, [loadMantra]);

  return (
    <section
      aria-label="Daily Sacred Mantra"
      className="relative overflow-hidden border-y border-gold/40 bg-brown py-12 text-cream"
    >
      <MandalaWatermark className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 text-gold-light opacity-[0.06]" />

      <Container className="relative text-center">
        <p className="text-[11px] font-medium tracking-[0.26em] text-gold-light uppercase">
          {isFallback ? "Shanti Mantra" : "Mantra of the Moment"}
        </p>

        <div className="mx-auto mt-4 min-h-[3.5rem] max-w-3xl">
          {loading ? (
            <div className="mx-auto h-7 w-3/4 animate-pulse rounded-sm bg-cream/10" />
          ) : (
            <blockquote className="font-display text-2xl leading-relaxed italic text-cream sm:text-[1.9rem]">
              &ldquo;{mantra}&rdquo;
            </blockquote>
          )}
        </div>

        <button
          type="button"
          onClick={loadMantra}
          disabled={loading}
          className="sacred-focus mt-6 inline-flex cursor-pointer items-center gap-2 rounded-sm border border-gold-light/35 px-4 py-1.5 text-[11px] font-medium tracking-[0.14em] text-gold-light uppercase transition-colors hover:border-gold-light hover:bg-gold-light/10 disabled:opacity-60"
        >
          <RefreshCw
            className={`h-3 w-3 ${loading ? "animate-spin" : ""}`}
            strokeWidth={1.8}
          />
          <span>Another Mantra</span>
        </button>
      </Container>
    </section>
  );
}
