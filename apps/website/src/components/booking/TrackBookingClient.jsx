"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { bookingService } from "@/services/booking.service";
import { extractErrorMessage } from "@/lib/media";

const STATUS_STEPS = [
  { key: "pending", label: "Received" },
  { key: "processing", label: "Scheduled and preparing" },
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
    <section className="bg-cream py-14 sm:py-20">
      <Container className="max-w-2xl">
        <form
          onSubmit={handleSubmit}
          className="editorial-panel flex flex-col gap-3 p-5 sm:flex-row sm:p-6"
        >
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted"
              strokeWidth={1.8}
            />
            <input
              type="text"
              value={bookingId}
              onChange={(e) => setBookingId(e.target.value)}
              placeholder="Enter booking ID, for example PD-A1B2C3D4"
              aria-label="Booking ID"
              className="tabular-nums min-h-[46px] w-full rounded-[4px] border border-rule bg-white py-2.5 pr-4 pl-10 font-mono text-sm text-brown placeholder:font-sans placeholder:text-ink-muted/65 focus:border-saffron focus:outline-none"
            />
          </div>
          <Button type="submit" loading={loading}>
            Check status
          </Button>
        </form>

        <div className="mt-6">
          <AlertBanner type="error" message={error} />
        </div>

        {trace && (
          <div className="editorial-panel mt-8 p-7 sm:p-9">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-rule pb-5">
              <div>
                <p className="text-xs font-medium text-ink-muted">
                  Booking ID
                </p>
                <p className="tabular-nums mt-1 font-mono text-xl font-bold text-brown">
                  {trace.bookingID}
                </p>
              </div>
              <span
                className={`rounded-full px-3.5 py-1 text-xs font-semibold capitalize ${
                  trace.status === "cancelled"
                    ? "bg-kumkum-bg text-kumkum"
                    : trace.status === "completed"
                    ? "bg-sacred-green-bg text-sacred-green"
                    : "bg-saffron-soft text-saffron"
                }`}
              >
                {trace.status}
              </span>
            </div>

            {trace.status !== "cancelled" && (
              <div className="my-7 grid gap-3 sm:grid-cols-3">
                {STATUS_STEPS.map((step, i) => {
                  const done = i <= currentIdx;
                  return (
                    <div
                      key={step.key}
                      className={`rounded-[4px] px-4 py-3.5 text-center ${
                        done
                          ? "bg-sacred-green-bg text-sacred-green"
                          : "bg-parchment text-ink-muted"
                      }`}
                    >
                      <p className="text-xs font-medium">Step {i + 1}</p>
                      <p className="mt-1 font-display text-lg font-medium">
                        {step.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            <dl className="grid gap-5 border-t border-rule pt-5 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-ink-muted">Pooja</dt>
                <dd className="mt-1 font-display text-xl font-medium text-brown">
                  {trace.pooja?.title || "Vedic pooja"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">Scheduled date</dt>
                <dd className="tabular-nums mt-1 font-semibold text-brown">
                  {trace.poojaDate
                    ? new Date(trace.poojaDate).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })
                    : "Not available"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">Customer name</dt>
                <dd className="mt-1 text-brown">{trace.customerName || "Not available"}</dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">Location</dt>
                <dd className="mt-1 text-brown">
                  {[trace.city, trace.state].filter(Boolean).join(", ") || "Not available"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">Payment status</dt>
                <dd className="mt-1 flex flex-wrap items-center gap-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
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
                  {trace.amount > 0 && trace.paymentStatus !== "paid" && (
                    <Link
                      href={`/checkout?bookingId=${encodeURIComponent(trace.bookingID)}`}
                      className="text-xs font-semibold text-saffron hover:underline"
                    >
                      Pay ₹{trace.amount} now
                    </Link>
                  )}
                </dd>
              </div>
            </dl>
          </div>
        )}
      </Container>
    </section>
  );
}
