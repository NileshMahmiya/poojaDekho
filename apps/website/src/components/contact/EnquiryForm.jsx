"use client";

import React, { useState } from "react";
import { useFormik } from "formik";
import { FormInput } from "@/components/ui/FormInput";
import { Button } from "@/components/ui/Button";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { contactValidationSchema } from "@/validation/forms.schema";
import { contactService } from "@/services/contact.service";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/useToast";
import { extractErrorMessage } from "@/lib/media";

export function EnquiryForm({
  defaultQueryType = "Pandit Consultation",
  queryOptions = [
    "Pandit Consultation",
    "Muhurat Guidance",
    "Pooja Inquiry",
    "Gift a Pooja",
    "Custom Anushthan",
  ],
  submitLabel = "Submit consultation request",
}) {
  const { user } = useAuth();
  const toast = useToast();
  const [serverError, setServerError] = useState("");
  const [serverSuccess, setServerSuccess] = useState("");

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      fullName: user?.fullName || "",
      mobile: "",
      email: user?.email || "",
      queryType: defaultQueryType,
      message: "",
    },
    validationSchema: contactValidationSchema,
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      setServerError("");
      setServerSuccess("");
      try {
        const res = await contactService.submitEnquiry(values);
        const msg =
          res?.message ||
          "We received your request. Our coordinator will contact you soon.";
        setServerSuccess(msg);
        toast.success("Consultation request submitted.");
        resetForm();
      } catch (err) {
        const msg = extractErrorMessage(err, "Could not submit your request.");
        setServerError(msg);
        toast.error(msg);
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <form
      onSubmit={formik.handleSubmit}
      noValidate
      className="space-y-5 rounded-[24px] border border-gold/28 bg-ivory p-6 shadow-[var(--shadow-card)] sm:p-8"
    >
      <div className="border-b border-gold/25 pb-4">
        <h2 className="font-display text-2xl font-semibold text-charcoal sm:text-3xl">
          Request a consultation
        </h2>
        <p className="mt-1 text-sm text-ink-muted">
          Enter your occasion, city, and preferred dates.
        </p>
      </div>

      <AlertBanner type="error" message={serverError} />
      <AlertBanner type="success" message={serverSuccess} />

      <div className="grid gap-4 sm:grid-cols-2">
        <FormInput
          name="fullName"
          label="Full name"
          placeholder="Your full name"
          required
          value={formik.values.fullName}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touched={formik.touched.fullName}
          error={formik.errors.fullName}
        />
        <FormInput
          name="mobile"
          label="Mobile number"
          placeholder="10-digit number"
          required
          value={formik.values.mobile}
          onChange={(e) =>
            formik.setFieldValue("mobile", e.target.value.replace(/\D/g, "").slice(0, 10))
          }
          onBlur={formik.handleBlur}
          touched={formik.touched.mobile}
          error={formik.errors.mobile}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormInput
          name="email"
          type="email"
          label="Email address"
          placeholder="you@example.com"
          required
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touched={formik.touched.email}
          error={formik.errors.email}
        />

        <div>
          <label htmlFor="queryType" className="mb-1.5 block text-xs font-semibold text-brown">
            Subject <span className="text-saffron">*</span>
          </label>
          <select
            id="queryType"
            name="queryType"
            value={formik.values.queryType}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="min-h-[46px] w-full rounded-xl border border-rule bg-ivory px-4 py-2.5 text-sm text-charcoal focus:border-saffron focus:ring-2 focus:ring-saffron/15 focus:outline-none"
          >
            {queryOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-xs font-semibold text-brown">
          Message <span className="text-saffron">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={formik.values.message}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          placeholder="Share the occasion, preferred dates, city, or questions."
          className={`w-full rounded-xl border bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-ink-muted/65 focus:outline-none ${
            formik.touched.message && formik.errors.message
              ? "border-kumkum focus:ring-2 focus:ring-kumkum/15"
              : "border-rule hover:border-gold focus:border-saffron focus:ring-2 focus:ring-saffron/15"
          }`}
        />
        {formik.touched.message && formik.errors.message && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-kumkum">
            {formik.errors.message}
          </p>
        )}
      </div>

      <Button type="submit" size="lg" fullWidth loading={formik.isSubmitting}>
        {formik.isSubmitting ? "Submitting..." : submitLabel}
      </Button>
    </form>
  );
}
