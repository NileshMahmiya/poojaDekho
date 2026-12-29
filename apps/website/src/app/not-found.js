import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Container } from "@/components/ui/Container";
import { LotusOrnament } from "@/components/ui/motion";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="flex flex-1 items-center bg-cream py-20">
        <Container className="max-w-lg">
          <div className="rounded-[26px] border border-gold/30 bg-ivory p-10 text-center shadow-[var(--shadow-card)]">
            <p className="tabular-nums font-display text-7xl font-semibold tracking-[-0.03em] text-saffron">
              404
            </p>
            <div className="mx-auto my-4 flex justify-center">
              <LotusOrnament className="w-32" />
            </div>
            <h1 className="font-display text-3xl font-semibold text-charcoal">
              This page does not exist
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
              The link may have moved. Return home to explore poojas or read
              today's Panchang.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                href="/"
                className="sacred-focus group inline-flex h-11 items-center gap-2 rounded-full bg-saffron px-6 text-sm font-semibold text-white shadow-[var(--shadow-pill)] transition-colors hover:bg-saffron-deep"
              >
                <span>Return Home</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/book-pooja"
                className="sacred-focus inline-flex h-11 items-center rounded-full bg-forest px-6 text-sm font-semibold text-white transition-colors hover:bg-forest-deep"
              >
                Explore Poojas
              </Link>
            </div>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
