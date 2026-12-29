import React from "react";
import Link from "next/link";
import { Mail, Phone, ArrowUpRight, ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { CONTACT_INFO } from "@/data/contact";

export const metadata = {
  title: "Contact us",
  description: "Contact PoojaDekho by email or mobile number.",
};

export default function ContactUsPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 bg-cream">
        <PageHeader
          eyebrow="Direct Support"
          title="Contact Us"
          subtitle="Reach PoojaDekho directly by email or mobile number."
        />

        <section className="py-10 sm:py-16">
          <Container className="max-w-4xl space-y-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="sacred-focus group flex h-full flex-col justify-between gap-6 rounded-[22px] border border-gold/28 bg-ivory p-7 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-saffron hover:shadow-[var(--shadow-card-hover)]"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-saffron-soft text-saffron">
                    <Mail className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/45 text-charcoal transition-colors group-hover:border-saffron group-hover:bg-saffron group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.9} />
                  </span>
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-ink-muted uppercase">
                    Email
                  </p>
                  <p className="mt-1 break-all font-display text-2xl font-semibold text-charcoal transition-colors group-hover:text-saffron sm:text-[1.7rem]">
                    {CONTACT_INFO.email}
                  </p>
                </div>
              </a>

              <a
                href={CONTACT_INFO.mobileHref}
                className="sacred-focus group flex h-full flex-col justify-between gap-6 rounded-[22px] border border-gold/28 bg-ivory p-7 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-saffron hover:shadow-[var(--shadow-card-hover)]"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sandstone text-forest">
                    <Phone className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/45 text-charcoal transition-colors group-hover:border-saffron group-hover:bg-saffron group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.9} />
                  </span>
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-ink-muted uppercase">
                    Mobile Number
                  </p>
                  <p className="tabular-nums mt-1 font-display text-2xl font-semibold text-charcoal transition-colors group-hover:text-saffron sm:text-[1.7rem]">
                    {CONTACT_INFO.mobileDisplay}
                  </p>
                </div>
              </a>
            </div>

            <div className="flex flex-col items-start justify-between gap-4 rounded-[22px] bg-forest px-7 py-6 text-white sm:flex-row sm:items-center sm:px-9">
              <div>
                <h2 className="font-display text-2xl font-semibold">
                  Need guidance on muhurat or vidhi?
                </h2>
                <p className="mt-1 text-sm text-chalk/80">
                  Submit a callback request directly on our Pandit consultation page.
                </p>
              </div>
              <Link
                href="/consult-panditji"
                className="sacred-focus group inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-gold-light px-5 text-xs font-semibold text-charcoal transition-colors hover:bg-white"
              >
                <span>Consult a Panditji</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
