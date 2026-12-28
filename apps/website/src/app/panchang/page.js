import React, { Suspense } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { FullPanchangClient } from "@/components/panchang/FullPanchangClient";

export const metadata = {
  title: "Daily Panchang (English & Hindi)",
  description:
    "View complete bilingual Vedic Panchang timings including Tithi, Nakshatra, Yoga, Karana, Rahu Kalam, and Choghadiya for any city and date.",
};

export default function PanchangPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <PageHeader
          eyebrow="Vedic Almanac"
          title="Dainik Panchang"
          subtitle="Explore auspicious muhurats, planetary transitions, and Choghadiya in English or Hindi for any date and location."
        />
        <Suspense fallback={<div className="py-16 text-center text-sm text-ink-muted">Loading Panchang…</div>}>
          <FullPanchangClient />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
