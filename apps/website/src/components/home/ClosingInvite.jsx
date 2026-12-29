import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function ClosingInvite() {
  return (
    <section className="bg-charcoal">
      <div className="grid lg:grid-cols-12">
        <div className="relative aspect-[4/3] w-full overflow-hidden lg:col-span-6 lg:aspect-auto lg:min-h-[480px]">
          <Image
            src="/images/puja-thali.jpg"
            alt="Antique brass puja thali with marigolds, hibiscus, jasmine garland, and lit diya"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-center px-6 py-16 text-chalk sm:px-12 lg:col-span-6 lg:px-16 xl:px-20">
          <h2 className="max-w-lg font-display text-3xl leading-[1.08] font-normal tracking-[-0.02em] sm:text-5xl">
            Arrange your family ceremony today.
          </h2>
          <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-mist">
            Book a pooja online without an account, or send a consultation
            request to speak with a panditji about dates and vidhi.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/book-pooja"
              className="sacred-focus inline-flex min-h-[48px] items-center gap-2 rounded-[4px] bg-saffron px-7 text-sm font-semibold text-white transition-colors hover:bg-saffron-deep"
            >
              <span>Book a pooja</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
            <Link
              href="/consult-panditji"
              className="sacred-focus inline-flex min-h-[48px] items-center rounded-[4px] border border-chalk/35 px-7 text-sm font-semibold text-chalk transition-colors hover:bg-chalk/10"
            >
              Consult a panditji
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
