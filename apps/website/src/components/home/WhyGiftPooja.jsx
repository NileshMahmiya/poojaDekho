import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";

const REASONS = [
  "Perform a sacred sankalp in the name of parents or loved ones",
  "Ideal for housewarmings, anniversaries, recovery, and milestones",
  "Receive a shareable Booking ID to follow ceremony progress",
];

export function WhyGiftPooja() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-26">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-0 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-saffron/10 blur-3xl"
      />
      <Container className="relative">
        <MotionReveal className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="relative mx-auto w-full max-w-[400px] lg:col-span-5">
            <div
              aria-hidden="true"
              className="temple-arch pointer-events-none absolute -inset-4 bg-gradient-to-b from-saffron/22 via-gold/18 to-transparent blur-xl"
            />
            <div
              aria-hidden="true"
              className="temple-arch pointer-events-none absolute -top-3 -right-3 bottom-3 left-3 border-2 border-gold/55"
            />
            <div className="temple-arch relative aspect-[3/4] w-full overflow-hidden border-2 border-gold/70 bg-brown p-2 shadow-[var(--shadow-sacred)]">
              <div className="temple-arch relative h-full w-full overflow-hidden border border-gold-light/45">
                <Image
                  src="/images/sacred-diya.jpg"
                  alt="Lit brass diya with kalash and marigold petals resting on raw silk and carved sandstone"
                  fill
                  sizes="(min-width: 1024px) 400px, 90vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.24em] text-sindoor uppercase">
              <span className="h-[2px] w-7 bg-gradient-to-r from-sindoor to-saffron" />
              Why Gift a Pooja
            </p>
            <h2 className="mt-3 font-display text-4xl leading-[1.1] font-semibold text-brown sm:text-[3rem]">
              A blessing outlasts every{" "}
              <span className="font-normal italic text-saffron">ordinary</span>{" "}
              gift.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-[1.85] text-ink sm:text-base">
              When distance keeps you away from home, arranging a heartfelt
              Satyanarayan Katha, Rudrabhishek, or Mahamrityunjaya Jaap lets you
              stand beside your family in prayer and auspiciousness.
            </p>

            <ul className="mt-7 space-y-3.5">
              {REASONS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed font-medium text-brown"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sindoor to-saffron text-cream shadow-sm">
                    <Check className="h-3 w-3" strokeWidth={2.6} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/gift-pooja"
              className="sacred-focus mt-9 inline-flex items-center gap-2 rounded-sm bg-gradient-to-r from-sindoor to-saffron px-7 py-3.5 text-xs font-semibold tracking-[0.12em] text-cream uppercase shadow-[var(--shadow-sindoor)] transition-all hover:-translate-y-0.5 hover:opacity-95"
            >
              <span>Explore Gifting a Pooja</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.9} />
            </Link>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
