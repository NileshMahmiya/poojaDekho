"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useFormik } from "formik";
import { UserRound } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FormInput } from "@/components/ui/FormInput";
import { Button } from "@/components/ui/Button";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { profileValidationSchema } from "@/validation/forms.schema";
import { authService } from "@/services/auth.service";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/useToast";
import { extractErrorMessage } from "@/lib/media";

export function MyProfileClient() {
  const { user, isAuthenticated, loading, refreshUser } = useAuth();
  const toast = useToast();
  const [serverError, setServerError] = useState("");
  const [serverSuccess, setServerSuccess] = useState("");

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      fullName: user?.fullName || "",
      email: user?.email || "",
    },
    validationSchema: profileValidationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setServerError("");
      setServerSuccess("");
      try {
        const res = await authService.updateMe(values);
        await refreshUser();
        setServerSuccess(res?.message || "Profile updated.");
        toast.success("Profile updated.");
      } catch (err) {
        const msg = extractErrorMessage(err, "Could not update your profile.");
        setServerError(msg);
        toast.error(msg);
      } finally {
        setSubmitting(false);
      }
    },
  });

  if (loading) {
    return (
      <Container className="py-12">
        <div className="mx-auto h-64 max-w-md animate-pulse rounded-[24px] bg-sandstone" />
      </Container>
    );
  }

  if (!isAuthenticated) {
    return (
      <Container className="py-16 text-center">
        <div className="mx-auto max-w-md rounded-[24px] border border-gold/28 bg-ivory p-9 shadow-[var(--shadow-card)]">
          <h2 className="font-display text-3xl font-semibold text-charcoal">
            Please sign in
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            Sign in to view and update your profile details.
          </p>
          <Link
            href="/login"
            className="sacred-focus mt-6 inline-flex h-11 items-center rounded-full bg-saffron px-7 text-sm font-semibold text-white shadow-[var(--shadow-pill)] hover:bg-saffron-deep"
          >
            Sign in
          </Link>
        </div>
      </Container>
    );
  }

  return (
    <section className="bg-cream py-10 sm:py-14">
      <Container className="max-w-lg">
        <form
          onSubmit={formik.handleSubmit}
          noValidate
          className="space-y-5 rounded-[24px] border border-gold/28 bg-ivory p-7 shadow-[var(--shadow-card)] sm:p-9"
        >
          <div className="flex items-center gap-4 border-b border-gold/25 pb-5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-forest text-white">
              <UserRound className="h-5 w-5" strokeWidth={1.8} />
            </span>
            <div>
              <h2 className="font-display text-2xl font-semibold text-charcoal sm:text-3xl">
                {user?.fullName}
              </h2>
              <p className="text-xs font-medium text-ink-muted">
                {user?.userType === "admin"
                  ? "Administrator account"
                  : "Customer account"}
              </p>
            </div>
          </div>

          <AlertBanner type="error" message={serverError} />
          <AlertBanner type="success" message={serverSuccess} />

          <FormInput
            name="fullName"
            label="Full name"
            required
            value={formik.values.fullName}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            touched={formik.touched.fullName}
            error={formik.errors.fullName}
          />
          <FormInput
            name="email"
            type="email"
            label="Email address"
            required
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            touched={formik.touched.email}
            error={formik.errors.email}
          />

          <Button type="submit" size="lg" fullWidth loading={formik.isSubmitting}>
            Save changes
          </Button>
        </form>
      </Container>
    </section>
  );
}
