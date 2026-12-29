"use client";

import React from "react";
import { motion } from "framer-motion";
import { Spinner } from "./Spinner";

const VARIANTS = {
  primary:
    "bg-saffron text-white border border-saffron shadow-[var(--shadow-pill)] hover:bg-saffron-deep hover:border-saffron-deep",
  secondary:
    "bg-forest text-white border border-forest hover:bg-forest-deep hover:border-forest-deep",
  gold:
    "bg-gold-light text-charcoal border border-gold-light hover:bg-white hover:border-white",
  outline:
    "bg-ivory text-charcoal border border-gold/55 hover:border-saffron hover:text-saffron hover:bg-saffron-soft/45",
  lightOutline:
    "bg-transparent text-white border border-gold-light/65 hover:bg-white/12 hover:border-gold-light",
  ghost:
    "bg-transparent text-charcoal border border-transparent hover:bg-sandstone",
};

const SIZES = {
  sm: "min-h-[38px] px-4 py-1.5 text-xs font-semibold tracking-[0.015em]",
  md: "min-h-[44px] px-6 py-2.5 text-sm font-semibold tracking-[0.01em]",
  lg: "min-h-[48px] px-7 py-3 text-sm font-semibold tracking-[0.015em]",
};

export function Button({
  children,
  type = "button",
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  fullWidth = false,
  className = "",
  ...rest
}) {
  const isDisabled = disabled || loading;

  return (
    <motion.button
      type={type}
      disabled={isDisabled}
      whileHover={isDisabled ? undefined : { y: -1.5 }}
      whileTap={isDisabled ? undefined : { scale: 0.97 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className={`sacred-focus group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full transition-colors duration-250 disabled:cursor-not-allowed disabled:opacity-60 ${
        VARIANTS[variant] || VARIANTS.primary
      } ${SIZES[size] || SIZES.md} ${fullWidth ? "w-full" : ""} ${className}`}
      {...rest}
    >
      {loading && <Spinner className="h-4 w-4" />}
      <span className="inline-flex items-center gap-2">{children}</span>
    </motion.button>
  );
}
