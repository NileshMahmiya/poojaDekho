import React from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { AboutExperience } from "@/components/about/AboutExperience";

export const metadata = {
  title: "About us",
  description:
    "Read how PoojaDekho helps families book authentic Vedic ceremonies and check accurate daily Panchang online.",
};

export default function AboutUsPage() {
  return (
    <>
      <SiteHeader />
      <AboutExperience />
      <SiteFooter />
    </>
  );
}
