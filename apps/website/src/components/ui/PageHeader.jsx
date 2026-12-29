"use client";

import React from "react";
import { Container } from "./Container";
import { LotusOrnament, Reveal } from "./motion";

export function PageHeader({ title, subtitle, align = "center", eyebrow = null }) {
  const isCenter = align === "center";

  return (
    <section className="no-print relative overflow-hidden bg-gradient-to-b from-sandstone/85 via-sandstone/45 to-cream pt-12 pb-10 sm:pt-16 sm:pb-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gold/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-saffron/8 blur-3xl"
      />

      <Container className={`relative z-10 ${isCenter ? "text-center" : ""}`}>
        {eyebrow && (
          <Reveal immediate duration={0.35} y={8}>
            <p
              className={`mb-3 inline-flex items-center rounded-full border border-gold/40 bg-ivory/90 px-4 py-1 text-xs font-medium text-ink-muted shadow-sm ${
                isCenter ? "" : ""
              }`}
            >
              {eyebrow}
            </p>
          </Reveal>
        )}
        <Reveal immediate duration={0.48} y={14}>
          <h1 className="font-display text-4xl leading-[1.06] font-semibold tracking-[-0.015em] text-charcoal sm:text-5xl lg:text-[3.5rem]">
            {title}
          </h1>
        </Reveal>
        {subtitle && (
          <Reveal immediate delay={0.08} duration={0.42} y={10}>
            <p
              className={`mt-3 max-w-[58ch] text-sm leading-relaxed text-ink-muted sm:text-base ${
                isCenter ? "mx-auto" : ""
              }`}
            >
              {subtitle}
            </p>
          </Reveal>
        )}
        <div className={`mt-5 flex ${isCenter ? "justify-center" : "justify-start"}`}>
          <LotusOrnament className="w-40" />
        </div>
      </Container>
    </section>
  );
}
