import React, { Suspense } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FullPanchangClient } from "@/components/panchang/FullPanchangClient";

export const metadata = {
  title: "Panchang",
  description:
    "View complete daily Hindu Panchang in English or Hindi for any date and city.",
};

export default function PanchangPage() {
  return (
    <>
      <SiteHeader />
      <Suspense
        fallback={
          <main className="flex-1 bg-cream px-5 py-14 sm:px-8">
            <div className="mx-auto max-w-7xl space-y-5">
              <div className="h-64 animate-pulse rounded-[28px] bg-sandstone" />
              <div className="grid gap-4 sm:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-28 animate-pulse rounded-[22px] bg-sandstone"
                  />
                ))}
              </div>
            </div>
          </main>
        }
      >
        <FullPanchangClient />
      </Suspense>
      <SiteFooter />
    </>
  );
}
