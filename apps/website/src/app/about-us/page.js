import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";

export const metadata = {
  title: "About us",
  description:
    "Read how PoojaDekho helps families book authentic Vedic ceremonies and check accurate daily Panchang online.",
};

const PRINCIPLES = [
  {
    title: "Authentic procedure",
    desc: "Pandits follow established Vedic vidhi and respect the customs of your household.",
  },
  {
    title: "Clear booking details",
    desc: "Every booking lists price, ceremony details, and sends a unique booking ID by email.",
  },
  {
    title: "English and Hindi Panchang",
    desc: "Check tithi, nakshatra, yoga, karana, and muhurta windows for your city in your preferred language.",
  },
  {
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
          title="About PoojaDekho"
          subtitle="Simple online access to authentic Hindu religious services across India."
        />

        <section className="py-16 sm:py-24">
          <Container className="space-y-20">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="space-y-5 lg:col-span-6">
                <p className="font-display text-2xl leading-snug font-normal text-brown sm:text-3xl">
                  We built PoojaDekho so families can arrange a sacred ceremony
                  with clear details and dependable pandits.
                </p>
                <p className="max-w-[60ch] text-base leading-relaxed text-ink-muted">
                  Many families live in different cities from their parents or
                  ancestral homes. PoojaDekho brings online pooja booking,
                  bilingual daily Panchang timings, and booking status tracking
                  into one website.
                </p>
                <Link
                  href="/book-pooja"
                  className="sacred-focus mt-4 inline-flex min-h-[48px] items-center gap-2 rounded-[4px] bg-saffron px-7 text-sm font-semibold text-white transition-colors hover:bg-saffron-deep"
                >
                  <span>Explore poojas</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] bg-parchment">
                  <Image
                    src="/images/temple-sunrise.jpg"
                    alt="Carved sandstone Indian temple courtyard at sunrise"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-[6px] bg-forest px-8 py-14 text-center text-chalk sm:px-14">
              <p className="font-devanagari text-2xl font-medium text-white sm:text-4xl">
                श्रद्धावान् लभते ज्ञानम्
              </p>
              <p className="mx-auto mt-4 max-w-md text-sm text-chalk/80">
                Bhagavad Gita 4.39. A person with steady faith gains knowledge.
              </p>
            </div>

            <div className="grid gap-10 border-t border-rule pt-12 sm:grid-cols-2 lg:grid-cols-4">
              {PRINCIPLES.map((item) => (
                <div key={item.title}>
                  <h2 className="font-display text-2xl font-medium text-brown">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
