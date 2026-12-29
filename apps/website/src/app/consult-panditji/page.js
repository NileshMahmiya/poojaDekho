import React from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ConsultationExperience } from "@/components/contact/ConsultationExperience";

export const metadata = {
  title: "Consult a panditji",
  description:
    "Send a request to consult an experienced pandit about auspicious muhurat, vidhi, and family ceremonies.",
};

export default function ConsultPanditjiPage() {
  return (
    <>
      <SiteHeader />
      <ConsultationExperience />
      <SiteFooter />
    </>
  );
}
