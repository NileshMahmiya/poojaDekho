import crypto from "crypto";
import jwt from "jsonwebtoken";

const getAccessSecret = () => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not configured");
  }
  return process.env.JWT_SECRET;
};

const getRefreshSecret = () => {
  const secret = process.env.JWT_REFRESH_SECRET;
  if (!secret) {
    throw new Error("JWT_REFRESH_SECRET is not configured");
  }
  return secret;
};

const getResetSecret = () => {
  const secret = process.env.RESET_TOKEN_SECRET;
  if (!secret) {
    throw new Error("RESET_TOKEN_SECRET is not configured");
  }
  return secret;
};

export const hashToken = (token) =>
  crypto.createHash("sha256").update(String(token)).digest("hex");

export const signAccessToken = (user) =>
  jwt.sign(
    {
      userId: user._id.toString(),
      userType: user.userType,
      email: user.email,
      type: "access",
    },
    getAccessSecret(),
    { expiresIn: process.env.JWT_ACCESS_EXPIRES_IN || "15m" }
  );

export const signRefreshToken = (user, rememberMe = false) =>
  jwt.sign(
    {
      userId: user._id.toString(),
      type: "refresh",
      rememberMe: Boolean(rememberMe),
      jti: crypto.randomUUID(),
    },
    getRefreshSecret(),
    {
      expiresIn: rememberMe
        ? process.env.JWT_REFRESH_EXPIRES_IN || "30d"
        : "1d",
    }
  );

export const verifyAccessToken = (token) =>
  jwt.verify(token, getAccessSecret());

export const verifyRefreshToken = (token) => {
  const decoded = jwt.verify(token, getRefreshSecret());
  if (decoded.type !== "refresh") {
    throw new Error("Invalid token type");
  }
  return decoded;
};

export const signResetToken = (user) =>
  jwt.sign(
    {
      userId: user._id.toString(),
      email: user.email,
      purpose: "password-reset",
      jti: crypto.randomUUID(),
    },
    getResetSecret(),
    { expiresIn: process.env.RESET_TOKEN_EXPIRES_IN || "10m" }
  );

export const verifyResetToken = (token) => {
  const decoded = jwt.verify(token, getResetSecret());
  if (decoded.purpose !== "password-reset") {
    throw new Error("Invalid reset token purpose");
  }
  return decoded;
};
