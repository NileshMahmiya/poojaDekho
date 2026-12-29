"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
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
      <Container className="py-12">
        <div className="mx-auto max-w-4xl space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-28 animate-pulse rounded-[22px] bg-sandstone" />
          ))}
        </div>
      </Container>
    );
  }

  if (!isAuthenticated) {
    return (
      <Container className="py-16 text-center">
        <div className="mx-auto max-w-md rounded-[24px] border border-gold/28 bg-ivory p-9 shadow-[var(--shadow-card)]">
          <h2 className="font-display text-3xl font-semibold text-charcoal">
            Sign in to view your bookings
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            If you booked as a guest, check status using your booking ID.
          </p>
          <div className="mt-6 flex flex-col gap-2.5">
            <Link
              href="/login"
              className="sacred-focus flex h-11 items-center justify-center rounded-full bg-saffron px-6 text-sm font-semibold text-white shadow-[var(--shadow-pill)] hover:bg-saffron-deep"
            >
              Sign in
            </Link>
            <Link
              href="/track-booking"
              className="sacred-focus flex h-11 items-center justify-center rounded-full border border-gold/45 bg-ivory px-6 text-sm font-semibold text-charcoal hover:bg-sandstone"
            >
              Track by booking ID
            </Link>
          </div>
        </div>
      </Container>
    );
  }

  return (
    <section className="bg-cream py-10 sm:py-14">
      <Container className="max-w-4xl space-y-4">
        <AlertBanner type="error" message={error} />

        {bookings.length === 0 ? (
          <div className="rounded-[24px] border border-gold/28 bg-ivory p-12 text-center shadow-[var(--shadow-card)]">
            <h2 className="font-display text-3xl font-semibold text-charcoal">
              No bookings yet
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              Select a pooja to place your first booking.
            </p>
            <Link
              href="/book-pooja"
              className="sacred-focus group mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-saffron px-6 text-sm font-semibold text-white shadow-[var(--shadow-pill)] hover:bg-saffron-deep"
            >
              <span>Book a pooja</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        ) : (
          bookings.map((b) => {
            const loc = [b.address?.city, b.address?.state]
              .filter(Boolean)
              .join(", ");
            return (
              <article
                key={b._id}
                className="rounded-[22px] border border-gold/28 bg-ivory p-5 shadow-[var(--shadow-card)] transition-transform duration-250 hover:-translate-y-0.5 hover:border-gold sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="tabular-nums rounded-full bg-sandstone px-3 py-0.5 font-mono text-xs font-semibold text-charcoal">
                        {b.bookingID}
                      </span>
                      <span
                        className={`rounded-full px-3 py-0.5 text-xs font-semibold capitalize ${
                          b.status === "cancelled"
                            ? "bg-kumkum-bg text-kumkum"
                            : b.status === "completed"
                            ? "bg-sacred-green-bg text-forest"
                            : "bg-saffron-soft text-saffron"
                        }`}
                      >
                        {b.status}
                      </span>
                    </div>

                    <h2 className="mt-2.5 font-display text-2xl font-semibold text-charcoal">
                      {b.pooja?.title || "Vedic pooja"}
                    </h2>

                    <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-ink-muted">
                      <span className="tabular-nums inline-flex items-center gap-1.5">
                        <CalendarDays className="h-3.5 w-3.5 text-saffron" />
                        {b.poojaDate
                          ? new Date(b.poojaDate).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            })
                          : "Not available"}
                      </span>
                      {loc && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-saffron" />
                          {loc}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 sm:flex-col sm:items-end">
                    <Link
                      href={`/track-booking?bookingId=${encodeURIComponent(
                        b.bookingID || ""
                      )}`}
                      className="sacred-focus inline-flex h-9 items-center rounded-full border border-gold/45 bg-ivory px-4 text-xs font-semibold text-charcoal hover:border-saffron hover:text-saffron"
                    >
                      View status
                    </Link>
                    {b.amount > 0 && b.paymentStatus !== "paid" && (
                      <Link
                        href={`/checkout?bookingId=${encodeURIComponent(
                          b.bookingID || ""
                        )}`}
                        className="sacred-focus inline-flex h-9 items-center rounded-full bg-saffron px-4 text-xs font-semibold text-white shadow-[var(--shadow-pill)] hover:bg-saffron-deep"
                      >
                        Pay ₹{b.amount}
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })
        )}
      </Container>
    </section>
  );
}
