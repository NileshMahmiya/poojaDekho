import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

const REASONS = [
  "Perform a sacred sankalp in the name of parents, elders, or loved ones",
  "Meaningful for housewarmings, anniversaries, recovery, and milestones",
  "Includes an instant shareable Booking ID to track every step together",
];

export function WhyGiftPooja() {
  return (
    <section className="bg-white py-20 sm:py-26">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-parchment">
              <Image
                src="/images/havan-ritual.jpg"
                alt="Traditional Hindu havan kund with warm glowing flames and brass kalash in a sunlit courtyard"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl leading-[1.1] font-semibold tracking-[-0.025em] text-brown sm:text-5xl">
              Why gift a pooja instead of something ordinary
            </h2>
            <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-ink-muted">
              When distance keeps you away from home, arranging a heartfelt
              Satyanarayan Katha, Rudrabhishek, or Mahamrityunjaya Jaap lets you
              stand beside your family in prayer and auspiciousness.
            </p>

            <ul className="mt-8 divide-y divide-rule border-t border-rule">
              {REASONS.map((item) => (
                <li
                  key={item}
                  className="py-4 text-[15px] leading-relaxed font-medium text-brown"
                >
                  {item}
                </li>
              ))}
            </ul>

            <Link
              href="/gift-pooja"
              className="sacred-focus mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-twilight px-7 text-sm font-semibold text-chalk transition-colors hover:bg-twilight-soft"
            >
              Explore gifting a pooja
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
