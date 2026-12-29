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
    desc: "Ask for a suitable date and time window for Griha Pravesh, naming ceremonies, or business openings.",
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
          title="Consult a panditji"
          subtitle="Submit your details to request guidance on muhurat, vidhi, or custom ceremonies."
        />

        <section className="py-16 sm:py-22">
          <Container className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-8 lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] bg-parchment">
                <Image
                  src="/images/puja-thali.jpg"
                  alt="Brass puja thali arranged with marigolds, hibiscus, and a lit diya"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="divide-y divide-rule border-y border-rule">
                {TOPICS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-start gap-4 py-5">
                      <Icon
                        className="mt-1 h-5 w-5 shrink-0 text-saffron"
                        strokeWidth={1.7}
                      />
                      <div>
                        <h2 className="font-display text-xl font-medium text-brown">
                          {item.title}
                        </h2>
                        <p className="mt-1 text-sm leading-relaxed text-ink-muted">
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
