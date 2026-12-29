import React from "react";
import Link from "next/link";
import { AuthShell } from "@/components/layout/AuthShell";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata = {
  title: "Create Account",
  description:
    "Create your PoojaDekho devotee account to book authentic Vedic poojas and track sacred ceremonies.",
};

export default function RegisterPage() {
  return (
    <AuthShell
      title="Create account"
      subtitle="Create a PoojaDekho account to view your booking history and update your profile."
      footer={
        <>
          Already have an account?{" "}
          <Link
            href="/login"
            className="sacred-focus rounded font-semibold text-saffron underline-offset-4 hover:text-saffron-deep hover:underline"
          >
            Sign in here
          </Link>
        </>
      }
    >
      <RegisterForm />
    </AuthShell>
  );
}
