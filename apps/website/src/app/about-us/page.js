import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export const metadata = {
  title: "About Us",
  description:
    "Discover the vision behind PoojaDekho — bringing authentic Vedic tradition into a modern digital sanctuary.",
};

const VALUES = [
  {
    title: "Authenticity Over Spectacle",
    desc: "Quiet, accurate Vedic vidhi rather than shortcuts. Every mantra and sankalp is observed with sincerity.",
  },
  {
    title: "Openness & Transparency",
    desc: "Clear dakshina, direct booking IDs by email, and respectful communication from first inquiry to completion.",
  },
  {
    title: "Accessible Heritage",
    desc: "Whether reading Panchang in Hindi or English or gifting a ritual from afar, tradition stays effortless.",
  },
];

export default function AboutUsPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 bg-void">
        <PageHeader
          title="About PoojaDekho"
          subtitle="Bridging timeless Hindu parampara with futuristic clarity and precision."
        />

        <section className="py-16 sm:py-24">
          <Container className="space-y-18">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="space-y-5 lg:col-span-6">
                <p className="font-display text-2xl leading-snug font-medium text-chalk sm:text-3xl">
                  PoojaDekho began with a clear conviction: arranging a sacred
                  family ceremony should feel calm, transparent, and rooted in
                  genuine Vedic knowledge.
                </p>
                <p className="max-w-[60ch] text-base leading-relaxed text-mist">
                  Families today live across cities and time zones. We unify
                  direct online booking, live bilingual Panchang calculations,
                  and instant booking status tracking inside one focused
                  observatory.
                </p>
                <Link
                  href="/book-pooja"
                  className="solar-btn sacred-focus mt-4 inline-flex min-h-[48px] items-center gap-2 rounded-xl px-7 text-sm font-semibold"
                >
                  Explore our poojas
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/12">
                  <Image
                    src="/images/temple-sunrise.jpg"
                    alt="Ancient carved sandstone Indian temple at sunrise"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="glass-panel relative overflow-hidden px-8 py-14 text-center sm:px-14">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 h-[220px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/12 blur-3xl"
              />
              <p className="relative z-10 font-devanagari text-3xl font-semibold text-white sm:text-4xl">
                श्रद्धावान् लभते ज्ञानम्
              </p>
              <p className="relative z-10 mx-auto mt-4 max-w-md text-sm text-mist">
                Bhagavad Gita IV.39 — Sincerity and steady devotion remain the
                foundation of everything we build.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {VALUES.map((val) => (
                <SpotlightCard key={val.title} className="p-7">
                  <h2 className="font-display text-xl font-semibold text-chalk">
                    {val.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-mist">
                    {val.desc}
                  </p>
                </SpotlightCard>
              ))}
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
