"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import { CheckCircle2 } from "lucide-react";
import { FormInput } from "@/components/ui/FormInput";
import { Button } from "@/components/ui/Button";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { bookingValidationSchema } from "@/validation/forms.schema";
import { bookingService } from "@/services/booking.service";
import { getTodayIsoIST } from "@/services/panchang.service";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/useToast";
import { extractErrorMessage } from "@/lib/media";

export function BookingForm({ poojaId, poojaTitle }) {
  const router = useRouter();
  const { user } = useAuth();
  const toast = useToast();
  const [serverError, setServerError] = useState("");
  const [confirmed, setConfirmed] = useState(null);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      fullName: user?.fullName || "",
      mobile: "",
      email: user?.email || "",
      poojaDate: getTodayIsoIST(),
      addressLine1: "",
      addressLine2: "",
      city: "",
      state: "",
      pincode: "",
      addressType: "home",
    },
    validationSchema: bookingValidationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setServerError("");
      try {
        const res = await bookingService.bookPooja({
          pooja: poojaId,
          poojaDate: values.poojaDate,
          fullName: values.fullName.trim(),
          mobile: values.mobile.trim(),
          email: values.email.trim().toLowerCase(),
          address: {
            fullName: values.fullName.trim(),
            phoneNumber: values.mobile.trim(),
            addressLine1: values.addressLine1.trim(),
            addressLine2: values.addressLine2.trim(),
            city: values.city.trim(),
            state: values.state.trim(),
            pincode: values.pincode.trim(),
            country: "India",
            addressType: values.addressType,
          },
        });
        const createdBooking = res?.booking || { bookingID: "Confirmed" };
        if (res?.paymentRequired && createdBooking?.bookingID) {
          toast.success("Booking created. Redirecting to checkout...");
          router.push(
            `/checkout?bookingId=${encodeURIComponent(createdBooking.bookingID)}`
          );
          return;
        }
        setConfirmed(createdBooking);
        toast.success("Booking confirmed. Check your email for the booking ID.");
      } catch (err) {
        const msg = extractErrorMessage(
          err,
          "Could not complete the booking. Review your details and try again."
        );
        setServerError(msg);
        toast.error(msg);
      } finally {
        setSubmitting(false);
      }
    },
  });

  if (confirmed) {
    return (
      <div className="rounded-[24px] border border-gold/30 bg-ivory p-8 text-center shadow-[var(--shadow-card)]">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-sacred-green-bg text-sacred-green">
          <CheckCircle2 className="h-6 w-6" strokeWidth={2} />
        </div>
        <h3 className="mt-4 font-display text-3xl font-semibold text-charcoal">
          Booking confirmed
        </h3>
        <p className="mt-2 text-sm text-ink-muted">
          We received your booking for {poojaTitle}. A confirmation email with
          this booking ID has been sent to your address.
        </p>

        <div className="mx-auto mt-6 max-w-xs rounded-2xl bg-sandstone px-6 py-4">
          <p className="text-xs font-medium text-ink-muted">Booking ID</p>
          <p className="tabular-nums mt-1 font-mono text-2xl font-bold tracking-wider text-charcoal">
            {confirmed.bookingID}
          </p>
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href={`/track-booking?bookingId=${encodeURIComponent(
              confirmed.bookingID || ""
            )}`}
            className="sacred-focus inline-flex h-11 items-center rounded-full bg-saffron px-6 text-sm font-semibold text-white shadow-[var(--shadow-pill)] hover:bg-saffron-deep"
          >
            Track status
          </Link>
          <button
            type="button"
            onClick={() => {
              setConfirmed(null);
              formik.resetForm();
            }}
            className="sacred-focus h-11 cursor-pointer rounded-full border border-gold/45 bg-ivory px-6 text-sm font-semibold text-charcoal hover:bg-sandstone"
          >
            Book another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={formik.handleSubmit}
      noValidate
      className="space-y-4 rounded-[24px] border border-gold/30 bg-ivory p-6 shadow-[var(--shadow-card)] sm:p-7"
    >
      <div className="border-b border-gold/25 pb-4">
        <h2 className="font-display text-2xl font-semibold text-charcoal sm:text-3xl">
          Book this pooja
        </h2>
        <p className="mt-1 text-xs text-ink-muted">
          No account needed. Your booking ID is emailed right away.
        </p>
      </div>

      <AlertBanner type="error" message={serverError} />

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
        <FormInput
          name="poojaDate"
          type="date"
          label="Preferred date"
          required
          value={formik.values.poojaDate}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touched={formik.touched.poojaDate}
          error={formik.errors.poojaDate}
        />
      </div>

      <div className="space-y-4 border-t border-rule pt-4">
        <p className="text-xs font-semibold text-brown">Ceremony address</p>

        <FormInput
          name="addressLine1"
          label="Address line 1"
          placeholder="House or flat number, street, locality"
          required
          value={formik.values.addressLine1}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touched={formik.touched.addressLine1}
          error={formik.errors.addressLine1}
        />

        <FormInput
          name="addressLine2"
          label="Address line 2 (optional)"
          placeholder="Landmark or apartment name"
          value={formik.values.addressLine2}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touched={formik.touched.addressLine2}
          error={formik.errors.addressLine2}
        />

        <div className="grid gap-4 sm:grid-cols-3">
          <FormInput
            name="city"
            label="City"
            required
            value={formik.values.city}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            touched={formik.touched.city}
            error={formik.errors.city}
          />
          <FormInput
            name="state"
            label="State"
            required
            value={formik.values.state}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            touched={formik.touched.state}
            error={formik.errors.state}
          />
          <FormInput
            name="pincode"
            label="Pincode"
            placeholder="6 digits"
            required
            value={formik.values.pincode}
            onChange={(e) =>
              formik.setFieldValue("pincode", e.target.value.replace(/\D/g, "").slice(0, 6))
            }
            onBlur={formik.handleBlur}
            touched={formik.touched.pincode}
            error={formik.errors.pincode}
          />
        </div>
      </div>

      <Button type="submit" size="lg" fullWidth loading={formik.isSubmitting}>
        {formik.isSubmitting ? "Preparing checkout..." : "Proceed to checkout"}
      </Button>
    </form>
  );
}
