import BookedPooja from "../models/booked.pooja.model.js";
import User from "../models/User.model.js";
import PoojaDetails from "../models/pooja.model.js";
import PoojaCategory from "../models/poojaCategory.model.js";
import ContactUs from "../models/ContactUs.model.js";
import DailyMantra from "../models/daily.mantra.model.js";
import asyncHandler from "../utils/asyncHandler.js";
import { sendSuccess } from "../utils/apiResponse.js";

export const adminHomeData = asyncHandler(async (_req, res) => {
  const [
    totalBookings,
    totalUser,
    totalAdmins,
    totalPooja,
    totalCategories,
    totalMantras,
    totalContacts,
    pendingBooking,
    processingBooking,
    completedBooking,
    cancelledBooking,
    pendingContact,
    contactedContact,
    completedContact,
  ] = await Promise.all([
    BookedPooja.countDocuments(),
    User.countDocuments({ userType: "user" }),
    User.countDocuments({ userType: "admin" }),
    PoojaDetails.countDocuments(),
    PoojaCategory.countDocuments(),
    DailyMantra.countDocuments(),
    ContactUs.countDocuments(),
    BookedPooja.countDocuments({ status: "pending" }),
    BookedPooja.countDocuments({ status: "processing" }),
    BookedPooja.countDocuments({ status: "completed" }),
    BookedPooja.countDocuments({ status: "cancelled" }),
    ContactUs.countDocuments({ status: "pending" }),
    ContactUs.countDocuments({ status: "contacted" }),
    ContactUs.countDocuments({ status: "completed" }),
  ]);

  return sendSuccess(res, 200, "Admin dashboard data fetched successfully", {
    totalBookings,
    totalUser,
    totalAdmins,
    totalPooja,
    totalCategories,
    totalMantras,
    totalContacts,
    pendingBooking,
    processingBooking,
    completedBooking,
    cancelledBooking,
    pendingContact,
    contactedContact,
    completedContact,
  });
});
