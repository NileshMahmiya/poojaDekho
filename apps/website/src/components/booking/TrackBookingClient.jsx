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
    <section className="py-14 sm:py-18">
      <Container className="max-w-2xl">
        <form
          onSubmit={handleSubmit}
          className="sacred-frame flex flex-col gap-3 rounded-sm p-6 sm:flex-row sm:p-7"
        >
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-saffron"
              strokeWidth={1.7}
            />
            <input
              type="text"
              value={bookingId}
              onChange={(e) => setBookingId(e.target.value)}
              placeholder="Enter Booking ID (e.g. PD-A1B2C3D4)"
              aria-label="Booking ID"
              className="w-full rounded-sm border border-gold/45 bg-ivory py-2.5 pl-10 pr-4 font-mono text-sm text-brown placeholder:font-sans placeholder:text-ink-muted/60 focus:border-saffron focus:outline-none"
            />
          </div>
          <Button type="submit" loading={loading}>
            Track Status
          </Button>
        </form>

        <div className="mt-6">
          <AlertBanner type="error" message={error} />
        </div>

        {trace && (
          <div className="sacred-frame mt-8 rounded-sm p-7 sm:p-9">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-gold/25 pb-5">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] text-ink-muted uppercase">
                  Booking Reference
                </p>
                <p className="mt-1 font-mono text-xl font-bold text-sindoor">
                  {trace.bookingID}
                </p>
              </div>
              <span
                className={`rounded-sm border px-3 py-1 text-xs font-semibold tracking-[0.1em] uppercase ${
                  trace.status === "cancelled"
                    ? "border-kumkum/40 bg-kumkum-bg text-kumkum"
                    : trace.status === "completed"
                    ? "border-sacred-green/40 bg-sacred-green-bg text-sacred-green"
                    : "border-gold/55 bg-parchment text-brown"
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
                      className={`rounded-sm border px-4 py-3 text-center ${
                        done
                          ? "border-sacred-green/45 bg-sacred-green-bg text-sacred-green"
                          : "border-gold/25 bg-cream/60 text-ink-muted"
                      }`}
                    >
                      <p className="text-[10px] font-semibold tracking-[0.14em] uppercase">
                        Step {i + 1}
                      </p>
                      <p className="mt-1 font-display text-lg font-semibold">
                        {step.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            <dl className="grid gap-4 border-t border-gold/25 pt-5 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-ink-muted uppercase">Ceremony</dt>
                <dd className="mt-1 font-display text-xl font-semibold text-brown">
                  {trace.pooja?.title || "Vedic Pooja"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted uppercase">Scheduled Date</dt>
                <dd className="mt-1 font-medium text-brown">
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
                <dt className="text-xs text-ink-muted uppercase">Devotee</dt>
                <dd className="mt-1 text-brown">{trace.customerName || "—"}</dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted uppercase">Location</dt>
                <dd className="mt-1 text-brown">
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
