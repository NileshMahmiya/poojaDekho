"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Search, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { bookingService } from "@/services/booking.service";
import { extractErrorMessage } from "@/lib/media";

const STATUS_STEPS = [
  { key: "pending", label: "Received" },
  { key: "processing", label: "Scheduled" },
  { key: "completed", label: "Completed" },
];

export function TrackBookingClient() {
  const searchParams = useSearchParams();
  const initialId = searchParams.get("bookingId") || "";

  const [bookingId, setBookingId] = useState(initialId);
  const [trace, setTrace] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const lookup = useCallback(async (idValue) => {
    const clean = idValue.trim();
    if (!clean) {
      setError("Enter your booking ID.");
      return;
    }
    setLoading(true);
    setError("");
    setTrace(null);
    try {
      const res = await bookingService.traceBooking(clean);
      setTrace(res?.trace || null);
    } catch (err) {
      setError(
        extractErrorMessage(err, "No booking found for that booking ID.")
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (initialId) lookup(initialId);
  }, [initialId, lookup]);

  const handleSubmit = (e) => {
    e.preventDefault();
    lookup(bookingId);
  };

  const currentIdx = STATUS_STEPS.findIndex((s) => s.key === trace?.status);

  return (
    <section className="bg-cream py-10 sm:py-16">
      <Container className="max-w-2xl">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-3 rounded-[24px] border border-gold/28 bg-ivory p-4 shadow-[var(--shadow-card)] sm:flex-row sm:items-center sm:p-5"
        >
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-saffron"
              strokeWidth={1.9}
            />
            <input
              type="text"
              value={bookingId}
              onChange={(e) => setBookingId(e.target.value)}
              placeholder="Enter booking ID, e.g. PD-A1B2C3D4"
              aria-label="Booking ID"
              className="tabular-nums min-h-[46px] w-full rounded-full border border-rule bg-cream/65 py-2 pr-4 pl-10 font-mono text-sm text-charcoal placeholder:font-sans placeholder:text-ink-muted/65 focus:border-saffron focus:bg-white focus:ring-2 focus:ring-saffron/15 focus:outline-none"
            />
          </div>
          <Button type="submit" loading={loading} className="shrink-0">
            Check status
          </Button>
        </form>

        <div className="mt-5">
          <AlertBanner type="error" message={error} />
        </div>

        {trace && (
          <div className="mt-6 overflow-hidden rounded-[24px] border border-gold/28 bg-ivory shadow-[var(--shadow-card)]">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gold/20 bg-sandstone/45 px-6 py-5 sm:px-8">
              <div>
                <p className="text-xs font-medium text-ink-muted">Booking ID</p>
                <p className="tabular-nums mt-0.5 font-mono text-xl font-bold text-charcoal">
                  {trace.bookingID}
                </p>
              </div>
              <span
                className={`rounded-full px-4 py-1.5 text-xs font-semibold capitalize ${
                  trace.status === "cancelled"
                    ? "bg-kumkum-bg text-kumkum"
                    : trace.status === "completed"
                    ? "bg-sacred-green-bg text-forest"
                    : "bg-saffron-soft text-saffron"
                }`}
              >
                {trace.status}
              </span>
            </div>

            <div className="p-6 sm:p-8">
              {trace.status !== "cancelled" && (
                <div className="mb-8 flex items-center justify-between gap-2">
                  {STATUS_STEPS.map((step, i) => {
                    const done = i <= currentIdx;
                    return (
                      <React.Fragment key={step.key}>
                        <div className="flex flex-col items-center gap-2 text-center">
                          <span
                            className={`flex h-9 w-9 items-center justify-center rounded-full border-2 text-xs font-bold transition-colors ${
                              done
                                ? "border-forest bg-forest text-white"
                                : "border-rule bg-sandstone/60 text-ink-muted"
                            }`}
                          >
                            {done ? <Check className="h-4 w-4" strokeWidth={2.5} /> : i + 1}
                          </span>
                          <span
                            className={`text-xs font-semibold ${
                              done ? "text-forest" : "text-ink-muted"
                            }`}
                          >
                            {step.label}
                          </span>
                        </div>
                        {i < STATUS_STEPS.length - 1 && (
                          <span
                            className={`mb-5 h-0.5 flex-1 rounded-full ${
                              i < currentIdx ? "bg-forest" : "bg-rule"
                            }`}
                          />
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              )}

              <dl className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-sandstone/55 p-4">
                  <dt className="text-xs font-medium text-ink-muted">Pooja</dt>
                  <dd className="mt-1 font-display text-xl font-semibold text-charcoal">
                    {trace.pooja?.title || "Vedic pooja"}
                  </dd>
                </div>
                <div className="rounded-2xl bg-sandstone/55 p-4">
                  <dt className="text-xs font-medium text-ink-muted">
                    Scheduled date
                  </dt>
                  <dd className="tabular-nums mt-1 text-sm font-semibold text-charcoal">
                    {trace.poojaDate
                      ? new Date(trace.poojaDate).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })
                      : "Not available"}
                  </dd>
                </div>
                <div className="rounded-2xl bg-sandstone/55 p-4">
                  <dt className="text-xs font-medium text-ink-muted">
                    Customer name
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-charcoal">
                    {trace.customerName || "Not available"}
                  </dd>
                </div>
                <div className="rounded-2xl bg-sandstone/55 p-4">
                  <dt className="text-xs font-medium text-ink-muted">Location</dt>
                  <dd className="mt-1 text-sm font-semibold text-charcoal">
                    {[trace.city, trace.state].filter(Boolean).join(", ") ||
                      "Not available"}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-gold/20 pt-5">
                <div className="flex items-center gap-2.5 text-sm">
                  <span className="text-xs font-medium text-ink-muted">
                    Payment:
                  </span>
                  <span
                    className={`rounded-full px-3 py-0.5 text-xs font-semibold capitalize ${
                      trace.paymentStatus === "paid"
                        ? "bg-sacred-green-bg text-forest"
                        : trace.paymentStatus === "failed"
                        ? "bg-kumkum-bg text-kumkum"
                        : "bg-saffron-soft text-saffron"
                    }`}
                  >
                    {trace.paymentStatus === "not_required"
                      ? "On consultation"
                      : trace.paymentStatus || "pending"}
                  </span>
                </div>

                {trace.amount > 0 && trace.paymentStatus !== "paid" && (
                  <Link
                    href={`/checkout?bookingId=${encodeURIComponent(
                      trace.bookingID
                    )}`}
                    className="sacred-focus group inline-flex h-10 items-center gap-1.5 rounded-full bg-saffron px-5 text-xs font-semibold text-white shadow-[var(--shadow-pill)] hover:bg-saffron-deep"
                  >
                    <span>Pay ₹{trace.amount} now</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
