"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LotusOrnament, Reveal } from "@/components/ui/motion";
import { SacredEmblem } from "@/components/ui/BrandMark";
import { poojaService } from "@/services/pooja.service";
import { getMediaUrl } from "@/lib/media";

/**
 * Reference-style rounded white pooja card with inset photo and circular arrow button.
 */
function PoojaCard({ pooja }) {
  const imageUrl = getMediaUrl(pooja?.poojaThumbnail);

  return (
    <Link
      href={`/poojas/${pooja._id}`}
      className="pooja-card sacred-focus group mx-3 flex w-[275px] shrink-0 flex-col p-3 sm:w-[295px]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-sandstone">
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl}
            alt={pooja.title}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-400 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-sandstone text-gold">
            <SacredEmblem className="h-10 w-10 opacity-70" />
          </div>
        )}
        {pooja.isMostSelling && (
          <span className="absolute top-2.5 left-2.5 rounded-full bg-forest px-2.5 py-0.5 text-[10px] font-semibold text-white">
            Most Selling
          </span>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 px-1.5 pt-3.5 pb-1">
        <div className="min-w-0">
          <h3 className="truncate font-display text-xl font-semibold text-charcoal transition-colors group-hover:text-saffron">
            {pooja.title}
          </h3>
          <p className="tabular-nums mt-0.5 text-xs font-medium text-ink-muted">
            {pooja.price ? `From ₹${pooja.price}` : "Price on request"}
          </p>
        </div>

        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-cream text-charcoal transition-all duration-300 group-hover:border-saffron group-hover:bg-saffron group-hover:text-white">
          <ArrowRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
            strokeWidth={1.8}
          />
        </span>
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
        left: pendingScrollRef.current * 320,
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
      left: direction * 320,
      behavior: "smooth",
    });
  };

  const shouldMarquee = poojas.length >= 2 && !paused;
  const displayItems = shouldMarquee ? [...poojas, ...poojas] : poojas;

  return (
    <section className="overflow-hidden bg-cream py-14 sm:py-18">
      <Container>
        <Reveal className="text-center">
          <h2 className="font-display text-4xl font-semibold text-charcoal sm:text-[2.85rem]">
            Popular Poojas
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            Choose from authentic Vedic rituals booked directly online
          </p>
          <LotusOrnament className="mt-3" />
        </Reveal>
      </Container>

      <div className="relative mt-9">
        {loading ? (
          <Container>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="rounded-[20px] border border-rule bg-ivory p-3">
                  <div className="aspect-[4/3] animate-pulse rounded-2xl bg-sandstone" />
                  <div className="mt-3 h-5 w-2/3 animate-pulse rounded bg-sandstone" />
                </div>
              ))}
            </div>
          </Container>
        ) : poojas.length === 0 ? (
          <Container>
            <div className="editorial-panel mx-auto max-w-2xl p-8 text-center">
              <h3 className="font-display text-2xl font-semibold text-charcoal">
                Pooja offerings will appear here
              </h3>
              <p className="mt-2 text-sm text-ink-muted">
                Mark poojas as Most Selling in the Admin Panel to showcase them
                in this carousel.
              </p>
              <Link
                href="/consult-panditji"
                className="sacred-focus mt-5 inline-flex h-10 items-center gap-2 rounded-full bg-saffron px-6 text-xs font-semibold text-white hover:bg-saffron-deep"
              >
                <span>Consult a Panditji</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Container>
        ) : (
          <div className="relative">
            {poojas.length >= 2 && (
              <>
                <button
                  type="button"
                  onClick={() => nudgeScroll(-1)}
                  aria-label="Scroll previous"
                  className="sacred-focus absolute top-1/2 left-4 z-20 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-gold/45 bg-ivory text-charcoal shadow-md transition-colors hover:border-saffron hover:text-saffron lg:flex"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => nudgeScroll(1)}
                  aria-label="Scroll next"
                  className="sacred-focus absolute top-1/2 right-4 z-20 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-gold/45 bg-ivory text-charcoal shadow-md transition-colors hover:border-saffron hover:text-saffron lg:flex"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </>
            )}

            {shouldMarquee ? (
              <div className="marquee-wrapper relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-cream to-transparent sm:w-20"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-cream to-transparent sm:w-20"
                />
                <div className="marquee-track py-2">
                  {displayItems.map((pooja, idx) => (
                    <PoojaCard key={`${pooja._id}-${idx}`} pooja={pooja} />
                  ))}
                </div>
              </div>
            ) : (
              <div
                ref={scrollerRef}
                className="mx-auto flex max-w-7xl justify-center gap-1 overflow-x-auto px-5 py-2"
              >
                {poojas.map((pooja) => (
                  <PoojaCard key={pooja._id} pooja={pooja} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
