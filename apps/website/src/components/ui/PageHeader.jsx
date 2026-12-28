import React from "react";
import { Container } from "./Container";
import { LotusDivider, MandalaWatermark } from "./BrandMark";

export function PageHeader({ eyebrow, title, subtitle, align = "center" }) {
  const isCenter = align === "center";

  return (
    <section className="no-print relative overflow-hidden border-b border-gold/25 bg-parchment/55 py-14 sm:py-18">
      <MandalaWatermark className="pointer-events-none absolute top-1/2 -right-36 h-[380px] w-[380px] -translate-y-1/2 text-gold opacity-[0.07]" />
      <Container className={`relative ${isCenter ? "text-center" : ""}`}>
        {eyebrow && (
          <p className="text-[11px] font-semibold tracking-[0.24em] text-sindoor uppercase">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-2.5 font-display text-4xl leading-tight font-semibold text-brown sm:text-5xl">
          {title}
        </h1>
        {isCenter && <LotusDivider className="my-4" />}
        {subtitle && (
          <p
            className={`mt-3 text-sm leading-relaxed text-ink-muted sm:text-base ${
              isCenter ? "mx-auto max-w-2xl" : "max-w-2xl"
            }`}
          >
            {subtitle}
          </p>
        )}
      </Container>
    </section>
  );
}
