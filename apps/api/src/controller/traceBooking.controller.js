import BookedPooja from "../models/booked.pooja.model.js";
import asyncHandler from "../utils/asyncHandler.js";
import { cleanString, sendError, sendSuccess } from "../utils/apiResponse.js";

const maskName = (name = "") => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  return parts
    .map((p) =>
      p.length <= 2 ? `${p[0]}*` : `${p[0]}${"*".repeat(Math.min(p.length - 1, 4))}`
    )
    .join(" ");
};

export const traceBooking = asyncHandler(async (req, res) => {
  const bookingId = cleanString(req.query.bookingId);

  if (!bookingId) {
    return sendError(res, 400, "Booking ID is required");
  }

  const booking = await BookedPooja.findOne({ bookingID: bookingId }).populate(
    "pooja",
    "title poojaThumbnail price"
  );

  if (!booking) {
    return sendError(res, 404, "Booking not found");
  }

  const safeTrace = {
    bookingID: booking.bookingID,
    status: booking.status,
    paymentStatus: booking.paymentStatus || "pending",
    amount: booking.amount || 0,
    currency: booking.currency || "INR",
    poojaDate: booking.poojaDate,
    createdAt: booking.createdAt,
    updatedAt: booking.updatedAt,
    customerName: maskName(booking.fullName),
    city: booking.address?.city || null,
    state: booking.address?.state || null,
    pooja: booking.pooja,
  };

  return sendSuccess(res, 200, "Booking fetched successfully", {
    trace: safeTrace,
  });
});
