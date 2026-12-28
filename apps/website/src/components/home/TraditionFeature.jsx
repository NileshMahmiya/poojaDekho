import React from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import {
  LotusDivider,
  MandalaWatermark,
  SacredEmblem,
} from "@/components/ui/BrandMark";

const PROMISES = [
  "Authentic samagri checklists prepared for every ritual",
  "Gift a sacred pooja on behalf of parents and loved ones",
  "Thoughtful booking tracking from confirmation to completion",
  "Devotional granthas & PDFs preserved for daily reading",
];

export function TraditionFeature() {
  return (
    <section className="py-20 sm:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Letterpress Sandalwood & Gold Manuscript Plate */}
        <div className="relative lg:col-span-6">
          <div
            className="pointer-events-none absolute -bottom-3 -left-3 h-full w-full border border-gold/35"
            aria-hidden="true"
          />
          <div className="relative flex min-h-[340px] flex-col items-center justify-center overflow-hidden border border-gold/55 bg-brown px-8 py-14 text-center shadow-[var(--shadow-sacred)] sm:px-12">
            <MandalaWatermark className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 text-gold-light opacity-[0.07]" />
            <div className="pointer-events-none absolute inset-4 border border-gold-light/25" />

            <div className="relative z-10 flex flex-col items-center">
              <SacredEmblem className="h-12 w-12 text-gold-light" />
              <p className="mt-5 text-[11px] tracking-[0.26em] text-gold-light uppercase">
                Bhagavad Gita &middot; IV.39
              </p>
              <blockquote className="mt-4 max-w-md font-display text-3xl leading-snug italic text-cream sm:text-[2.1rem]">
                &ldquo;Shraddhavan Labhate Jnanam&rdquo;
              </blockquote>
              <LotusDivider tone="light" className="my-5" />
              <p className="max-w-sm text-sm leading-relaxed text-cream/78">
                One who approaches sacred practice with sincerity and steady
                devotion attains true clarity and peace.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <p className="text-[11px] font-medium tracking-[0.24em] text-saffron uppercase">
            Gift a Blessing
          </p>
          <h2 className="mt-3 font-display text-4xl leading-[1.12] font-semibold text-brown sm:text-[2.65rem]">
            Honoring family tradition, even from{" "}
            <span className="font-normal italic text-saffron">afar</span>.
          </h2>
          <p className="mt-5 text-sm leading-[1.8] text-ink sm:text-base">
            Whether you are welcoming a new home, observing a sacred sankalp for
            elders, or celebrating a milestone together, PoojaDekho keeps every
            detail transparent, respectful, and deeply personal.
          </p>

          <ul className="mt-7 space-y-3.5">
            {PROMISES.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm leading-relaxed text-brown"
              >
                <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-parchment text-saffron">
                  <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-9">
            <Link
              href="/register"
              className="sacred-focus inline-flex items-center rounded-sm border border-brown bg-brown px-7 py-3 text-sm font-medium tracking-[0.04em] text-cream transition-colors hover:bg-brown-deep"
            >
              Create Your Devotee Account
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
