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

            <div className="temple-banner relative overflow-hidden rounded-sm border border-gold/55 px-8 py-14 text-center text-cream shadow-[var(--shadow-sacred)] sm:px-14">
              <div className="toran-line absolute inset-x-0 top-0 h-[3px]" />
              <div
                aria-hidden="true"
                className="animate-diya-glow pointer-events-none absolute top-1/2 left-1/2 h-[220px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-saffron/25 blur-3xl"
              />
              <MandalaWatermark className="pointer-events-none absolute top-1/2 left-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 text-gold-light opacity-[0.1]" />
              <div className="relative z-10">
                <SacredEmblem className="mx-auto h-11 w-11 text-gold-light" />
                <p className="font-devanagari mt-5 text-2xl font-semibold text-cream sm:text-3xl">
                  श्रद्धावान् लभते ज्ञानम्
                </p>
                <LotusDivider tone="light" className="my-4" />
                <p className="mx-auto max-w-md text-sm text-cream/85">
                  Bhagavad Gita IV.39 &mdash; Sincerity and steady devotion remain the
                  foundation of everything we undertake.
                </p>
              </div>
              <div className="toran-line absolute inset-x-0 bottom-0 h-[3px]" />
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {VALUES.map((val, idx) => {
                const stripes = [
                  "from-sindoor to-saffron",
                  "from-saffron to-gold",
                  "from-sacred-green to-gold",
                ];
                return (
                  <div
                    key={val.title}
                    className="elevated-card relative overflow-hidden rounded-sm p-6"
                  >
                    <div
                      className={`absolute inset-x-0 top-0 h-[4px] bg-gradient-to-r ${stripes[idx % stripes.length]}`}
                    />
                    <h2 className="mt-1 font-display text-2xl font-semibold text-brown">
                      {val.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {val.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="text-center">
              <Link
                href="/book-pooja"
                className="sacred-focus inline-flex rounded-sm bg-gradient-to-r from-sindoor to-saffron px-8 py-3.5 text-xs font-semibold tracking-[0.12em] text-cream uppercase shadow-[var(--shadow-sindoor)] transition-all hover:-translate-y-0.5 hover:opacity-95"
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
