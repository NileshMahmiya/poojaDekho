"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import { FormInput } from "@/components/ui/FormInput";
import { Button } from "@/components/ui/Button";
import { AlertBanner } from "@/components/ui/AlertBanner";
import {
  forgotPasswordEmailSchema,
  verifyOtpSchema,
} from "@/validation/auth.schema";
import { authService } from "@/services/auth.service";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/useToast";
import { extractErrorMessage } from "@/lib/media";

const RESEND_COOLDOWN_SECONDS = 60;

function StepIndicator({ currentStep }) {
  const steps = [
    { id: 1, label: "Email" },
    { id: 2, label: "Verify OTP" },
    { id: 3, label: "Reset" },
  ];

  return (
    <div
      aria-label="Password recovery steps"
      className="mb-6 flex items-center justify-between gap-2 border-b border-gold/25 pb-4 text-[11px] tracking-[0.1em] uppercase"
    >
      {steps.map((step, idx) => {
        const active = step.id === currentStep;
        const done = step.id < currentStep;
        return (
          <React.Fragment key={step.id}>
            <div
              className={`flex items-center gap-1.5 ${
                active
                  ? "font-semibold text-saffron"
                  : done
                  ? "font-medium text-sacred-green"
                  : "text-ink-muted/65"
              }`}
            >
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full border text-[10px] ${
                  active
                    ? "border-saffron bg-saffron text-cream"
                    : done
                    ? "border-sacred-green/60 bg-sacred-green-bg text-sacred-green"
                    : "border-gold/40 bg-cream text-ink-muted"
                }`}
              >
                {step.id}
              </span>
              <span className="hidden sm:inline">{step.label}</span>
            </div>
            {idx < steps.length - 1 && (
              <span className="h-px flex-1 bg-gold/25" aria-hidden="true" />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

export function ForgotPasswordForm() {
  const router = useRouter();
  const { setResetSession } = useAuth();
  const toast = useToast();

  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [cooldown, setCooldown] = useState(0);
  const [resending, setResending] = useState(false);
  const [serverError, setServerError] = useState("");
  const [serverMessage, setServerMessage] = useState("");

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const emailFormik = useFormik({
    initialValues: { email: "" },
    validationSchema: forgotPasswordEmailSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setServerError("");
      setServerMessage("");

      try {
        const normalized = values.email.trim().toLowerCase();
        const res = await authService.forgotPassword({ email: normalized });
        const msg =
          res?.message ||
          "If an account exists for this email, a verification OTP has been sent.";
        setEmail(normalized);
        setServerMessage(msg);
        toast.info("Verification code requested. Please check your inbox.");
        setCooldown(RESEND_COOLDOWN_SECONDS);
        setStep(2);
      } catch (err) {
        const msg = extractErrorMessage(
          err,
          "Unable to send OTP right now. Please try again."
        );
        setServerError(msg);
        toast.error(msg);
      } finally {
        setSubmitting(false);
      }
    },
  });

  const otpFormik = useFormik({
    initialValues: { otp: "" },
    validationSchema: verifyOtpSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setServerError("");
      setServerMessage("");

      try {
        const res = await authService.verifyOtp({
          email,
          otp: values.otp.trim(),
        });
        if (!res?.resetToken) {
          throw new Error("Verification succeeded without a reset token.");
        }
        // Keep short-lived signed resetToken strictly in memory
        setResetSession({ email, resetToken: res.resetToken });
        toast.success("OTP verified. Please choose a new password.");
        router.push("/reset-password");
      } catch (err) {
        const msg = extractErrorMessage(
          err,
          "Invalid or expired OTP. Please check the code and try again."
        );
        setServerError(msg);
        toast.error(msg);
      } finally {
        setSubmitting(false);
      }
    },
  });

  const handleResendOtp = async () => {
    if (cooldown > 0 || resending || !email) return;
    setResending(true);
    setServerError("");
    setServerMessage("");

    try {
      const res = await authService.resendOtp({ email });
      const msg =
        res?.message ||
        "If an account exists for this email, a new OTP has been sent.";
      setServerMessage(msg);
      toast.info("A new verification code has been requested.");
      setCooldown(RESEND_COOLDOWN_SECONDS);
    } catch (err) {
      const msg = extractErrorMessage(
        err,
        "Could not resend OTP right now. Please wait and try again."
      );
      setServerError(msg);
      toast.error(msg);
    } finally {
      setResending(false);
    }
  };

  return (
    <div>
      <StepIndicator currentStep={step} />

      <div className="mb-5 space-y-2.5">
        <AlertBanner type="error" message={serverError} />
        <AlertBanner type="success" message={serverMessage} />
      </div>

      {step === 1 ? (
        <form
          onSubmit={emailFormik.handleSubmit}
          noValidate
          className="space-y-5"
        >
          <FormInput
            name="email"
            type="email"
            label="Registered Email Address"
            placeholder="you@example.com"
            autoComplete="email"
            required
            value={emailFormik.values.email}
            onChange={emailFormik.handleChange}
            onBlur={emailFormik.handleBlur}
            touched={emailFormik.touched.email}
            error={emailFormik.errors.email}
            disabled={emailFormik.isSubmitting}
          />

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            loading={emailFormik.isSubmitting}
          >
            {emailFormik.isSubmitting ? "Sending Code…" : "Send Verification OTP"}
          </Button>
        </form>
      ) : (
        <form onSubmit={otpFormik.handleSubmit} noValidate className="space-y-5">
          <div className="rounded-sm border border-gold/25 bg-parchment/55 px-3.5 py-2.5 text-xs leading-relaxed text-ink">
            Enter the 6-digit code sent to{" "}
            <strong className="font-medium text-brown">{email}</strong>. Codes
            expire after 5 minutes.
          </div>

          <FormInput
            name="otp"
            type="text"
            label="6-Digit Verification OTP"
            placeholder="123456"
            autoComplete="one-time-code"
            required
            value={otpFormik.values.otp}
            onChange={(e) => {
              const digits = e.target.value.replace(/\D/g, "").slice(0, 6);
              otpFormik.setFieldValue("otp", digits);
            }}
            onBlur={otpFormik.handleBlur}
            touched={otpFormik.touched.otp}
            error={otpFormik.errors.otp}
            disabled={otpFormik.isSubmitting}
          />

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            loading={otpFormik.isSubmitting}
          >
            {otpFormik.isSubmitting ? "Verifying…" : "Verify & Continue"}
          </Button>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
            <button
              type="button"
              onClick={() => {
                setStep(1);
                setServerError("");
                setServerMessage("");
                otpFormik.resetForm();
              }}
              className="sacred-focus cursor-pointer rounded-sm text-ink-muted underline-offset-4 transition-colors hover:text-brown hover:underline"
            >
              Use a different email
            </button>

            <button
              type="button"
              onClick={handleResendOtp}
              disabled={cooldown > 0 || resending}
              className="sacred-focus cursor-pointer rounded-sm font-medium text-saffron transition-colors hover:text-saffron-deep disabled:cursor-not-allowed disabled:text-ink-muted/65"
            >
              {resending
                ? "Sending…"
                : cooldown > 0
                ? `Resend OTP in ${cooldown}s`
                : "Resend OTP"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
