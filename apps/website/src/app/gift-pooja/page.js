import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Gift, Heart, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { LotusDivider } from "@/components/ui/BrandMark";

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
      <main className="flex-1">
        <PageHeader
          eyebrow="Sacred Gifting"
          title="Gift a Pooja"
          subtitle="Offer something enduring — prayers, peace, and authentic Vedic blessings performed in your loved one's name."
        />

        <section className="py-16 sm:py-20">
          <Container>
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="relative mx-auto w-full max-w-sm lg:col-span-5">
                <div className="temple-arch relative aspect-[3/4] overflow-hidden border border-gold/55 bg-brown p-2 shadow-[var(--shadow-sacred)]">
                  <div className="temple-arch relative h-full w-full overflow-hidden">
                    <Image
                      src="/images/sacred-diya.jpg"
                      alt="Sacred brass diya and kalash offered in devotion"
                      fill
                      sizes="(min-width: 1024px) 380px, 90vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-6 lg:col-span-7">
                <h2 className="font-display text-4xl font-semibold text-brown">
                  Why families choose to gift sacred rituals
                </h2>
                <p className="text-sm leading-[1.8] text-ink sm:text-base">
                  Material gifts fade with time, whereas a sincere sankalp stays
                  etched in family memory. PoojaDekho coordinates every detail —
                  from confirming an auspicious date with the recipient to
                  sending live status updates via email.
                </p>

                <div className="grid gap-5 pt-2">
                  {OCCASIONS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="flex items-start gap-4 border-t border-gold/25 pt-5"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-gold/45 bg-parchment text-saffron">
                          <Icon className="h-5 w-5" strokeWidth={1.6} />
                        </div>
                        <div>
                          <h3 className="font-display text-2xl font-semibold text-brown">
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

                <LotusDivider className="my-4 justify-start" />

                <div className="flex flex-wrap gap-4">
                  <Link
                    href="/book-pooja"
                    className="sacred-focus inline-flex items-center gap-2 rounded-sm bg-saffron px-7 py-3 text-xs font-semibold tracking-[0.12em] text-cream uppercase shadow-[var(--shadow-btn)] hover:bg-saffron-deep"
                  >
                    Choose a Pooja to Gift
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/consult-panditji"
                    className="sacred-focus rounded-sm border border-brown/30 px-7 py-3 text-xs font-semibold tracking-[0.12em] text-brown uppercase hover:border-saffron hover:text-saffron"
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
