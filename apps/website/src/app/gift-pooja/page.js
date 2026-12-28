import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Gift, Heart, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";

export const metadata = {
  title: "Gift a Pooja",
  description:
    "Gift a meaningful Vedic ceremony to parents, elders, or loved ones on auspicious occasions.",
};

const OCCASIONS = [
  {
    icon: Heart,
    title: "Parents & Elders",
    desc: "Arrange a Satyanarayan Katha, Rudrabhishek, or Ayushya Havan to pray for their health and peace.",
  },
  {
    icon: Sparkles,
    title: "New Homes & Milestones",
    desc: "Bless a loved one's Griha Pravesh, anniversary, wedding, or new venture with sacred mantras.",
  },
  {
    icon: Gift,
    title: "Thoughtful Remote Giving",
    desc: "Even from another city or country, book directly and share the unique Booking ID with your family.",
  },
];

export default function GiftPoojaPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 bg-cream">
        <PageHeader
          title="Gift a Pooja"
          subtitle="Offer something enduring — prayers, peace, and authentic Vedic blessings performed in your loved one's name."
        />

        <section className="py-16 sm:py-24">
          <Container>
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-parchment">
                  <Image
                    src="/images/havan-ritual.jpg"
                    alt="Copper havan kund with warm flames and sacred kalash in morning light"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="space-y-6 lg:col-span-6">
                <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-brown sm:text-4xl">
                  Why families choose to gift sacred rituals
                </h2>
                <p className="max-w-[58ch] text-base leading-relaxed text-ink-muted">
                  Material gifts fade with time, whereas a sincere sankalp stays
                  etched in family memory. PoojaDekho coordinates every detail —
                  from confirming an auspicious date with the recipient to
                  sending live status updates via email.
                </p>

                <div className="divide-y divide-rule border-y border-rule">
                  {OCCASIONS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="flex items-start gap-4 py-5">
                        <Icon
                          className="mt-1 h-5 w-5 shrink-0 text-saffron"
                          strokeWidth={1.8}
                        />
                        <div>
                          <h3 className="font-display text-xl font-semibold text-brown">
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
                    className="sacred-focus inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-saffron px-7 text-sm font-semibold text-white transition-colors hover:bg-saffron-deep"
                  >
                    Choose a pooja to gift
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/consult-panditji"
                    className="sacred-focus inline-flex min-h-[48px] items-center rounded-lg border border-brown/25 bg-white px-7 text-sm font-semibold text-brown transition-colors hover:border-brown"
                  >
                    Ask a Panditji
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
