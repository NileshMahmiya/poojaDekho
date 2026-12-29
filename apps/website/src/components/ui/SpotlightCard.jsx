"use client";

import React, { useRef } from "react";

/**
 * Sleek dark-glass bento card with a silky GPU-accelerated radial spotlight
 * that tracks the user's cursor with zero React re-renders.
 */
export function SpotlightCard({
  children,
  className = "",
  as: Component = "div",
  ...rest
}) {
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <Component
      ref={ref}
      onMouseMove={handleMouseMove}
      className={`spotlight-card ${className}`}
      {...rest}
    >
      {children}
    </Component>
  );
}
