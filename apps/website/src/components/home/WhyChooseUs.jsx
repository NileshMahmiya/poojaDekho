import React from "react";
import { Compass, Flame, ShieldCheck, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { MotionReveal } from "@/components/ui/MotionReveal";

const PILLARS = [
  {
    icon: Flame,
    title: "Shastric Vidhi",
    description:
      "Every ceremony follows authentic Vedic procedure, honoring family parampara without shortcuts.",
    tone: "text-saffron bg-saffron/15 border-saffron/35",
  },
  {
    icon: Users,
    title: "Experienced Pandits",
    description:
      "Knowledgeable acharyas who guide every sankalp and ritual step with clarity and respect.",
    tone: "text-gold-light bg-gold/15 border-gold/35",
  },
  {
    icon: Compass,
    title: "Accurate Muhurat",
    description:
      "Plan ceremonies using live bilingual Panchang computed for your exact city and date.",
    tone: "text-cyan bg-cyan-soft border-cyan/35",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Tracking",
    description:
      "Instant Booking ID delivered by email so guest and registered devotees track status effortlessly.",
    tone: "text-sacred-green bg-sacred-green-bg border-sacred-green/35",
  },
];

export function WhyChooseUs() {
  return (
    <section className="border-y border-white/10 bg-[#0A0D16] py-20 sm:py-26">
      <Container>
        <MotionReveal className="max-w-2xl">
          <h2 className="font-display text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-chalk sm:text-5xl">
            Engineered for devotion and trust
          </h2>
          <p className="mt-4 text-base leading-relaxed text-mist">
            Ancient Vedic discipline paired with modern digital precision from
            booking to completion.
          </p>
        </MotionReveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <MotionReveal key={pillar.title} delay={idx * 0.06}>
                <SpotlightCard className="h-full p-7 sm:p-8 hover:-translate-y-1">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl border ${pillar.tone}`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.9} />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-semibold tracking-[-0.02em] text-chalk">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 max-w-[48ch] text-sm leading-relaxed text-mist">
                    {pillar.description}
                  </p>
                </SpotlightCard>
              </MotionReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
