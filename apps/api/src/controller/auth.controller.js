import User from "../models/User.model.js";
import hashPassword from "../services/hash.password.js";
import comparePassword from "../services/compare.password.js";
import hashOtp from "../services/hash.otp.js";
import compareOtp from "../services/compare.otp.js";
import signUpEmail from "../services/signUp.email.js";
import resendOtpEmail from "../services/resendOtpEmail.js";
import sendMail from "../utils/send.main.js";
import { genrateOtp } from "../utils/genrateOtp.js";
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

const normalizeEmail = (email) =>
  typeof email === "string" ? email.trim().toLowerCase() : "";

const serializeUser = (user) => ({
  id: user._id,
  fullName: user.fullName,
  email: user.email,
  userType: user.userType,
  isVerified: user.isVerified,
});

const issueSession = async (res, user, rememberMe = false) => {
  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user, rememberMe);
  const tokenHash = hashToken(refreshToken);
  const expiresAt = new Date(
    Date.now() + (rememberMe ? 30 : 1) * 24 * 60 * 60 * 1000
  );

  // Drop expired tokens and keep at most MAX_ACTIVE_SESSIONS newest entries
  const now = Date.now();
  const activeTokens = (user.refreshTokens || []).filter(
    (entry) => entry.expiresAt && new Date(entry.expiresAt).getTime() > now
  );
  activeTokens.push({ tokenHash, expiresAt, rememberMe: Boolean(rememberMe) });
  user.refreshTokens = activeTokens.slice(-MAX_ACTIVE_SESSIONS);
  await user.save();

  setAuthCookies(res, { accessToken, refreshToken, rememberMe });
};

export const signUp = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    if (!fullName || !email || !password) {
      return res.status(400).json({
        success: false,
        status: false,
        message: "Full name, email, and password are required",
      });
    }

    if (String(password).length < 6) {
      return res.status(400).json({
        success: false,
        status: false,
        message: "Password must be at least 6 characters long",
      });
    }

    const normalizedEmail = normalizeEmail(email);
    const existingEmail = await User.findOne({ email: normalizedEmail });

    if (existingEmail) {
      return res.status(409).json({
        success: false,
        status: false,
        message: "User with the same email already exists",
      });
    }

    const hashedPassword = await hashPassword(password);

    const user = await User.create({
      fullName: fullName.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      userType: "user",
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

    return res.status(201).json({
      success: true,
      status: true,
      message: "Sign up successfully",
      user: serializeUser(user),
    });
  } catch (err) {
    console.error("SignUp Error:", err);
    return res.status(500).json({
      success: false,
      status: false,
      message: "Something went wrong in Sign up User API",
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password, rememberMe = false } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        status: false,
        message: "Email and password are required",
      });
    }

    const normalizedEmail = normalizeEmail(email);
    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      return res.status(401).json({
        success: false,
        status: false,
        message: "Invalid email or password",
      });
    }

    const isPasswordCorrect = await comparePassword(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        status: false,
        message: "Invalid email or password",
      });
    }

    await issueSession(res, user, Boolean(rememberMe));

    return res.status(200).json({
      success: true,
      status: true,
      message: "Login successfully",
      user: serializeUser(user),
    });
  } catch (err) {
    console.error("Login Error:", err);
    return res.status(500).json({
      success: false,
      status: false,
      message: "Something went wrong in Login API",
    });
  }
};

export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select(
      "-password -otp -refreshTokens -otpExpiresAt -otpLastSentAt"
    );

    if (!user) {
      clearAuthCookies(res);
      return res.status(401).json({
        success: false,
        status: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      status: true,
      user: serializeUser(user),
    });
  } catch (err) {
    console.error("GetMe Error:", err);
    return res.status(500).json({
      success: false,
      status: false,
      message: "Failed to fetch current user",
    });
  }
};

export const refreshToken = async (req, res) => {
  try {
    const cookies = parseCookies(req.headers.cookie || "");
    const incomingToken = cookies[REFRESH_COOKIE_NAME];

    if (!incomingToken) {
      return res.status(401).json({
        success: false,
        status: false,
        message: "Refresh token missing",
      });
    }

    let decoded;
    try {
      decoded = verifyRefreshToken(incomingToken);
    } catch {
      clearAuthCookies(res);
      return res.status(401).json({
        success: false,
        status: false,
        message: "Invalid or expired refresh token",
      });
    }

    const user = await User.findById(decoded.userId);
    if (!user) {
      clearAuthCookies(res);
      return res.status(401).json({
        success: false,
        status: false,
        message: "Invalid session",
      });
    }

    const incomingHash = hashToken(incomingToken);
    const matchedEntry = (user.refreshTokens || []).find(
      (entry) =>
        entry.tokenHash === incomingHash &&
        entry.expiresAt &&
        new Date(entry.expiresAt).getTime() > Date.now()
    );

    if (!matchedEntry) {
      // Possible token reuse: clear auth cookies
      clearAuthCookies(res);
      return res.status(401).json({
        success: false,
        status: false,
        message: "Refresh token revoked or expired",
      });
    }

    // Rotate: remove matched token, issue new pair preserving rememberMe
    user.refreshTokens = (user.refreshTokens || []).filter(
      (entry) => entry.tokenHash !== incomingHash
    );
    await issueSession(res, user, Boolean(matchedEntry.rememberMe));

    return res.status(200).json({
      success: true,
      status: true,
      message: "Session refreshed",
      user: serializeUser(user),
    });
  } catch (err) {
    console.error("RefreshToken Error:", err);
    return res.status(500).json({
      success: false,
      status: false,
      message: "Failed to refresh session",
    });
  }
};

export const logout = async (req, res) => {
  try {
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
        // Token already expired or invalid — still clear cookies cleanly
      }
    }

    clearAuthCookies(res);

    return res.status(200).json({
      success: true,
      status: true,
      message: "Logged out successfully",
    });
  } catch (err) {
    console.error("Logout Error:", err);
    clearAuthCookies(res);
    return res.status(500).json({
      success: false,
      status: false,
      message: "Failed to logout",
    });
  }
};

const handleOtpDispatch = async (req, res, genericMessage) => {
  const normalizedEmail = normalizeEmail(req.body?.email);

  if (!normalizedEmail) {
    return res.status(400).json({
      success: false,
      status: false,
      message: "Email is required",
    });
  }

  const user = await User.findOne({ email: normalizedEmail });

  // Always return generic success to prevent email enumeration
  if (!user) {
    return res.status(200).json({
      success: true,
      status: true,
      message: genericMessage,
    });
  }

  if (
    user.otpLastSentAt &&
    Date.now() - user.otpLastSentAt.getTime() > OTP_RESEND_WINDOW_MS
  ) {
    user.otpResendCount = 0;
  }

  if (user.otpResendCount >= OTP_MAX_RESENDS_PER_DAY) {
    return res.status(429).json({
      success: false,
      status: false,
      message: "OTP limit reached. Please try again after 24 hours.",
    });
  }

  if (
    user.otpLastSentAt &&
    Date.now() - user.otpLastSentAt.getTime() < OTP_RESEND_COOLDOWN_MS
  ) {
    return res.status(429).json({
      success: false,
      status: false,
      message: "Please wait 60 seconds before requesting a new OTP.",
    });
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

  return res.status(200).json({
    success: true,
    status: true,
    message: genericMessage,
  });
};

export const forgotPassword = async (req, res) => {
  try {
    return await handleOtpDispatch(
      req,
      res,
      "If an account exists for this email, a verification OTP has been sent."
    );
  } catch (err) {
    console.error("ForgotPassword Error:", err);
    return res.status(500).json({
      success: false,
      status: false,
      message: "Something went wrong in forgot password API",
    });
  }
};

export const resendOtp = async (req, res) => {
  try {
    return await handleOtpDispatch(
      req,
      res,
      "If an account exists for this email, a new OTP has been sent."
    );
  } catch (err) {
    console.error("ResendOtp Error:", err);
    return res.status(500).json({
      success: false,
      status: false,
      message: "Something went wrong while resending OTP",
    });
  }
};

export const verifyForgotPasswordOtp = async (req, res) => {
  try {
    const normalizedEmail = normalizeEmail(req.body?.email);
    const otp = String(req.body?.otp ?? "").trim();

    if (!normalizedEmail || !otp) {
      return res.status(400).json({
        success: false,
        status: false,
        message: "Email and OTP are required",
      });
    }

    const user = await User.findOne({ email: normalizedEmail });

    if (!user || !user.otp || !user.otpExpiresAt) {
      return res.status(400).json({
        success: false,
        status: false,
        message: "Invalid or expired OTP",
      });
    }

    if ((user.otpAttempts || 0) >= MAX_OTP_ATTEMPTS) {
      user.otp = null;
      user.otpExpiresAt = null;
      await user.save();
      return res.status(429).json({
        success: false,
        status: false,
        message: "Too many invalid OTP attempts. Please request a new OTP.",
      });
    }

    if (Date.now() > user.otpExpiresAt.getTime()) {
      return res.status(400).json({
        success: false,
        status: false,
        message: "OTP has expired. Please request a new OTP.",
      });
    }

    const isOtpValid = await compareOtp(otp, user.otp);
    if (!isOtpValid) {
      user.otpAttempts = (user.otpAttempts || 0) + 1;
      await user.save();
      const remaining = Math.max(0, MAX_OTP_ATTEMPTS - user.otpAttempts);
      return res.status(400).json({
        success: false,
        status: false,
        message:
          remaining > 0
            ? `Invalid OTP. ${remaining} attempt(s) remaining.`
            : "Too many invalid OTP attempts. Please request a new OTP.",
      });
    }

    // Clear OTP immediately and issue short-lived signed resetToken
    user.otp = null;
    user.otpExpiresAt = null;
    user.otpAttempts = 0;
    user.isOtpVerified = false;
    await user.save();

    const resetToken = signResetToken(user);

    return res.status(200).json({
      success: true,
      status: true,
      message: "OTP verified successfully. You may now reset your password.",
      resetToken,
    });
  } catch (err) {
    console.error("VerifyOtp Error:", err);
    return res.status(500).json({
      success: false,
      status: false,
      message: "Something went wrong while verifying OTP",
    });
  }
};

export const resetPassword = async (req, res) => {
  try {
    const { resetToken, newPassword, confirmNewPassword } = req.body;

    if (!resetToken || !newPassword || !confirmNewPassword) {
      return res.status(400).json({
        success: false,
        status: false,
        message: "Reset token, new password, and confirm password are required",
      });
    }

    let decoded;
    try {
      decoded = verifyResetToken(resetToken);
    } catch {
      return res.status(401).json({
        success: false,
        status: false,
        message: "Invalid or expired reset token. Please request a new OTP.",
      });
    }

    if (String(newPassword).length < 6) {
      return res.status(400).json({
        success: false,
        status: false,
        message: "New password must be at least 6 characters long",
      });
    }

    if (confirmNewPassword !== newPassword) {
      return res.status(400).json({
        success: false,
        status: false,
        message: "Both passwords do not match",
      });
    }

    const user = await User.findById(decoded.userId);
    if (!user || user.email !== decoded.email) {
      return res.status(404).json({
        success: false,
        status: false,
        message: "User not found",
      });
    }

    const isSamePassword = await comparePassword(newPassword, user.password);
    if (isSamePassword) {
      return res.status(400).json({
        success: false,
        status: false,
        message: "New password cannot be the same as the old password",
      });
    }

    user.password = await hashPassword(newPassword);
    user.otp = null;
    user.otpExpiresAt = null;
    user.otpLastSentAt = null;
    user.otpResendCount = 0;
    user.otpAttempts = 0;
    user.isOtpVerified = false;
    // Revoke all existing sessions so old refresh tokens stop working
    user.refreshTokens = [];
    await user.save();

    clearAuthCookies(res);

    return res.status(200).json({
      success: true,
      status: true,
      message: "Password reset successful. Please login with your new password.",
    });
  } catch (err) {
    console.error("ResetPassword Error:", err);
    return res.status(500).json({
      success: false,
      status: false,
      message: "Something went wrong in reset password API",
    });
  }
};

export const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword, confirmNewPassword } = req.body;

    if (!currentPassword || !newPassword || !confirmNewPassword) {
      return res.status(400).json({
        success: false,
        status: false,
        message: "Current password, new password, and confirmation are required",
      });
    }

    if (String(newPassword).length < 6) {
      return res.status(400).json({
        success: false,
        status: false,
        message: "New password must be at least 6 characters long",
      });
    }

    if (confirmNewPassword !== newPassword) {
      return res.status(400).json({
        success: false,
        status: false,
        message: "Both passwords do not match",
      });
    }

    // Derive actor strictly from authenticated session, never req.body.email
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({
        success: false,
        status: false,
        message: "User not found",
      });
    }

    const isValidPassword = await comparePassword(currentPassword, user.password);
    if (!isValidPassword) {
      return res.status(400).json({
        success: false,
        status: false,
        message: "Your current password does not match",
      });
    }

    const isSamePassword = await comparePassword(newPassword, user.password);
    if (isSamePassword) {
      return res.status(400).json({
        success: false,
        status: false,
        message: "New password cannot be the same as the current password",
      });
    }

    user.password = await hashPassword(newPassword);
    user.refreshTokens = [];
    await user.save();

    clearAuthCookies(res);

    return res.status(200).json({
      success: true,
      status: true,
      message: "Your password has been changed successfully. Please login again.",
    });
  } catch (err) {
    console.error("ChangePassword Error:", err);
    return res.status(500).json({
      success: false,
      status: false,
      message: "Something went wrong in change password API",
    });
  }
};
