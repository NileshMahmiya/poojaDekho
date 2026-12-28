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
                <div
                  aria-hidden="true"
                  className="temple-arch pointer-events-none absolute -inset-4 bg-gradient-to-b from-saffron/22 via-gold/18 to-transparent blur-xl"
                />
                <div
                  aria-hidden="true"
                  className="temple-arch pointer-events-none absolute -top-3 -right-3 bottom-3 left-3 border-2 border-gold/55"
                />
                <div className="temple-arch relative aspect-[3/4] overflow-hidden border-2 border-gold/70 bg-brown p-2 shadow-[var(--shadow-sacred)]">
                  <div className="temple-arch relative h-full w-full overflow-hidden border border-gold-light/40">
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

                <div className="grid gap-4 pt-2">
                  {OCCASIONS.map((item, idx) => {
                    const Icon = item.icon;
                    const badges = [
                      "from-sindoor to-saffron",
                      "from-saffron to-gold",
                      "from-sacred-green to-gold",
                    ];
                    return (
                      <div
                        key={item.title}
                        className="elevated-card relative flex items-start gap-4 overflow-hidden rounded-sm p-5"
                      >
                        <div
                          className={`absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b ${badges[idx % badges.length]}`}
                        />
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-cream shadow-sm ${badges[idx % badges.length]}`}
                        >
                          <Icon className="h-5 w-5" strokeWidth={1.7} />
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
                    className="sacred-focus inline-flex items-center gap-2 rounded-sm bg-gradient-to-r from-sindoor to-saffron px-7 py-3.5 text-xs font-semibold tracking-[0.12em] text-cream uppercase shadow-[var(--shadow-sindoor)] transition-all hover:-translate-y-0.5 hover:opacity-95"
                  >
                    Choose a Pooja to Gift
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/consult-panditji"
                    className="sacred-focus rounded-sm border border-brown/35 bg-ivory px-7 py-3.5 text-xs font-semibold tracking-[0.12em] text-brown uppercase transition-colors hover:border-saffron hover:text-saffron"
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
