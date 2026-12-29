"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import { Container } from "@/components/ui/Container";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { Button } from "@/components/ui/Button";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { changePasswordValidationSchema } from "@/validation/forms.schema";
import { authService } from "@/services/auth.service";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/useToast";
import { extractErrorMessage } from "@/lib/media";

export function ChangePasswordClient() {
  const router = useRouter();
  const { isAuthenticated, loading, logout } = useAuth();
  const toast = useToast();
  const [serverError, setServerError] = useState("");
  const [serverSuccess, setServerSuccess] = useState("");

  const formik = useFormik({
    initialValues: {
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
    validationSchema: changePasswordValidationSchema,
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      setServerError("");
      setServerSuccess("");
      try {
        const res = await authService.changePassword(values);
        setServerSuccess(res?.message || "Password updated. Sign in again.");
        toast.success("Password updated. Sign in again.");
        resetForm();
        await logout();
        setTimeout(() => router.push("/login"), 1200);
      } catch (err) {
        const msg = extractErrorMessage(err, "Could not update your password.");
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

  if (!isAuthenticated && !serverSuccess) {
    return (
      <Container className="py-16 text-center">
        <div className="mx-auto max-w-md rounded-[24px] border border-gold/28 bg-ivory p-9 shadow-[var(--shadow-card)]">
          <h2 className="font-display text-3xl font-semibold text-charcoal">
            Please sign in
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            Sign in to update your password.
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
          <AlertBanner type="error" message={serverError} />
          <AlertBanner type="success" message={serverSuccess} />

          <PasswordInput
            name="currentPassword"
            label="Current password"
            required
            value={formik.values.currentPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            touched={formik.touched.currentPassword}
            error={formik.errors.currentPassword}
          />
          <PasswordInput
            name="newPassword"
            label="New password"
            required
            value={formik.values.newPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            touched={formik.touched.newPassword}
            error={formik.errors.newPassword}
          />
          <PasswordInput
            name="confirmNewPassword"
            label="Confirm new password"
            required
            value={formik.values.confirmNewPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            touched={formik.touched.confirmNewPassword}
            error={formik.errors.confirmNewPassword}
          />

          <Button type="submit" size="lg" fullWidth loading={formik.isSubmitting}>
            Update password
          </Button>
        </form>
      </Container>
    </section>
  );
}
