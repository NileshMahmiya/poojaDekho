import React from "react";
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
    desc: "Find the most auspicious date and window for Griha Pravesh, naming ceremonies, or business openings.",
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
      <main className="flex-1">
        <PageHeader
          eyebrow="Acharya Guidance"
          title="Consult a Panditji"
          subtitle="Speak with experienced Vedic scholars to choose the right ritual, auspicious muhurat, and sankalp for your family."
        />

        <section className="py-16 sm:py-20">
          <Container className="grid items-start gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              {GUIDANCE_TOPICS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 border-t border-gold/30 pt-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-gold/45 bg-parchment text-saffron">
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </div>
                    <div>
                      <h2 className="font-display text-2xl font-semibold text-brown">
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
