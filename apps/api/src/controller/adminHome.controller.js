import Book from "../models/book.model.js";
import BookedPooja from "../models/booked.pooja.model.js";
import User from "../models/User.model.js";
import PoojaDetails from "../models/pooja.model.js";
import ContactUs from "../models/ContactUs.model.js";

export const adminHomeData = async (req, res) => {
  try {
    const [
      totalBook,
      totalBookings,
      totalUser,
      totalPooja,
      totalContacts,
      pendingBooking,
      processingBooking,
      completedBooking,
      cancelledBooking,
      pendingContact,
      contactedContact,
      completedContact,
    ] = await Promise.all([
      Book.countDocuments(),
      BookedPooja.countDocuments(),
      User.countDocuments(),
      PoojaDetails.countDocuments(),
      ContactUs.countDocuments(),
      BookedPooja.countDocuments({ status: "pending" }),
      BookedPooja.countDocuments({ status: "processing" }),
      BookedPooja.countDocuments({ status: "completed" }),
      BookedPooja.countDocuments({ status: "cancelled" }),
      ContactUs.countDocuments({ status: "pending" }),
      ContactUs.countDocuments({ status: "contacted" }),
      ContactUs.countDocuments({ status: "completed" }),
    ]);

    return res.status(200).json({
      status: true,
      message: "Admin dashboard data fetched successfully",
      totalBook,
      totalBookings,
      totalUser,
      totalPooja,
      totalContacts,
      pendingBooking,
      processingBooking,
      completedBooking,
      cancelledBooking,
      pendingContact,
      contactedContact,
      completedContact,
    });
  } catch (err) {
    console.error("Admin Dashboard Error:", err);

    return res.status(500).json({
      status: false,
      message: "Something went wrong in admin dashboard data API",
    });
  }
};
