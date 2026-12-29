"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { bookingService } from "@/services/booking.service";
import { extractErrorMessage } from "@/lib/media";

const STATUS_STEPS = [
  { key: "pending", label: "Received" },
  { key: "processing", label: "Scheduled & Preparing" },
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
      setError("Please enter your Booking ID.");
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
        extractErrorMessage(err, "No booking found for that Booking ID.")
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
    <section className="bg-void py-14 sm:py-20">
      <Container className="max-w-2xl">
        <form
          onSubmit={handleSubmit}
          className="glass-panel flex flex-col gap-3 p-5 sm:flex-row sm:p-6"
        >
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-mist"
              strokeWidth={1.9}
            />
            <input
              type="text"
              value={bookingId}
              onChange={(e) => setBookingId(e.target.value)}
              placeholder="Enter Booking ID (e.g. PD-A1B2C3D4)"
              aria-label="Booking ID"
              className="tabular-nums min-h-[46px] w-full rounded-xl border border-white/12 bg-[#080A12] py-2.5 pr-4 pl-11 font-mono text-sm text-chalk placeholder:font-sans placeholder:text-mist/55 focus:border-saffron focus:outline-none"
            />
          </div>
          <Button type="submit" loading={loading}>
            Track status
          </Button>
        </form>

        <div className="mt-6">
          <AlertBanner type="error" message={error} />
        </div>

        {trace && (
          <div className="glass-panel mt-8 p-7 sm:p-9">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <p className="text-xs font-medium text-mist">
                  Booking Reference
                </p>
                <p className="tabular-nums mt-1 font-mono text-xl font-bold text-gold-light">
                  {trace.bookingID}
                </p>
              </div>
              <span
                className={`rounded-full px-3.5 py-1 text-xs font-semibold capitalize ${
                  trace.status === "cancelled"
                    ? "border border-kumkum/35 bg-kumkum-bg text-kumkum"
                    : trace.status === "completed"
                    ? "border border-sacred-green/35 bg-sacred-green-bg text-sacred-green"
                    : "border border-saffron/35 bg-saffron/15 text-saffron"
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
                      className={`rounded-xl border px-4 py-3.5 text-center ${
                        done
                          ? "border-sacred-green/40 bg-sacred-green-bg text-sacred-green"
                          : "border-white/10 bg-[#0A0D16] text-mist"
                      }`}
                    >
                      <p className="text-xs font-medium">Step {i + 1}</p>
                      <p className="mt-1 font-display text-lg font-semibold">
                        {step.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            <dl className="grid gap-5 border-t border-white/10 pt-5 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-mist">Ceremony</dt>
                <dd className="mt-1 font-display text-xl font-semibold text-chalk">
                  {trace.pooja?.title || "Vedic Pooja"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-mist">Scheduled Date</dt>
                <dd className="tabular-nums mt-1 font-semibold text-chalk">
                  {trace.poojaDate
                    ? new Date(trace.poojaDate).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })
                    : "—"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-mist">Devotee</dt>
                <dd className="mt-1 text-ink">{trace.customerName || "—"}</dd>
              </div>
              <div>
                <dt className="text-xs text-mist">Location</dt>
                <dd className="mt-1 text-ink">
                  {[trace.city, trace.state].filter(Boolean).join(", ") || "—"}
                </dd>
              </div>
            </dl>
          </div>
        )}
      </Container>
    </section>
  );
}
