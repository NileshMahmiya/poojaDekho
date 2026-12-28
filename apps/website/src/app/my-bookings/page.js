import React from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { MyBookingsClient } from "@/components/account/MyBookingsClient";

export const metadata = {
  title: "My Bookings",
  description: "View your past and upcoming PoojaDekho ceremony bookings.",
};

export default function MyBookingsPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <PageHeader
          eyebrow="Account"
          title="My Bookings"
          subtitle="Follow the status of every ceremony reserved with your PoojaDekho account."
        />
        <MyBookingsClient />
      </main>
      <SiteFooter />
    </>
  );
}
