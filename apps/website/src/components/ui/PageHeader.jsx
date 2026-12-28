import React from "react";
import { Container } from "./Container";

/**
 * Clean, modern editorial page header with strong Fraunces display scale.
 * Follows Impeccable craft floor: NO kicker/eyebrow labels above headings.
 */
export function PageHeader({ title, subtitle, align = "left" }) {
  const isCenter = align === "center";

  return (
    <section className="no-print border-b border-rule bg-white py-14 sm:py-18">
      <Container className={isCenter ? "text-center" : ""}>
        <h1 className="font-display text-4xl leading-[1.08] font-semibold tracking-[-0.025em] text-brown sm:text-5xl lg:text-[3.4rem]">
          {title}
        </h1>
        {subtitle && (
          <p
            className={`mt-4 max-w-[60ch] text-base leading-relaxed text-ink-muted sm:text-lg ${
              isCenter ? "mx-auto" : ""
            }`}
          >
            {subtitle}
          </p>
        )}
      </Container>
    </section>
  );
}
