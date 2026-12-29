import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";

const REASONS = [
  "Perform a sacred sankalp in the name of parents, elders, or loved ones",
  "Designed for housewarmings, anniversaries, recovery, and milestones",
  "Includes an instant shareable Booking ID to track every step together",
];

export function WhyGiftPooja() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-26">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-24 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-saffron/12 blur-3xl"
      />
      <Container className="relative z-10">
        <MotionReveal className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/12">
              <Image
                src="/images/havan-ritual.jpg"
                alt="Copper havan kund with glowing sacred flames and brass kalash"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080D]/60 via-transparent to-transparent"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-chalk sm:text-5xl">
              Why gift a pooja instead of something ordinary
            </h2>
            <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-mist">
              When distance keeps you away from home, arranging a Satyanarayan
              Katha, Rudrabhishek, or Mahamrityunjaya Jaap connects you to
              family in authentic prayer.
            </p>

            <ul className="mt-8 space-y-4">
              {REASONS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3.5 text-[15px] leading-relaxed text-ink"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-saffron/45 bg-saffron/15 text-saffron">
                    <Check className="h-3 w-3" strokeWidth={2.8} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/gift-pooja"
              className="solar-btn sacred-focus mt-9 inline-flex min-h-[48px] items-center gap-2 rounded-xl px-7 text-sm font-semibold"
            >
              Explore gifting a pooja
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
