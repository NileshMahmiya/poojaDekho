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
      eyebrow="Swagatam"
      title="Welcome Back"
      subtitle="Sign in to access your sacred bookings, saved addresses, and devotional offerings."
      footer={
        <>
          New to PoojaDekho?{" "}
          <Link
            href="/register"
            className="sacred-focus rounded-sm font-medium text-saffron underline-offset-4 hover:text-saffron-deep hover:underline"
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
