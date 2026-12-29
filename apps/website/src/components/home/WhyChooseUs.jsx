"use client";

import React from "react";
import Image from "next/image";
import {
  BadgeCheck,
  Headphones,
  ReceiptIndianRupee,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/motion";

const PILLARS = [
  { icon: Sparkles, label: "Authentic Services" },
  { icon: BadgeCheck, label: "Experienced Pandits" },
  { icon: ReceiptIndianRupee, label: "Transparent Pricing" },
  { icon: ShieldCheck, label: "Secure Payments" },
  { icon: Headphones, label: "Dedicated Support" },
];

/**
 * Reference-matched "Why PoojaDekho" horizontal ribbon with 5 rounded icon tiles
 * and a softly blended temple silhouette on the right.
 */
export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden border-y border-rule/70 bg-ivory py-10 sm:py-12">
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[36%] lg:block">
        <Image
          src="/images/temple-sunrise.jpg"
          alt=""
          fill
          loading="lazy"
          sizes="36vw"
          className="object-cover object-center opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-ivory via-ivory/65 to-transparent"
        />
      </div>

      <Container className="relative z-10">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <h2 className="font-display text-3xl font-semibold text-charcoal sm:text-4xl">
              Why PoojaDekho
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
              A trusted platform for your family rituals and Vedic guidance.
            </p>
          </Reveal>

          <StaggerGroup
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 lg:col-span-7"
            stagger={0.06}
          >
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.label}>
                  <div className="flex h-full flex-col items-center justify-center gap-2 rounded-2xl border border-gold/25 bg-cream/95 px-3 py-4 text-center shadow-[0_8px_20px_-14px_rgba(36,29,24,0.16)]">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-saffron-soft text-saffron">
                      <Icon className="h-5 w-5" strokeWidth={1.65} />
                    </span>
                    <span className="text-[11.5px] leading-snug font-semibold text-charcoal">
                      {item.label}
                    </span>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </Container>
    </section>
  );
}
