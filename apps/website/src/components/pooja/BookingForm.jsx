"use client";

import React, { useState } from "react";
import Link from "next/link";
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

/**
 * Direct booking form supporting BOTH guest devotees and signed-in users.
 * Confirmation displays the generated unique Booking ID (also emailed).
 */
export function BookingForm({ poojaId, poojaTitle }) {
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
        setConfirmed(res?.booking || { bookingID: "Confirmed" });
        toast.success("Pooja booked! Check your email for your Booking ID.");
      } catch (err) {
        const msg = extractErrorMessage(
          err,
          "Could not complete your booking. Please review your details and retry."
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
      <div className="sacred-frame rounded-sm p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-sacred-green/35 bg-sacred-green-bg text-sacred-green">
          <CheckCircle2 className="h-6 w-6" strokeWidth={1.8} />
        </div>
        <h3 className="mt-4 font-display text-3xl font-semibold text-brown">
          Booking Confirmed
        </h3>
        <p className="mt-2 text-sm text-ink-muted">
          Your request for <strong className="text-brown">{poojaTitle}</strong> has
          been received. A confirmation email has been sent with this Booking ID.
        </p>

        <div className="mx-auto mt-6 max-w-xs rounded-sm border border-gold bg-parchment/70 px-6 py-4">
          <p className="text-[10px] font-semibold tracking-[0.22em] text-ink-muted uppercase">
            Booking ID
          </p>
          <p className="mt-1 font-mono text-2xl font-bold tracking-wider text-sindoor">
            {confirmed.bookingID}
          </p>
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href={`/track-booking?bookingId=${encodeURIComponent(
              confirmed.bookingID || ""
            )}`}
            className="sacred-focus rounded-sm bg-saffron px-6 py-2.5 text-xs font-semibold tracking-[0.1em] text-cream uppercase hover:bg-saffron-deep"
          >
            Track Booking Status
          </Link>
          <button
            type="button"
            onClick={() => {
              setConfirmed(null);
              formik.resetForm();
            }}
            className="sacred-focus cursor-pointer rounded-sm border border-brown/30 px-6 py-2.5 text-xs font-semibold tracking-[0.1em] text-brown uppercase"
          >
            Book Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={formik.handleSubmit}
      noValidate
      className="sacred-frame space-y-5 rounded-sm p-6 sm:p-8"
    >
      <div className="border-b border-gold/25 pb-4">
        <p className="text-[10px] font-semibold tracking-[0.22em] text-sindoor uppercase">
          Reserve Ceremony
        </p>
        <h2 className="mt-1 font-display text-3xl font-semibold text-brown">
          Booking Details
        </h2>
        <p className="mt-1 text-xs text-ink-muted">
          No login required. Your unique Booking ID will be emailed immediately.
        </p>
      </div>

      <AlertBanner type="error" message={serverError} />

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
          placeholder="For Booking ID delivery"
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
          label="Preferred Date"
          required
          value={formik.values.poojaDate}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touched={formik.touched.poojaDate}
          error={formik.errors.poojaDate}
        />
      </div>

      <div className="space-y-4 border-t border-gold/25 pt-4">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-brown uppercase">
          Ceremony Address
        </p>

        <FormInput
          name="addressLine1"
          label="Address Line 1"
          placeholder="House / flat number, street, locality"
          required
          value={formik.values.addressLine1}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touched={formik.touched.addressLine1}
          error={formik.errors.addressLine1}
        />

        <FormInput
          name="addressLine2"
          label="Address Line 2 (Optional)"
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
              formik.setFieldValue(
                "pincode",
                e.target.value.replace(/\D/g, "").slice(0, 6)
              )
            }
            onBlur={formik.handleBlur}
            touched={formik.touched.pincode}
            error={formik.errors.pincode}
          />
        </div>
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        loading={formik.isSubmitting}
      >
        {formik.isSubmitting ? "Confirming Booking…" : "Confirm Pooja Booking"}
      </Button>
    </form>
  );
}
