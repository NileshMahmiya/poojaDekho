import React from "react";
import { Compass, Flame, ShieldCheck, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LotusDivider } from "@/components/ui/BrandMark";
import { MotionReveal } from "@/components/ui/MotionReveal";

const PILLARS = [
  {
    icon: Flame,
    title: "Shastric Vidhi",
    stripe: "from-sindoor to-saffron",
    badge: "bg-gradient-to-br from-sindoor to-saffron text-cream shadow-[var(--shadow-sindoor)]",
    description:
      "Every ceremony follows authentic Vedic procedure, honoring family parampara without rushed shortcuts.",
  },
  {
    icon: Users,
    title: "Experienced Pandits",
    stripe: "from-saffron to-gold",
    badge: "bg-gradient-to-br from-saffron to-gold text-cream shadow-[var(--shadow-btn)]",
    description:
      "Calm, knowledgeable acharyas who explain each sankalp and ritual step with clarity and respect.",
  },
  {
    icon: Compass,
    title: "Accurate Muhurat",
    stripe: "from-sacred-green to-gold",
    badge: "bg-gradient-to-br from-sacred-green to-gold text-cream shadow-sm",
    description:
      "Plan rituals alongside live bilingual Panchang timings tailored to your exact city and date.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Tracking",
    stripe: "from-brown to-sindoor",
    badge: "bg-gradient-to-br from-brown to-sindoor text-cream shadow-sm",
    description:
      "Instant Booking ID sent by email so even guest devotees can follow ceremony status effortlessly.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="silk-wash border-y border-gold/40 py-20 sm:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center rounded-full border border-sindoor/25 bg-ivory/80 px-4 py-1 text-[10px] font-semibold tracking-[0.24em] text-sindoor uppercase">
            Why Choose PoojaDekho
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-brown sm:text-[2.95rem]">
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
                className="elevated-card group relative flex flex-col overflow-hidden rounded-sm p-7 hover:-translate-y-1.5"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-[4px] bg-gradient-to-r ${pillar.stripe}`}
                />
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-105 ${pillar.badge}`}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.7} />
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold text-brown">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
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
