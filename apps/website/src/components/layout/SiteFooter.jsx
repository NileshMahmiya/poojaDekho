import React from "react";
import Link from "next/link";
import {
  BrandLogo,
  LotusDivider,
  MandalaWatermark,
} from "@/components/ui/BrandMark";
import { Container } from "@/components/ui/Container";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-brown text-cream">
      {/* Quiet gold top border */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-gold to-transparent" />

      {/* Subtle architectural mandala watermark */}
      <MandalaWatermark className="pointer-events-none absolute -right-32 -bottom-32 h-[420px] w-[420px] text-gold-light opacity-[0.06]" />

      <Container className="relative py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandLogo tone="light" showTagline />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/75">
              A quiet, trustworthy home for authentic Vedic poojas, learned
              pandits, sacred samagri guides, and daily Panchang wisdom —
              honoring timeless Hindu tradition with modern simplicity.
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-medium tracking-[0.18em] text-gold-light uppercase">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-gold-light"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/#offerings"
                  className="transition-colors hover:text-gold-light"
                >
                  Sacred Poojas
                </Link>
              </li>
              <li>
                <Link
                  href="/#panchang"
                  className="transition-colors hover:text-gold-light"
                >
                  Daily Panchang
                </Link>
              </li>
              <li>
                <Link
                  href="/#tradition"
                  className="transition-colors hover:text-gold-light"
                >
                  Our Tradition
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-medium tracking-[0.18em] text-gold-light uppercase">
              Account
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
              <li>
                <Link
                  href="/login"
                  className="transition-colors hover:text-gold-light"
                >
                  Sign In
                </Link>
              </li>
              <li>
                <Link
                  href="/register"
                  className="transition-colors hover:text-gold-light"
                >
                  Create Account
                </Link>
              </li>
              <li>
                <Link
                  href="/forgot-password"
                  className="transition-colors hover:text-gold-light"
                >
                  Forgot Password
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-medium tracking-[0.18em] text-gold-light uppercase">
              Guidance &amp; Care
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-cream/75">
              Need help choosing the right muhurat or vidhi for your family?
              Reach our sewa desk anytime.
            </p>
            <p className="mt-3 font-display text-lg text-gold-light">
              support@poojadekho.com
            </p>
          </div>
        </div>

        <LotusDivider tone="light" className="my-10" />

        <div className="flex flex-col items-center justify-between gap-3 text-center text-xs text-cream/60 sm:flex-row sm:text-left">
          <p>&copy; {new Date().getFullYear()} PoojaDekho. All rights reserved.</p>
          <p className="font-display text-sm italic text-gold-light/85">
            Shubham Karoti Kalyanam — May auspiciousness light every home.
          </p>
        </div>
      </Container>
    </footer>
  );
}
