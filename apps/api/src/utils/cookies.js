export const ACCESS_COOKIE_NAME = "accessToken";
export const REFRESH_COOKIE_NAME = "refreshToken";

export const parseCookies = (cookieHeader = "") => {
  const cookies = {};
  if (!cookieHeader || typeof cookieHeader !== "string") return cookies;

  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const rawVal = part.slice(idx + 1).trim();
    if (!key) continue;
    try {
      cookies[key] = decodeURIComponent(rawVal);
    } catch {
      cookies[key] = rawVal;
    }
  }
  return cookies;
};

const getBaseCookieOptions = () => {
  const isProd = process.env.NODE_ENV === "production";
  const secure =
    process.env.COOKIE_SECURE !== undefined
      ? process.env.COOKIE_SECURE === "true"
      : isProd;
  const sameSite = process.env.COOKIE_SAME_SITE || "lax";

  return {
    httpOnly: true,
    secure,
    sameSite,
    path: "/",
  };
};

export const setAuthCookies = (
  res,
  { accessToken, refreshToken, rememberMe = false }
) => {
  const base = getBaseCookieOptions();

  res.cookie(ACCESS_COOKIE_NAME, accessToken, {
    ...base,
    maxAge: 15 * 60 * 1000, // 15 minutes
  });

  const refreshOptions = { ...base };
  if (rememberMe) {
    refreshOptions.maxAge = 30 * 24 * 60 * 60 * 1000; // 30 days persistent
  }
  // When rememberMe is false, omit maxAge so cookie acts as a browser session cookie

  res.cookie(REFRESH_COOKIE_NAME, refreshToken, refreshOptions);
};

export const clearAuthCookies = (res) => {
  const base = getBaseCookieOptions();
  res.clearCookie(ACCESS_COOKIE_NAME, base);
  res.clearCookie(REFRESH_COOKIE_NAME, base);
};
