import React from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PoojaDetailClient } from "@/components/pooja/PoojaDetailClient";

export const metadata = {
  title: "Pooja Details & Booking",
  description:
    "View ceremony details and book your pooja online with instant Booking ID confirmation.",
};

export default async function PoojaDetailPage({ params }) {
  const { id } = await params;
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <PoojaDetailClient id={id} />
      </main>
      <SiteFooter />
    </>
  );
}
