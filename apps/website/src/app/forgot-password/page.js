import React from "react";
import Link from "next/link";
import { AuthShell } from "@/components/layout/AuthShell";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";

export const metadata = {
  title: "Forgot Password",
  description:
    "Recover access to your PoojaDekho account using a secure one-time verification code.",
};

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      eyebrow="Account Recovery"
      title="Forgot Password"
      subtitle="Enter your registered email address to receive a secure 6-digit verification code."
      footer={
        <>
          Remembered your password?{" "}
          <Link
            href="/login"
            className="sacred-focus rounded-sm font-medium text-saffron underline-offset-4 hover:text-saffron-deep hover:underline"
          >
            Back to Sign In
          </Link>
        </>
      }
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
