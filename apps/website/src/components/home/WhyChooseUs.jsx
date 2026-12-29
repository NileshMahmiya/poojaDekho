import React from "react";
import { Compass, Flame, ShieldCheck, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";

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
          <MotionReveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <h2 className="font-display text-3xl leading-[1.1] font-medium tracking-[-0.02em] text-brown sm:text-5xl">
                Why families choose PoojaDekho
              </h2>
              <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-ink-muted">
                Clear details, accurate Vedic timing, and straightforward online
                booking for every ceremony.
              </p>
            </div>
          </MotionReveal>

          <div className="divide-y divide-rule border-y border-rule lg:col-span-7">
            {REASONS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <MotionReveal
                  key={item.title}
                  delay={idx * 0.05}
                  className="flex items-start gap-5 py-7 sm:py-8"
                >
                  <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] bg-parchment text-saffron">
                    <Icon className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-medium text-brown">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-[54ch] text-[15px] leading-relaxed text-ink-muted">
                      {item.description}
                    </p>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
