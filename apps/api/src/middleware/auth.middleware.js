import { ACCESS_COOKIE_NAME, parseCookies } from "../utils/cookies.js";
import { verifyAccessToken } from "../utils/tokens.js";

const extractAccessToken = (req) => {
  const cookies = parseCookies(req.headers.cookie || "");
  if (cookies[ACCESS_COOKIE_NAME]) {
    return cookies[ACCESS_COOKIE_NAME];
  }

  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    const bearer = authHeader.split(" ")[1];
    if (bearer && bearer !== "null" && bearer !== "undefined") {
      return bearer;
    }
  }

  return null;
};

/**
 * Attaches req.user when a valid cookie or Bearer token is present,
 * otherwise sets req.user = null and allows guest access.
 */
export const optionalAuthMiddleware = (req, _res, next) => {
  try {
    const token = extractAccessToken(req);
    if (!token) {
      req.user = null;
      return next();
    }

    const decoded = verifyAccessToken(token);
    req.user = {
      _id: decoded.userId,
      userType: decoded.userType,
      email: decoded.email,
    };
  } catch {
    req.user = null;
  }
  return next();
};

const authMiddleware = async (req, res, next) => {
  try {
    const token = extractAccessToken(req);

    if (!token) {
      return res.status(401).json({
        success: false,
        status: false,
        message: "Authentication required",
      });
    }

    const decoded = verifyAccessToken(token);

    req.user = {
      _id: decoded.userId,
      userType: decoded.userType,
      email: decoded.email,
    };

    next();
  } catch (error) {
    console.error("Auth Middleware Error:", error.message);
    return res.status(401).json({
      success: false,
      status: false,
      message: "Invalid or expired token",
    });
  }
};

export default authMiddleware;
