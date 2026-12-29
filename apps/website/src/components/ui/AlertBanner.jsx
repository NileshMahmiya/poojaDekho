import React from "react";
import { AlertCircle, CheckCircle2, Info } from "lucide-react";

const TONES = {
  error: {
    wrap: "border-kumkum/35 bg-kumkum-bg text-kumkum",
    icon: AlertCircle,
  },
  success: {
    wrap: "border-sacred-green/35 bg-sacred-green-bg text-sacred-green",
    icon: CheckCircle2,
  },
  info: {
    wrap: "border-cyan/30 bg-cyan-soft text-cyan",
    icon: Info,
  },
};

export function AlertBanner({ type = "info", message, className = "" }) {
  if (!message) return null;
  const config = TONES[type] || TONES.info;
  const Icon = config.icon;

  return (
    <div
      role={type === "error" ? "alert" : "status"}
      className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm leading-snug ${config.wrap} ${className}`}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} />
      <span className="text-chalk">{message}</span>
    </div>
  );
}
