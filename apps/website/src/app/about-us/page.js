import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, CalendarCheck, Compass, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { LotusOrnament } from "@/components/ui/motion";

export const metadata = {
  title: "About us",
  description:
    "Read how PoojaDekho helps families book authentic Vedic ceremonies and check accurate daily Panchang online.",
};

const PRINCIPLES = [
  {
    icon: BookOpen,
    title: "Authentic procedure",
    desc: "Pandits follow established Vedic vidhi and respect the customs of your household.",
  },
  {
    icon: ShieldCheck,
    title: "Clear booking details",
    desc: "Every booking lists price, ceremony details, and sends a unique booking ID by email.",
  },
  {
    icon: Compass,
    title: "Bilingual Panchang",
    desc: "Check tithi, nakshatra, yoga, karana, and muhurta timings in English or Hindi.",
  },
  {
    icon: CalendarCheck,
    title: "Guest-friendly access",
    desc: "Book a ceremony or check booking status without creating an account.",
  },
];

export default function AboutUsPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 bg-cream">
        <PageHeader
          eyebrow="Our Purpose"
          title="About PoojaDekho"
          subtitle="Simple online access to authentic Hindu religious services across India."
        />

        <section className="py-10 sm:py-14">
          <Container className="space-y-12 sm:space-y-16">
            {/* Story split */}
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="space-y-5 lg:col-span-6">
                <h2 className="font-display text-3xl leading-[1.12] font-semibold text-charcoal sm:text-4xl">
                  Built so families can arrange a sacred ceremony with clarity.
                </h2>
                <p className="max-w-[54ch] text-[15px] leading-relaxed text-ink-muted">
                  Many families live in different cities from their parents or
                  ancestral homes. PoojaDekho brings online pooja booking,
                  bilingual daily Panchang timings, Razorpay checkout, and
                  booking status tracking into one dependable website.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link
                    href="/book-pooja"
                    className="sacred-focus group inline-flex h-11 items-center gap-2 rounded-full bg-saffron px-6 text-sm font-semibold text-white shadow-[var(--shadow-pill)] transition-colors hover:bg-saffron-deep"
                  >
                    <span>Explore Poojas</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href="/consult-panditji"
                    className="sacred-focus inline-flex h-11 items-center rounded-full bg-forest px-6 text-sm font-semibold text-white transition-colors hover:bg-forest-deep"
                  >
                    Consult a Panditji
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] border border-gold/25 bg-sandstone shadow-[var(--shadow-card)]">
                  <Image
                    src="/images/temple-sunrise.jpg"
                    alt="Carved sandstone Indian temple courtyard at sunrise"
                    fill
                    sizes="(min-width: 1024px) 48vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Deep Forest Green Quote Band */}
            <div className="relative overflow-hidden rounded-[26px] bg-forest px-8 py-12 text-center text-chalk shadow-[var(--shadow-card)] sm:px-14 sm:py-14">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 right-1/4 h-48 w-48 rounded-full bg-gold/12 blur-3xl"
              />
              <p className="relative font-devanagari text-2xl font-medium text-white sm:text-4xl">
                श्रद्धावान् लभते ज्ञानम्
              </p>
              <div className="mx-auto mt-4 flex justify-center">
                <LotusOrnament className="w-36" />
              </div>
              <p className="relative mx-auto mt-3 max-w-md text-sm text-chalk/80">
                Bhagavad Gita 4.39. A person with steady faith gains knowledge.
              </p>
            </div>

            {/* Compact Principle Cards */}
            <div>
              <div className="mb-7 text-center">
                <h2 className="font-display text-3xl font-semibold text-charcoal sm:text-4xl">
                  How We Serve
                </h2>
                <p className="mt-1.5 text-sm text-ink-muted">
                  Clear commitments behind every ceremony and Panchang lookup
                </p>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {PRINCIPLES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <article
                      key={item.title}
                      className="flex h-full flex-col rounded-[20px] border border-gold/25 bg-ivory p-6 shadow-[var(--shadow-card)] transition-transform duration-300 hover:-translate-y-1 hover:border-gold"
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-saffron-soft text-saffron">
                        <Icon className="h-5 w-5" strokeWidth={1.7} />
                      </span>
                      <h3 className="mt-4 font-display text-2xl font-semibold text-charcoal">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                        {item.desc}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
