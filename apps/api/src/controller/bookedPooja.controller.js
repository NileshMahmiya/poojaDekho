import crypto from "crypto";
import mongoose from "mongoose";
import BookedPooja from "../models/booked.pooja.model.js";
import PoojaDetails from "../models/pooja.model.js";
import bookingSuccessEmail from "../services/bookingSuccessEmail.js";
import sendMail from "../utils/send.main.js";

const generateBookingId = () =>
  `PD-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;

export const bookPooja = async (req, res) => {
  try {
    const { pooja, poojaDate, fullName, mobile, email, address } = req.body;
    const userId = req.user?._id || null;

    if (!pooja || !poojaDate || !fullName || !mobile || !address) {
      return res.status(400).json({
        message: "Pooja, Pooja date, full name, mobile and address are required",
        status: false,
      });
    }

    if (!mongoose.Types.ObjectId.isValid(pooja)) {
      return res.status(400).json({
        message: "Invalid pooja ID",
        status: false,
      });
    }

    const selectedPooja = await PoojaDetails.findById(pooja);
    if (!selectedPooja) {
      return res.status(404).json({
        message: "Pooja not found",
        status: false,
      });
    }

    const normalizedEmail = email?.trim().toLowerCase();
    const bookingId = generateBookingId();

    const booking = await BookedPooja.create({
      user: userId,
      pooja,
      poojaDate: new Date(poojaDate),
      fullName: fullName.trim(),
      mobile: mobile.trim(),
      email: normalizedEmail,
      address,
      status: "pending",
      bookingID: bookingId,
    });

    if (normalizedEmail) {
      try {
        await sendMail({
          to: normalizedEmail,
          subject: `Pooja Booking Confirmed - ${selectedPooja.title} (${bookingId})`,
          html: bookingSuccessEmail({
            pooja: selectedPooja.title,
            poojaDate: new Date(poojaDate),
            fullName: fullName.trim(),
            mobile: mobile.trim(),
            email: normalizedEmail,
            address,
          }),
        });
      } catch (mailError) {
        console.error("Booking email sending failed:", mailError.message);
      }
    }

    return res.status(201).json({
      message: "Pooja booked successfully",
      status: true,
      booking,
    });
  } catch (err) {
    console.error("BookPooja Error:", err);
    return res.status(500).json({
      message: "Something went wrong while booking Pooja",
      status: false,
    });
  }
};

export const fetchAllBookedPooja = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search = "",
      status = "",
      pooja = "",
    } = req.query;

    const pageNumber = Math.max(parseInt(page, 10) || 1, 1);
    const limitNumber = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 100);
    const skip = (pageNumber - 1) * limitNumber;

    const filter = {};

    if (search.trim()) {
      filter.$or = [
        { bookingID: { $regex: search.trim(), $options: "i" } },
        { fullName: { $regex: search.trim(), $options: "i" } },
        { mobile: { $regex: search.trim(), $options: "i" } },
        { email: { $regex: search.trim(), $options: "i" } },
      ];
    }

    if (status.trim()) {
      filter.status = status.trim().toLowerCase();
    }

    if (pooja.trim()) {
      if (!mongoose.Types.ObjectId.isValid(pooja.trim())) {
        return res.status(400).json({
          success: false,
          message: "Invalid pooja ID filter",
        });
      }
      filter.pooja = pooja.trim();
    }

    const totalBookings = await BookedPooja.countDocuments(filter);

    const bookings = await BookedPooja.find(filter)
      .populate("user", "fullName email")
      .populate("pooja")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNumber);

    const totalPages = Math.ceil(totalBookings / limitNumber);

    return res.status(200).json({
      success: true,
      message: "Booked pooja fetched successfully",
      data: {
        bookings,
        pagination: {
          totalBookings,
          totalPages,
          currentPage: pageNumber,
          limit: limitNumber,
          hasNextPage: pageNumber < totalPages,
          hasPreviousPage: pageNumber > 1,
        },
      },
    });
  } catch (error) {
    console.error("Fetch all booked pooja error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch booked pooja",
    });
  }
};

export const updateBookedPoojaStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID",
      });
    }

    const allowedStatuses = ["pending", "processing", "completed", "cancelled"];
    if (!status || !allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status",
        allowedStatuses,
      });
    }

    const booking = await BookedPooja.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    )
      .populate("user", "fullName email")
      .populate("pooja", "title price poojaThumbnail");

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booked pooja not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Booking status updated successfully",
      data: booking,
    });
  } catch (error) {
    console.error("Update booked pooja status error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to update booking status",
    });
  }
};
