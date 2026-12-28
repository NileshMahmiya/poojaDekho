import React from "react";
import { Compass, Flame, ShieldCheck, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";

const PILLARS = [
  {
    icon: Flame,
    title: "Shastric Vidhi",
    description:
      "Every ceremony follows authentic Vedic procedure, honoring family parampara without rushed shortcuts.",
  },
  {
    icon: Users,
    title: "Experienced Pandits",
    description:
      "Calm, knowledgeable acharyas who guide each sankalp and ritual step with clarity and respect.",
  },
  {
    icon: Compass,
    title: "Accurate Muhurat",
    description:
      "Plan rituals alongside live bilingual Panchang timings computed for your exact city and date.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Tracking",
    description:
      "Instant Booking ID delivered by email so guest and registered devotees alike can follow ceremony status.",
  },
];

/**
 * Asymmetric editorial ledger — replaces identical 4-card icon grids
 * for calm, modern publication-grade hierarchy.
 */
export function WhyChooseUs() {
  return (
    <section className="bg-parchment py-20 sm:py-26">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <h2 className="font-display text-3xl leading-[1.1] font-semibold tracking-[-0.025em] text-brown sm:text-5xl">
                Why families choose PoojaDekho
              </h2>
              <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-ink-muted">
                Traditional ceremonies deserve unhurried precision, clear
                communication, and genuine devotion from start to completion.
              </p>
            </div>
          </div>

          <div className="divide-y divide-parchment-deep border-y border-parchment-deep lg:col-span-7">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex items-start gap-5 py-7 sm:py-8"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-saffron">
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.015em] text-brown">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 max-w-[56ch] text-[15px] leading-relaxed text-ink-muted">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
