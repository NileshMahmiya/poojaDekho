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
        setServerSuccess(
          res?.message || "Password changed. Please sign in again."
        );
        toast.success("Password updated. Please sign in again.");
        resetForm();
        await logout();
        setTimeout(() => router.push("/login"), 1200);
      } catch (err) {
        const msg = extractErrorMessage(err, "Could not change password.");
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

  if (!isAuthenticated && !serverSuccess) {
    return (
      <Container className="py-20 text-center">
        <div className="hairline-panel mx-auto max-w-md p-9">
          <h2 className="font-display text-2xl font-semibold text-brown">
            Please sign in
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            Sign in to update your account password.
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
          <AlertBanner type="error" message={serverError} />
          <AlertBanner type="success" message={serverSuccess} />

          <PasswordInput
            name="currentPassword"
            label="Current Password"
            required
            value={formik.values.currentPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            touched={formik.touched.currentPassword}
            error={formik.errors.currentPassword}
          />
          <PasswordInput
            name="newPassword"
            label="New Password"
            required
            value={formik.values.newPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            touched={formik.touched.newPassword}
            error={formik.errors.newPassword}
          />
          <PasswordInput
            name="confirmNewPassword"
            label="Confirm New Password"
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
