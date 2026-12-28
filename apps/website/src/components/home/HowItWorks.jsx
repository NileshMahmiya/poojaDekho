import React from "react";
import { Container } from "@/components/ui/Container";
import { LotusDivider } from "@/components/ui/BrandMark";

const STEPS = [
  {
    numeral: "01",
    title: "Choose Your Vidhi",
    description:
      "Select the sacred ceremony aligned with your occasion — housewarming, naming, festive katha, or personal peace.",
  },
  {
    numeral: "02",
    title: "Muhurat & Sankalp",
    description:
      "Share your preferred date, location, and family details. Our pandits confirm the auspicious timing and samagri list.",
  },
  {
    numeral: "03",
    title: "Performed with Shraddha",
    description:
      "Experience calm, unhurried chanting and authentic Vedic procedure tailored to your family's traditions.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="tradition"
      className="jaali-surface border-y border-gold/25 py-20 sm:py-24"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-medium tracking-[0.24em] text-saffron uppercase">
            How It Unfolds
          </p>
          <h2 className="mt-2 font-display text-4xl font-semibold text-brown sm:text-[2.65rem]">
            Simple, Reverent, Complete
          </h2>
          <LotusDivider className="my-4" />
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {STEPS.map((step, index) => (
            <div
              key={step.numeral}
              className="relative flex flex-col border-t border-gold/40 pt-6 md:pt-8"
            >
              <span className="font-display text-5xl leading-none font-normal text-gold/80">
                {step.numeral}
              </span>
              <h3 className="mt-5 font-display text-2xl font-semibold text-brown">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.75] text-ink">
                {step.description}
              </p>
              {index < STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 hidden h-2 w-2 -translate-y-1/2 rotate-45 border border-gold bg-parchment md:block"
                />
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
