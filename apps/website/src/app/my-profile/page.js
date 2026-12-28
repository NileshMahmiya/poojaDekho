import React from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { MyProfileClient } from "@/components/account/MyProfileClient";

export const metadata = {
  title: "My Profile",
  description: "Manage your PoojaDekho account profile details.",
};

export default function MyProfilePage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <PageHeader
          eyebrow="Account"
          title="My Profile"
          subtitle="Keep your contact details current for smooth ceremony coordination."
        />
        <MyProfileClient />
      </main>
      <SiteFooter />
    </>
  );
}
