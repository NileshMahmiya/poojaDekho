import User from "../models/User.model.js";
import hashPassword from "../services/hash.password.js";
import comparePassword from "../services/compare.password.js";
import hashOtp from "../services/hash.otp.js";
import compareOtp from "../services/compare.otp.js";
import signUpEmail from "../services/signUp.email.js";
import resendOtpEmail from "../services/resendOtpEmail.js";
import sendMail from "../utils/send.main.js";
import { genrateOtp } from "../utils/genrateOtp.js";
import asyncHandler from "../utils/asyncHandler.js";
import {
  EMAIL_REGEX,
  cleanString,
  sendError,
  sendSuccess,
} from "../utils/apiResponse.js";
import {
  REFRESH_COOKIE_NAME,
  clearAuthCookies,
  parseCookies,
  setAuthCookies,
} from "../utils/cookies.js";
import {
  hashToken,
  signAccessToken,
  signRefreshToken,
  signResetToken,
  verifyRefreshToken,
  verifyResetToken,
} from "../utils/tokens.js";

const MAX_ACTIVE_SESSIONS = 5;
const MAX_OTP_ATTEMPTS = 5;
const OTP_EXPIRY_MS = 5 * 60 * 1000;
const OTP_RESEND_COOLDOWN_MS = 60 * 1000;
const OTP_RESEND_WINDOW_MS = 24 * 60 * 60 * 1000;
const OTP_MAX_RESENDS_PER_DAY = 5;

const normalizeEmail = (email) => cleanString(email).toLowerCase();

const serializeUser = (user) => ({
  id: user._id,
  fullName: user.fullName,
  email: user.email,
  userType: user.userType,
  createdBy: user.createdBy,
  isActive: user.isActive,
  isVerified: user.isVerified,
});

const issueSession = async (res, user, rememberMe = false) => {
  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user, rememberMe);
  const tokenHash = hashToken(refreshToken);
  const expiresAt = new Date(
    Date.now() + (rememberMe ? 30 : 1) * 24 * 60 * 60 * 1000
  );

  const now = Date.now();
  const activeTokens = (user.refreshTokens || []).filter(
    (entry) => entry.expiresAt && new Date(entry.expiresAt).getTime() > now
  );
  activeTokens.push({ tokenHash, expiresAt, rememberMe: Boolean(rememberMe) });
  user.refreshTokens = activeTokens.slice(-MAX_ACTIVE_SESSIONS);
  await user.save();

  setAuthCookies(res, { accessToken, refreshToken, rememberMe });
};

/**
 * Public self-registration.
 * Always creates a normal user (userType: "user", createdBy: "self").
 * Admin accounts can ONLY be created by an authenticated admin via POST /api/v1/user/create-user.
 */
export const signUp = asyncHandler(async (req, res) => {
  const fullName = cleanString(req.body?.fullName);
  const normalizedEmail = normalizeEmail(req.body?.email);
  const password = req.body?.password;

  if (!fullName || !normalizedEmail || !password) {
    return sendError(res, 400, "Full name, email, and password are required");
  }

  if (fullName.length < 2 || fullName.length > 100) {
    return sendError(res, 400, "Full name must be between 2 and 100 characters");
  }

  if (!EMAIL_REGEX.test(normalizedEmail)) {
    return sendError(res, 400, "Please enter a valid email address");
  }

  if (String(password).length < 6) {
    return sendError(res, 400, "Password must be at least 6 characters long");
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
    userType: "user",
    createdBy: "self",
    createdByAdmin: null,
  });

  try {
    await sendMail({
      to: user.email,
      subject: "Thank you for creating your PoojaDekho account",
      html: signUpEmail(user.fullName, user.email),
    });
  } catch (mailError) {
    console.error("Sign up email failed:", mailError.message);
  }

  return sendSuccess(res, 201, "Sign up successfully", {
    user: serializeUser(user),
  });
});

export const login = asyncHandler(async (req, res) => {
  const normalizedEmail = normalizeEmail(req.body?.email);
  const password = req.body?.password;
  const rememberMe = Boolean(req.body?.rememberMe);

  if (!normalizedEmail || !password) {
    return sendError(res, 400, "Email and password are required");
  }

  const user = await User.findOne({ email: normalizedEmail }).select(
    "+password +refreshTokens"
  );

  if (!user) {
    return sendError(res, 401, "Invalid email or password");
  }

  if (user.isActive === false) {
    return sendError(
      res,
      403,
      "Your account has been deactivated. Please contact support."
    );
  }

  const isPasswordCorrect = await comparePassword(password, user.password);
  if (!isPasswordCorrect) {
    user.loginAttempt = (user.loginAttempt || 0) + 1;
    await user.save();
    return sendError(res, 401, "Invalid email or password");
  }

  user.loginAttempt = 0;
  await issueSession(res, user, rememberMe);

  return sendSuccess(res, 200, "Login successfully", {
    user: serializeUser(user),
  });
});

export const getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (!user || user.isActive === false) {
    clearAuthCookies(res);
    return sendError(res, 401, "Session invalid or account deactivated");
  }

  return sendSuccess(res, 200, "User session active", {
    user: serializeUser(user),
  });
});

export const refreshToken = asyncHandler(async (req, res) => {
  const cookies = parseCookies(req.headers.cookie || "");
  const incomingToken = cookies[REFRESH_COOKIE_NAME];

  if (!incomingToken) {
    return sendError(res, 401, "Refresh token missing");
  }

  let decoded;
  try {
    decoded = verifyRefreshToken(incomingToken);
  } catch {
    clearAuthCookies(res);
    return sendError(res, 401, "Invalid or expired refresh token");
  }

  const user = await User.findById(decoded.userId).select("+refreshTokens");
  if (!user || user.isActive === false) {
    clearAuthCookies(res);
    return sendError(res, 401, "Invalid session");
  }

  const incomingHash = hashToken(incomingToken);
  const matchedEntry = (user.refreshTokens || []).find(
    (entry) =>
      entry.tokenHash === incomingHash &&
      entry.expiresAt &&
      new Date(entry.expiresAt).getTime() > Date.now()
  );

  if (!matchedEntry) {
    clearAuthCookies(res);
    return sendError(res, 401, "Refresh token revoked or expired");
  }

  user.refreshTokens = (user.refreshTokens || []).filter(
    (entry) => entry.tokenHash !== incomingHash
  );
  await issueSession(res, user, Boolean(matchedEntry.rememberMe));

  return sendSuccess(res, 200, "Session refreshed", {
    user: serializeUser(user),
  });
});

export const logout = asyncHandler(async (req, res) => {
  const cookies = parseCookies(req.headers.cookie || "");
  const incomingToken = cookies[REFRESH_COOKIE_NAME];

  if (incomingToken) {
    try {
      const decoded = verifyRefreshToken(incomingToken);
      const incomingHash = hashToken(incomingToken);
      await User.findByIdAndUpdate(decoded.userId, {
        $pull: { refreshTokens: { tokenHash: incomingHash } },
      });
    } catch {
      // Already expired/invalid; proceed with clearing cookies
    }
  }

  clearAuthCookies(res);
  return sendSuccess(res, 200, "Logged out successfully");
});

const handleOtpDispatch = async (req, res, genericMessage) => {
  const normalizedEmail = normalizeEmail(req.body?.email);

  if (!normalizedEmail) {
    return sendError(res, 400, "Email is required");
  }

  const user = await User.findOne({ email: normalizedEmail }).select("+otp");

  // Always respond generically to prevent email enumeration
  if (!user || user.isActive === false) {
    return sendSuccess(res, 200, genericMessage);
  }

  if (
    user.otpLastSentAt &&
    Date.now() - user.otpLastSentAt.getTime() > OTP_RESEND_WINDOW_MS
  ) {
    user.otpResendCount = 0;
  }

  if (user.otpResendCount >= OTP_MAX_RESENDS_PER_DAY) {
    return sendError(
      res,
      429,
      "OTP limit reached. Please try again after 24 hours."
    );
  }

  if (
    user.otpLastSentAt &&
    Date.now() - user.otpLastSentAt.getTime() < OTP_RESEND_COOLDOWN_MS
  ) {
    return sendError(
      res,
      429,
      "Please wait 60 seconds before requesting a new OTP."
    );
  }

  const newOtp = genrateOtp();
  user.otp = await hashOtp(String(newOtp));
  user.otpExpiresAt = new Date(Date.now() + OTP_EXPIRY_MS);
  user.otpLastSentAt = new Date();
  user.otpResendCount += 1;
  user.otpAttempts = 0;
  user.isOtpVerified = false;
  await user.save();

  try {
    await sendMail({
      to: user.email,
      subject: "Your PoojaDekho Password Reset OTP",
      html: resendOtpEmail(user.fullName, newOtp),
    });
  } catch (mailError) {
    console.error("OTP email failed:", mailError.message);
  }

  return sendSuccess(res, 200, genericMessage);
};

export const forgotPassword = asyncHandler((req, res) =>
  handleOtpDispatch(
    req,
    res,
    "If an account exists for this email, a verification OTP has been sent."
  )
);

export const resendOtp = asyncHandler((req, res) =>
  handleOtpDispatch(
    req,
    res,
    "If an account exists for this email, a new OTP has been sent."
  )
);

export const verifyForgotPasswordOtp = asyncHandler(async (req, res) => {
  const normalizedEmail = normalizeEmail(req.body?.email);
  const otp = cleanString(String(req.body?.otp ?? ""));

  if (!normalizedEmail || !otp) {
    return sendError(res, 400, "Email and OTP are required");
  }

  const user = await User.findOne({ email: normalizedEmail }).select("+otp");

  if (!user || !user.otp || !user.otpExpiresAt) {
    return sendError(res, 400, "Invalid or expired OTP");
  }

  if ((user.otpAttempts || 0) >= MAX_OTP_ATTEMPTS) {
    user.otp = null;
    user.otpExpiresAt = null;
    await user.save();
    return sendError(
      res,
      429,
      "Too many invalid OTP attempts. Please request a new OTP."
    );
  }

  if (Date.now() > user.otpExpiresAt.getTime()) {
    return sendError(res, 400, "OTP has expired. Please request a new OTP.");
  }

  const isOtpValid = await compareOtp(otp, user.otp);
  if (!isOtpValid) {
    user.otpAttempts = (user.otpAttempts || 0) + 1;
    await user.save();
    const remaining = Math.max(0, MAX_OTP_ATTEMPTS - user.otpAttempts);
    return sendError(
      res,
      400,
      remaining > 0
        ? `Invalid OTP. ${remaining} attempt(s) remaining.`
        : "Too many invalid OTP attempts. Please request a new OTP."
    );
  }

  user.otp = null;
  user.otpExpiresAt = null;
  user.otpAttempts = 0;
  user.isOtpVerified = false;
  await user.save();

  const resetToken = signResetToken(user);

  return sendSuccess(
    res,
    200,
    "OTP verified successfully. You may now reset your password.",
    { resetToken }
  );
});

export const resetPassword = asyncHandler(async (req, res) => {
  const { resetToken, newPassword, confirmNewPassword } = req.body || {};

  if (!resetToken || !newPassword || !confirmNewPassword) {
    return sendError(
      res,
      400,
      "Reset token, new password, and confirm password are required"
    );
  }

  let decoded;
  try {
    decoded = verifyResetToken(resetToken);
  } catch {
    return sendError(
      res,
      401,
      "Invalid or expired reset token. Please request a new OTP."
    );
  }

  if (String(newPassword).length < 6) {
    return sendError(res, 400, "New password must be at least 6 characters long");
  }

  if (confirmNewPassword !== newPassword) {
    return sendError(res, 400, "Both passwords do not match");
  }

  const user = await User.findById(decoded.userId).select(
    "+password +refreshTokens"
  );
  if (!user || user.email !== decoded.email) {
    return sendError(res, 404, "User not found");
  }

  const isSamePassword = await comparePassword(newPassword, user.password);
  if (isSamePassword) {
    return sendError(
      res,
      400,
      "New password cannot be the same as the old password"
    );
  }

  user.password = await hashPassword(newPassword);
  user.otp = null;
  user.otpExpiresAt = null;
  user.otpLastSentAt = null;
  user.otpResendCount = 0;
  user.otpAttempts = 0;
  user.isOtpVerified = false;
  user.refreshTokens = [];
  await user.save();

  clearAuthCookies(res);
  return sendSuccess(
    res,
    200,
    "Password reset successful. Please login with your new password."
  );
});

export const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword, confirmNewPassword } = req.body || {};

  if (!currentPassword || !newPassword || !confirmNewPassword) {
    return sendError(
      res,
      400,
      "Current password, new password, and confirmation are required"
    );
  }

  if (String(newPassword).length < 6) {
    return sendError(res, 400, "New password must be at least 6 characters long");
  }

  if (confirmNewPassword !== newPassword) {
    return sendError(res, 400, "Both passwords do not match");
  }

  const user = await User.findById(req.user._id).select(
    "+password +refreshTokens"
  );
  if (!user) {
    return sendError(res, 404, "User not found");
  }

  const isValidPassword = await comparePassword(currentPassword, user.password);
  if (!isValidPassword) {
    return sendError(res, 400, "Your current password does not match");
  }

  const isSamePassword = await comparePassword(newPassword, user.password);
  if (isSamePassword) {
    return sendError(
      res,
      400,
      "New password cannot be the same as the current password"
    );
  }

  user.password = await hashPassword(newPassword);
  user.refreshTokens = [];
  await user.save();

  clearAuthCookies(res);
  return sendSuccess(
    res,
    200,
    "Your password has been changed successfully. Please login again."
  );
});
