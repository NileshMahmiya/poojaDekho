"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { SacredEmblem } from "@/components/ui/BrandMark";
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
            <div key={i} className="h-28 animate-pulse rounded-sm bg-parchment" />
          ))}
        </div>
      </Container>
    );
  }

  if (!isAuthenticated) {
    return (
      <Container className="py-20 text-center">
        <div className="sacred-frame mx-auto max-w-md rounded-sm p-9">
          <SacredEmblem className="mx-auto h-10 w-10 text-gold" />
          <h2 className="mt-4 font-display text-2xl font-semibold text-brown">
            Sign in to view your bookings
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            Booked as a guest? You can check your ceremony anytime with your Booking ID.
          </p>
          <div className="mt-6 flex flex-col gap-2.5">
            <Link href="/login" className="rounded-sm bg-saffron px-5 py-2.5 text-xs font-semibold tracking-[0.1em] text-cream uppercase">
              Sign In
            </Link>
            <Link href="/track-booking" className="rounded-sm border border-gold/50 px-5 py-2.5 text-xs font-semibold tracking-[0.1em] text-brown uppercase">
              Track by Booking ID
            </Link>
          </div>
        </div>
      </Container>
    );
  }

  return (
    <section className="py-14 sm:py-18">
      <Container className="max-w-4xl space-y-6">
        <AlertBanner type="error" message={error} />

        {bookings.length === 0 ? (
          <div className="sacred-frame rounded-sm p-12 text-center">
            <SacredEmblem className="mx-auto h-11 w-11 text-gold" />
            <h2 className="mt-4 font-display text-2xl font-semibold text-brown">
              No bookings yet
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              Browse our Vedic offerings to reserve your first ceremony.
            </p>
            <Link
              href="/book-pooja"
              className="mt-6 inline-flex rounded-sm bg-saffron px-6 py-2.5 text-xs font-semibold tracking-[0.1em] text-cream uppercase"
            >
              Book a Pooja
            </Link>
          </div>
        ) : (
          bookings.map((b) => (
            <article key={b._id} className="sacred-frame rounded-sm p-6 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs font-semibold text-sindoor">
                    {b.bookingID}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-semibold text-brown">
                    {b.pooja?.title || "Vedic Pooja"}
                  </h2>
                  <p className="mt-1 text-sm text-ink-muted">
                    {b.poojaDate
                      ? new Date(b.poojaDate).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })
                      : "—"}{" "}
                    &middot; {[b.address?.city, b.address?.state].filter(Boolean).join(", ")}
                  </p>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <span
                    className={`rounded-sm border px-3 py-1 text-[11px] font-semibold tracking-[0.1em] uppercase ${
                      b.status === "cancelled"
                        ? "border-kumkum/40 bg-kumkum-bg text-kumkum"
                        : b.status === "completed"
                        ? "border-sacred-green/40 bg-sacred-green-bg text-sacred-green"
                        : "border-gold/55 bg-parchment text-brown"
                    }`}
                  >
                    {b.status}
                  </span>
                  <Link
                    href={`/track-booking?bookingId=${encodeURIComponent(b.bookingID || "")}`}
                    className="text-xs font-medium text-saffron hover:underline"
                  >
                    View Status Timeline
                  </Link>
                </div>
              </div>
            </article>
          ))
        )}
      </Container>
    </section>
  );
}
