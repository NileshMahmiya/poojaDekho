import BookedPooja from "../models/booked.pooja.model.js";
import PoojaDetails from "../models/pooja.model.js";
import bookingSuccessEmail from "../services/bookingSuccessEmail.js";
import sendMail from "../utils/send.main.js";
import asyncHandler from "../utils/asyncHandler.js";
import { cleanString, sendError, sendSuccess } from "../utils/apiResponse.js";
import {
  getRazorpayClient,
  getRazorpayConfig,
  parsePoojaAmountRupees,
  verifyRazorpaySignature,
  verifyWebhookSignature,
} from "../utils/razorpay.js";

const maskName = (name = "") => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  return parts
    .map((p) =>
      p.length <= 2 ? `${p[0]}*` : `${p[0]}${"*".repeat(Math.min(p.length - 1, 4))}`
    )
    .join(" ");
};

const sendConfirmedEmailSafely = async (booking, poojaTitle) => {
  if (!booking?.email) return;
  try {
    await sendMail({
      to: booking.email,
      subject: `Pooja Booking Confirmed - ${poojaTitle} (${booking.bookingID})`,
      html: bookingSuccessEmail({
        bookingID: booking.bookingID,
        pooja: poojaTitle,
        poojaDate: booking.poojaDate,
        fullName: booking.fullName,
        mobile: booking.mobile,
        email: booking.email,
        address: booking.address,
        amount: booking.amount,
        paymentStatus: booking.paymentStatus,
        razorpayPaymentId: booking.razorpayPaymentId,
      }),
    });
  } catch (mailError) {
    console.error("Booking confirmation email failed:", mailError.message);
  }
};

/**
 * GET /api/v1/payment/checkout-summary?bookingId=PD-XXXXXXXX
 * Non-PII summary so /checkout can render safely even after a page refresh.
 */
export const getCheckoutSummary = asyncHandler(async (req, res) => {
  const bookingId = cleanString(req.query.bookingId);
  if (!bookingId) {
    return sendError(res, 400, "Booking ID is required");
  }

  const booking = await BookedPooja.findOne({ bookingID: bookingId }).populate(
    "pooja",
    "title price poojaThumbnail poojaCategory"
  );
  if (!booking) {
    return sendError(res, 404, "Booking not found");
  }

  const computedAmount =
    booking.amount > 0
      ? booking.amount
      : parsePoojaAmountRupees(booking.pooja?.price);
  const { keyId } = getRazorpayConfig();

  return sendSuccess(res, 200, "Checkout summary fetched", {
    checkout: {
      bookingID: booking.bookingID,
      status: booking.status,
      paymentStatus: booking.paymentStatus,
      amount: computedAmount,
      currency: booking.currency || "INR",
      poojaDate: booking.poojaDate,
      customerName: maskName(booking.fullName),
      city: booking.address?.city || null,
      state: booking.address?.state || null,
      razorpayOrderId: booking.razorpayOrderId || null,
      razorpayPaymentId: booking.razorpayPaymentId || null,
      paidAt: booking.paidAt || null,
      keyId: keyId || null,
      paymentConfigured: Boolean(keyId && getRazorpayConfig().keySecret),
      pooja: booking.pooja,
    },
  });
});

/**
 * POST /api/v1/payment/create-order
 * Creates a Razorpay order for an existing booking using the server-side pooja price.
 * Never trusts an amount supplied by the client.
 */
export const createRazorpayOrder = asyncHandler(async (req, res) => {
  const bookingId = cleanString(req.body?.bookingId);
  if (!bookingId) {
    return sendError(res, 400, "Booking ID is required");
  }

  const razorpay = getRazorpayClient();
  if (!razorpay) {
    return sendError(
      res,
      503,
      "Razorpay is not configured yet. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in apps/api/.env."
    );
  }

  const booking = await BookedPooja.findOne({ bookingID: bookingId });
  if (!booking) {
    return sendError(res, 404, "Booking not found");
  }

  if (booking.paymentStatus === "paid") {
    return sendError(res, 409, "This booking is already paid");
  }

  if (booking.status === "cancelled") {
    return sendError(res, 409, "Cannot pay for a cancelled booking");
  }

  const pooja = await PoojaDetails.findById(booking.pooja);
  if (!pooja) {
    return sendError(res, 404, "Associated pooja not found");
  }

  const amountRupees = parsePoojaAmountRupees(pooja.price);
  if (amountRupees <= 0) {
    booking.amount = 0;
    booking.paymentStatus = "not_required";
    await booking.save();
    return sendSuccess(res, 200, "No online payment required for this booking", {
      paymentRequired: false,
      booking: {
        bookingID: booking.bookingID,
        amount: 0,
        paymentStatus: "not_required",
      },
    });
  }

  const amountPaise = Math.round(amountRupees * 100);
  const { keyId } = getRazorpayConfig();

  const order = await razorpay.orders.create({
    amount: amountPaise,
    currency: "INR",
    receipt: booking.bookingID,
    notes: {
      bookingID: booking.bookingID,
      poojaId: String(pooja._id),
      poojaTitle: pooja.title.slice(0, 60),
    },
  });

  booking.amount = amountRupees;
  booking.currency = order.currency || "INR";
  booking.razorpayOrderId = order.id;
  booking.paymentStatus = "pending";
  await booking.save();

  return sendSuccess(res, 201, "Razorpay order created", {
    paymentRequired: true,
    keyId,
    order: {
      id: order.id,
      amount: order.amount,
      currency: order.currency,
      receipt: order.receipt,
    },
    booking: {
      bookingID: booking.bookingID,
      amount: amountRupees,
      poojaTitle: pooja.title,
      customerName: booking.fullName,
      customerEmail: booking.email || "",
      customerMobile: booking.mobile || "",
    },
  });
});

/**
 * POST /api/v1/payment/verify
 * Verifies the Razorpay payment signature using constant-time HMAC-SHA256.
 * Marks the booking paid idempotently and sends the confirmation email.
 */
export const verifyRazorpayPayment = asyncHandler(async (req, res) => {
  const bookingId = cleanString(req.body?.bookingId);
  const razorpayOrderId = cleanString(req.body?.razorpay_order_id);
  const razorpayPaymentId = cleanString(req.body?.razorpay_payment_id);
  const razorpaySignature = cleanString(req.body?.razorpay_signature);

  if (!bookingId || !razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
    return sendError(
      res,
      400,
      "bookingId, razorpay_order_id, razorpay_payment_id, and razorpay_signature are required"
    );
  }

  const booking = await BookedPooja.findOne({ bookingID: bookingId }).populate(
    "pooja",
    "title price"
  );
  if (!booking) {
    return sendError(res, 404, "Booking not found");
  }

  if (booking.paymentStatus === "paid") {
    return sendSuccess(res, 200, "Payment already verified", {
      booking: {
        bookingID: booking.bookingID,
        status: booking.status,
        paymentStatus: booking.paymentStatus,
        amount: booking.amount,
        razorpayPaymentId: booking.razorpayPaymentId,
        paidAt: booking.paidAt,
      },
    });
  }

  if (!booking.razorpayOrderId || booking.razorpayOrderId !== razorpayOrderId) {
    return sendError(res, 400, "Razorpay order ID does not match this booking");
  }

  const isValid = verifyRazorpaySignature({
    orderId: razorpayOrderId,
    paymentId: razorpayPaymentId,
    signature: razorpaySignature,
  });

  if (!isValid) {
    booking.paymentStatus = "failed";
    await booking.save();
    return sendError(res, 400, "Invalid payment signature");
  }

  booking.paymentStatus = "paid";
  booking.status = booking.status === "pending" ? "processing" : booking.status;
  booking.razorpayPaymentId = razorpayPaymentId;
  booking.razorpaySignature = razorpaySignature;
  booking.paidAt = new Date();
  await booking.save();

  await sendConfirmedEmailSafely(booking, booking.pooja?.title || "Vedic Pooja");

  return sendSuccess(res, 200, "Payment verified successfully", {
    booking: {
      bookingID: booking.bookingID,
      status: booking.status,
      paymentStatus: booking.paymentStatus,
      amount: booking.amount,
      razorpayOrderId: booking.razorpayOrderId,
      razorpayPaymentId: booking.razorpayPaymentId,
      paidAt: booking.paidAt,
    },
  });
});

/**
 * POST /api/v1/payment/mark-failed
 * Records a cancelled or failed checkout attempt without altering paid bookings.
 */
export const markPaymentFailed = asyncHandler(async (req, res) => {
  const bookingId = cleanString(req.body?.bookingId);
  if (!bookingId) {
    return sendError(res, 400, "Booking ID is required");
  }

  const booking = await BookedPooja.findOne({ bookingID: bookingId });
  if (!booking) {
    return sendError(res, 404, "Booking not found");
  }

  if (booking.paymentStatus === "paid") {
    return sendSuccess(res, 200, "Booking is already paid", {
      paymentStatus: "paid",
    });
  }

  booking.paymentStatus = "failed";
  await booking.save();

  return sendSuccess(res, 200, "Payment failure recorded", {
    bookingID: booking.bookingID,
    paymentStatus: booking.paymentStatus,
  });
});

/**
 * POST /api/v1/payment/webhook
 * Optional Razorpay server-to-server webhook (requires RAZORPAY_WEBHOOK_SECRET).
 */
export const handleRazorpayWebhook = asyncHandler(async (req, res) => {
  const signature = req.get("x-razorpay-signature") || "";
  const rawBody = req.rawBody || "";

  if (!verifyWebhookSignature({ rawBody, signature })) {
    return sendError(res, 400, "Invalid webhook signature");
  }

  const event = req.body?.event;
  const paymentEntity = req.body?.payload?.payment?.entity;
  const orderId = paymentEntity?.order_id;
  const paymentId = paymentEntity?.id;

  if (!orderId) {
    return sendSuccess(res, 200, "Webhook ignored");
  }

  const booking = await BookedPooja.findOne({ razorpayOrderId: orderId }).populate(
    "pooja",
    "title"
  );
  if (!booking) {
    return sendSuccess(res, 200, "No matching booking found");
  }

  if (event === "payment.captured" && booking.paymentStatus !== "paid") {
    booking.paymentStatus = "paid";
    booking.status = booking.status === "pending" ? "processing" : booking.status;
    booking.razorpayPaymentId = paymentId || booking.razorpayPaymentId;
    booking.paidAt = new Date();
    await booking.save();
    await sendConfirmedEmailSafely(booking, booking.pooja?.title || "Vedic Pooja");
  } else if (event === "payment.failed" && booking.paymentStatus !== "paid") {
    booking.paymentStatus = "failed";
    await booking.save();
  }

  return sendSuccess(res, 200, "Webhook processed");
});
