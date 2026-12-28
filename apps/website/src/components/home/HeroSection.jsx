import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MandalaWatermark } from "@/components/ui/BrandMark";

const PILLARS = [
  { label: "Vedic Vidhi", note: "Rooted in shastric parampara" },
  { label: "Learned Pandits", note: "Fluent in Sankalp & mantra" },
  { label: "Pure Samagri", note: "Curated & checklist-guided" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24">
      {/* Quiet background mandala linework */}
      <MandalaWatermark className="pointer-events-none absolute top-1/2 -left-48 h-[560px] w-[560px] -translate-y-1/2 text-gold opacity-[0.06]" />

      <Container className="relative grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Editorial Copy Column */}
        <div className="animate-sacred-in lg:col-span-7">
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            <p className="text-[11px] font-medium tracking-[0.24em] text-saffron uppercase">
              Parampara &middot; Purity &middot; Precision
            </p>
          </div>

          <h1 className="mt-5 font-display text-[2.95rem] leading-[1.06] font-semibold tracking-[-0.01em] text-brown sm:text-6xl lg:text-[4.15rem]">
            Timeless Vedic rituals, performed with{" "}
            <span className="font-normal italic text-saffron">devotion</span>{" "}
            and care.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-[1.75] text-ink sm:text-[1.05rem]">
            PoojaDekho brings quiet temple authenticity to your family&rsquo;s
            most auspicious moments &mdash; from Griha Pravesh and Satyanarayan
            Katha to daily Panchang timings and sacred samagri lists.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="#offerings"
              className="sacred-focus inline-flex items-center gap-2 rounded-sm border border-saffron bg-saffron px-7 py-3.5 text-sm font-medium tracking-[0.04em] text-cream shadow-[var(--shadow-btn)] transition-colors duration-200 hover:border-saffron-deep hover:bg-saffron-deep"
            >
              <span>Explore Sacred Poojas</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            </Link>
            <Link
              href="#panchang"
              className="sacred-focus rounded-sm border border-brown/30 bg-ivory/60 px-7 py-3.5 text-sm font-medium tracking-[0.04em] text-brown transition-colors duration-200 hover:border-saffron hover:text-saffron"
            >
              Today&rsquo;s Panchang
            </Link>
          </div>

          {/* Quiet understated pillars separated by gold hairlines */}
          <dl className="mt-12 grid max-w-xl grid-cols-1 gap-5 border-t border-gold/30 pt-7 sm:grid-cols-3 sm:gap-6">
            {PILLARS.map((pillar) => (
              <div key={pillar.label}>
                <dt className="font-display text-lg font-semibold text-brown">
                  {pillar.label}
                </dt>
                <dd className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                  {pillar.note}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Temple-arch Framed Editorial Visual */}
        <div className="relative mx-auto w-full max-w-[390px] lg:col-span-5 lg:ml-auto">
          {/* Offset delicate brass frame echoing carved stone niches */}
          <div
            className="temple-arch pointer-events-none absolute -top-3 -right-3 bottom-3 left-3 border border-gold/35"
            aria-hidden="true"
          />
          <div className="temple-arch relative aspect-[3/4] w-full overflow-hidden border border-gold/55 bg-brown p-2 shadow-[var(--shadow-sacred)]">
            <div className="temple-arch relative h-full w-full overflow-hidden border border-gold-light/30">
              <Image
                src="/images/sacred-diya.jpg"
                alt="Hand-hammered brass diya lamp with glowing flame, kalash with mango leaves, and marigold petals on carved sandstone"
                fill
                priority
                sizes="(min-width: 1024px) 390px, 90vw"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
          </div>
          <p className="mt-4 text-center font-display text-sm italic text-ink-muted">
            &ldquo;Shubham Karoti Kalyanam &mdash; Arogyam Dhana Sampadah&rdquo;
          </p>
        </div>
      </Container>
    </section>
  );
}
