import React from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MantraOpeningBand } from "@/components/home/MantraOpeningBand";
import { MostSellingCarousel } from "@/components/home/MostSellingCarousel";
import { FindPoojaDiscovery } from "@/components/home/FindPoojaDiscovery";
import { PanchangSneakPeek } from "@/components/home/PanchangSneakPeek";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { WhyGiftPooja } from "@/components/home/WhyGiftPooja";
import { ClosingInvite } from "@/components/home/ClosingInvite";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <MantraOpeningBand />
        <MostSellingCarousel />
        <FindPoojaDiscovery />
        <PanchangSneakPeek />
        <WhyChooseUs />
        <WhyGiftPooja />
        <ClosingInvite />
      </main>
      <SiteFooter />
    </>
  );
}
