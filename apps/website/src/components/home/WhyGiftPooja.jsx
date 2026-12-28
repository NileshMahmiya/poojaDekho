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
    <section className="py-20 sm:py-24">
      <Container>
        <MotionReveal className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="relative mx-auto w-full max-w-[400px] lg:col-span-5">
            <div
              aria-hidden="true"
              className="temple-arch pointer-events-none absolute -top-3 -right-3 bottom-3 left-3 border border-gold/40"
            />
            <div className="temple-arch relative aspect-[3/4] w-full overflow-hidden border border-gold/55 bg-brown p-2 shadow-[var(--shadow-sacred)]">
              <div className="temple-arch relative h-full w-full overflow-hidden border border-gold-light/30">
                <Image
                  src="/images/sacred-diya.jpg"
                  alt="Lit brass diya with kalash and marigold petals resting on raw silk and carved sandstone"
                  fill
                  sizes="(min-width: 1024px) 400px, 90vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold tracking-[0.24em] text-sindoor uppercase">
              Why Gift a Pooja
            </p>
            <h2 className="mt-3 font-display text-4xl leading-[1.12] font-semibold text-brown sm:text-[2.75rem]">
              A blessing outlasts every{" "}
              <span className="font-normal italic text-saffron">ordinary</span>{" "}
              gift.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-[1.8] text-ink sm:text-base">
              When distance keeps you away from home, arranging a heartfelt
              Satyanarayan Katha, Rudrabhishek, or Mahamrityunjaya Jaap lets you
              stand beside your family in prayer and auspiciousness.
            </p>

            <ul className="mt-7 space-y-3.5">
              {REASONS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-brown"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-gold/55 bg-parchment text-saffron">
                    <Check className="h-3 w-3" strokeWidth={2.4} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/gift-pooja"
              className="sacred-focus mt-9 inline-flex items-center gap-2 rounded-sm border border-brown bg-brown px-7 py-3 text-xs font-semibold tracking-[0.12em] text-cream uppercase transition-colors hover:bg-brown-deep"
            >
              <span>Explore Gifting a Pooja</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
            </Link>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
