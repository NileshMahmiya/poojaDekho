import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Gift, Heart, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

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
    tone: "text-sindoor bg-sindoor-soft border-sindoor/35",
  },
  {
    icon: Sparkles,
    title: "New Homes & Milestones",
    desc: "Bless a loved one's Griha Pravesh, anniversary, wedding, or new venture with sacred mantras.",
    tone: "text-gold-light bg-gold/15 border-gold/35",
  },
  {
    icon: Gift,
    title: "Thoughtful Remote Giving",
    desc: "Book from anywhere in the world and share the live Booking ID directly with your family.",
    tone: "text-cyan bg-cyan-soft border-cyan/35",
  },
];

export default function GiftPoojaPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 bg-void">
        <PageHeader
          title="Gift a Pooja"
          subtitle="Offer something enduring — prayers, peace, and authentic Vedic blessings performed in your loved one's name."
        />

        <section className="py-16 sm:py-24">
          <Container>
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/12">
                  <Image
                    src="/images/havan-ritual.jpg"
                    alt="Copper havan kund with warm flames and sacred kalash"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="space-y-6 lg:col-span-6">
                <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-chalk sm:text-4xl">
                  Why families choose to gift sacred rituals
                </h2>
                <p className="max-w-[58ch] text-base leading-relaxed text-mist">
                  Material gifts fade with time, whereas a sincere sankalp stays
                  etched in family memory. We coordinate every step and keep you
                  informed via live email updates.
                </p>

                <div className="space-y-3.5 pt-2">
                  {OCCASIONS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <SpotlightCard key={item.title} className="flex items-start gap-4 p-5">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${item.tone}`}
                        >
                          <Icon className="h-5 w-5" strokeWidth={1.8} />
                        </div>
                        <div>
                          <h3 className="font-display text-lg font-semibold text-chalk">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-sm leading-relaxed text-mist">
                            {item.desc}
                          </p>
                        </div>
                      </SpotlightCard>
                    );
                  })}
                </div>

                <div className="flex flex-wrap gap-3.5 pt-2">
                  <Link
                    href="/book-pooja"
                    className="solar-btn sacred-focus inline-flex min-h-[48px] items-center gap-2 rounded-xl px-7 text-sm font-semibold"
                  >
                    Choose a pooja to gift
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/consult-panditji"
                    className="sacred-focus inline-flex min-h-[48px] items-center rounded-xl border border-white/20 bg-white/5 px-7 text-sm font-semibold text-chalk transition-colors hover:border-saffron/55"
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
