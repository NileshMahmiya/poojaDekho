import React from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ContactExperience } from "@/components/contact/ContactExperience";

export const metadata = {
  title: "Contact us",
  description: "Contact PoojaDekho by email or mobile number.",
};

export default function ContactUsPage() {
  return (
    <>
      <SiteHeader />
      <ContactExperience />
      <SiteFooter />
    </>
  );
}
