"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LotusDivider, SacredEmblem } from "@/components/ui/BrandMark";
import { poojaService } from "@/services/pooja.service";
import { getMediaUrl } from "@/lib/media";

function CarouselCard({ pooja }) {
  const imageUrl = getMediaUrl(pooja?.poojaThumbnail);
  const categoryName = pooja?.poojaCategory?.categoryName || "Vedic Ritual";

  return (
    <Link
      href={`/poojas/${pooja._id}`}
      className="sacred-frame sacred-focus group mx-3 flex w-[290px] shrink-0 flex-col overflow-hidden rounded-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/70 sm:w-[320px]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-parchment">
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl}
            alt={pooja.title}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-parchment text-gold">
            <SacredEmblem className="h-11 w-11 opacity-65" />
          </div>
        )}
        {pooja.isMostSelling && (
          <span className="absolute top-3 left-3 rounded-sm bg-sindoor px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-cream uppercase">
            Most Revered
          </span>
        )}
      </div>

      <div className="relative z-10 flex flex-1 flex-col p-5">
        <p className="text-[10px] font-semibold tracking-[0.18em] text-saffron uppercase">
          {categoryName}
        </p>
        <h3 className="mt-1.5 font-display text-2xl leading-snug font-semibold text-brown">
          {pooja.title}
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
          {pooja.poojaDescription}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-gold/25 pt-3.5">
          <span className="font-display text-xl font-semibold text-brown">
            {pooja.price ? `₹${pooja.price}` : "On Consultation"}
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.12em] text-saffron uppercase transition-transform group-hover:translate-x-0.5">
            Book Now
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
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
          // Graceful fallback to recent poojas if none marked most-selling yet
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
        left: pendingScrollRef.current * 340,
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
      left: direction * 340,
      behavior: "smooth",
    });
  };

  // Duplicate list for seamless CSS marquee loop when there are multiple poojas
  const shouldMarquee = poojas.length >= 2 && !paused;
  const displayItems = shouldMarquee ? [...poojas, ...poojas] : poojas;

  return (
    <section className="overflow-hidden py-18 sm:py-22">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.24em] text-sindoor uppercase">
              Most Selling Poojas
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold text-brown sm:text-[2.75rem]">
              Sacred Ceremonies Families Trust
            </h2>
            <p className="mt-2 max-w-xl text-sm text-ink-muted sm:text-base">
              Book directly without signing in — receive a unique Booking ID by
              email to track every step.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {poojas.length >= 2 && (
              <div className="hidden items-center gap-1.5 sm:flex">
                <button
                  type="button"
                  onClick={() => nudgeScroll(-1)}
                  aria-label="Scroll previous"
                  className="sacred-focus flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm border border-gold/45 bg-ivory text-brown transition-colors hover:border-saffron hover:text-saffron"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.7} />
                </button>
                <button
                  type="button"
                  onClick={() => nudgeScroll(1)}
                  aria-label="Scroll next"
                  className="sacred-focus flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm border border-gold/45 bg-ivory text-brown transition-colors hover:border-saffron hover:text-saffron"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
                </button>
              </div>
            )}

            <Link
              href="/book-pooja"
              className="sacred-focus inline-flex items-center gap-1.5 rounded-sm border border-brown/30 px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-brown uppercase transition-colors hover:border-saffron hover:text-saffron"
            >
              View All Poojas
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
            </Link>
          </div>
        </div>
      </Container>

      <div className="mt-10">
        {loading ? (
          <Container>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-sm border border-gold/25 bg-ivory"
                >
                  <div className="aspect-[4/3] w-full animate-pulse bg-parchment" />
                  <div className="space-y-2.5 p-5">
                    <div className="h-3 w-20 animate-pulse rounded-sm bg-parchment" />
                    <div className="h-6 w-3/4 animate-pulse rounded-sm bg-parchment" />
                  </div>
                </div>
              ))}
            </div>
          </Container>
        ) : poojas.length === 0 ? (
          <Container>
            <div className="sacred-frame mx-auto max-w-xl rounded-sm px-8 py-12 text-center">
              <SacredEmblem className="mx-auto h-11 w-11 text-gold" />
              <h3 className="mt-4 font-display text-2xl font-semibold text-brown">
                Sacred offerings are being prepared
              </h3>
              <LotusDivider className="my-3" />
              <p className="text-sm text-ink-muted">
                Mark poojas as Most Selling in the Admin Panel to showcase them
                in this carousel, or reach out to consult a panditji directly.
              </p>
              <Link
                href="/consult-panditji"
                className="sacred-focus mt-6 inline-flex items-center gap-2 rounded-sm bg-saffron px-6 py-2.5 text-xs font-semibold tracking-[0.1em] text-cream uppercase hover:bg-saffron-deep"
              >
                Consult a Panditji
              </Link>
            </div>
          </Container>
        ) : shouldMarquee ? (
          <div className="marquee-wrapper relative overflow-hidden">
            {/* Soft warm edge fades */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-cream to-transparent sm:w-24"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-cream to-transparent sm:w-24"
            />
            <div className="marquee-track py-2">
              {displayItems.map((pooja, idx) => (
                <CarouselCard key={`${pooja._id}-${idx}`} pooja={pooja} />
              ))}
            </div>
          </div>
        ) : (
          <div
            ref={scrollerRef}
            className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-5 pb-4 sm:px-8"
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
