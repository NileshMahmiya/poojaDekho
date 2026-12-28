import React, { Suspense } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { TrackBookingClient } from "@/components/booking/TrackBookingClient";

export const metadata = {
  title: "Track Booking Status",
  description:
    "Enter the unique Booking ID sent to your email to check your pooja ceremony status.",
};

export default function TrackBookingPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <PageHeader
          eyebrow="Booking Status"
          title="Track Your Pooja"
          subtitle="Enter the Booking ID sent to your confirmation email to view real-time status without signing in."
        />
        <Suspense fallback={<div className="py-16 text-center text-sm text-ink-muted">Loading tracker…</div>}>
          <TrackBookingClient />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
