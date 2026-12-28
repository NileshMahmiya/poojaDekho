import React from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Container } from "@/components/ui/Container";
import { LotusDivider } from "@/components/ui/BrandMark";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="flex flex-1 items-center py-24">
        <Container className="text-center">
          <p className="font-display text-6xl font-semibold text-gold">404</p>
          <h1 className="mt-3 font-display text-3xl font-semibold text-brown sm:text-4xl">
            This sacred path could not be found
          </h1>
          <LotusDivider className="my-5" />
          <p className="mx-auto max-w-md text-sm text-ink-muted">
            The page you are looking for may have moved or does not exist.
            Return home to continue exploring PoojaDekho.
          </p>
          <Link
            href="/"
            className="sacred-focus mt-8 inline-block rounded-sm bg-saffron px-7 py-3 text-sm font-medium text-cream shadow-[var(--shadow-btn)] transition-colors hover:bg-saffron-deep"
          >
            Return to Homepage
          </Link>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
