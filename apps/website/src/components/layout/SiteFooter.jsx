"use client";

import React from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandMark";
import { Container } from "@/components/ui/Container";
import { LotusOrnament, StaggerGroup, StaggerItem } from "@/components/ui/motion";
import { CONTACT_INFO } from "@/data/contact";

export function SiteFooter() {
  return (
    <footer className="no-print bg-forest text-chalk">
      <Container className="py-14">
        <StaggerGroup className="grid gap-10 md:grid-cols-12" stagger={0.07}>
          <StaggerItem className="md:col-span-4">
            <BrandLogo tone="light" showTagline />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-chalk/80">
              Authentic Vedic poojas, bilingual daily Panchang, and simple
              online booking for families across India.
            </p>
          </StaggerItem>

          <StaggerItem className="md:col-span-2">
            <h3 className="text-xs font-semibold text-gold-light">Quick Links</h3>
            <ul className="mt-3.5 space-y-2 text-sm text-chalk/80">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li><Link href="/book-pooja" className="hover:text-white">Book Pooja</Link></li>
              <li><Link href="/consult-panditji" className="hover:text-white">Consult a Panditji</Link></li>
              <li><Link href="/panchang" className="hover:text-white">Panchang</Link></li>
            </ul>
          </StaggerItem>

          <StaggerItem className="md:col-span-3">
            <h3 className="text-xs font-semibold text-gold-light">Explore</h3>
            <ul className="mt-3.5 space-y-2 text-sm text-chalk/80">
              <li><Link href="/gift-pooja" className="hover:text-white">Gift a Pooja</Link></li>
              <li><Link href="/about-us" className="hover:text-white">About Us</Link></li>
              <li><Link href="/contact-us" className="hover:text-white">Contact Us</Link></li>
              <li><Link href="/track-booking" className="hover:text-white">Booking Status</Link></li>
            </ul>
          </StaggerItem>

          <StaggerItem className="md:col-span-3">
            <h3 className="text-xs font-semibold text-gold-light">Contact</h3>
            <div className="mt-3.5 space-y-1.5 text-sm">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="block font-medium text-white hover:text-gold-light"
              >
                {CONTACT_INFO.email}
              </a>
              <a
                href={CONTACT_INFO.mobileHref}
                className="tabular-nums block text-chalk/80 hover:text-white"
              >
                {CONTACT_INFO.mobileDisplay}
              </a>
            </div>
          </StaggerItem>
        </StaggerGroup>

        <LotusOrnament tone="light" className="my-8" />

        <div className="flex flex-col items-center justify-between gap-2 text-xs text-chalk/75 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} PoojaDekho. All rights reserved.</p>
          <p className="font-display text-sm italic text-gold-light">
            Shubham karoti kalyanam
          </p>
        </div>
      </Container>
    </footer>
  );
}
