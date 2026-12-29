"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, PhoneCall } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/motion";

/**
 * Reference-matched bottom split showcase:
 * Left warm Consultation card + Right dark golden "Book a Pooja Today" photo CTA.
 */
export function ClosingInvite() {
  return (
    <section className="bg-cream pt-6 pb-14 sm:pt-8 sm:pb-18">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left calm Consultation invite */}
          <Reveal className="editorial-panel flex flex-col justify-between p-8 lg:col-span-5">
            <div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-saffron-soft text-saffron">
                <PhoneCall className="h-5 w-5" strokeWidth={1.7} />
              </span>
              <h2 className="mt-4 font-display text-3xl font-semibold text-charcoal">
                Need Muhurat Guidance?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Request a callback from our coordinators to choose the right
                pooja, auspicious date, and vidhi for your household.
              </p>
            </div>
            <Link
              href="/consult-panditji"
              className="sacred-focus group mt-6 inline-flex h-11 w-fit items-center gap-2 rounded-full border border-gold/55 bg-cream px-6 text-xs font-semibold text-charcoal transition-colors hover:border-saffron hover:bg-saffron-soft"
            >
              <span>Consult a Panditji</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Reveal>

          {/* Right dark golden temple photo CTA */}
          <Reveal
            delay={0.08}
            className="relative overflow-hidden rounded-[22px] bg-charcoal p-8 text-white shadow-[var(--shadow-card)] sm:p-10 lg:col-span-7"
          >
            <Image
              src="/images/ganga-aarti.jpg"
              alt="Golden evening temple lamps glowing along the river ghat"
              fill
              loading="lazy"
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-charcoal/92 via-charcoal/70 to-charcoal/25"
            />
            <div className="relative z-10 flex h-full max-w-md flex-col justify-center">
              <h2 className="font-display text-3xl font-semibold sm:text-4xl">
                Book a Pooja Today
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-chalk/85">
                Experience authentic Vedic traditions with online Razorpay
                checkout and instant booking ID tracking.
              </p>
              <Link
                href="/book-pooja"
                className="sacred-focus group mt-6 inline-flex h-11 w-fit items-center gap-2 rounded-full bg-saffron px-7 text-xs font-semibold text-white shadow-[var(--shadow-pill)] transition-colors hover:bg-saffron-deep"
              >
                <span>Start Booking</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
