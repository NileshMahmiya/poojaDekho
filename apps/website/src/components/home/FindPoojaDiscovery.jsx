"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Calendar,
  Flower2,
  Home,
  Sparkles,
  Star,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/motion";
import { poojaService } from "@/services/pooja.service";

const FALLBACK_TILES = [
  { label: "Deity Poojas", icon: Flower2, href: "/book-pooja" },
  { label: "Festivals", icon: Calendar, href: "/book-pooja" },
  { label: "Life Events", icon: Sparkles, href: "/book-pooja" },
  { label: "Home & Office", icon: Home, href: "/book-pooja" },
  { label: "Special Poojas", icon: Star, href: "/book-pooja" },
];

const ICONS = [Flower2, Calendar, Sparkles, Home, Star];

/**
 * Iconic curved deep-forest-green band with floating cream category tiles
 * and warm brass diya photograph on the right — directly inspired by the reference UI.
 */
export function FindPoojaDiscovery() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    let active = true;
    poojaService
      .getCategories({ page: 1, limit: 5, showOnHomepage: true })
      .then((res) => {
        if (active && Array.isArray(res?.categories)) {
          setCategories(res.categories);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const tiles =
    categories.length > 0
      ? categories.map((cat, idx) => ({
          label: cat.categoryName,
          icon: ICONS[idx % ICONS.length],
          href: `/book-pooja?category=${encodeURIComponent(cat._id)}`,
        }))
      : FALLBACK_TILES;

  return (
    <section className="bg-cream py-6 sm:py-10">
      <Container>
        <Reveal className="relative overflow-hidden rounded-[26px] bg-forest shadow-[var(--shadow-card)]">
          {/* Right warm diya background photograph */}
          <Image
            src="/images/sacred-diya.jpg"
            alt="Glowing brass diya lamp surrounded by marigold petals"
            fill
            loading="lazy"
            sizes="(min-width: 1280px) 1280px, 100vw"
            className="object-cover object-right opacity-95"
          />
          {/* Deep forest green left curved sweep (solid behind mobile text, fades into warm diya on desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 lg:hidden"
            style={{
              background:
                "linear-gradient(180deg, rgba(18,50,41,0.96) 0%, rgba(18,50,41,0.88) 48%, rgba(18,50,41,0.55) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden lg:block"
            style={{
              background:
                "linear-gradient(90deg, #123229 0%, #123229 27%, rgba(251,244,230,0.84) 37%, rgba(251,244,230,0.72) 68%, rgba(251,244,230,0.12) 86%, rgba(18,50,41,0) 100%)",
            }}
          />

          <div className="relative z-10 grid items-center gap-6 p-7 sm:p-10 lg:grid-cols-12 lg:gap-4 lg:p-12">
            {/* Left Forest Green CTA */}
            <div className="lg:col-span-4">
              <h2 className="font-display text-3xl leading-[1.08] font-semibold text-white sm:text-4xl">
                Find Your
                <br />
                Perfect Pooja
              </h2>
              <p className="mt-2.5 max-w-[26ch] text-sm text-chalk/85">
                Explore ceremonies by purpose, deity, or family occasion.
              </p>
              <Link
                href="/book-pooja"
                className="sacred-focus group mt-5 inline-flex h-10 items-center gap-2 rounded-full bg-gold-light px-5 text-xs font-semibold text-charcoal transition-colors hover:bg-white"
              >
                <span>Browse All Poojas</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            {/* Center floating cream square icon tiles */}
            <StaggerGroup
              className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 lg:col-span-8 lg:pr-12"
              stagger={0.06}
            >
              {tiles.map((tile) => {
                const Icon = tile.icon;
                return (
                  <StaggerItem key={tile.label}>
                    <Link
                      href={tile.href}
                      className="sacred-focus group flex h-full min-h-[116px] flex-col items-center justify-center gap-2.5 rounded-2xl border border-gold/30 bg-ivory/96 px-3 py-4 text-center shadow-[0_10px_24px_-14px_rgba(36,29,24,0.22)] transition-all duration-250 hover:-translate-y-1 hover:border-saffron"
                    >
                      <Icon
                        className="h-7 w-7 text-saffron transition-transform duration-250 group-hover:scale-110"
                        strokeWidth={1.5}
                      />
                      <span className="text-xs leading-tight font-semibold text-charcoal">
                        {tile.label}
                      </span>
                    </Link>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
