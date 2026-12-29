"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import { FormInput } from "@/components/ui/FormInput";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { Button } from "@/components/ui/Button";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { loginValidationSchema } from "@/validation/auth.schema";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/useToast";
import { extractErrorMessage } from "@/lib/media";

export function LoginForm() {
  const router = useRouter();
  const { login, isAuthenticated, loading: authLoading } = useAuth();
  const toast = useToast();

  const [serverError, setServerError] = useState("");
  const [serverSuccess, setServerSuccess] = useState("");

  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      router.replace("/");
    }
  }, [authLoading, isAuthenticated, router]);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
    validationSchema: loginValidationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setServerError("");
      setServerSuccess("");

      try {
        const res = await login({
          email: values.email,
          password: values.password,
          rememberMe: values.rememberMe,
        });
        const name = res?.user?.fullName || "Devotee";
        setServerSuccess(`Namaste, ${name}. Signing you in…`);
        toast.success(`Welcome back, ${name}.`);
        router.push("/");
      } catch (err) {
        const msg = extractErrorMessage(
          err,
          "Unable to sign in. Please check your email and password."
        );
        setServerError(msg);
        toast.error(msg);
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <form onSubmit={formik.handleSubmit} noValidate className="space-y-5">
      <AlertBanner type="error" message={serverError} />
      <AlertBanner type="success" message={serverSuccess} />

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

      <PasswordInput
        name="password"
        label="Password"
        placeholder="Enter your password"
        autoComplete="current-password"
        required
        value={formik.values.password}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touched={formik.touched.password}
        error={formik.errors.password}
        disabled={formik.isSubmitting}
        labelRight={
          <Link
            href="/forgot-password"
            className="sacred-focus cursor-pointer rounded-sm text-xs font-semibold text-saffron transition-colors hover:text-saffron-deep hover:underline"
          >
            Forgot password?
          </Link>
        }
      />

      {/* Remember Me — intentionally available ONLY on Login */}
      <label
        htmlFor="rememberMe"
        className="flex cursor-pointer items-center gap-2.5 select-none"
      >
        <input
          id="rememberMe"
          name="rememberMe"
          type="checkbox"
          checked={formik.values.rememberMe}
          onChange={formik.handleChange}
          disabled={formik.isSubmitting}
          className="h-4 w-4 cursor-pointer rounded-sm border-rule accent-[#c4511d]"
        />
        <span className="text-sm text-ink">
          Remember me on this device
        </span>
      </label>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        loading={formik.isSubmitting}
      >
        {formik.isSubmitting ? "Signing In…" : "Sign In"}
      </Button>
    </form>
  );
}
