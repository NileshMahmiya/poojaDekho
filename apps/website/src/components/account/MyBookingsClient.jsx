"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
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
            <div key={i} className="glass-panel h-28 animate-pulse" />
          ))}
        </div>
      </Container>
    );
  }

  if (!isAuthenticated) {
    return (
      <Container className="py-20 text-center">
        <div className="glass-panel mx-auto max-w-md p-9">
          <h2 className="font-display text-2xl font-semibold text-chalk">
            Sign in to view your bookings
          </h2>
          <p className="mt-2 text-sm text-mist">
            Booked as a guest? Track your ceremony anytime with your Booking ID.
          </p>
          <div className="mt-6 flex flex-col gap-2.5">
            <Link
              href="/login"
              className="solar-btn flex min-h-[44px] items-center justify-center rounded-xl px-5 text-sm font-semibold"
            >
              Sign In
            </Link>
            <Link
              href="/track-booking"
              className="flex min-h-[44px] items-center justify-center rounded-xl border border-white/15 bg-white/5 px-5 text-sm font-semibold text-chalk hover:bg-white/10"
            >
              Track by Booking ID
            </Link>
          </div>
        </div>
      </Container>
    );
  }

  return (
    <section className="bg-void py-14 sm:py-18">
      <Container className="max-w-4xl space-y-5">
        <AlertBanner type="error" message={error} />

        {bookings.length === 0 ? (
          <div className="glass-panel p-12 text-center">
            <h2 className="font-display text-2xl font-semibold text-chalk">
              No bookings yet
            </h2>
            <p className="mt-2 text-sm text-mist">
              Browse our Vedic offerings to reserve your first ceremony.
            </p>
            <Link
              href="/book-pooja"
              className="solar-btn mt-6 inline-flex min-h-[44px] items-center rounded-xl px-6 text-sm font-semibold"
            >
              Book a Pooja
            </Link>
          </div>
        ) : (
          bookings.map((b) => (
            <SpotlightCard as="article" key={b._id} className="p-6 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="tabular-nums font-mono text-xs font-semibold text-gold-light">
                    {b.bookingID}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-semibold text-chalk">
                    {b.pooja?.title || "Vedic Pooja"}
                  </h2>
                  <p className="tabular-nums mt-1 text-sm text-mist">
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
                    className={`rounded-full px-3.5 py-1 text-xs font-semibold capitalize ${
                      b.status === "cancelled"
                        ? "border border-kumkum/35 bg-kumkum-bg text-kumkum"
                        : b.status === "completed"
                        ? "border border-sacred-green/35 bg-sacred-green-bg text-sacred-green"
                        : "border border-saffron/35 bg-saffron/15 text-saffron"
                    }`}
                  >
                    {b.status}
                  </span>
                  <Link
                    href={`/track-booking?bookingId=${encodeURIComponent(b.bookingID || "")}`}
                    className="text-xs font-semibold text-cyan hover:underline"
                  >
                    View timeline
                  </Link>
                </div>
              </div>
            </SpotlightCard>
          ))
        )}
      </Container>
    </section>
  );
}
