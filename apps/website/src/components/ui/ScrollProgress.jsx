"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Thin saffron scroll progress line at the top edge of the viewport.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="no-print pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-saffron"
    />
  );
}
