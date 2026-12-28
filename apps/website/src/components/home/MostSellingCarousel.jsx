"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SacredEmblem } from "@/components/ui/BrandMark";
import { poojaService } from "@/services/pooja.service";
import { getMediaUrl } from "@/lib/media";

function CarouselCard({ pooja }) {
  const imageUrl = getMediaUrl(pooja?.poojaThumbnail);
  const categoryName = pooja?.poojaCategory?.categoryName || "Vedic Ritual";

  return (
    <Link
      href={`/poojas/${pooja._id}`}
      className="surface-card sacred-focus group mx-3 flex w-[300px] shrink-0 flex-col overflow-hidden hover:-translate-y-1 sm:w-[340px]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-parchment">
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl}
            alt={pooja.title}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-parchment text-ink-muted">
            <SacredEmblem className="h-10 w-10 opacity-45" />
          </div>
        )}
        {pooja.isMostSelling && (
          <span className="absolute top-3 left-3 rounded-full bg-twilight px-3 py-1 text-[11px] font-semibold text-chalk">
            Most Selling
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium text-ink-muted">{categoryName}</p>
        <h3 className="mt-1 font-display text-xl leading-snug font-semibold text-brown transition-colors group-hover:text-saffron sm:text-[1.4rem]">
          {pooja.title}
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-ink-muted">
          {pooja.poojaDescription}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-rule pt-4">
          <span className="tabular-nums font-display text-xl font-semibold text-brown">
            {pooja.price ? `₹${pooja.price}` : "On Consultation"}
          </span>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-saffron transition-transform group-hover:translate-x-0.5">
            Book now
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function MostSellingCarousel() {
  const [poojas, setPoojas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [paused, setPaused] = useState(false);
  const scrollerRef = useRef(null);
  const pendingScrollRef = useRef(0);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const res = await poojaService.getMostSelling({ limit: 12 });
        let list = Array.isArray(res?.poojas) ? res.poojas : [];
        if (list.length === 0) {
          const fallback = await poojaService.getPoojas({ page: 1, limit: 8 });
          list = Array.isArray(fallback?.poojas) ? fallback.poojas : [];
        }
        if (active) setPoojas(list);
      } catch {
        if (active) setPoojas([]);
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (paused && pendingScrollRef.current && scrollerRef.current) {
      scrollerRef.current.scrollBy({
        left: pendingScrollRef.current * 360,
        behavior: "smooth",
      });
      pendingScrollRef.current = 0;
    }
  }, [paused]);

  const nudgeScroll = (direction) => {
    if (!paused) {
      pendingScrollRef.current = direction;
      setPaused(true);
      return;
    }
    scrollerRef.current?.scrollBy({
      left: direction * 360,
      behavior: "smooth",
    });
  };

  const shouldMarquee = poojas.length >= 2 && !paused;
  const displayItems = shouldMarquee ? [...poojas, ...poojas] : poojas;

  return (
    <section className="overflow-hidden bg-cream py-18 sm:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl leading-[1.1] font-semibold tracking-[-0.025em] text-brown sm:text-5xl">
              Most Selling Poojas
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              Book directly without creating an account and receive a unique
              Booking ID by email to track every step.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {poojas.length >= 2 && (
              <div className="hidden items-center gap-2 sm:flex">
                <button
                  type="button"
                  onClick={() => nudgeScroll(-1)}
                  aria-label="Scroll previous"
                  className="sacred-focus flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-rule bg-white text-brown transition-colors hover:border-brown"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.8} />
                </button>
                <button
                  type="button"
                  onClick={() => nudgeScroll(1)}
                  aria-label="Scroll next"
                  className="sacred-focus flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-rule bg-white text-brown transition-colors hover:border-brown"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                </button>
              </div>
            )}

            <Link
              href="/book-pooja"
              className="sacred-focus inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-twilight px-5 text-sm font-semibold text-chalk transition-colors hover:bg-twilight-soft"
            >
              View all poojas
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </Container>

      <div className="mt-12">
        {loading ? (
          <Container>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-[14px] bg-white shadow-[var(--shadow-card)]"
                >
                  <div className="aspect-[4/3] w-full animate-pulse bg-parchment" />
                  <div className="space-y-3 p-5">
                    <div className="h-3 w-20 animate-pulse rounded bg-parchment" />
                    <div className="h-6 w-3/4 animate-pulse rounded bg-parchment" />
                  </div>
                </div>
              ))}
            </div>
          </Container>
        ) : poojas.length === 0 ? (
          <Container>
            <div className="hairline-panel max-w-2xl p-8 sm:p-10">
              <h3 className="font-display text-2xl font-semibold text-brown">
                No poojas are highlighted yet
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Mark offerings as Most Selling in the Admin Panel to showcase
                them here, or reach out to consult a panditji for custom
                ceremonies.
              </p>
              <Link
                href="/consult-panditji"
                className="sacred-focus mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-saffron px-6 text-sm font-semibold text-white transition-colors hover:bg-saffron-deep"
              >
                Consult a Panditji
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Container>
        ) : shouldMarquee ? (
          <div className="marquee-wrapper relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-cream to-transparent sm:w-20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-cream to-transparent sm:w-20"
            />
            <div className="marquee-track py-3">
              {displayItems.map((pooja, idx) => (
                <CarouselCard key={`${pooja._id}-${idx}`} pooja={pooja} />
              ))}
            </div>
          </div>
        ) : (
          <div
            ref={scrollerRef}
            className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 pt-2 pb-4 sm:px-8"
          >
            {poojas.map((pooja) => (
              <CarouselCard key={pooja._id} pooja={pooja} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
