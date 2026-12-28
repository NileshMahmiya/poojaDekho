import React from "react";
import { Container } from "./Container";
import { LotusDivider, MandalaWatermark } from "./BrandMark";

export function PageHeader({ eyebrow, title, subtitle, align = "center" }) {
  const isCenter = align === "center";

  return (
    <section className="no-print temple-banner relative overflow-hidden py-15 text-cream sm:py-20">
      <div
        aria-hidden="true"
        className="animate-diya-glow pointer-events-none absolute -top-24 left-1/2 h-[280px] w-[560px] -translate-x-1/2 rounded-full bg-saffron/22 blur-3xl"
      />
      <MandalaWatermark className="pointer-events-none absolute top-1/2 -right-32 h-[400px] w-[400px] -translate-y-1/2 text-gold-light opacity-[0.1]" />
      <MandalaWatermark className="pointer-events-none absolute top-1/2 -left-40 hidden h-[340px] w-[340px] -translate-y-1/2 text-gold-light opacity-[0.06] md:block" />

      <Container className={`relative z-10 ${isCenter ? "text-center" : ""}`}>
        {eyebrow && (
          <p className="inline-flex items-center gap-2 rounded-full border border-gold-light/35 bg-brown-deep/45 px-4 py-1 text-[10px] font-semibold tracking-[0.26em] text-gold-light uppercase">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-4 font-display text-4xl leading-tight font-semibold text-cream drop-shadow-sm sm:text-[3.4rem]">
          {title}
        </h1>
        {isCenter && <LotusDivider tone="light" className="my-4" />}
        {subtitle && (
          <p
            className={`mt-3 text-sm leading-relaxed text-cream/80 sm:text-base ${
              isCenter ? "mx-auto max-w-2xl" : "max-w-2xl"
            }`}
          >
            {subtitle}
          </p>
        )}
      </Container>

      <div className="toran-line absolute inset-x-0 bottom-0 h-[3px]" />
    </section>
  );
}
