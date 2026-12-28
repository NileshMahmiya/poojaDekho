import React from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { HeroSection } from "@/components/home/HeroSection";
import { DailyMantraBanner } from "@/components/home/DailyMantraBanner";
import { SacredOfferings } from "@/components/home/SacredOfferings";
import { HowItWorks } from "@/components/home/HowItWorks";
import { TraditionFeature } from "@/components/home/TraditionFeature";
import { PanchangTeaser } from "@/components/home/PanchangTeaser";
import { FinalCta } from "@/components/home/FinalCta";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <DailyMantraBanner />
        <SacredOfferings />
        <HowItWorks />
        <TraditionFeature />
        <PanchangTeaser />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
