"use client";

import React from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandMark";
import { Container } from "@/components/ui/Container";
import { GoldHairline, StaggerGroup, StaggerItem } from "@/components/ui/motion";
import { CONTACT_INFO } from "@/data/contact";

export function SiteFooter() {
  return (
    <footer className="no-print bg-forest text-chalk">
      <GoldHairline origin="center" />
      <Container className="py-16">
        <StaggerGroup className="grid gap-12 md:grid-cols-12" stagger={0.07}>
          <StaggerItem className="md:col-span-4">
            <BrandLogo tone="light" showTagline />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-chalk/80">
              PoojaDekho connects families across India with experienced pandits,
              live Panchang calculations in English and Hindi, and email booking
              confirmation.
            </p>
          </StaggerItem>

          <StaggerItem className="md:col-span-3">
            <h3 className="text-xs font-semibold text-gold-light">Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-chalk/80">
              <li>
                <Link href="/book-pooja" className="transition-colors hover:text-white">
                  Book pooja
                </Link>
              </li>
              <li>
                <Link href="/consult-panditji" className="transition-colors hover:text-white">
                  Consult a panditji
                </Link>
              </li>
              <li>
                <Link href="/panchang" className="transition-colors hover:text-white">
                  Daily Panchang
                </Link>
              </li>
              <li>
                <Link href="/gift-pooja" className="transition-colors hover:text-white">
                  Gift a pooja
                </Link>
              </li>
            </ul>
          </StaggerItem>

          <StaggerItem className="md:col-span-2">
            <h3 className="text-xs font-semibold text-gold-light">Account</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-chalk/80">
              <li>
                <Link href="/about-us" className="transition-colors hover:text-white">
                  About us
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="transition-colors hover:text-white">
                  Contact us
                </Link>
              </li>
              <li>
                <Link href="/track-booking" className="transition-colors hover:text-white">
                  Booking status
                </Link>
              </li>
              <li>
                <Link href="/login" className="transition-colors hover:text-white">
                  Sign in
                </Link>
              </li>
            </ul>
          </StaggerItem>

          <StaggerItem className="md:col-span-3">
            <h3 className="text-xs font-semibold text-gold-light">Contact</h3>
            <div className="mt-4 space-y-2 text-sm">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="block font-medium text-white transition-colors hover:text-gold-light"
              >
                {CONTACT_INFO.email}
              </a>
              <a
                href={CONTACT_INFO.mobileHref}
                className="tabular-nums block text-chalk/80 transition-colors hover:text-white"
              >
                {CONTACT_INFO.mobileDisplay}
              </a>
            </div>
          </StaggerItem>
        </StaggerGroup>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-gold-light/25 pt-8 text-xs text-chalk/75 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} PoojaDekho. All rights reserved.</p>
          <p className="font-display text-base italic text-gold-light">
            Shubham karoti kalyanam
          </p>
        </div>
      </Container>
    </footer>
  );
}
