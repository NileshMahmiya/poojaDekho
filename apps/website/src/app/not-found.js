import React from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="relative flex flex-1 items-center overflow-hidden pt-32 pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-saffron/14 blur-3xl"
        />
        <Container className="relative z-10 max-w-lg text-center">
          <p className="tabular-nums font-display text-8xl font-bold tracking-[-0.05em] text-saffron">
            404
          </p>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-[-0.025em] text-chalk sm:text-4xl">
            Signal lost in the cosmos
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-mist">
            The page you requested may have moved or no longer exists. Return
            home to continue your journey.
          </p>
          <Link
            href="/"
            className="solar-btn sacred-focus mt-8 inline-flex min-h-[46px] items-center justify-center rounded-xl px-7 text-sm font-semibold"
          >
            Return to Homepage
          </Link>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
