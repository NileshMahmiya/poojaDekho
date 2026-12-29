"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SacredEmblem } from "@/components/ui/BrandMark";
import { poojaService } from "@/services/pooja.service";
import { getMediaUrl } from "@/lib/media";

function CarouselCard({ pooja }) {
  const imageUrl = getMediaUrl(pooja?.poojaThumbnail);
  const categoryName = pooja?.poojaCategory?.categoryName || "Vedic Ritual";

  return (
    <SpotlightCard
      as={Link}
      href={`/poojas/${pooja._id}`}
      className="sacred-focus group mx-3 flex w-[300px] shrink-0 flex-col hover:-translate-y-1.5 sm:w-[345px]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-parchment">
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl}
            alt={pooja.title}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.06]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1A2034] to-[#0D101B] text-gold-light">
            <SacredEmblem className="h-11 w-11 opacity-60" />
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0D101A] to-transparent"
        />
        {pooja.isMostSelling && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-saffron/45 bg-[#0A0D16]/85 px-3 py-1 text-[11px] font-semibold text-gold-light backdrop-blur-md">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-saffron" />
            Most Selling
          </span>
        )}
      </div>

      <div className="relative z-10 flex flex-1 flex-col p-5">
        <p className="text-xs font-medium text-cyan">{categoryName}</p>
        <h3 className="mt-1.5 font-display text-xl leading-snug font-semibold text-chalk transition-colors group-hover:text-saffron sm:text-[1.4rem]">
          {pooja.title}
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-mist">
          {pooja.poojaDescription}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
          <span className="tabular-nums font-display text-2xl font-semibold text-chalk">
            {pooja.price ? `₹${pooja.price}` : "Consult"}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-saffron/15 px-3 py-1.5 text-xs font-semibold text-saffron transition-all group-hover:bg-saffron group-hover:text-white">
            Book now
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={2.2} />
          </span>
        </div>
      </div>
    </SpotlightCard>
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
        left: pendingScrollRef.current * 365,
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
      left: direction * 365,
      behavior: "smooth",
    });
  };

  const shouldMarquee = poojas.length >= 2 && !paused;
  const displayItems = shouldMarquee ? [...poojas, ...poojas] : poojas;

  return (
    <section className="relative overflow-hidden py-20 sm:py-26">
      <Container>
        <MotionReveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-chalk sm:text-5xl">
              Most Selling Poojas
            </h2>
            <p className="mt-3 text-base leading-relaxed text-mist">
              Book instantly without creating an account and track your ritual
              live using the Booking ID emailed to you.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {poojas.length >= 2 && (
              <div className="hidden items-center gap-2 sm:flex">
                <button
                  type="button"
                  onClick={() => nudgeScroll(-1)}
                  aria-label="Scroll previous"
                  className="sacred-focus flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/14 bg-white/5 text-chalk transition-all hover:border-saffron hover:bg-saffron/15"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.9} />
                </button>
                <button
                  type="button"
                  onClick={() => nudgeScroll(1)}
                  aria-label="Scroll next"
                  className="sacred-focus flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/14 bg-white/5 text-chalk transition-all hover:border-saffron hover:bg-saffron/15"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.9} />
                </button>
              </div>
            )}

            <Link
              href="/book-pooja"
              className="sacred-focus inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/6 px-5 text-sm font-semibold text-chalk transition-all hover:border-saffron/55 hover:bg-white/10"
            >
              View all poojas
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
          </div>
        </MotionReveal>
      </Container>

      <div className="mt-12">
        {loading ? (
          <Container>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="glass-panel overflow-hidden">
                  <div className="aspect-[4/3] w-full animate-pulse bg-white/5" />
                  <div className="space-y-3 p-5">
                    <div className="h-3 w-20 animate-pulse rounded bg-white/8" />
                    <div className="h-6 w-3/4 animate-pulse rounded bg-white/8" />
                  </div>
                </div>
              ))}
            </div>
          </Container>
        ) : poojas.length === 0 ? (
          <Container>
            <SpotlightCard className="max-w-2xl p-9">
              <h3 className="font-display text-2xl font-semibold text-chalk">
                No poojas highlighted yet
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                Toggle &ldquo;Most Selling&rdquo; in the Admin Panel to populate
                this live carousel, or request custom ritual guidance directly.
              </p>
              <Link
                href="/consult-panditji"
                className="solar-btn sacred-focus mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl px-6 text-sm font-semibold"
              >
                Consult a Panditji
                <ArrowRight className="h-4 w-4" />
              </Link>
            </SpotlightCard>
          </Container>
        ) : shouldMarquee ? (
          <div className="marquee-wrapper relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#07080D] to-transparent sm:w-24"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#07080D] to-transparent sm:w-24"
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
