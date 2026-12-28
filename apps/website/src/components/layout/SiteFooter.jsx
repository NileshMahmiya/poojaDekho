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
    <footer className="no-print relative overflow-hidden bg-brown text-cream">
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-gold to-transparent" />
      <MandalaWatermark className="pointer-events-none absolute -right-32 -bottom-32 h-[420px] w-[420px] text-gold-light opacity-[0.06]" />

      <Container className="relative py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <BrandLogo tone="light" showTagline />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/75">
              Authentic Vedic rituals, experienced pandits, bilingual daily
              Panchang, and attentive ceremony guidance rooted in timeless
              tradition.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold tracking-[0.18em] text-gold-light uppercase">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
              <li><Link href="/book-pooja" className="transition-colors hover:text-gold-light">Book Pooja</Link></li>
              <li><Link href="/consult-panditji" className="transition-colors hover:text-gold-light">Consult a Panditji</Link></li>
              <li><Link href="/panchang" className="transition-colors hover:text-gold-light">Daily Panchang</Link></li>
              <li><Link href="/gift-pooja" className="transition-colors hover:text-gold-light">Gift a Pooja</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-[11px] font-semibold tracking-[0.18em] text-gold-light uppercase">
              Sanctuary
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
              <li><Link href="/about-us" className="transition-colors hover:text-gold-light">About Us</Link></li>
              <li><Link href="/contact-us" className="transition-colors hover:text-gold-light">Contact Us</Link></li>
              <li><Link href="/track-booking" className="transition-colors hover:text-gold-light">Booking Status</Link></li>
              <li><Link href="/login" className="transition-colors hover:text-gold-light">Sign In</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold tracking-[0.18em] text-gold-light uppercase">
              Sewa Desk
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-cream/75">
              For auspicious muhurat or family ceremony guidance, write to our
              coordinators anytime.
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
            Shubham Karoti Kalyanam
          </p>
        </div>
      </Container>
    </footer>
  );
}
