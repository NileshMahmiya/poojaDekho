"use client";

import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import { FormInput } from "@/components/ui/FormInput";
import { Button } from "@/components/ui/Button";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { EASE_EDITORIAL } from "@/components/ui/motion";
import { contactValidationSchema } from "@/validation/forms.schema";
import { contactService } from "@/services/contact.service";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/useToast";
import { extractErrorMessage } from "@/lib/media";

const DEFAULT_QUERY_OPTIONS = [
  "Pandit Consultation",
  "Muhurat Guidance",
  "Pooja Inquiry",
  "Gift a Pooja",
  "Custom Anushthan",
];

const MESSAGE_GUIDE_LENGTH = 260;

export function EnquiryForm({
  defaultQueryType = "Pandit Consultation",
  selectedQueryType = null,
  onQueryTypeChange = null,
  queryOptions = DEFAULT_QUERY_OPTIONS,
  submitLabel = "Submit consultation request",
}) {
  const { user } = useAuth();
  const toast = useToast();
  const [serverError, setServerError] = useState("");
  const [submittedData, setSubmittedData] = useState(null);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      fullName: user?.fullName || "",
      mobile: "",
      email: user?.email || "",
      queryType: selectedQueryType || defaultQueryType,
      message: "",
    },
    validationSchema: contactValidationSchema,
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      setServerError("");
      try {
        const res = await contactService.submitEnquiry(values);
        const msg =
          res?.message ||
          "We received your request. Our coordinator will contact you soon.";
        setSubmittedData({
          name: values.fullName.trim(),
          topic: values.queryType,
          message: msg,
        });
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

  // Sync controlled topic from the interactive deck into Formik
  useEffect(() => {
    if (selectedQueryType && formik.values.queryType !== selectedQueryType) {
      formik.setFieldValue("queryType", selectedQueryType);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedQueryType]);

  const handleChipSelect = (opt) => {
    formik.setFieldValue("queryType", opt);
    if (typeof onQueryTypeChange === "function") {
      onQueryTypeChange(opt);
    }
  };

  const msgLen = formik.values.message.length;
  const msgPct = Math.min(100, Math.round((msgLen / MESSAGE_GUIDE_LENGTH) * 100));

  return (
    <div className="relative overflow-hidden rounded-[26px] border border-gold/30 bg-ivory p-6 shadow-[var(--shadow-card)] sm:p-9">
      {/* Subtle animated top gold accent sheen */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
        className="absolute inset-x-0 top-0 h-1 origin-left bg-gradient-to-r from-forest via-gold-light to-saffron"
      />

      <AnimatePresence mode="wait">
        {submittedData ? (
          <motion.div
            key="submitted-state"
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
            className="flex flex-col items-center py-10 text-center"
          >
            {/* Expanding golden halo rings */}
            <div className="relative flex h-20 w-20 items-center justify-center">
              <motion.span
                aria-hidden="true"
                initial={{ scale: 0.6, opacity: 0.7 }}
                animate={{ scale: 1.55, opacity: 0 }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut" }}
                className="absolute inset-0 rounded-full border border-gold"
              />
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 280, damping: 18 }}
                className="relative flex h-16 w-16 items-center justify-center rounded-full bg-forest text-white shadow-[0_14px_30px_-10px_rgba(18,50,41,0.5)]"
              >
                <Check className="h-8 w-8" strokeWidth={2.5} />
              </motion.span>
            </div>

            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16, duration: 0.4 }}
              className="mt-6 font-display text-3xl font-semibold text-charcoal sm:text-4xl"
            >
              Request received, {submittedData.name}
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24, duration: 0.4 }}
              className="mt-2.5 max-w-md text-sm leading-relaxed text-ink-muted"
            >
              {submittedData.message}
            </motion.p>

            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.34 }}
              className="mt-5 inline-flex items-center rounded-full bg-sandstone px-4 py-1.5 text-xs font-semibold text-charcoal"
            >
              Topic: {submittedData.topic}
            </motion.span>

            <motion.button
              type="button"
              whileHover={{ y: -1.5 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setSubmittedData(null)}
              className="sacred-focus mt-7 inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-gold/55 bg-cream px-6 text-sm font-semibold text-charcoal transition-colors hover:border-saffron hover:text-saffron"
            >
              <RotateCcw className="h-4 w-4" strokeWidth={1.9} />
              <span>Send another request</span>
            </motion.button>
          </motion.div>
        ) : (
          <motion.form
            key="enquiry-form"
            onSubmit={formik.handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
            className="space-y-5"
          >
            <div className="border-b border-gold/25 pb-4">
              <h2 className="font-display text-3xl font-semibold text-charcoal">
                Share your details
              </h2>
              <p className="mt-1 text-sm text-ink-muted">
                Choose a topic below and tell us your city, occasion, or
                preferred dates.
              </p>
            </div>

            <AlertBanner type="error" message={serverError} />

            {/* Interactive pill topic chips */}
            <div>
              <p className="mb-2 text-xs font-semibold text-charcoal">
                Consultation topic <span className="text-saffron">*</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {queryOptions.map((opt) => {
                  const active = formik.values.queryType === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleChipSelect(opt)}
                      className={`relative min-h-[36px] cursor-pointer rounded-full px-3.5 text-xs font-semibold transition-colors ${
                        active
                          ? "text-white"
                          : "border border-rule bg-cream/65 text-ink-muted hover:border-gold hover:text-charcoal"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="consult-form-topic-chip"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 30,
                          }}
                          className="absolute inset-0 rounded-full bg-forest"
                        />
                      )}
                      <span className="relative z-10">{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>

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
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <label
                  htmlFor="message"
                  className="text-xs font-semibold text-charcoal"
                >
                  Occasion &amp; questions{" "}
                  <span className="text-saffron">*</span>
                </label>
                <span className="tabular-nums text-[11px] font-medium text-ink-muted">
                  {msgLen < 10 ? `${msgLen} / 10 min` : `${msgLen} chars`}
                </span>
              </div>

              <textarea
                id="message"
                name="message"
                rows={4}
                value={formik.values.message}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Share the ceremony, city, family custom, or preferred dates."
                className={`w-full rounded-2xl border bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-ink-muted/65 transition-colors focus:outline-none ${
                  formik.touched.message && formik.errors.message
                    ? "border-kumkum focus:ring-2 focus:ring-kumkum/15"
                    : "border-rule hover:border-gold focus:border-saffron focus:ring-2 focus:ring-saffron/15"
                }`}
              />

              {/* Subtle animated detail-readiness bar */}
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-sandstone">
                <motion.div
                  className={`h-full rounded-full ${
                    msgLen >= 10 ? "bg-forest" : "bg-saffron"
                  }`}
                  initial={false}
                  animate={{ width: `${msgPct}%` }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                />
              </div>

              {formik.touched.message && formik.errors.message && (
                <p
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-kumkum"
                >
                  {formik.errors.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              size="lg"
              fullWidth
              loading={formik.isSubmitting}
            >
              <span>
                {formik.isSubmitting ? "Submitting..." : submitLabel}
              </span>
              {!formik.isSubmitting && (
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={2}
                />
              )}
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
