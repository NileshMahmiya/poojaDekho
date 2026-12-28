"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useFormik } from "formik";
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
        setServerSuccess(res?.message || "Profile updated successfully.");
        toast.success("Profile updated.");
      } catch (err) {
        const msg = extractErrorMessage(err, "Could not update profile.");
        setServerError(msg);
        toast.error(msg);
      } finally {
        setSubmitting(false);
      }
    },
  });

  if (loading) {
    return (
      <Container className="py-16">
        <div className="mx-auto h-64 max-w-md animate-pulse rounded-xl bg-parchment" />
      </Container>
    );
  }

  if (!isAuthenticated) {
    return (
      <Container className="py-20 text-center">
        <div className="hairline-panel mx-auto max-w-md p-9">
          <h2 className="font-display text-2xl font-semibold text-brown">
            Please sign in
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            Sign in to view and update your profile details.
          </p>
          <Link
            href="/login"
            className="mt-6 inline-flex min-h-[44px] items-center rounded-lg bg-saffron px-6 text-sm font-semibold text-white hover:bg-saffron-deep"
          >
            Sign In
          </Link>
        </div>
      </Container>
    );
  }

  return (
    <section className="bg-cream py-14 sm:py-18">
      <Container className="max-w-lg">
        <form
          onSubmit={formik.handleSubmit}
          noValidate
          className="hairline-panel space-y-5 p-7 sm:p-9"
        >
          <div className="border-b border-rule pb-4">
            <h2 className="font-display text-2xl font-semibold text-brown sm:text-3xl">
              {user?.fullName}
            </h2>
            <p className="mt-1 text-xs font-medium text-ink-muted">
              {user?.userType === "admin" ? "Administrator Account" : "Devotee Account"}
            </p>
          </div>

          <AlertBanner type="error" message={serverError} />
          <AlertBanner type="success" message={serverSuccess} />

          <FormInput
            name="fullName"
            label="Full Name"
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
            label="Email Address"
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
