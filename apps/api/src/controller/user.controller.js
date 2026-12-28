import User from "../models/User.model.js";
import hashPassword from "../services/hash.password.js";
import sendMail from "../utils/send.main.js";
import accountCreatedEmail from "../services/createAccount.email.js";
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

const serializeUser = (user) => ({
  id: user._id,
  fullName: user.fullName,
  email: user.email,
  userType: user.userType,
  createdBy: user.createdBy,
  createdByAdmin: user.createdByAdmin,
  isActive: user.isActive,
  isVerified: user.isVerified,
  createdAt: user.createdAt,
});

/**
 * Admin-only user creation.
 * Admin explicitly chooses whether the new account is a normal "user" or "admin".
 * Records createdBy: "admin" and createdByAdmin: req.user._id for auditability.
 */
export const createUser = asyncHandler(async (req, res) => {
  const fullName = cleanString(req.body?.fullName);
  const normalizedEmail = cleanString(req.body?.email).toLowerCase();
  const password = req.body?.password;
  const userType = cleanString(req.body?.userType || "user").toLowerCase();

  if (!fullName || !normalizedEmail || !password) {
    return sendError(
      res,
      400,
      "Full name, email, and password are required"
    );
  }

  if (!EMAIL_REGEX.test(normalizedEmail)) {
    return sendError(res, 400, "Please enter a valid email address");
  }

  if (String(password).length < 6) {
    return sendError(res, 400, "Password must be at least 6 characters long");
  }

  if (!["user", "admin"].includes(userType)) {
    return sendError(
      res,
      400,
      "Invalid user type. Allowed values: user, admin"
    );
  }

  const existingEmail = await User.findOne({ email: normalizedEmail });
  if (existingEmail) {
    return sendError(res, 409, "User with the same email already exists");
  }

  const hashedPassword = await hashPassword(password);

  const user = await User.create({
    fullName,
    email: normalizedEmail,
    password: hashedPassword,
    userType,
    createdBy: "admin",
    createdByAdmin: req.user._id,
    isActive: true,
  });

  try {
    await sendMail({
      to: user.email,
      subject: `Your PoojaDekho Account Has Been Created (${user.userType})`,
      html: accountCreatedEmail(user.fullName, user.email, user.userType),
    });
  } catch (mailError) {
    console.error("Account creation email failed:", mailError.message);
  }

  return sendSuccess(res, 201, "User created successfully", {
    user: serializeUser(user),
  });
});

export const fetchAllUsers = asyncHandler(async (req, res) => {
  const paging = parsePagination(req.query, 10, 100);
  if (paging.error) return sendError(res, 400, paging.error);

  const search = cleanString(req.query.search);
  const userType = cleanString(req.query.userType).toLowerCase();
  const createdBy = cleanString(req.query.createdBy).toLowerCase();

  if (userType && !["user", "admin"].includes(userType)) {
    return sendError(res, 400, "Invalid user type filter");
  }

  if (createdBy && !["self", "admin"].includes(createdBy)) {
    return sendError(res, 400, "Invalid createdBy filter");
  }

  const query = {};
  if (search) {
    const safe = escapeRegex(search);
    query.$or = [
      { fullName: { $regex: safe, $options: "i" } },
      { email: { $regex: safe, $options: "i" } },
    ];
  }
  if (userType) query.userType = userType;
  if (createdBy) query.createdBy = createdBy;

  const [totalUsers, users] = await Promise.all([
    User.countDocuments(query),
    User.find(query)
      .sort({ createdAt: -1 })
      .skip(paging.skip)
      .limit(paging.limit),
  ]);

  return sendSuccess(
    res,
    200,
    users.length === 0
      ? search
        ? "No users found for this search"
        : "No users found"
      : "All users fetched successfully",
    {
      users,
      pagination: buildPaginationMeta({
        page: paging.page,
        limit: paging.limit,
        totalItems: totalUsers,
        totalKey: "totalUsers",
      }),
      search,
      userType,
      createdBy,
    }
  );
});

export const fetchSingleUser = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!isValidObjectId(id)) {
    return sendError(res, 400, "Invalid user ID");
  }

  if (req.user.userType !== "admin" && req.user._id !== id) {
    return sendError(res, 403, "Forbidden: insufficient permissions");
  }

  const user = await User.findById(id);
  if (!user) {
    return sendError(res, 404, "User not found");
  }

  return sendSuccess(res, 200, "User fetched successfully", { user });
});

export const updateUser = asyncHandler(async (req, res) => {
  const targetId = req.params.id || req.user._id;

  if (!isValidObjectId(targetId)) {
    return sendError(res, 400, "Invalid user ID");
  }

  const isAdmin = req.user.userType === "admin";
  const isSelf = req.user._id === targetId;

  if (!isAdmin && !isSelf) {
    return sendError(res, 403, "Forbidden: you can only update your own profile");
  }

  const user = await User.findById(targetId);
  if (!user) {
    return sendError(res, 404, "User not found");
  }

  const { fullName, email, userType, isActive } = req.body || {};

  if (fullName !== undefined) {
    const cleaned = cleanString(fullName);
    if (cleaned.length < 2 || cleaned.length > 100) {
      return sendError(res, 400, "Full name must be between 2 and 100 characters");
    }
    user.fullName = cleaned;
  }

  if (email !== undefined) {
    const normalizedEmail = cleanString(email).toLowerCase();
    if (!EMAIL_REGEX.test(normalizedEmail)) {
      return sendError(res, 400, "Please enter a valid email address");
    }

    const existingEmail = await User.findOne({
      email: normalizedEmail,
      _id: { $ne: targetId },
    });
    if (existingEmail) {
      return sendError(res, 409, "Another user with this email already exists");
    }
    user.email = normalizedEmail;
  }

  if (userType !== undefined) {
    if (!isAdmin) {
      return sendError(
        res,
        403,
        "Forbidden: only administrators can change user roles"
      );
    }
    const normalizedRole = cleanString(userType).toLowerCase();
    if (!["user", "admin"].includes(normalizedRole)) {
      return sendError(
        res,
        400,
        "Invalid user type. Allowed values: user, admin"
      );
    }
    user.userType = normalizedRole;
  }

  if (isActive !== undefined) {
    if (!isAdmin) {
      return sendError(
        res,
        403,
        "Forbidden: only administrators can change account status"
      );
    }
    user.isActive = Boolean(isActive);
  }

  await user.save();

  return sendSuccess(res, 200, "Profile updated successfully", {
    user: serializeUser(user),
  });
});

export const updateMe = asyncHandler(async (req, res) => {
  req.params.id = req.user._id;
  if (req.body) {
    delete req.body.userType;
    delete req.body.createdBy;
    delete req.body.createdByAdmin;
    delete req.body.isActive;
  }
  return updateUser(req, res);
});

export const deleteUser = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!isValidObjectId(id)) {
    return sendError(res, 400, "Invalid user ID");
  }

  if (req.user._id === id) {
    return sendError(res, 400, "Administrators cannot delete their own account");
  }

  const deleted = await User.findByIdAndDelete(id);
  if (!deleted) {
    return sendError(res, 404, "User not found");
  }

  return sendSuccess(res, 200, "User deleted successfully");
});
