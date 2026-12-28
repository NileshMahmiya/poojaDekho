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
        <div className="mx-auto h-64 max-w-md animate-pulse rounded-sm bg-parchment" />
      </Container>
    );
  }

  if (!isAuthenticated) {
    return (
      <Container className="py-20 text-center">
        <div className="sacred-frame mx-auto max-w-md rounded-sm p-9">
          <h2 className="font-display text-2xl font-semibold text-brown">
            Please sign in
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            Sign in to view and update your profile details.
          </p>
          <Link
            href="/login"
            className="mt-6 inline-flex rounded-sm bg-saffron px-6 py-2.5 text-xs font-semibold tracking-[0.1em] text-cream uppercase"
          >
            Sign In
          </Link>
        </div>
      </Container>
    );
  }

  return (
    <section className="py-14 sm:py-18">
      <Container className="max-w-lg">
        <form
          onSubmit={formik.handleSubmit}
          noValidate
          className="sacred-frame space-y-5 rounded-sm p-7 sm:p-9"
        >
          <div className="border-b border-gold/25 pb-4">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-saffron uppercase">
              {user?.userType === "admin" ? "Administrator Account" : "Devotee Account"}
            </p>
            <h2 className="mt-1 font-display text-3xl font-semibold text-brown">
              {user?.fullName}
            </h2>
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
            Save Changes
          </Button>
        </form>
      </Container>
    </section>
  );
}
