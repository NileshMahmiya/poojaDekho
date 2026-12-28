import React from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { LotusDivider, MandalaWatermark, SacredEmblem } from "@/components/ui/BrandMark";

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
      <main className="flex-1">
        <PageHeader
          eyebrow="Our Story"
          title="About PoojaDekho"
          subtitle="Bridging timeless Hindu parampara with calm, trustworthy digital simplicity."
        />

        <section className="py-16 sm:py-20">
          <Container className="max-w-4xl space-y-14">
            <div className="prose-like space-y-5 text-base leading-[1.9] text-ink">
              <p className="font-display text-2xl leading-snug italic text-brown sm:text-3xl">
                PoojaDekho began with a simple conviction: arranging a sacred
                family ceremony should feel peaceful, dignified, and rooted in
                genuine Vedic knowledge.
              </p>
              <p>
                Many families today live across cities and time zones, making it
                harder to locate dependable pandits, verify muhurats, or follow
                a ceremony&rsquo;s progress calmly. PoojaDekho brings those
                essentials together in one quiet sanctuary — pairing direct
                online booking with a bilingual Panchang computed for your exact
                city and date.
              </p>
            </div>

            <div className="relative overflow-hidden rounded-sm border border-gold/45 bg-brown px-8 py-12 text-center text-cream sm:px-14">
              <MandalaWatermark className="pointer-events-none absolute top-1/2 left-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 text-gold-light opacity-[0.07]" />
              <div className="relative z-10">
                <SacredEmblem className="mx-auto h-10 w-10 text-gold-light" />
                <p className="font-devanagari mt-5 text-2xl text-cream sm:text-3xl">
                  श्रद्धावान् लभते ज्ञानम्
                </p>
                <LotusDivider tone="light" className="my-4" />
                <p className="mx-auto max-w-md text-sm text-cream/78">
                  Bhagavad Gita IV.39 — Sincerity and steady devotion remain the
                  foundation of everything we undertake.
                </p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {VALUES.map((val) => (
                <div key={val.title} className="border-t border-gold/40 pt-5">
                  <h2 className="font-display text-2xl font-semibold text-brown">
                    {val.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="text-center">
              <Link
                href="/book-pooja"
                className="sacred-focus inline-flex rounded-sm bg-saffron px-8 py-3 text-xs font-semibold tracking-[0.12em] text-cream uppercase shadow-[var(--shadow-btn)] hover:bg-saffron-deep"
              >
                Explore Our Poojas
              </Link>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
