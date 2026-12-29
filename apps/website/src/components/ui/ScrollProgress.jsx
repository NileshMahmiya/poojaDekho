"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Razor-thin solar-saffron scroll telemetry bar pinned to the top viewport edge.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="no-print pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-gradient-to-r from-saffron via-gold to-cyan"
    />
  );
}
