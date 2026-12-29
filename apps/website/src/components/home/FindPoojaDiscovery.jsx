"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { poojaService } from "@/services/pooja.service";

/**
 * Editorial category index backed by the real /poojaCategory API.
 * Selecting a category opens /book-pooja pre-filtered to that category.
 */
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
    <section className="border-t border-rule bg-parchment py-18 sm:py-22">
      <Container>
        <MotionReveal className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl leading-[1.1] font-medium tracking-[-0.02em] text-brown sm:text-4xl">
              Find a pooja by category
            </h2>
            <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-ink-muted sm:text-base">
              Choose a category to open matching ceremonies on the booking page.
            </p>
          </div>

          <div className="divide-y divide-parchment-deep border-y border-parchment-deep lg:col-span-8">
            {categories.map((cat) => (
              <Link
                key={cat._id}
                href={`/book-pooja?category=${encodeURIComponent(cat._id)}`}
                className="sacred-focus group flex items-center justify-between gap-6 py-5 transition-colors hover:bg-cream/60 sm:px-3"
              >
                <div>
                  <h3 className="font-display text-2xl font-medium text-brown transition-colors group-hover:text-saffron">
                    {cat.categoryName}
                  </h3>
                  {cat.description && (
                    <p className="mt-1 line-clamp-1 max-w-[58ch] text-sm text-ink-muted">
                      {cat.description}
                    </p>
                  )}
                </div>
                <ArrowUpRight
                  className="h-5 w-5 shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-saffron"
                  strokeWidth={1.7}
                />
              </Link>
            ))}
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
