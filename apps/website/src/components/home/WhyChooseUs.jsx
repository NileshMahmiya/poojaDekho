import React from "react";
import { Compass, Flame, ShieldCheck, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LotusDivider } from "@/components/ui/BrandMark";
import { MotionReveal } from "@/components/ui/MotionReveal";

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
      "Calm, knowledgeable acharyas who explain each sankalp and ritual step with clarity and respect.",
  },
  {
    icon: Compass,
    title: "Accurate Muhurat",
    description:
      "Plan rituals alongside live bilingual Panchang timings tailored to your exact city and date.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Tracking",
    description:
      "Instant Booking ID sent by email so even guest devotees can follow ceremony status effortlessly.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="border-y border-gold/25 bg-parchment/55 py-20 sm:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold tracking-[0.24em] text-sindoor uppercase">
            Why Choose PoojaDekho
          </p>
          <h2 className="mt-2 font-display text-4xl font-semibold text-brown sm:text-[2.7rem]">
            Guided by Sincerity &amp; Tradition
          </h2>
          <LotusDivider className="my-4" />
        </div>

        <MotionReveal className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="sacred-frame flex flex-col rounded-sm p-6"
              >
                <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-sm border border-gold/45 bg-parchment text-saffron">
                  <Icon className="h-5 w-5" strokeWidth={1.6} />
                </div>
                <h3 className="relative z-10 mt-5 font-display text-2xl font-semibold text-brown">
                  {pillar.title}
                </h3>
                <p className="relative z-10 mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </MotionReveal>
      </Container>
    </section>
  );
}
