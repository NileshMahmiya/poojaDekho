import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function ClosingInvite() {
  return (
    <section className="relative overflow-hidden bg-[#0A0D16]">
      <div className="grid lg:grid-cols-12">
        <div className="relative aspect-[4/3] w-full overflow-hidden lg:col-span-6 lg:aspect-auto lg:min-h-[480px]">
          <Image
            src="/images/puja-thali.jpg"
            alt="Antique brass puja thali with marigolds, hibiscus, jasmine garland, and lit diya"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover opacity-85"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0A0D16]/90"
          />
        </div>

        <div className="relative flex flex-col justify-center overflow-hidden px-6 py-16 text-chalk sm:px-12 lg:col-span-6 lg:px-16 xl:px-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 h-[340px] w-[340px] rounded-full bg-saffron/16 blur-3xl"
          />
          <div className="relative z-10">
            <h2 className="max-w-lg font-display text-3xl leading-[1.08] font-semibold tracking-[-0.03em] sm:text-5xl">
              Ready to arrange your ceremony?
            </h2>
            <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-mist">
              Book online directly with or without an account, or consult a
              panditji for guidance on vidhi and muhurat.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                href="/book-pooja"
                className="solar-btn sacred-focus inline-flex min-h-[48px] items-center gap-2 rounded-xl px-7 text-sm font-semibold"
              >
                Book a Pooja
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Link>
              <Link
                href="/consult-panditji"
                className="sacred-focus inline-flex min-h-[48px] items-center rounded-xl border border-white/20 bg-white/5 px-7 text-sm font-semibold text-chalk transition-colors hover:border-saffron/55 hover:bg-white/10"
              >
                Consult a Panditji
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
