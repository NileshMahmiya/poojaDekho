"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Lock, ShieldCheck, ArrowRight, AlertCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { SacredEmblem } from "@/components/ui/BrandMark";
import { paymentService } from "@/services/payment.service";
import { useToast } from "@/hooks/useToast";
import { extractErrorMessage, getMediaUrl } from "@/lib/media";

const loadRazorpayScript = () =>
  new Promise((resolve) => {
    if (typeof window === "undefined") return resolve(false);
    if (window.Razorpay) return resolve(true);

    const existing = document.getElementById("razorpay-checkout-js");
    if (existing) {
      existing.addEventListener("load", () => resolve(true));
      existing.addEventListener("error", () => resolve(false));
      return;
    }

    const script = document.createElement("script");
    script.id = "razorpay-checkout-js";
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

const STATUS_BADGES = {
  paid: "bg-sacred-green-bg text-sacred-green border-sacred-green/30",
  failed: "bg-kumkum-bg text-kumkum border-kumkum/30",
  not_required: "bg-sandstone text-charcoal border-gold/40",
  pending: "bg-saffron-soft text-saffron border-saffron/30",
};

const STATUS_LABELS = {
  paid: "Paid",
  failed: "Payment failed",
  not_required: "On consultation",
  pending: "Payment pending",
};

export function CheckoutClient() {
  const searchParams = useSearchParams();
  const toast = useToast();
  const bookingId = (searchParams.get("bookingId") || "").trim();

  const [checkout, setCheckout] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState("");
  const [infoMsg, setInfoMsg] = useState("");

  const fetchSummary = useCallback(async () => {
    if (!bookingId) {
      setError("No booking ID was provided. Select a pooja to start a booking.");
      setLoading(false);
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await paymentService.getCheckoutSummary(bookingId);
      setCheckout(res?.checkout || null);
    } catch (err) {
      setError(
        extractErrorMessage(err, "Could not load checkout details for this booking.")
      );
      setCheckout(null);
    } finally {
      setLoading(false);
    }
  }, [bookingId]);

  useEffect(() => {
    fetchSummary();
  }, [fetchSummary]);

  const handlePayNow = async () => {
    if (!checkout?.bookingID) return;
    setError("");
    setInfoMsg("");
    setPaying(true);

    try {
      const scriptReady = await loadRazorpayScript();
      if (!scriptReady) {
        throw new Error(
          "Could not load the Razorpay checkout script. Check your internet connection and try again."
        );
      }

      const orderRes = await paymentService.createOrder(checkout.bookingID);

      if (orderRes?.paymentRequired === false) {
        await fetchSummary();
        toast.info("No online payment is required for this booking.");
        return;
      }

      const keyId =
        orderRes?.keyId || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "";
      if (!keyId || !orderRes?.order?.id) {
        throw new Error(
          "Razorpay order could not be initialized. Check your environment keys."
        );
      }

      const options = {
        key: keyId,
        amount: orderRes.order.amount,
        currency: orderRes.order.currency || "INR",
        name: "PoojaDekho",
        description: orderRes.booking?.poojaTitle || "Pooja booking payment",
        order_id: orderRes.order.id,
        prefill: {
          name: orderRes.booking?.customerName || "",
          email: orderRes.booking?.customerEmail || "",
          contact: orderRes.booking?.customerMobile || "",
        },
        notes: {
          bookingID: checkout.bookingID,
        },
        theme: {
          color: "#E85D24",
        },
        modal: {
          ondismiss: () => {
            setPaying(false);
            setInfoMsg(
              "Payment window was closed. Your booking is saved and you can pay anytime from this page."
            );
          },
        },
        handler: async (response) => {
          try {
            const verifyRes = await paymentService.verifyPayment({
              bookingId: checkout.bookingID,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            setCheckout((prev) => ({
              ...prev,
              paymentStatus: verifyRes?.booking?.paymentStatus || "paid",
              status: verifyRes?.booking?.status || "processing",
              razorpayPaymentId:
                verifyRes?.booking?.razorpayPaymentId ||
                response.razorpay_payment_id,
              paidAt: verifyRes?.booking?.paidAt || new Date().toISOString(),
            }));
            toast.success("Payment verified. Your booking is confirmed.");
          } catch (verifyErr) {
            const msg = extractErrorMessage(
              verifyErr,
              "Payment verification failed. Contact support with your booking ID."
            );
            setError(msg);
            toast.error(msg);
          } finally {
            setPaying(false);
          }
        },
      };

      const razorpayInstance = new window.Razorpay(options);
      razorpayInstance.on("payment.failed", async (failEvent) => {
        try {
          await paymentService.markFailed(checkout.bookingID);
        } catch {
          // Non-fatal
        }
        setCheckout((prev) =>
          prev ? { ...prev, paymentStatus: "failed" } : prev
        );
        const desc =
          failEvent?.error?.description ||
          "Payment failed. You can retry with another payment method.";
        setError(desc);
        toast.error(desc);
        setPaying(false);
      });
      razorpayInstance.open();
    } catch (err) {
      const msg = extractErrorMessage(
        err,
        "Unable to start Razorpay payment. Please try again."
      );
      setError(msg);
      toast.error(msg);
      setPaying(false);
    }
  };

  if (loading) {
    return (
      <section className="bg-cream py-12">
        <Container className="max-w-5xl">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="h-72 animate-pulse rounded-[24px] bg-sandstone lg:col-span-7" />
            <div className="h-72 animate-pulse rounded-[24px] bg-sandstone lg:col-span-5" />
          </div>
        </Container>
      </section>
    );
  }

  if (!checkout) {
    return (
      <section className="bg-cream py-14">
        <Container className="max-w-lg">
          <div className="space-y-5 rounded-[24px] border border-gold/28 bg-ivory p-8 text-center shadow-[var(--shadow-card)]">
            <AlertBanner type="error" message={error || "Booking not found."} />
            <Link
              href="/book-pooja"
              className="sacred-focus group inline-flex h-11 items-center gap-2 rounded-full bg-saffron px-7 text-sm font-semibold text-white shadow-[var(--shadow-pill)] transition-colors hover:bg-saffron-deep"
            >
              <span>Browse poojas</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Container>
      </section>
    );
  }

  const isPaid = checkout.paymentStatus === "paid";
  const isNoPayment =
    checkout.paymentStatus === "not_required" || Number(checkout.amount) <= 0;
  const thumb = getMediaUrl(checkout.pooja?.poojaThumbnail);
  const formattedDate = checkout.poojaDate
    ? new Date(checkout.poojaDate).toLocaleDateString("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Not available";

  return (
    <section className="bg-cream py-10 sm:py-14">
      <Container className="max-w-5xl">
        <div className="grid items-start gap-6 lg:grid-cols-12">
          {/* Left: Order & Ceremony Summary */}
          <div className="space-y-5 lg:col-span-7">
            <div className="overflow-hidden rounded-[24px] border border-gold/28 bg-ivory shadow-[var(--shadow-card)]">
              <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center">
                <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-[16px] bg-sandstone sm:w-40">
                  {thumb ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={thumb}
                      alt={checkout.pooja?.title || "Pooja"}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-gold">
                      <SacredEmblem className="h-9 w-9 opacity-60" />
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <span className="tabular-nums inline-flex rounded-full bg-sandstone px-3 py-0.5 font-mono text-xs font-semibold text-charcoal">
                    {checkout.bookingID}
                  </span>
                  <h2 className="mt-2 font-display text-3xl font-semibold text-charcoal">
                    {checkout.pooja?.title || "Vedic pooja"}
                  </h2>
                  <p className="mt-1 text-sm text-ink-muted">
                    {formattedDate}
                  </p>
                </div>
              </div>

              <dl className="grid gap-4 border-t border-gold/20 bg-sandstone/50 px-6 py-5 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-medium text-ink-muted">Devotee</dt>
                  <dd className="mt-1 font-semibold text-charcoal">
                    {checkout.customerName || "Not available"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-ink-muted">Location</dt>
                  <dd className="mt-1 font-semibold text-charcoal">
                    {[checkout.city, checkout.state].filter(Boolean).join(", ") ||
                      "Not available"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-ink-muted">
                    Booking status
                  </dt>
                  <dd className="mt-1 font-semibold capitalize text-charcoal">
                    {checkout.status}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-ink-muted">
                    Payment status
                  </dt>
                  <dd className="mt-1">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                        STATUS_BADGES[checkout.paymentStatus] ||
                        STATUS_BADGES.pending
                      }`}
                    >
                      {STATUS_LABELS[checkout.paymentStatus] ||
                        checkout.paymentStatus}
                    </span>
                  </dd>
                </div>
              </dl>
            </div>

            {isPaid && (
              <div className="rounded-[24px] border border-forest/25 bg-sacred-green-bg p-6 shadow-[var(--shadow-card)] sm:p-7">
                <div className="flex items-start gap-3.5">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-forest"
                    strokeWidth={2}
                  />
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-forest">
                      Payment received and booking confirmed
                    </h3>
                    <p className="mt-1 text-sm text-charcoal">
                      A confirmation email with your booking ID has been sent to
                      the email address on this booking.
                    </p>
                    {checkout.razorpayPaymentId && (
                      <p className="tabular-nums mt-2 font-mono text-xs text-ink-muted">
                        Payment ID: {checkout.razorpayPaymentId}
                      </p>
                    )}
                    <div className="mt-5 flex flex-wrap gap-3">
                      <Link
                        href={`/track-booking?bookingId=${encodeURIComponent(
                          checkout.bookingID
                        )}`}
                        className="sacred-focus inline-flex h-10 items-center gap-2 rounded-full bg-forest px-5 text-xs font-semibold text-white hover:bg-forest-deep"
                      >
                        <span>Track booking status</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href="/book-pooja"
                        className="sacred-focus inline-flex h-10 items-center rounded-full border border-gold/50 bg-ivory px-5 text-xs font-semibold text-charcoal hover:border-saffron"
                      >
                        Book another pooja
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right: Payment Box */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="space-y-5 rounded-[24px] border border-gold/28 bg-ivory p-6 shadow-[var(--shadow-card)] sm:p-7">
              <div className="border-b border-gold/25 pb-4">
                <h2 className="font-display text-2xl font-semibold text-charcoal">
                  Payment summary
                </h2>
              </div>

              <AlertBanner type="error" message={error} />
              <AlertBanner type="info" message={infoMsg} />

              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-ink-muted">Ceremony amount</span>
                  <span className="tabular-nums font-semibold text-charcoal">
                    {isNoPayment ? "On consultation" : `₹${checkout.amount}`}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-ink-muted">Currency</span>
                  <span className="font-medium text-charcoal">
                    {checkout.currency || "INR"}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-gold/25 pt-3.5 text-base">
                  <span className="font-semibold text-charcoal">Total payable</span>
                  <span className="tabular-nums font-sans text-xl font-bold text-saffron">
                    {isNoPayment ? "₹0" : `₹${checkout.amount}`}
                  </span>
                </div>
              </div>

              {isPaid ? (
                <div className="flex items-center justify-center gap-2 rounded-full bg-sacred-green-bg px-4 py-3 text-sm font-semibold text-forest">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Paid securely via Razorpay</span>
                </div>
              ) : isNoPayment ? (
                <Link
                  href={`/track-booking?bookingId=${encodeURIComponent(
                    checkout.bookingID
                  )}`}
                  className="sacred-focus flex h-12 w-full items-center justify-center gap-2 rounded-full bg-forest px-6 text-sm font-semibold text-white hover:bg-forest-deep"
                >
                  <span>Track booking status</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <>
                  {!checkout.paymentConfigured && (
                    <div className="flex items-start gap-2.5 rounded-2xl border border-gold/40 bg-sandstone/75 px-4 py-3 text-xs leading-relaxed text-charcoal">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                      <span>
                        Razorpay keys are not set yet. Paste{" "}
                        <code className="font-mono font-semibold">
                          RAZORPAY_KEY_ID
                        </code>{" "}
                        and{" "}
                        <code className="font-mono font-semibold">
                          RAZORPAY_KEY_SECRET
                        </code>{" "}
                        in <code className="font-mono">apps/api/.env</code> and
                        restart the API server to enable live checkout.
                      </span>
                    </div>
                  )}

                  <Button
                    type="button"
                    size="lg"
                    fullWidth
                    loading={paying}
                    onClick={handlePayNow}
                  >
                    <Lock className="h-4 w-4" />
                    <span>
                      {paying
                        ? "Opening Razorpay..."
                        : `Pay ₹${checkout.amount} with Razorpay`}
                    </span>
                  </Button>
                </>
              )}

              <div className="flex items-center justify-center gap-2 border-t border-gold/20 pt-4 text-xs text-ink-muted">
                <ShieldCheck className="h-4 w-4 text-forest" strokeWidth={1.8} />
                <span>UPI, cards, netbanking, and wallets supported</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
