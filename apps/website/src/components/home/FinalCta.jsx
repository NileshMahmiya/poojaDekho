import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { LotusDivider } from "@/components/ui/BrandMark";

export function FinalCta() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="sacred-frame mx-auto max-w-3xl rounded-sm px-7 py-14 text-center sm:px-14">
          <p className="text-[11px] font-medium tracking-[0.24em] text-saffron uppercase">
            Shuruwat &middot; Begin
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-brown sm:text-[2.65rem]">
            Prepare your home for auspicious beginnings
          </h2>
          <LotusDivider className="my-5" />
          <p className="mx-auto max-w-lg text-sm leading-relaxed text-ink-muted sm:text-base">
            Create your PoojaDekho account to save addresses, track sacred
            bookings, and stay connected with authentic Vedic traditions.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/register"
              className="sacred-focus rounded-sm border border-saffron bg-saffron px-8 py-3 text-sm font-medium tracking-[0.04em] text-cream shadow-[var(--shadow-btn)] transition-colors hover:border-saffron-deep hover:bg-saffron-deep"
            >
              Create Free Account
            </Link>
            <Link
              href="/login"
              className="sacred-focus rounded-sm border border-brown/30 px-8 py-3 text-sm font-medium tracking-[0.04em] text-brown transition-colors hover:border-saffron hover:text-saffron"
            >
              Sign In
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
