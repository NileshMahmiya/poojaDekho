import React, { Suspense } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { CheckoutClient } from "@/components/checkout/CheckoutClient";

export const metadata = {
  title: "Checkout",
  description:
    "Review your PoojaDekho booking details and complete payment securely with Razorpay.",
};

export default function CheckoutPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <PageHeader
          title="Checkout"
          subtitle="Review your ceremony booking and complete payment through Razorpay."
        />
        <Suspense
          fallback={
            <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8">
              <div className="h-72 animate-pulse rounded-[24px] bg-sandstone" />
            </div>
          }
        >
          <CheckoutClient />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
