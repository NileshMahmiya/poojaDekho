"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import { KeyRound } from "lucide-react";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { Button } from "@/components/ui/Button";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { resetPasswordSchema } from "@/validation/auth.schema";
import { authService } from "@/services/auth.service";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/useToast";
import { extractErrorMessage } from "@/lib/media";

const getPasswordStrength = (password = "") => {
  if (!password) return { score: 0, label: "", barClass: "" };
  let score = 0;
  if (password.length >= 6) score += 1;
  if (password.length >= 10) score += 1;
  if (/[A-Z]/.test(password) && /[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  if (score <= 1) return { score: 1, label: "Weak", barClass: "bg-kumkum" };
  if (score === 2) return { score: 2, label: "Fair", barClass: "bg-gold" };
  if (score === 3) return { score: 3, label: "Good", barClass: "bg-saffron" };
  return { score: 4, label: "Strong", barClass: "bg-sacred-green" };
};

export function ResetPasswordForm() {
  const router = useRouter();
  const { resetSession, clearResetSession, refreshUser } = useAuth();
  const toast = useToast();

  const [serverError, setServerError] = useState("");
  const [serverSuccess, setServerSuccess] = useState("");

  const hasValidToken = Boolean(resetSession?.resetToken);

  const formik = useFormik({
    initialValues: {
      newPassword: "",
      confirmNewPassword: "",
    },
    validationSchema: resetPasswordSchema,
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      setServerError("");
      setServerSuccess("");

      try {
        const res = await authService.resetPassword({
          resetToken: resetSession.resetToken,
          newPassword: values.newPassword,
          confirmNewPassword: values.confirmNewPassword,
        });
        const msg =
          res?.message ||
          "Password reset successful. Please sign in with your new password.";
        clearResetSession();
        await refreshUser();
        setServerSuccess(msg);
        toast.success("Password updated successfully.");
        resetForm();
        setTimeout(() => {
          router.push("/login");
        }, 1400);
      } catch (err) {
        const msg = extractErrorMessage(
          err,
          "Could not reset password. Your session may have expired. Request a new OTP and try again."
        );
        setServerError(msg);
        toast.error(msg);
      } finally {
        setSubmitting(false);
      }
    },
  });

  const strength = useMemo(
    () => getPasswordStrength(formik.values.newPassword),
    [formik.values.newPassword]
  );

  if (!hasValidToken && !serverSuccess) {
    return (
      <div className="space-y-5 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-saffron-soft text-saffron">
          <KeyRound className="h-5 w-5" strokeWidth={1.7} />
        </div>
        <div className="space-y-2">
          <h2 className="font-display text-2xl font-semibold text-brown">
            Verification Required
          </h2>
          <p className="text-sm leading-relaxed text-ink-muted">
            To protect your account, please verify your registered email with a
            one-time code before setting a new password.
          </p>
        </div>
        <Link
          href="/forgot-password"
          className="sacred-focus inline-flex h-11 w-full items-center justify-center rounded-full bg-saffron px-6 text-sm font-semibold text-white shadow-[var(--shadow-pill)] transition-colors hover:bg-saffron-deep"
        >
          Request Verification OTP
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={formik.handleSubmit} noValidate className="space-y-5">
      <AlertBanner type="error" message={serverError} />
      <AlertBanner type="success" message={serverSuccess} />

      {resetSession?.email && !serverSuccess && (
        <p className="rounded-2xl bg-sandstone/70 px-4 py-3 text-xs text-ink">
          Resetting password for{" "}
          <strong className="font-semibold text-charcoal">
            {resetSession.email}
          </strong>
        </p>
      )}

      <div>
        <PasswordInput
          name="newPassword"
          label="New Password"
          placeholder="At least 6 characters"
          autoComplete="new-password"
          required
          value={formik.values.newPassword}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touched={formik.touched.newPassword}
          error={formik.errors.newPassword}
          disabled={formik.isSubmitting || Boolean(serverSuccess)}
        />

        {formik.values.newPassword && (
          <div className="mt-2 flex items-center gap-2.5" aria-live="polite">
            <div className="flex flex-1 gap-1">
              {[1, 2, 3, 4].map((level) => (
                <span
                  key={level}
                  className={`h-1 flex-1 rounded-full transition-colors duration-200 ${
                    level <= strength.score
                      ? strength.barClass
                      : "bg-parchment-deep"
                  }`}
                />
              ))}
            </div>
            <span className="text-[11px] font-medium text-ink-muted">
              {strength.label}
            </span>
          </div>
        )}
      </div>

      <PasswordInput
        name="confirmNewPassword"
        label="Confirm New Password"
        placeholder="Re-enter your new password"
        autoComplete="new-password"
        required
        value={formik.values.confirmNewPassword}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touched={formik.touched.confirmNewPassword}
        error={formik.errors.confirmNewPassword}
        disabled={formik.isSubmitting || Boolean(serverSuccess)}
      />

      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        loading={formik.isSubmitting}
        disabled={Boolean(serverSuccess)}
      >
        {formik.isSubmitting ? "Updating Password…" : "Save New Password"}
      </Button>
    </form>
  );
}
