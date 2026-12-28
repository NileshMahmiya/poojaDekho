import BookedPooja from "../models/booked.pooja.model.js";

export const traceBooking = async (req, res) => {
  try {
    const bookingId = req.query.bookingId?.trim();

    if (!bookingId) {
      return res.status(400).json({
        status: false,
        message: "Booking ID is required",
      });
    }

    const booking = await BookedPooja.findOne({
      bookingID: bookingId,
    }).populate("pooja");

    if (!booking) {
      return res.status(404).json({
        status: false,
        message: "Booking not found",
      });
    }

    return res.status(200).json({
      status: true,
      message: "Booking fetched successfully",
      trace: booking,
    });

  } catch (err) {
    console.error("Trace Booking Error:", err);

    return res.status(500).json({
      status: false,
      message: "Something went wrong in trace booking API",
    });
  }
};