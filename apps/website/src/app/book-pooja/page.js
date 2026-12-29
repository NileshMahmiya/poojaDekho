import React, { Suspense } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { PoojaCatalog } from "@/components/pooja/PoojaCatalog";

export const metadata = {
  title: "Book a pooja",
  description:
    "Browse Vedic poojas and book online with or without an account.",
};

export default function BookPoojaPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <PageHeader
          title="Book a pooja"
          subtitle="Select a ceremony and submit your details online. No account is required."
        />
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
              <div className="h-64 animate-pulse rounded-[22px] bg-sandstone" />
            </div>
          }
        >
          <PoojaCatalog />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
