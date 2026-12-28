import React from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="flex flex-1 items-center py-24">
        <Container className="max-w-lg text-center">
          <p className="tabular-nums font-display text-7xl font-semibold tracking-[-0.04em] text-saffron">
            404
          </p>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-[-0.02em] text-brown sm:text-4xl">
            This page could not be found
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            The link may have moved or no longer exists. Return to the homepage
            to continue exploring PoojaDekho.
          </p>
          <Link
            href="/"
            className="sacred-focus mt-8 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-saffron px-7 text-sm font-semibold text-white transition-colors hover:bg-saffron-deep"
          >
            Return to Homepage
          </Link>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
