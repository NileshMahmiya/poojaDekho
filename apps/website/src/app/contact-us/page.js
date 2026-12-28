import React from "react";
import { Mail, Phone, ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { CONTACT_INFO } from "@/data/contact";

export const metadata = {
  title: "Contact Us",
  description:
    "Connect directly with PoojaDekho via email or mobile number.",
};

export default function ContactUsPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 bg-cream">
        <PageHeader
          title="Contact Us"
          subtitle="Reach PoojaDekho directly by email or phone."
        />

        <section className="py-18 sm:py-24">
          <Container className="max-w-3xl">
            <div className="divide-y divide-rule border-y border-rule">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="sacred-focus group flex flex-col justify-between gap-4 py-9 transition-colors hover:bg-white sm:flex-row sm:items-center sm:px-6"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-saffron-soft text-saffron">
                    <Mail className="h-5 w-5" strokeWidth={1.9} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-ink-muted">Email</p>
                    <p className="mt-0.5 break-all font-display text-2xl font-semibold text-brown transition-colors group-hover:text-saffron sm:text-3xl">
                      {CONTACT_INFO.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-5 w-5 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-saffron"
                  strokeWidth={1.8}
                />
              </a>

              <a
                href={CONTACT_INFO.mobileHref}
                className="sacred-focus group flex flex-col justify-between gap-4 py-9 transition-colors hover:bg-white sm:flex-row sm:items-center sm:px-6"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-parchment text-brown">
                    <Phone className="h-5 w-5" strokeWidth={1.9} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-ink-muted">
                      Mobile Number
                    </p>
                    <p className="tabular-nums mt-0.5 font-display text-2xl font-semibold text-brown transition-colors group-hover:text-saffron sm:text-3xl">
                      {CONTACT_INFO.mobileDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-5 w-5 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-saffron"
                  strokeWidth={1.8}
                />
              </a>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
