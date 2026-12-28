import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { LotusDivider } from "@/components/ui/BrandMark";

export function ClosingInvite() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="sacred-frame mx-auto max-w-3xl rounded-sm px-7 py-14 text-center sm:px-14">
          <p className="text-[11px] font-semibold tracking-[0.24em] text-sindoor uppercase">
            Auspicious Beginnings
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-brown sm:text-[2.65rem]">
            Ready to arrange your ceremony?
          </h2>
          <LotusDivider className="my-5" />
          <p className="mx-auto max-w-lg text-sm leading-relaxed text-ink-muted sm:text-base">
            Book directly online with or without an account, or speak with a
            panditji for guidance on the right vidhi and muhurat.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/book-pooja"
              className="sacred-focus rounded-sm bg-saffron px-8 py-3 text-xs font-semibold tracking-[0.12em] text-cream uppercase shadow-[var(--shadow-btn)] transition-colors hover:bg-saffron-deep"
            >
              Book a Pooja
            </Link>
            <Link
              href="/consult-panditji"
              className="sacred-focus rounded-sm border border-brown/35 px-8 py-3 text-xs font-semibold tracking-[0.12em] text-brown uppercase transition-colors hover:border-saffron hover:text-saffron"
            >
              Consult a Panditji
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
