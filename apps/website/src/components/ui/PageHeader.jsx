"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "./Container";

export function PageHeader({ title, subtitle, align = "left" }) {
  const isCenter = align === "center";

  return (
    <section className="no-print relative overflow-hidden border-b border-white/10 pt-28 pb-14 sm:pt-32 sm:pb-18">
      <div
        aria-hidden="true"
        className="star-grid pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_75%_80%_at_50%_0%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[280px] w-[720px] -translate-x-1/2 rounded-full bg-saffron/14 blur-3xl"
      />

      <Container className={`relative z-10 ${isCenter ? "text-center" : ""}`}>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-4xl leading-[1.05] font-semibold tracking-[-0.035em] text-chalk sm:text-5xl lg:text-[3.75rem]"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className={`mt-4 max-w-[60ch] text-base leading-relaxed text-mist sm:text-lg ${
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
