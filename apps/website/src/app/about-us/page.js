import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";

export const metadata = {
  title: "About Us",
  description:
    "Discover the story and principles behind PoojaDekho — preserving authentic Vedic traditions with modern clarity.",
};

const VALUES = [
  {
    title: "Authenticity Over Spectacle",
    desc: "We honor quiet, accurate Vedic vidhi rather than loud shortcuts. Every mantra and sankalp is observed with sincerity.",
  },
  {
    title: "Openness & Transparency",
    desc: "Clear dakshina, direct booking IDs by email, and respectful communication from first inquiry to completion.",
  },
  {
    title: "Accessible Heritage",
    desc: "Whether reading Panchang in Hindi or English or gifting a ritual from afar, tradition should feel welcoming and effortless.",
  },
];

export default function AboutUsPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 bg-cream">
        <PageHeader
          title="About PoojaDekho"
          subtitle="Bridging timeless Hindu parampara with calm, trustworthy simplicity."
        />

        <section className="py-16 sm:py-24">
          <Container className="space-y-20">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="space-y-5 lg:col-span-6">
                <p className="font-display text-2xl leading-snug font-medium text-brown sm:text-3xl">
                  PoojaDekho began with a simple conviction: arranging a sacred
                  family ceremony should feel peaceful, dignified, and rooted in
                  genuine Vedic knowledge.
                </p>
                <p className="max-w-[60ch] text-base leading-relaxed text-ink-muted">
                  Many families today live across cities and time zones, making
                  it harder to locate dependable pandits, verify muhurats, or
                  follow a ceremony&rsquo;s progress calmly. PoojaDekho brings
                  those essentials together — pairing direct online booking with
                  a bilingual Panchang computed for your exact city and date.
                </p>
                <Link
                  href="/book-pooja"
                  className="sacred-focus mt-4 inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-saffron px-7 text-sm font-semibold text-white transition-colors hover:bg-saffron-deep"
                >
                  Explore our poojas
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-parchment">
                  <Image
                    src="/images/temple-sunrise.jpg"
                    alt="Ancient carved sandstone Indian temple courtyard at sunrise"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-twilight px-8 py-14 text-center text-chalk sm:px-14">
              <p className="font-devanagari text-2xl font-semibold text-white sm:text-4xl">
                श्रद्धावान् लभते ज्ञानम्
              </p>
              <p className="mx-auto mt-4 max-w-md text-sm text-mist">
                Bhagavad Gita IV.39 — Sincerity and steady devotion remain the
                foundation of everything we undertake.
              </p>
            </div>

            <div className="grid gap-10 border-t border-rule pt-12 md:grid-cols-3">
              {VALUES.map((val) => (
                <div key={val.title}>
                  <h2 className="font-display text-2xl font-semibold text-brown">
                    {val.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {val.desc}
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
