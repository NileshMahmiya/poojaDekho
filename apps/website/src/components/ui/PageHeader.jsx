"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "./Container";

export function PageHeader({ title, subtitle, align = "left" }) {
  const isCenter = align === "center";

  return (
    <section className="no-print border-b border-rule bg-white pt-14 pb-12 sm:pt-18 sm:pb-16">
      <Container className={isCenter ? "text-center" : ""}>
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl leading-[1.08] font-medium tracking-[-0.025em] text-brown sm:text-5xl lg:text-[3.5rem]"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className={`mt-4 max-w-[60ch] text-base leading-relaxed text-ink-muted sm:text-lg ${
              isCenter ? "mx-auto" : ""
            }`}
          >
            {subtitle}
          </motion.p>
        )}
      </Container>
    </section>
  );
}
