import crypto from "crypto";
import BookedPooja from "../models/booked.pooja.model.js";
import PoojaDetails from "../models/pooja.model.js";
import bookingSuccessEmail from "../services/bookingSuccessEmail.js";
import sendMail from "../utils/send.main.js";
import escapeHtml from "../utils/escapeHtml.js";
import asyncHandler from "../utils/asyncHandler.js";
import {
  EMAIL_REGEX,
  buildPaginationMeta,
  cleanString,
  escapeRegex,
  isValidObjectId,
  parsePagination,
  sendError,
  sendSuccess,
} from "../utils/apiResponse.js";

const ALLOWED_STATUSES = ["pending", "processing", "completed", "cancelled"];
const generateBookingId = () =>
  `PD-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;

export const bookPooja = asyncHandler(async (req, res) => {
  const pooja = cleanString(req.body?.pooja);
  const poojaDate = req.body?.poojaDate;
  const fullName = cleanString(req.body?.fullName);
  const mobile = cleanString(req.body?.mobile);
  const normalizedEmail = cleanString(req.body?.email).toLowerCase();
  const address = req.body?.address;

  if (!pooja || !poojaDate || !fullName || !mobile || !address) {
    return sendError(
      res,
      400,
      "Pooja, pooja date, full name, mobile, and address are required"
    );
  }

  if (!isValidObjectId(pooja)) {
    return sendError(res, 400, "Invalid pooja ID");
  }

  if (normalizedEmail && !EMAIL_REGEX.test(normalizedEmail)) {
    return sendError(res, 400, "Please enter a valid email address");
  }

  const parsedDate = new Date(poojaDate);
  if (Number.isNaN(parsedDate.getTime())) {
    return sendError(res, 400, "Invalid pooja date");
  }

  const selectedPooja = await PoojaDetails.findById(pooja);
  if (!selectedPooja) {
    return sendError(res, 404, "Pooja not found");
  }

  const bookingId = generateBookingId();
  const booking = await BookedPooja.create({
    user: req.user?._id || null,
    pooja,
    poojaDate: parsedDate,
    fullName,
    mobile,
    email: normalizedEmail || undefined,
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
          pooja: escapeHtml(selectedPooja.title),
          poojaDate: parsedDate,
          fullName: escapeHtml(fullName),
          mobile: escapeHtml(mobile),
          email: escapeHtml(normalizedEmail),
          address,
        }),
      });
    } catch (mailError) {
      console.error("Booking confirmation email failed:", mailError.message);
    }
  }

  return sendSuccess(res, 201, "Pooja booked successfully", { booking });
});

export const fetchAllBookedPooja = asyncHandler(async (req, res) => {
  const paging = parsePagination(req.query, 10, 100);
  if (paging.error) return sendError(res, 400, paging.error);

  const search = cleanString(req.query.search);
  const status = cleanString(req.query.status).toLowerCase();
  const pooja = cleanString(req.query.pooja);

  const filter = {};
  if (search) {
    const safe = escapeRegex(search);
    filter.$or = [
      { bookingID: { $regex: safe, $options: "i" } },
      { fullName: { $regex: safe, $options: "i" } },
      { mobile: { $regex: safe, $options: "i" } },
      { email: { $regex: safe, $options: "i" } },
    ];
  }

  if (status) {
    if (!ALLOWED_STATUSES.includes(status)) {
      return sendError(res, 400, "Invalid status filter");
    }
    filter.status = status;
  }

  if (pooja) {
    if (!isValidObjectId(pooja)) {
      return sendError(res, 400, "Invalid pooja ID filter");
    }
    filter.pooja = pooja;
  }

  const [totalBookings, bookings] = await Promise.all([
    BookedPooja.countDocuments(filter),
    BookedPooja.find(filter)
      .populate("user", "fullName email userType")
      .populate("pooja")
      .sort({ createdAt: -1 })
      .skip(paging.skip)
      .limit(paging.limit),
  ]);

  return sendSuccess(res, 200, "Booked poojas fetched successfully", {
    data: {
      bookings,
      pagination: buildPaginationMeta({
        page: paging.page,
        limit: paging.limit,
        totalItems: totalBookings,
        totalKey: "totalBookings",
      }),
    },
  });
});

export const updateBookedPoojaStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const status = cleanString(req.body?.status).toLowerCase();

  if (!isValidObjectId(id)) {
    return sendError(res, 400, "Invalid booking ID");
  }

  if (!status || !ALLOWED_STATUSES.includes(status)) {
    return sendError(res, 400, "Invalid booking status", {
      allowedStatuses: ALLOWED_STATUSES,
    });
  }

  const booking = await BookedPooja.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true }
  )
    .populate("user", "fullName email userType")
    .populate("pooja", "title price poojaThumbnail");

  if (!booking) {
    return sendError(res, 404, "Booked pooja not found");
  }

  return sendSuccess(res, 200, "Booking status updated successfully", {
    data: booking,
  });
});
