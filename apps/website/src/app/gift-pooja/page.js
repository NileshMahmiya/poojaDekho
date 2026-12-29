import React from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { GiftPoojaExperience } from "@/components/gift/GiftPoojaExperience";

export const metadata = {
  title: "Gift a pooja",
  description:
    "Book a Vedic pooja as a gift for parents, elders, or family on special occasions and personalize a blessing note.",
};

export default function GiftPoojaPage() {
  return (
    <>
      <SiteHeader />
      <GiftPoojaExperience />
      <SiteFooter />
    </>
  );
}
