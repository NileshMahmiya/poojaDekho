import BookedPooja from "../models/booked.pooja.model.js";
import PoojaDetails from "../models/pooja.model.js";
import bookingSuccessEmail from "../services/bookingSuccessEmail.js";
import sendMail from "../utils/send.main.js";
import mongoose from "mongoose";

export const bookPooja = async (req, res) => {
  try {
    const {
      pooja,
      poojaDate,
      fullName,
      mobile,
      email,
      address,
    } = req.body;

    const userId = req.user?._id || null;
    console.group(userId)

    if (
      !pooja ||
      !poojaDate ||
      !fullName ||
      !mobile ||
      !address
    ) {
      return res.status(400).json({
        message:
          "Pooja, Pooja date, full name, mobile and address are required",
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

    const bookingId = Math.floor(Math.random()*9999999)

    const booking = await BookedPooja.create({
      user: userId,
      pooja,
      poojaDate: new Date(poojaDate),
      fullName: fullName.trim(),
      mobile: mobile.trim(),
      email: email?.trim().toLowerCase(),
      address,
      status: "pending",
      bookingID:bookingId
    });

    try {
      await sendMail({
        to: email,
        subject: `Pooja Booking Confirmed - ${selectedPooja.name}`,
        html: bookingSuccessEmail({
          pooja: selectedPooja.name,
          poojaDate: new Date(poojaDate),
          fullName: fullName.trim(),
          mobile: mobile.trim(),
          email: email?.trim().toLowerCase(),
          address,
        }),
      });

      console.log("Booking confirmation email sent");
    } catch (mailError) {
      console.log(
        "Email sending failed:",
        mailError.message
      );
    }

    return res.status(201).json({
      message: "Pooja booked successfully",
      status: true,
      booking,
    });

  } catch (err) {
    console.log(err);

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

    const pageNumber = Math.max(parseInt(page), 1);
    const limitNumber = Math.max(parseInt(limit), 1);
    const skip = (pageNumber - 1) * limitNumber;

    const filter = {};

    if (search.trim()) {
      filter.$or = [
        { fullName: { $regex: search.trim(), $options: "i" } },
        { mobile: { $regex: search.trim(), $options: "i" } },
        { email: { $regex: search.trim(), $options: "i" } },
      ];
    }

    if (status.trim()) {
      filter.status = status.trim().toLowerCase();
    }

    if (pooja.trim()) {
      filter.pooja = pooja.trim();
    }

    const totalBookings = await BookedPooja.countDocuments(filter);

    const bookings = await BookedPooja.find(filter)
      .populate("user", "fullName email mobile")
      .populate("pooja", "name")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNumber)
      .populate("pooja");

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
      error: error.message,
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

    const allowedStatuses = [
      "pending",
      "processing",
      "completed",
      "cancelled",
    ];

    if (!status || !allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status",
        allowedStatuses,
      });
    }

    const booking = await BookedPooja.findByIdAndUpdate(
      id,
      {
        status,
      },
      {
        new: true,
        runValidators: true,
      }
    )
      .populate("user", "fullName email mobile")
      .populate("pooja", "name");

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
      error: error.message,
    });
  }
};