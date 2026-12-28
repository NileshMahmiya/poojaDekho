import React from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { PoojaCatalog } from "@/components/pooja/PoojaCatalog";

export const metadata = {
  title: "Book Pooja",
  description:
    "Browse authentic Vedic poojas and book directly with or without creating an account.",
};

export default function BookPoojaPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <PageHeader
          eyebrow="Sacred Offerings"
          title="Book a Pooja"
          subtitle="Select your desired ceremony and submit your sankalp details online — no account required to book."
        />
        <PoojaCatalog />
      </main>
      <SiteFooter />
    </>
  );
}
