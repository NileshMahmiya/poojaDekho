import React from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandMark";
import { Container } from "@/components/ui/Container";
import { CONTACT_INFO } from "@/data/contact";

export function SiteFooter() {
  return (
    <footer className="no-print bg-charcoal text-chalk">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <BrandLogo tone="light" showTagline />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-mist">
              PoojaDekho connects families across India with experienced pandits,
              live Panchang calculations in English and Hindi, and email booking
              confirmation.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-chalk">Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-mist">
              <li>
                <Link href="/book-pooja" className="transition-colors hover:text-chalk">
                  Book pooja
                </Link>
              </li>
              <li>
                <Link href="/consult-panditji" className="transition-colors hover:text-chalk">
                  Consult a panditji
                </Link>
              </li>
              <li>
                <Link href="/panchang" className="transition-colors hover:text-chalk">
                  Daily Panchang
                </Link>
              </li>
              <li>
                <Link href="/gift-pooja" className="transition-colors hover:text-chalk">
                  Gift a pooja
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold text-chalk">Account</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-mist">
              <li>
                <Link href="/about-us" className="transition-colors hover:text-chalk">
                  About us
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="transition-colors hover:text-chalk">
                  Contact us
                </Link>
              </li>
              <li>
                <Link href="/track-booking" className="transition-colors hover:text-chalk">
                  Booking status
                </Link>
              </li>
              <li>
                <Link href="/login" className="transition-colors hover:text-chalk">
                  Sign in
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-chalk">Contact</h3>
            <div className="mt-4 space-y-2 text-sm">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="block font-medium text-chalk transition-colors hover:text-gold-light"
              >
                {CONTACT_INFO.email}
              </a>
              <a
                href={CONTACT_INFO.mobileHref}
                className="tabular-nums block text-mist transition-colors hover:text-chalk"
              >
                {CONTACT_INFO.mobileDisplay}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-chalk/15 pt-8 text-xs text-mist sm:flex-row">
          <p>&copy; {new Date().getFullYear()} PoojaDekho. All rights reserved.</p>
          <p className="font-display text-sm italic text-gold-light">
            Shubham karoti kalyanam
          </p>
        </div>
      </Container>
    </footer>
  );
}
