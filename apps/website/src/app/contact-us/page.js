import React from "react";
import { Mail, Phone } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { LotusDivider } from "@/components/ui/BrandMark";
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
      <main className="flex-1">
        <PageHeader
          eyebrow="Sewa Desk"
          title="Contact Us"
          subtitle="Connect directly with our team by email or phone."
        />

        <section className="py-18 sm:py-24">
          <Container className="max-w-4xl">
            <div className="grid gap-7 sm:grid-cols-2">
              {/* Email Card */}
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="elevated-card sacred-focus group relative overflow-hidden rounded-sm p-9 text-center hover:-translate-y-1 sm:p-11"
              >
                <div className="absolute inset-x-0 top-0 h-[4px] bg-gradient-to-r from-sindoor via-saffron to-gold" />
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-sindoor to-saffron text-cream shadow-[var(--shadow-sindoor)] transition-transform duration-300 group-hover:scale-105">
                  <Mail className="h-7 w-7" strokeWidth={1.6} />
                </div>
                <p className="mt-6 text-[11px] font-semibold tracking-[0.24em] text-sindoor uppercase">
                  Email
                </p>
                <LotusDivider className="my-3" />
                <p className="break-all font-display text-2xl font-semibold text-brown transition-colors group-hover:text-saffron sm:text-[1.75rem]">
                  {CONTACT_INFO.email}
                </p>
              </a>

              {/* Mobile Number Card */}
              <a
                href={CONTACT_INFO.mobileHref}
                className="elevated-card sacred-focus group relative overflow-hidden rounded-sm p-9 text-center hover:-translate-y-1 sm:p-11"
              >
                <div className="absolute inset-x-0 top-0 h-[4px] bg-gradient-to-r from-gold via-saffron to-sindoor" />
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-saffron to-gold text-cream shadow-[var(--shadow-btn)] transition-transform duration-300 group-hover:scale-105">
                  <Phone className="h-7 w-7" strokeWidth={1.6} />
                </div>
                <p className="mt-6 text-[11px] font-semibold tracking-[0.24em] text-sindoor uppercase">
                  Mobile Number
                </p>
                <LotusDivider className="my-3" />
                <p className="font-display text-2xl font-semibold tracking-wide text-brown transition-colors group-hover:text-saffron sm:text-[1.75rem]">
                  {CONTACT_INFO.mobileDisplay}
                </p>
              </a>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
