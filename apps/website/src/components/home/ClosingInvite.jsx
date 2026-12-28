import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LotusDivider, MandalaWatermark } from "@/components/ui/BrandMark";

export function ClosingInvite() {
  return (
    <section className="py-20 sm:py-26">
      <Container>
        <div className="temple-banner relative mx-auto max-w-4xl overflow-hidden rounded-sm border border-gold/55 px-7 py-16 text-center text-cream shadow-[var(--shadow-sacred)] sm:px-14">
          <div className="toran-line absolute inset-x-0 top-0 h-[4px]" />
          <div
            aria-hidden="true"
            className="animate-diya-glow pointer-events-none absolute -top-20 left-1/2 h-[260px] w-[520px] -translate-x-1/2 rounded-full bg-saffron/25 blur-3xl"
          />
          <MandalaWatermark className="pointer-events-none absolute -bottom-28 -right-24 h-[340px] w-[340px] text-gold-light opacity-[0.1]" />

          <div className="relative z-10">
            <p className="inline-flex items-center rounded-full border border-gold-light/40 bg-brown-deep/45 px-4 py-1 text-[10px] font-semibold tracking-[0.24em] text-gold-light uppercase">
              Auspicious Beginnings
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold text-cream sm:text-[3rem]">
              Ready to arrange your ceremony?
            </h2>
            <LotusDivider tone="light" className="my-5" />
            <p className="mx-auto max-w-lg text-sm leading-relaxed text-cream/80 sm:text-base">
              Book directly online with or without an account, or speak with a
              panditji for guidance on the right vidhi and muhurat.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/book-pooja"
                className="sacred-focus inline-flex items-center gap-2 rounded-sm bg-gradient-to-r from-saffron to-saffron-glow px-8 py-3.5 text-xs font-semibold tracking-[0.12em] text-cream uppercase shadow-[var(--shadow-btn)] transition-all hover:-translate-y-0.5 hover:opacity-95"
              >
                Book a Pooja
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.9} />
              </Link>
              <Link
                href="/consult-panditji"
                className="sacred-focus rounded-sm border border-gold-light/65 bg-brown-deep/35 px-8 py-3.5 text-xs font-semibold tracking-[0.12em] text-cream uppercase transition-colors hover:bg-gold-light/20"
              >
                Consult a Panditji
              </Link>
            </div>
          </div>

          <div className="toran-line absolute inset-x-0 bottom-0 h-[4px]" />
        </div>
      </Container>
    </section>
  );
}
