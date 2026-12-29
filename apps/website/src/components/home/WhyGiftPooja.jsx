"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/motion";

const GIFT_OCCASIONS = [
  {
    title: "Housewarming",
    sub: "Griha Pravesh",
    img: "/images/havan-ritual.jpg",
  },
  {
    title: "Health & Peace",
    sub: "Family Sankalp",
    img: "/images/sacred-diya.jpg",
  },
  {
    title: "Festivals",
    sub: "Auspicious Days",
    img: "/images/puja-thali.jpg",
  },
  {
    title: "Milestones",
    sub: "Anniversaries",
    img: "/images/temple-sunrise.jpg",
  },
];

/**
 * Reference-matched deep Forest Green banner with 4 diagonal slanted photo slices
 * showcasing Gift a Pooja occasions using real bespoke photography.
 */
export function WhyGiftPooja() {
  return (
    <section className="bg-cream py-10 sm:py-14">
      <Container>
        <Reveal className="overflow-hidden rounded-[26px] bg-forest shadow-[var(--shadow-card)]">
          <div className="grid items-stretch lg:grid-cols-12">
            {/* Left heading & golden pill button */}
            <div className="flex flex-col justify-center p-8 text-white sm:p-10 lg:col-span-4">
              <h2 className="font-display text-3xl leading-[1.08] font-semibold sm:text-4xl">
                Gift a Pooja &amp;
                <br />
                Special Occasions
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-chalk/80">
                Arrange a sacred ceremony for parents or loved ones, even from
                another city.
              </p>
              <Link
                href="/gift-pooja"
                className="sacred-focus group mt-6 inline-flex h-11 w-fit items-center gap-2 rounded-full bg-gold-light px-6 text-xs font-semibold text-charcoal transition-colors hover:bg-white"
              >
                <span>Explore Gifting</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            {/* Right 4 slanted photographic panels */}
            <div className="grid grid-cols-2 gap-1 p-3 sm:grid-cols-4 lg:col-span-8 lg:gap-0 lg:p-0">
              {GIFT_OCCASIONS.map((item) => (
                <Link
                  key={item.title}
                  href="/gift-pooja"
                  className="slant-panel sacred-focus group relative min-h-[200px] overflow-hidden rounded-xl lg:min-h-[270px] lg:-ml-5 lg:rounded-none"
                >
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 20vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-center text-white">
                    <p className="font-display text-xl font-semibold">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-gold-light">{item.sub}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
