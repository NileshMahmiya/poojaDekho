"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import {
  GoldHairline,
  ImageReveal,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/motion";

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
            <ImageReveal
              duration={1.05}
              direction="left"
              className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] border border-gold/30 bg-sandstone"
            >
              <motion.div style={{ y }} className="absolute -inset-y-6 inset-x-0">
                <Image
                  src="/images/havan-ritual.jpg"
                  alt="Copper havan kund with lit sacred fire and brass kalash inside a sunlit courtyard"
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </motion.div>
            </ImageReveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal>
              <h2 className="font-display text-4xl leading-[1.08] font-semibold tracking-[-0.015em] text-charcoal sm:text-5xl">
                Gift a pooja to someone you care about
              </h2>
              <GoldHairline origin="left" className="my-5 max-w-[110px]" />
              <p className="max-w-[54ch] text-base leading-relaxed text-ink-muted">
                When you live in another city, you can still arrange a
                Satyanarayan Katha, Rudrabhishek, or Havan for your family.
              </p>
            </Reveal>

            <StaggerGroup
              className="mt-8 divide-y divide-gold/25 border-y border-gold/30"
              stagger={0.07}
            >
              {REASONS.map((item) => (
                <StaggerItem
                  key={item}
                  variant="slide"
                  className="py-4 text-[15px] leading-relaxed text-ink"
                >
                  {item}
                </StaggerItem>
              ))}
            </StaggerGroup>

            <Reveal delay={0.2}>
              <motion.div
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="mt-8 inline-block"
              >
                <Link
                  href="/gift-pooja"
                  className="sacred-focus group inline-flex min-h-[48px] items-center gap-2 rounded-[4px] bg-forest px-7 text-sm font-semibold text-white transition-colors hover:bg-forest-deep"
                >
                  <span>Read about gifting</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={2}
                  />
                </Link>
              </motion.div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
