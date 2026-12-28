import React from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MantraOpeningBand } from "@/components/home/MantraOpeningBand";
import { MostSellingCarousel } from "@/components/home/MostSellingCarousel";
import { PanchangSneakPeek } from "@/components/home/PanchangSneakPeek";
import { WhyGiftPooja } from "@/components/home/WhyGiftPooja";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { ClosingInvite } from "@/components/home/ClosingInvite";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <MantraOpeningBand />
        <MostSellingCarousel />
        <PanchangSneakPeek />
        <WhyGiftPooja />
        <WhyChooseUs />
        <ClosingInvite />
      </main>
      <SiteFooter />
    </>
  );
}
