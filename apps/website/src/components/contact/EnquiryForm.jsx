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
  submitLabel = "Request Consultation",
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
          "Thank you for reaching out. Our coordinator will contact you shortly.";
        setServerSuccess(msg);
        toast.success("Consultation request submitted.");
        resetForm();
      } catch (err) {
        const msg = extractErrorMessage(err, "Failed to submit request.");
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
      className="hairline-panel space-y-5 p-6 sm:p-9"
    >
      <div className="border-b border-rule pb-4">
        <h2 className="font-display text-2xl font-semibold text-brown sm:text-3xl">
          Request a consultation
        </h2>
        <p className="mt-1 text-sm text-ink-muted">
          Share your occasion and preferred dates — our coordinator will reach
          out promptly.
        </p>
      </div>

      <AlertBanner type="error" message={serverError} />
      <AlertBanner type="success" message={serverSuccess} />

      <div className="grid gap-4 sm:grid-cols-2">
        <FormInput
          name="fullName"
          label="Full Name"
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
          label="Mobile Number"
          placeholder="10-digit number"
          required
          value={formik.values.mobile}
          onChange={(e) =>
            formik.setFieldValue(
              "mobile",
              e.target.value.replace(/\D/g, "").slice(0, 10)
            )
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
          label="Email Address"
          placeholder="you@example.com"
          required
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touched={formik.touched.email}
          error={formik.errors.email}
        />

        <div>
          <label
            htmlFor="queryType"
            className="mb-1.5 block text-xs font-semibold text-brown"
          >
            Subject <span className="text-saffron">*</span>
          </label>
          <select
            id="queryType"
            name="queryType"
            value={formik.values.queryType}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="min-h-[44px] w-full rounded-lg border border-rule bg-white px-3.5 py-2.5 text-sm text-brown focus:border-saffron focus:ring-2 focus:ring-saffron/15 focus:outline-none"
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
        <label
          htmlFor="message"
          className="mb-1.5 block text-xs font-semibold text-brown"
        >
          Message <span className="text-saffron">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={formik.values.message}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          placeholder="Share your ceremony occasion, preferred dates, city, or questions…"
          className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-brown placeholder:text-ink-muted/65 focus:outline-none ${
            formik.touched.message && formik.errors.message
              ? "border-kumkum focus:ring-2 focus:ring-kumkum/15"
              : "border-rule hover:border-brown/35 focus:border-saffron focus:ring-2 focus:ring-saffron/15"
          }`}
        />
        {formik.touched.message && formik.errors.message && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-kumkum">
            {formik.errors.message}
          </p>
        )}
      </div>

      <Button type="submit" size="lg" fullWidth loading={formik.isSubmitting}>
        {formik.isSubmitting ? "Sending…" : submitLabel}
      </Button>
    </form>
  );
}
