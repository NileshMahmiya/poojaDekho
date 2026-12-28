import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function ClosingInvite() {
  return (
    <section className="bg-twilight">
      <div className="grid lg:grid-cols-12">
        <div className="relative aspect-[4/3] w-full overflow-hidden lg:col-span-6 lg:aspect-auto lg:min-h-[460px]">
          <Image
            src="/images/puja-thali.jpg"
            alt="Overhead view of antique brass puja thali with marigolds, hibiscus, jasmine garland, and lit diya"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-center px-6 py-16 text-chalk sm:px-12 lg:col-span-6 lg:px-16 xl:px-20">
          <h2 className="max-w-lg font-display text-3xl leading-[1.1] font-semibold tracking-[-0.025em] sm:text-5xl">
            Ready to arrange your ceremony?
          </h2>
          <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-mist">
            Book online directly with or without an account, or consult a
            panditji for personal guidance on vidhi and muhurat.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <Link
              href="/book-pooja"
              className="sacred-focus inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-saffron px-7 text-sm font-semibold text-white transition-colors hover:bg-saffron-deep"
            >
              Book a Pooja
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
            <Link
              href="/consult-panditji"
              className="sacred-focus inline-flex min-h-[48px] items-center rounded-lg border border-chalk/30 px-7 text-sm font-semibold text-chalk transition-colors hover:bg-chalk/10"
            >
              Consult a Panditji
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
