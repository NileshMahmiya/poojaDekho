"use client";

import React from "react";
import { Container } from "@/components/ui/Container";
import {
  GoldHairline,
  LotusOrnament,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/motion";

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
    <section className="bg-sandstone py-18 sm:py-22">
      <Container>
        <Reveal className="text-center">
          <h2 className="font-display text-4xl leading-[1.08] font-semibold tracking-[-0.015em] text-charcoal sm:text-5xl">
            How booking works
          </h2>
          <LotusOrnament className="mt-4" />
        </Reveal>

        <GoldHairline className="mt-10" />

        <StaggerGroup
          className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.09}
        >
          {STEPS.map((step) => (
            <StaggerItem key={step.num}>
              <p className="tabular-nums font-display text-4xl font-semibold text-gold">
                {step.num}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-charcoal">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {step.desc}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
