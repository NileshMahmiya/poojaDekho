"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { bookingService } from "@/services/booking.service";
import { useAuth } from "@/hooks/useAuth";
import { extractErrorMessage } from "@/lib/media";

export function MyBookingsClient() {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (authLoading) return;
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }

    bookingService
      .getMyBookings()
      .then((res) => setBookings(res?.bookings || []))
      .catch((err) => setError(extractErrorMessage(err, "Could not load your bookings.")))
      .finally(() => setLoading(false));
  }, [authLoading, isAuthenticated]);

  if (authLoading || loading) {
    return (
      <Container className="py-16">
        <div className="mx-auto max-w-3xl space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-28 animate-pulse rounded-[6px] bg-parchment" />
          ))}
        </div>
      </Container>
    );
  }

  if (!isAuthenticated) {
    return (
      <Container className="py-20 text-center">
        <div className="editorial-panel mx-auto max-w-md p-9">
          <h2 className="font-display text-2xl font-medium text-brown">
            Sign in to view your bookings
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            If you booked as a guest, check status using your booking ID.
          </p>
          <div className="mt-6 flex flex-col gap-2.5">
            <Link
              href="/login"
              className="flex min-h-[44px] items-center justify-center rounded-[4px] bg-saffron px-5 text-sm font-semibold text-white hover:bg-saffron-deep"
            >
              Sign in
            </Link>
            <Link
              href="/track-booking"
              className="flex min-h-[44px] items-center justify-center rounded-[4px] border border-rule bg-white px-5 text-sm font-semibold text-brown hover:bg-parchment"
            >
              Track by booking ID
            </Link>
          </div>
        </div>
      </Container>
    );
  }

  return (
    <section className="bg-cream py-14 sm:py-18">
      <Container className="max-w-4xl space-y-5">
        <AlertBanner type="error" message={error} />

        {bookings.length === 0 ? (
          <div className="editorial-panel p-12 text-center">
            <h2 className="font-display text-2xl font-medium text-brown">
              No bookings yet
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              Select a pooja to place your first booking.
            </p>
            <Link
              href="/book-pooja"
              className="mt-6 inline-flex min-h-[44px] items-center rounded-[4px] bg-saffron px-6 text-sm font-semibold text-white hover:bg-saffron-deep"
            >
              Book a pooja
            </Link>
          </div>
        ) : (
          bookings.map((b) => (
            <article key={b._id} className="editorial-panel p-6 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="tabular-nums font-mono text-xs font-semibold text-ink-muted">
                    {b.bookingID}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-medium text-brown">
                    {b.pooja?.title || "Vedic pooja"}
                  </h2>
                  <p className="tabular-nums mt-1 text-sm text-ink-muted">
                    {b.poojaDate
                      ? new Date(b.poojaDate).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })
                      : "Not available"}
                    {b.address?.city || b.address?.state
                      ? `, ${[b.address?.city, b.address?.state].filter(Boolean).join(", ")}`
                      : ""}
                  </p>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <span
                    className={`rounded-full px-3.5 py-1 text-xs font-semibold capitalize ${
                      b.status === "cancelled"
                        ? "bg-kumkum-bg text-kumkum"
                        : b.status === "completed"
                        ? "bg-sacred-green-bg text-sacred-green"
                        : "bg-saffron-soft text-saffron"
                    }`}
                  >
                    {b.status}
                  </span>
                  <Link
                    href={`/track-booking?bookingId=${encodeURIComponent(b.bookingID || "")}`}
                    className="text-xs font-semibold text-forest hover:underline"
                  >
                    View status
                  </Link>
                  {b.amount > 0 && b.paymentStatus !== "paid" && (
                    <Link
                      href={`/checkout?bookingId=${encodeURIComponent(b.bookingID || "")}`}
                      className="rounded-[4px] bg-saffron px-3 py-1 text-xs font-semibold text-white hover:bg-saffron-deep"
                    >
                      Pay ₹{b.amount}
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))
        )}
      </Container>
    </section>
  );
}
