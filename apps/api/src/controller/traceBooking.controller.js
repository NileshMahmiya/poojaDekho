import BookedPooja from "../models/booked.pooja.model.js";

const maskName = (name = "") => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  return parts
    .map((p) => (p.length <= 2 ? `${p[0]}*` : `${p[0]}${"*".repeat(Math.min(p.length - 1, 4))}`))
    .join(" ");
};

export const traceBooking = async (req, res) => {
  try {
    const bookingId = req.query.bookingId?.trim();

    if (!bookingId) {
      return res.status(400).json({
        status: false,
        success: false,
        message: "Booking ID is required",
      });
    }

    const booking = await BookedPooja.findOne({ bookingID: bookingId }).populate(
      "pooja",
      "title poojaThumbnail price"
    );

    if (!booking) {
      return res.status(404).json({
        status: false,
        success: false,
        message: "Booking not found",
      });
    }

    // Redact sensitive PII (phone, email, full street address) on public lookup
    const safeTrace = {
      bookingID: booking.bookingID,
      status: booking.status,
      poojaDate: booking.poojaDate,
      createdAt: booking.createdAt,
      updatedAt: booking.updatedAt,
      customerName: maskName(booking.fullName),
      city: booking.address?.city || null,
      state: booking.address?.state || null,
      pooja: booking.pooja,
    };

    return res.status(200).json({
      status: true,
      success: true,
      message: "Booking fetched successfully",
      trace: safeTrace,
    });
  } catch (err) {
    console.error("Trace Booking Error:", err);
    return res.status(500).json({
      status: false,
      success: false,
      message: "Something went wrong in trace booking API",
    });
  }
};
