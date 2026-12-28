import React from "react";
import { Clock, Mail, MapPin } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { EnquiryForm } from "@/components/contact/EnquiryForm";

export const metadata = {
  title: "Contact Us",
  description:
    "Reach the PoojaDekho sewa desk for booking assistance, muhurat guidance, or general enquiries.",
};

export default function ContactUsPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <PageHeader
          eyebrow="Sewa Desk"
          title="Contact Us"
          subtitle="Have a question about an upcoming ritual or existing booking? Write to us and our team will respond promptly."
        />

        <section className="py-16 sm:py-20">
          <Container className="grid items-start gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-4">
              <div className="sacred-frame space-y-5 rounded-sm p-7">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 text-saffron" strokeWidth={1.7} />
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-ink-muted uppercase">
                      Email
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-brown">
                      support@poojadekho.com
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 border-t border-gold/25 pt-5">
                  <Clock className="mt-0.5 h-4 w-4 text-saffron" strokeWidth={1.7} />
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-ink-muted uppercase">
                      Hours
                    </p>
                    <p className="mt-0.5 text-sm text-brown">
                      Monday &ndash; Sunday, 7:00 AM &ndash; 9:00 PM IST
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 border-t border-gold/25 pt-5">
                  <MapPin className="mt-0.5 h-4 w-4 text-saffron" strokeWidth={1.7} />
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-ink-muted uppercase">
                      Service Area
                    </p>
                    <p className="mt-0.5 text-sm text-brown">
                      Serving devotees across India with devotion and clarity.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <EnquiryForm />
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
