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
    title: "Housewarmings and milestones",
    desc: "Arrange a Griha Pravesh, anniversary, or new venture ceremony in their name.",
  },
  {
    icon: Gift,
    title: "Booking from another city",
    desc: "Place the booking online and share the emailed booking ID with the family.",
  },
];

export default function GiftPoojaPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 bg-cream">
        <PageHeader
          title="Gift a pooja"
          subtitle="Arrange an authentic Vedic ceremony in the name of your family or friends."
        />

        <section className="py-16 sm:py-24">
          <Container>
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] bg-parchment">
                  <Image
                    src="/images/havan-ritual.jpg"
                    alt="Copper havan kund with lit fire and sacred kalash"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="space-y-6 lg:col-span-6">
                <h2 className="font-display text-3xl font-medium tracking-[-0.02em] text-brown sm:text-4xl">
                  Occasions suited for gifting a ceremony
                </h2>
                <p className="max-w-[56ch] text-base leading-relaxed text-ink-muted">
                  PoojaDekho handles date confirmation, pandit coordination, and
                  email status updates. You can gift a ceremony even without an
                  account.
                </p>

                <div className="divide-y divide-rule border-y border-rule">
                  {OCCASIONS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="flex items-start gap-4 py-5">
                        <Icon
                          className="mt-1 h-5 w-5 shrink-0 text-saffron"
                          strokeWidth={1.7}
                        />
                        <div>
                          <h3 className="font-display text-xl font-medium text-brown">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap gap-3.5 pt-2">
                  <Link
                    href="/book-pooja"
                    className="sacred-focus inline-flex min-h-[48px] items-center gap-2 rounded-[4px] bg-saffron px-7 text-sm font-semibold text-white transition-colors hover:bg-saffron-deep"
                  >
                    <span>Choose a pooja to gift</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/consult-panditji"
                    className="sacred-focus inline-flex min-h-[48px] items-center rounded-[4px] border border-brown/25 bg-white px-7 text-sm font-semibold text-brown transition-colors hover:border-brown"
                  >
                    Consult a panditji
                  </Link>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
