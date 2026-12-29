"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GoldHairline, Reveal, StaggerGroup, StaggerItem } from "@/components/ui/motion";
import { poojaService } from "@/services/pooja.service";

export function FindPoojaDiscovery() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    let active = true;
    poojaService
      .getCategories({ page: 1, limit: 8 })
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

  if (categories.length === 0) return null;

  return (
    <section className="bg-sandstone py-18 sm:py-22">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <h2 className="font-display text-4xl leading-[1.08] font-semibold tracking-[-0.015em] text-charcoal sm:text-5xl">
              Find a pooja by category
            </h2>
            <GoldHairline origin="left" className="my-5 max-w-[120px]" />
            <p className="max-w-[38ch] text-sm leading-relaxed text-ink-muted sm:text-base">
              Choose a category to open matching ceremonies on the booking page.
            </p>
          </Reveal>

          <StaggerGroup
            className="divide-y divide-gold/30 border-y border-gold/35 lg:col-span-8"
            stagger={0.07}
          >
            {categories.map((cat) => (
              <StaggerItem key={cat._id}>
                <Link
                  href={`/book-pooja?category=${encodeURIComponent(cat._id)}`}
                  className="sacred-focus group flex items-center justify-between gap-6 py-5 transition-colors duration-250 hover:bg-white/60 sm:px-4"
                >
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-charcoal transition-colors group-hover:text-saffron sm:text-[1.8rem]">
                      {cat.categoryName}
                    </h3>
                    {cat.description && (
                      <p className="mt-1 line-clamp-1 max-w-[58ch] text-sm text-ink-muted">
                        {cat.description}
                      </p>
                    )}
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-gold transition-transform duration-250 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-saffron"
                    strokeWidth={1.8}
                  />
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </Container>
    </section>
  );
}
