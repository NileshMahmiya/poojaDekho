import React from "react";
import Image from "next/image";
import { Calendar, Compass, PhoneCall } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { EnquiryForm } from "@/components/contact/EnquiryForm";

export const metadata = {
  title: "Consult a Panditji",
  description:
    "Request personal guidance from learned Vedic pandits on auspicious muhurat, vidhi, and family ceremonies.",
};

const GUIDANCE_TOPICS = [
  {
    icon: Compass,
    title: "Muhurat Selection",
    desc: "Pinpoint the most auspicious window for Griha Pravesh, naming ceremonies, or business openings.",
    tone: "text-cyan bg-cyan-soft border-cyan/35",
  },
  {
    icon: Calendar,
    title: "Custom Anushthan Planning",
    desc: "Structure the proper sequence, duration, and samagri preparations for your tradition.",
    tone: "text-saffron bg-saffron/15 border-saffron/35",
  },
  {
    icon: PhoneCall,
    title: "Personal Callback",
    desc: "Our coordinators connect you directly with a qualified acharya at your convenience.",
    tone: "text-gold-light bg-gold/15 border-gold/35",
  },
];

export default function ConsultPanditjiPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 bg-void">
        <PageHeader
          title="Consult a Panditji"
          subtitle="Speak with experienced Vedic scholars to choose the right ritual, auspicious muhurat, and sankalp for your family."
        />

        <section className="py-16 sm:py-22">
          <Container className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/12">
                <Image
                  src="/images/puja-thali.jpg"
                  alt="Antique brass puja thali arranged with marigolds, hibiscus, and lit diya"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover"
                />
              </div>

              {GUIDANCE_TOPICS.map((item) => {
                const Icon = item.icon;
                return (
                  <SpotlightCard key={item.title} className="flex items-start gap-4 p-5">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${item.tone}`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.8} />
                    </div>
                    <div>
                      <h2 className="font-display text-lg font-semibold text-chalk">
                        {item.title}
                      </h2>
                      <p className="mt-1 text-sm leading-relaxed text-mist">
                        {item.desc}
                      </p>
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm
                defaultQueryType="Pandit Consultation"
                submitLabel="Request Pandit Consultation"
              />
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
