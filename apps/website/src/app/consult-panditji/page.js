import React from "react";
import Image from "next/image";
import { Calendar, Compass, PhoneCall } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { EnquiryForm } from "@/components/contact/EnquiryForm";

export const metadata = {
  title: "Consult a panditji",
  description:
    "Send a request to consult an experienced pandit about auspicious muhurat, vidhi, and family ceremonies.",
};

const TOPICS = [
  {
    icon: Compass,
    title: "Muhurat selection",
    desc: "Ask for a suitable date and time window for Griha Pravesh, naming ceremonies, or new ventures.",
  },
  {
    icon: Calendar,
    title: "Ceremony planning",
    desc: "Confirm the ritual sequence, duration, and preparation details for your family tradition.",
  },
  {
    icon: PhoneCall,
    title: "Direct callback",
    desc: "Our coordinator arranges a phone call with a pandit at a time convenient for you.",
  },
];

export default function ConsultPanditjiPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 bg-cream">
        <PageHeader
          eyebrow="Vedic Guidance"
          title="Consult a Panditji"
          subtitle="Submit your details to request guidance on muhurat, vidhi, or custom ceremonies."
        />

        <section className="py-10 sm:py-14">
          <Container className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-5 lg:col-span-5">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] border border-gold/25 bg-sandstone shadow-[var(--shadow-card)]">
                <Image
                  src="/images/puja-thali.jpg"
                  alt="Brass puja thali arranged with marigolds, hibiscus, and a lit diya"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="space-y-3">
                {TOPICS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-4 rounded-[18px] border border-gold/25 bg-ivory p-4 shadow-[var(--shadow-card)]"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-saffron-soft text-saffron">
                        <Icon className="h-5 w-5" strokeWidth={1.7} />
                      </span>
                      <div>
                        <h2 className="font-display text-xl font-semibold text-charcoal">
                          {item.title}
                        </h2>
                        <p className="mt-0.5 text-sm leading-relaxed text-ink-muted">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm
                defaultQueryType="Pandit Consultation"
                submitLabel="Submit consultation request"
              />
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
