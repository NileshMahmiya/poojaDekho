"use client";

import React from "react";
import { Container } from "./Container";
import { GoldHairline, Reveal } from "./motion";

export function PageHeader({ title, subtitle, align = "left" }) {
  const isCenter = align === "center";

  return (
    <section className="no-print bg-sandstone/80 pt-14 sm:pt-18">
      <Container className={`pb-12 sm:pb-16 ${isCenter ? "text-center" : ""}`}>
        <Reveal immediate duration={0.48} y={14}>
          <h1 className="font-display text-4xl leading-[1.06] font-semibold tracking-[-0.015em] text-charcoal sm:text-5xl lg:text-[3.75rem]">
            {title}
          </h1>
        </Reveal>
        {subtitle && (
          <Reveal immediate delay={0.08} duration={0.42} y={10}>
            <p
              className={`mt-4 max-w-[60ch] text-base leading-relaxed text-ink-muted sm:text-lg ${
                isCenter ? "mx-auto" : ""
              }`}
            >
              {subtitle}
            </p>
          </Reveal>
        )}
      </Container>
      <GoldHairline origin={isCenter ? "center" : "left"} />
    </section>
  );
}
