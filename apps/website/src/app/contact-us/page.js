import React from "react";
import { Mail, Phone, ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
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
      <main className="flex-1 bg-void">
        <PageHeader
          title="Contact Us"
          subtitle="Reach PoojaDekho directly by email or phone."
        />

        <section className="py-18 sm:py-24">
          <Container className="max-w-4xl">
            <div className="grid gap-6 sm:grid-cols-2">
              <SpotlightCard
                as="a"
                href={`mailto:${CONTACT_INFO.email}`}
                className="sacred-focus group flex flex-col justify-between p-8 hover:-translate-y-1 sm:p-10"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-saffron/40 bg-saffron/15 text-saffron">
                    <Mail className="h-5 w-5" strokeWidth={1.9} />
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-mist transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-saffron" />
                </div>
                <div className="mt-10">
                  <p className="text-xs font-semibold tracking-[0.06em] text-mist uppercase">
                    Email
                  </p>
                  <p className="mt-1.5 break-all font-display text-2xl font-semibold text-chalk transition-colors group-hover:text-gold-light">
                    {CONTACT_INFO.email}
                  </p>
                </div>
              </SpotlightCard>

              <SpotlightCard
                as="a"
                href={CONTACT_INFO.mobileHref}
                className="sacred-focus group flex flex-col justify-between p-8 hover:-translate-y-1 sm:p-10"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan/40 bg-cyan-soft text-cyan">
                    <Phone className="h-5 w-5" strokeWidth={1.9} />
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-mist transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan" />
                </div>
                <div className="mt-10">
                  <p className="text-xs font-semibold tracking-[0.06em] text-mist uppercase">
                    Mobile Number
                  </p>
                  <p className="tabular-nums mt-1.5 font-display text-2xl font-semibold text-chalk transition-colors group-hover:text-cyan">
                    {CONTACT_INFO.mobileDisplay}
                  </p>
                </div>
              </SpotlightCard>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
