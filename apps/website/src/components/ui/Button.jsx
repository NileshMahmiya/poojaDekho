import React from "react";
import { Spinner } from "./Spinner";

const VARIANTS = {
  primary:
    "bg-gradient-to-r from-sindoor via-saffron to-saffron text-cream border border-saffron-deep/30 hover:opacity-95 shadow-[var(--shadow-btn)]",
  secondary:
    "bg-transparent text-brown border border-brown/35 hover:border-saffron hover:text-saffron hover:bg-saffron/5",
  goldOutline:
    "bg-transparent text-brown border border-gold/60 hover:bg-gold/10",
  dark:
    "bg-brown text-cream border border-brown hover:bg-brown-deep",
  ghost:
    "bg-transparent text-brown border border-transparent hover:bg-parchment",
};

const SIZES = {
  sm: "px-4 py-2 text-xs tracking-[0.06em]",
  md: "px-6 py-2.5 text-sm tracking-[0.03em]",
  lg: "px-7 py-3.5 text-sm tracking-[0.05em]",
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
    <button
      type={type}
      disabled={isDisabled}
      className={`sacred-focus inline-flex cursor-pointer items-center justify-center gap-2 rounded-sm font-medium transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-65 ${
        VARIANTS[variant] || VARIANTS.primary
      } ${SIZES[size] || SIZES.md} ${fullWidth ? "w-full" : ""} ${className}`}
      {...rest}
    >
      {loading && <Spinner className="h-4 w-4" />}
      <span>{children}</span>
    </button>
  );
}
