import React from "react";
import { Spinner } from "./Spinner";

const VARIANTS = {
  primary:
    "bg-saffron text-white border border-saffron hover:bg-saffron-deep hover:border-saffron-deep",
  secondary:
    "bg-transparent text-brown border border-brown/25 hover:border-brown hover:bg-parchment",
  goldOutline:
    "bg-transparent text-brown border border-gold/50 hover:bg-saffron-soft",
  dark:
    "bg-twilight text-chalk border border-twilight hover:bg-twilight-soft",
  lightOutline:
    "bg-transparent text-chalk border border-chalk/35 hover:bg-chalk/10",
  ghost:
    "bg-transparent text-brown border border-transparent hover:bg-parchment",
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
      className={`sacred-focus inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 ${
        VARIANTS[variant] || VARIANTS.primary
      } ${SIZES[size] || SIZES.md} ${fullWidth ? "w-full" : ""} ${className}`}
      {...rest}
    >
      {loading && <Spinner className="h-4 w-4" />}
      <span>{children}</span>
    </button>
  );
}
