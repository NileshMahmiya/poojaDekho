"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import { FormInput } from "@/components/ui/FormInput";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { Button } from "@/components/ui/Button";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { registerValidationSchema } from "@/validation/auth.schema";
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

  if (score <= 1) {
    return { score: 1, label: "Weak", barClass: "bg-kumkum" };
  }
  if (score === 2) {
    return { score: 2, label: "Fair", barClass: "bg-gold" };
  }
  if (score === 3) {
    return { score: 3, label: "Good", barClass: "bg-saffron" };
  }
  return { score: 4, label: "Strong", barClass: "bg-sacred-green" };
};

export function RegisterForm() {
  const router = useRouter();
  const { register } = useAuth();
  const toast = useToast();

  const [serverError, setServerError] = useState("");
  const [serverSuccess, setServerSuccess] = useState("");

  const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validationSchema: registerValidationSchema,
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      setServerError("");
      setServerSuccess("");

      try {
        const res = await register({
          fullName: values.fullName,
          email: values.email,
          password: values.password,
        });
        const msg =
          res?.message || "Account created successfully. Please sign in.";
        setServerSuccess(msg);
        toast.success("Account created! You can now sign in.");
        resetForm();
        setTimeout(() => {
          router.push("/login");
        }, 1200);
      } catch (err) {
        const msg = extractErrorMessage(
          err,
          "Unable to create your account. Please try again."
        );
        setServerError(msg);
        toast.error(msg);
      } finally {
        setSubmitting(false);
      }
    },
  });

  const strength = useMemo(
    () => getPasswordStrength(formik.values.password),
    [formik.values.password]
  );

  return (
    <form onSubmit={formik.handleSubmit} noValidate className="space-y-4">
      <AlertBanner type="error" message={serverError} />
      <AlertBanner type="success" message={serverSuccess} />

      <FormInput
        name="fullName"
        type="text"
        label="Full Name"
        placeholder="e.g. Aarav Sharma"
        autoComplete="name"
        required
        value={formik.values.fullName}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touched={formik.touched.fullName}
        error={formik.errors.fullName}
        disabled={formik.isSubmitting}
      />

      <FormInput
        name="email"
        type="email"
        label="Email Address"
        placeholder="you@example.com"
        autoComplete="email"
        required
        value={formik.values.email}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touched={formik.touched.email}
        error={formik.errors.email}
        disabled={formik.isSubmitting}
      />

      <div>
        <PasswordInput
          name="password"
          label="Password"
          placeholder="At least 6 characters"
          autoComplete="new-password"
          required
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touched={formik.touched.password}
          error={formik.errors.password}
          disabled={formik.isSubmitting}
        />

        {formik.values.password && (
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
        name="confirmPassword"
        label="Confirm Password"
        placeholder="Re-enter your password"
        autoComplete="new-password"
        required
        value={formik.values.confirmPassword}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touched={formik.touched.confirmPassword}
        error={formik.errors.confirmPassword}
        disabled={formik.isSubmitting}
      />

      <div className="pt-2">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          loading={formik.isSubmitting}
        >
          {formik.isSubmitting ? "Creating Account…" : "Create Account"}
        </Button>
      </div>
    </form>
  );
}
