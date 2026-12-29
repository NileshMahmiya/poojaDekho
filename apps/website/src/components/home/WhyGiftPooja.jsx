"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";

const REASONS = [
  "A pandit performs the sankalp in the name of your parents or loved ones.",
  "Works well for housewarmings, anniversaries, recovery, and family milestones.",
  "Every booking receives a unique booking ID that you can share with family.",
  "You do not need an account to book a pooja as a gift.",
];

export function WhyGiftPooja() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <section ref={ref} className="overflow-hidden bg-white py-20 sm:py-26">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] bg-parchment">
              <motion.div style={{ y }} className="absolute -inset-y-6 inset-x-0">
                <Image
                  src="/images/havan-ritual.jpg"
                  alt="Copper havan kund with lit sacred fire and brass kalash inside a sunlit courtyard"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </motion.div>
            </div>
          </div>

          <MotionReveal className="lg:col-span-6">
            <h2 className="font-display text-3xl leading-[1.1] font-medium tracking-[-0.02em] text-brown sm:text-5xl">
              Gift a pooja to someone you care about
            </h2>
            <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-ink-muted">
              When you live in another city, you can still arrange a
              Satyanarayan Katha, Rudrabhishek, or Havan for your family.
            </p>

            <ul className="mt-8 divide-y divide-rule border-y border-rule">
              {REASONS.map((item) => (
                <li
                  key={item}
                  className="py-4 text-[15px] leading-relaxed text-ink"
                >
                  {item}
                </li>
              ))}
            </ul>

            <Link
              href="/gift-pooja"
              className="sacred-focus mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-[4px] bg-charcoal px-7 text-sm font-semibold text-chalk transition-colors hover:bg-saffron"
            >
              <span>Read about gifting</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
