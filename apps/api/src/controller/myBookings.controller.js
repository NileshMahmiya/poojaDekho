import BookedPooja from "../models/booked.pooja.model.js";
import asyncHandler from "../utils/asyncHandler.js";
import { sendError, sendSuccess } from "../utils/apiResponse.js";

export const myBookings = asyncHandler(async (req, res) => {
  const userId = req.user?._id;
  const userEmail = req.user?.email;

  if (!userId) {
    return sendError(res, 401, "Authentication required");
  }

  const query = userEmail
    ? { $or: [{ user: userId }, { email: userEmail }] }
    : { user: userId };

  const bookings = await BookedPooja.find(query)
    .populate("pooja")
    .sort({ createdAt: -1 });

  return sendSuccess(res, 200, "All bookings fetched successfully", {
    bookings,
  });
});
