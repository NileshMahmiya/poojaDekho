import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Gift, Heart, Calendar } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";

export const metadata = {
  title: "Gift a pooja",
  description:
    "Book a Vedic pooja as a gift for parents, elders, or family on special occasions.",
};

const OCCASIONS = [
  {
    icon: Heart,
    title: "Parents and elders",
    desc: "Book a Satyanarayan Katha, Rudrabhishek, or Ayushya Havan for their health and peace.",
  },
  {
    icon: Calendar,
    title: "Housewarmings & milestones",
    desc: "Arrange a Griha Pravesh, anniversary, or new venture ceremony in their name.",
  },
  {
    icon: Gift,
    title: "Booking from another city",
    desc: "Place the booking online and share the emailed booking ID directly with the family.",
  },
];

export default function GiftPoojaPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 bg-cream">
        <PageHeader
          eyebrow="Sacred Gifting"
          title="Gift a Pooja"
          subtitle="Arrange an authentic Vedic ceremony in the name of parents, elders, or loved ones."
        />

        <section className="py-10 sm:py-14">
          <Container className="space-y-12">
            {/* Hero visual split */}
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] border border-gold/25 bg-sandstone shadow-[var(--shadow-card)]">
                  <Image
                    src="/images/havan-ritual.jpg"
                    alt="Copper havan kund with lit fire and sacred kalash"
                    fill
                    sizes="(min-width: 1024px) 48vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="space-y-5 lg:col-span-6">
                <h2 className="font-display text-3xl leading-[1.12] font-semibold text-charcoal sm:text-4xl">
                  Thoughtful blessings, even from another city
                </h2>
                <p className="max-w-[54ch] text-[15px] leading-relaxed text-ink-muted">
                  PoojaDekho handles date confirmation, pandit coordination, and
                  email status updates. You can gift a ceremony with online
                  checkout even without creating an account.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link
                    href="/book-pooja"
                    className="sacred-focus group inline-flex h-11 items-center gap-2 rounded-full bg-saffron px-6 text-sm font-semibold text-white shadow-[var(--shadow-pill)] transition-colors hover:bg-saffron-deep"
                  >
                    <span>Choose a Pooja</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href="/consult-panditji"
                    className="sacred-focus inline-flex h-11 items-center rounded-full bg-forest px-6 text-sm font-semibold text-white transition-colors hover:bg-forest-deep"
                  >
                    Consult a Panditji
                  </Link>
                </div>
              </div>
            </div>

            {/* 3 Balanced Occasion Cards */}
            <div className="grid gap-5 md:grid-cols-3">
              {OCCASIONS.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.title}
                    className="flex h-full flex-col rounded-[20px] border border-gold/25 bg-ivory p-6 shadow-[var(--shadow-card)] transition-transform duration-300 hover:-translate-y-1 hover:border-gold"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-saffron-soft text-saffron">
                      <Icon className="h-5 w-5" strokeWidth={1.7} />
                    </span>
                    <h3 className="mt-4 font-display text-2xl font-semibold text-charcoal">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {item.desc}
                    </p>
                  </article>
                );
              })}
            </div>

            {/* Forest Green CTA Banner */}
            <div className="relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-[26px] bg-forest px-8 py-10 text-white shadow-[var(--shadow-card)] sm:flex-row sm:items-center sm:px-12">
              <div className="max-w-lg">
                <h2 className="font-display text-3xl font-semibold sm:text-4xl">
                  Unsure which ritual fits the occasion?
                </h2>
                <p className="mt-2 text-sm text-chalk/80">
                  Request a callback from our coordinators for muhurat and vidhi
                  guidance tailored to your family.
                </p>
              </div>
              <Link
                href="/consult-panditji"
                className="sacred-focus group inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-gold-light px-6 text-sm font-semibold text-charcoal transition-colors hover:bg-white"
              >
                <span>Talk to Us</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
