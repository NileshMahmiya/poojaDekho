"use client";

import React from "react";
import { Compass, Flame, ShieldCheck, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import {
  GoldHairline,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/motion";

const REASONS = [
  {
    icon: Flame,
    title: "Authentic Vedic procedure",
    description:
      "Each ceremony follows established Vedic vidhi and respects your family traditions.",
  },
  {
    icon: Users,
    title: "Experienced pandits",
    description:
      "Pandits explain each sankalp and ritual step clearly during the ceremony.",
  },
  {
    icon: Compass,
    title: "City-accurate Panchang",
    description:
      "Check tithi, nakshatra, yoga, karana, and muhurta windows in English or Hindi for any city.",
  },
  {
    icon: ShieldCheck,
    title: "Booking ID status tracking",
    description:
      "Guest and registered users receive a unique booking ID by email to track status online.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-cream py-20 sm:py-26">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <h2 className="font-display text-4xl leading-[1.08] font-semibold tracking-[-0.015em] text-charcoal sm:text-5xl">
                Why families choose PoojaDekho
              </h2>
              <GoldHairline origin="left" className="my-5 max-w-[110px]" />
              <p className="max-w-[44ch] text-base leading-relaxed text-ink-muted">
                Clear details, accurate Vedic timing, and straightforward online
                booking for every ceremony.
              </p>
            </div>
          </Reveal>

          <StaggerGroup
            className="divide-y divide-gold/30 border-y border-gold/35 lg:col-span-7"
            stagger={0.08}
          >
            {REASONS.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem
                  key={item.title}
                  className="flex items-start gap-5 py-7 sm:py-8"
                >
                  <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border border-gold/40 bg-white text-saffron">
                    <Icon className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-charcoal sm:text-[1.75rem]">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-[54ch] text-[15px] leading-relaxed text-ink-muted">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </Container>
    </section>
  );
}
