"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ImageReveal, Reveal } from "@/components/ui/motion";

export function ClosingInvite() {
  return (
    <section className="bg-sandstone">
      <div className="grid lg:grid-cols-12">
        <div className="lg:col-span-6">
          <ImageReveal
            duration={1.1}
            direction="center"
            className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[480px]"
          >
            <Image
              src="/images/puja-thali.jpg"
              alt="Antique brass puja thali with marigolds, hibiscus, jasmine garland, and lit diya"
              fill
              loading="lazy"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </ImageReveal>
        </div>

        <div className="flex flex-col justify-center bg-charcoal px-6 py-16 text-chalk sm:px-12 lg:col-span-6 lg:px-16 xl:px-20">
          <Reveal>
            <h2 className="max-w-lg font-display text-4xl leading-[1.06] font-medium tracking-[-0.015em] text-white sm:text-5xl">
              Arrange your family ceremony today.
            </h2>
            <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-mist">
              Book a pooja online without an account, or send a consultation
              request to speak with a panditji about dates and vidhi.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/book-pooja"
                  className="sacred-focus group inline-flex min-h-[48px] items-center gap-2 rounded-[4px] bg-saffron px-7 text-sm font-semibold text-white transition-colors hover:bg-saffron-deep"
                >
                  <span>Book a pooja</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={2}
                  />
                </Link>
              </motion.div>
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/consult-panditji"
                  className="sacred-focus inline-flex min-h-[48px] items-center rounded-[4px] border border-gold-light/65 px-7 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Consult a panditji
                </Link>
              </motion.div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
