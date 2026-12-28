import React from "react";
import Image from "next/image";
import { Calendar, Compass, PhoneCall } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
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
    desc: "Find the most auspicious date and time window for Griha Pravesh, naming ceremonies, or business openings.",
  },
  {
    icon: Calendar,
    title: "Custom Anushthan Planning",
    desc: "Understand the proper sequence, duration, and samagri preparations tailored to your tradition.",
  },
  {
    icon: PhoneCall,
    title: "Personal Callback",
    desc: "Our coordinators connect you directly with a qualified acharya at a time convenient for your family.",
  },
];

export default function ConsultPanditjiPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 bg-cream">
        <PageHeader
          title="Consult a Panditji"
          subtitle="Speak with experienced Vedic scholars to choose the right ritual, auspicious muhurat, and sankalp for your family."
        />

        <section className="py-16 sm:py-22">
          <Container className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-8 lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-parchment">
                <Image
                  src="/images/puja-thali.jpg"
                  alt="Hand-beaten brass puja thali arranged with marigolds, hibiscus, and lit diya"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="divide-y divide-rule border-y border-rule">
                {GUIDANCE_TOPICS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-start gap-4 py-5">
                      <Icon
                        className="mt-1 h-5 w-5 shrink-0 text-saffron"
                        strokeWidth={1.8}
                      />
                      <div>
                        <h2 className="font-display text-xl font-semibold text-brown">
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
