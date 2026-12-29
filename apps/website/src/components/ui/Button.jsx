import React from "react";
import { Spinner } from "./Spinner";

const VARIANTS = {
  primary: "solar-btn border border-saffron/40",
  secondary:
    "bg-white/5 text-chalk border border-white/15 hover:bg-white/10 hover:border-white/30",
  goldOutline:
    "bg-gold/10 text-gold-light border border-gold/40 hover:bg-gold/20",
  dark:
    "bg-parchment text-chalk border border-white/12 hover:bg-parchment-deep",
  lightOutline:
    "bg-transparent text-chalk border border-white/25 hover:bg-white/10",
  ghost:
    "bg-transparent text-ink hover:text-chalk hover:bg-white/6 border border-transparent",
};

const SIZES = {
  sm: "px-4 py-2 text-xs font-semibold",
  md: "px-5 py-2.5 text-sm font-semibold",
  lg: "px-7 py-3.5 text-sm font-semibold",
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
      className={`sacred-focus inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl transition-all duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-55 ${
        VARIANTS[variant] || VARIANTS.primary
      } ${SIZES[size] || SIZES.md} ${fullWidth ? "w-full" : ""} ${className}`}
      {...rest}
    >
      {loading && <Spinner className="h-4 w-4" />}
      <span>{children}</span>
    </button>
  );
}
