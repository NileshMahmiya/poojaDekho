import React from "react";
import Link from "next/link";
import { AuthShell } from "@/components/layout/AuthShell";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata = {
  title: "Sign In",
  description:
    "Sign in to your PoojaDekho account to manage sacred bookings, addresses, and offerings.",
};

export default function LoginPage() {
  return (
    <AuthShell
      title="Sign in"
      subtitle="Access your PoojaDekho bookings and account details."
      footer={
        <>
          New to PoojaDekho?{" "}
          <Link
            href="/register"
            className="sacred-focus rounded font-semibold text-saffron underline-offset-4 hover:text-saffron-deep hover:underline"
          >
            Create an account
          </Link>
        </>
      }
    >
      <LoginForm />
    </AuthShell>
  );
}
