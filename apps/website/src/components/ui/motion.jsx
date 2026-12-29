"use client";

import React from "react";
import { motion } from "framer-motion";

/**
 * Shared Framer Motion choreography tokens and reusable primitives for PoojaDekho.
 * Respects `prefers-reduced-motion` via `<MotionConfig reducedMotion="user">`.
 */
export const EASE_EDITORIAL = [0.22, 1, 0.36, 1];
export const VIEWPORT_ONCE = { once: true, amount: "some" };

export const staggerContainerVariants = (stagger = 0.08, delayChildren = 0.05) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
      delayChildren,
    },
  },
});

export const fadeUpItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_EDITORIAL },
  },
};

export const slideInItemVariants = {
  hidden: { opacity: 0, x: -16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, ease: EASE_EDITORIAL },
  },
};

/**
 * Viewport-triggered single reveal block.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  duration = 0.65,
  y = 22,
  x = 0,
  scale = 1,
  immediate = false,
}) {
  const initial = { opacity: 0, y, x, scale };
  const target = { opacity: 1, y: 0, x: 0, scale: 1 };
  const transition = { duration, delay, ease: EASE_EDITORIAL };

  if (immediate) {
    return (
      <motion.div
        initial={initial}
        animate={target}
        transition={transition}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={initial}
      whileInView={target}
      viewport={VIEWPORT_ONCE}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Container orchestrating staggered reveals for direct StaggerItem children.
 */
export function StaggerGroup({
  children,
  className = "",
  stagger = 0.08,
  delayChildren = 0.04,
}) {
  return (
    <motion.div
      variants={staggerContainerVariants(stagger, delayChildren)}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
  variant = "fadeUp",
}) {
  return (
    <motion.div
      variants={variant === "slide" ? slideInItemVariants : fadeUpItemVariants}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Cinematic clip-path + gentle scale reveal for photography.
 */
export function ImageReveal({
  children,
  className = "",
  duration = 1.1,
  delay = 0,
  immediate = false,
  direction = "up",
}) {
  const hiddenClip =
    direction === "left"
      ? "inset(0% 100% 0% 0%)"
      : direction === "center"
      ? "inset(6% 6% 6% 6%)"
      : "inset(100% 0% 0% 0%)";

  const initial = { clipPath: hiddenClip, scale: 1.07, opacity: 0.92 };
  const target = { clipPath: "inset(0% 0% 0% 0%)", scale: 1, opacity: 1 };
  const transition = { duration, delay, ease: EASE_EDITORIAL };

  if (immediate) {
    return (
      <motion.div
        initial={initial}
        animate={target}
        transition={transition}
        className={`will-change-transform ${className}`}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={initial}
      whileInView={target}
      viewport={VIEWPORT_ONCE}
      transition={transition}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Animated thin antique-gold horizontal divider drawn cleanly from left or center.
 */
export function GoldHairline({ className = "", origin = "center", delay = 0.05 }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.85, delay, ease: EASE_EDITORIAL }}
      style={{ transformOrigin: origin === "left" ? "0% 50%" : "50% 50%" }}
      className={`h-px w-full bg-gold/45 ${className}`}
    />
  );
}

/**
 * Delicate monoline lotus accent paired with drawing antique-gold rules.
 */
export function LotusOrnament({ className = "", tone = "gold" }) {
  const lineColor = tone === "light" ? "bg-gold-light/50" : "bg-gold/45";
  const strokeColor = tone === "light" ? "text-gold-light" : "text-gold";

  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 ${className}`}
    >
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
        style={{ transformOrigin: "100% 50%" }}
        className={`h-px w-12 sm:w-16 ${lineColor}`}
      />
      <svg
        viewBox="0 0 32 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`h-4 w-7 ${strokeColor}`}
      >
        <path
          d="M16 2C18.5 6 19.5 9.5 16 14C12.5 9.5 13.5 6 16 2Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M16 14C11.5 13.5 7.5 11.2 4.5 7.5C8.8 7.5 12.2 9.4 16 14Z"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <path
          d="M16 14C20.5 13.5 24.5 11.2 27.5 7.5C23.2 7.5 19.8 9.4 16 14Z"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
      </svg>
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
        style={{ transformOrigin: "0% 50%" }}
        className={`h-px w-12 sm:w-16 ${lineColor}`}
      />
    </div>
  );
}
