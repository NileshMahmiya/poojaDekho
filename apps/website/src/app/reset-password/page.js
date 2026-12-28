import React from "react";
import Link from "next/link";
import { AuthShell } from "@/components/layout/AuthShell";
import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";

export const metadata = {
  title: "Reset Password",
  description:
    "Set a new password for your PoojaDekho account after verifying your one-time code.",
};

export default function ResetPasswordPage() {
  return (
    <AuthShell
      eyebrow="Account Security"
      title="Reset Password"
      subtitle="Choose a strong new password to safeguard your PoojaDekho account."
      footer={
        <>
          Need a new code?{" "}
          <Link
            href="/forgot-password"
            className="sacred-focus rounded-sm font-medium text-saffron underline-offset-4 hover:text-saffron-deep hover:underline"
          >
            Start recovery again
          </Link>
        </>
      }
    >
      <ResetPasswordForm />
    </AuthShell>
  );
}
