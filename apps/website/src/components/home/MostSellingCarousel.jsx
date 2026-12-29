"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SacredEmblem } from "@/components/ui/BrandMark";
import { poojaService } from "@/services/pooja.service";
import { getMediaUrl } from "@/lib/media";

function PoojaEditorialCard({ pooja, wide = false }) {
  const imageUrl = getMediaUrl(pooja?.poojaThumbnail);
  const categoryName = pooja?.poojaCategory?.categoryName || "Vedic ritual";

  return (
    <Link
      href={`/poojas/${pooja._id}`}
      className={`sacred-focus group mx-3.5 flex shrink-0 flex-col bg-transparent ${
        wide ? "w-[320px] sm:w-[390px]" : "w-[285px] sm:w-[320px]"
      }`}
    >
      <div
        className={`relative w-full overflow-hidden rounded-[6px] bg-parchment ${
          wide ? "aspect-[4/3]" : "aspect-[4/5]"
        }`}
      >
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl}
            alt={pooja.title}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.045]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-parchment text-ink-muted">
            <SacredEmblem className="h-10 w-10 opacity-45" />
          </div>
        )}
        {pooja.isMostSelling && (
          <span className="absolute top-3 left-3 rounded-[2px] bg-charcoal px-2.5 py-1 text-[11px] font-medium text-chalk">
            Most selling
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col pt-4 pb-2">
        <p className="text-xs font-medium text-ink-muted">{categoryName}</p>
        <h3 className="mt-1 font-display text-2xl leading-snug font-medium text-brown transition-colors group-hover:text-saffron">
          {pooja.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed text-ink-muted">
          {pooja.poojaDescription}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-rule pt-3.5">
          <span className="tabular-nums text-sm font-semibold text-brown">
            {pooja.price ? `₹${pooja.price}` : "Price on request"}
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-saffron">
            <span>Book this pooja</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={1.8}
            />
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
    <section className="overflow-hidden bg-cream py-20 sm:py-26">
      <Container>
        <MotionReveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl leading-[1.1] font-medium tracking-[-0.02em] text-brown sm:text-5xl">
              Most selling poojas
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              You can book any ceremony without an account. We send a booking ID
              to your email address after submission.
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
              className="sacred-focus inline-flex min-h-[44px] items-center gap-2 border-b border-brown pb-0.5 text-sm font-semibold text-brown transition-colors hover:border-saffron hover:text-saffron"
            >
              <span>View all poojas</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            </Link>
          </div>
        </MotionReveal>
      </Container>

      <div className="mt-12">
        {loading ? (
          <Container>
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="space-y-3">
                  <div className="aspect-[4/3] w-full animate-pulse rounded-[6px] bg-parchment" />
                  <div className="h-3 w-20 animate-pulse rounded bg-parchment" />
                  <div className="h-6 w-2/3 animate-pulse rounded bg-parchment" />
                </div>
              ))}
            </div>
          </Container>
        ) : poojas.length === 0 ? (
          <Container>
            <div className="editorial-panel max-w-2xl p-8 sm:p-10">
              <h3 className="font-display text-2xl font-medium text-brown">
                No poojas are marked as most selling yet
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Open the admin panel and mark a pooja as most selling to show it
                here. You can also send a consultation request for a custom
                ceremony.
              </p>
              <Link
                href="/consult-panditji"
                className="sacred-focus mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-[4px] bg-saffron px-6 text-sm font-semibold text-white transition-colors hover:bg-saffron-deep"
              >
                <span>Consult a panditji</span>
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
            <div className="marquee-track items-start py-2">
              {displayItems.map((pooja, idx) => (
                <PoojaEditorialCard
                  key={`${pooja._id}-${idx}`}
                  pooja={pooja}
                  wide={idx % 2 === 0}
                />
              ))}
            </div>
          </div>
        ) : (
          <div
            ref={scrollerRef}
            className="mx-auto flex max-w-7xl items-start gap-2 overflow-x-auto px-5 pb-4 sm:px-8"
          >
            {poojas.map((pooja, idx) => (
              <PoojaEditorialCard
                key={pooja._id}
                pooja={pooja}
                wide={idx % 2 === 0}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
