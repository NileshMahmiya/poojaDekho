import React from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { ChangePasswordClient } from "@/components/account/ChangePasswordClient";

export const metadata = {
  title: "Change Password",
  description: "Update your PoojaDekho account password securely.",
};

export default function ChangePasswordPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <PageHeader
          eyebrow="Account Security"
          title="Change Password"
          subtitle="Choose a strong new password. All existing sessions will be signed out afterwards."
        />
        <ChangePasswordClient />
      </main>
      <SiteFooter />
    </>
  );
}
