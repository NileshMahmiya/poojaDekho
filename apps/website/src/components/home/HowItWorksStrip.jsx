import React from "react";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";

const STEPS = [
  {
    num: "01",
    title: "Discover",
    desc: "Browse poojas by category or check today's Panchang for a suitable date.",
  },
  {
    num: "02",
    title: "Select",
    desc: "Open a pooja page to read full ceremony details and pricing.",
  },
  {
    num: "03",
    title: "Book",
    desc: "Enter your ceremony date, contact details, and address. No login is required.",
  },
  {
    num: "04",
    title: "Track",
    desc: "Receive a booking ID by email and check live booking status anytime.",
  },
];

export function HowItWorksStrip() {
  return (
    <section className="border-y border-rule bg-parchment py-18 sm:py-22">
      <Container>
        <MotionReveal>
          <h2 className="font-display text-3xl leading-[1.1] font-medium tracking-[-0.02em] text-brown sm:text-4xl">
            How booking works
          </h2>
        </MotionReveal>

        <div className="mt-10 grid gap-8 border-t border-parchment-deep pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, idx) => (
            <MotionReveal key={step.num} delay={idx * 0.06}>
              <p className="tabular-nums font-display text-3xl font-normal text-gold">
                {step.num}
              </p>
              <h3 className="mt-3 font-display text-2xl font-medium text-brown">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {step.desc}
              </p>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
