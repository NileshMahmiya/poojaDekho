import ContactUs from "../models/ContactUs.model.js";
import contactUsEmailTemplate from "../services/contactUsEmailTemplate.js";
import contactUsThankYouEmail from "../services/contactUsThankYouEmail.js";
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

const ALLOWED_STATUSES = ["pending", "contacted", "completed"];

export const contactUs = asyncHandler(async (req, res) => {
  const fullName = cleanString(req.body?.fullName);
  const mobile = cleanString(req.body?.mobile);
  const normalizedEmail = cleanString(req.body?.email).toLowerCase();
  const queryType = cleanString(req.body?.queryType);
  const message = cleanString(req.body?.message);

  if (!fullName || !mobile || !normalizedEmail || !queryType || !message) {
    return sendError(
      res,
      400,
      "fullName, mobile, email, queryType, and message are required"
    );
  }

  if (!EMAIL_REGEX.test(normalizedEmail)) {
    return sendError(res, 400, "Please enter a valid email address");
  }

  const enquiry = await ContactUs.create({
    fullName,
    mobile,
    email: normalizedEmail,
    queryType,
    message,
  });

  if (process.env.ADMIN_EMAIL) {
    try {
      await sendMail({
        to: process.env.ADMIN_EMAIL,
        subject: "New PoojaDekho Enquiry Received",
        html: contactUsEmailTemplate(
          escapeHtml(enquiry.fullName),
          escapeHtml(enquiry.mobile),
          escapeHtml(enquiry.email),
          escapeHtml(enquiry.queryType),
          escapeHtml(enquiry.message)
        ),
      });
    } catch (mailError) {
      console.error("Admin enquiry email failed:", mailError.message);
    }
  }

  try {
    await sendMail({
      to: enquiry.email,
      subject: "Thank you for contacting PoojaDekho",
      html: contactUsThankYouEmail(
        escapeHtml(enquiry.fullName),
        escapeHtml(enquiry.email),
        escapeHtml(enquiry.queryType),
        escapeHtml(enquiry.message)
      ),
    });
  } catch (mailError) {
    console.error("Thank-you email failed:", mailError.message);
  }

  return sendSuccess(res, 201, "Enquiry received. Thank you for reaching out!", {
    contact: enquiry,
  });
});

export const fetchAllContactUs = asyncHandler(async (req, res) => {
  const paging = parsePagination(req.query, 10, 100);
  if (paging.error) return sendError(res, 400, paging.error);

  const search = cleanString(req.query.search);
  const status = cleanString(req.query.status).toLowerCase();

  const filter = {};
  if (search) {
    const safe = escapeRegex(search);
    filter.$or = [
      { fullName: { $regex: safe, $options: "i" } },
      { email: { $regex: safe, $options: "i" } },
      { mobile: { $regex: safe, $options: "i" } },
    ];
  }

  if (status) {
    if (!ALLOWED_STATUSES.includes(status)) {
      return sendError(res, 400, "Invalid status filter");
    }
    filter.status = status;
  }

  const [totalContacts, contacts] = await Promise.all([
    ContactUs.countDocuments(filter),
    ContactUs.find(filter)
      .sort({ createdAt: -1 })
      .skip(paging.skip)
      .limit(paging.limit),
  ]);

  return sendSuccess(res, 200, "All contact enquiries fetched successfully", {
    contacts,
    pagination: buildPaginationMeta({
      page: paging.page,
      limit: paging.limit,
      totalItems: totalContacts,
      totalKey: "totalContacts",
    }),
  });
});

export const updateContactUs = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const status = cleanString(req.body?.status).toLowerCase();

  if (!isValidObjectId(id)) {
    return sendError(res, 400, "Invalid inquiry ID");
  }

  if (!status || !ALLOWED_STATUSES.includes(status)) {
    return sendError(res, 400, "Invalid status", {
      allowedStatuses: ALLOWED_STATUSES,
    });
  }

  const contact = await ContactUs.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true }
  );
  if (!contact) {
    return sendError(res, 404, "Contact enquiry not found");
  }

  return sendSuccess(res, 200, "Contact enquiry updated successfully", {
    contact,
  });
});
