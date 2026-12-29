import crypto from "crypto";
import Razorpay from "razorpay";

let cachedInstance = null;
let cachedKeyId = "";
let cachedKeySecret = "";

/**
 * Safely parse stored pooja price strings (e.g. "2100", "₹2,100.50", "Free")
 * into a positive rupee amount. Returns 0 when consultation-based or non-numeric.
 */
export const parsePoojaAmountRupees = (rawPrice) => {
  if (typeof rawPrice === "number") {
    return Number.isFinite(rawPrice) && rawPrice > 0 ? Math.round(rawPrice * 100) / 100 : 0;
  }
  const cleaned = String(rawPrice ?? "")
    .replace(/,/g, "")
    .replace(/[^\d.]/g, "")
    .trim();
  if (!cleaned) return 0;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) && parsed > 0 ? Math.round(parsed * 100) / 100 : 0;
};

export const getRazorpayConfig = () => ({
  keyId: (process.env.RAZORPAY_KEY_ID || "").trim(),
  keySecret: (process.env.RAZORPAY_KEY_SECRET || "").trim(),
  webhookSecret: (process.env.RAZORPAY_WEBHOOK_SECRET || "").trim(),
});

export const isRazorpayConfigured = () => {
  const { keyId, keySecret } = getRazorpayConfig();
  return Boolean(keyId && keySecret);
};

export const getRazorpayClient = () => {
  const { keyId, keySecret } = getRazorpayConfig();
  if (!keyId || !keySecret) {
    return null;
  }
  if (!cachedInstance || cachedKeyId !== keyId || cachedKeySecret !== keySecret) {
    cachedInstance = new Razorpay({ key_id: keyId, key_secret: keySecret });
    cachedKeyId = keyId;
    cachedKeySecret = keySecret;
  }
  return cachedInstance;
};

const safeEqualHex = (a = "", b = "") => {
  const bufA = Buffer.from(String(a), "utf8");
  const bufB = Buffer.from(String(b), "utf8");
  if (bufA.length !== bufB.length || bufA.length === 0) return false;
  return crypto.timingSafeEqual(bufA, bufB);
};

/**
 * Constant-time HMAC-SHA256 verification for Razorpay Checkout responses.
 */
export const verifyRazorpaySignature = ({ orderId, paymentId, signature }) => {
  const { keySecret } = getRazorpayConfig();
  if (!keySecret || !orderId || !paymentId || !signature) return false;

  const expected = crypto
    .createHmac("sha256", keySecret)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");

  return safeEqualHex(expected, signature);
};

/**
 * Constant-time HMAC-SHA256 verification for Razorpay server-to-server webhooks.
 */
export const verifyWebhookSignature = ({ rawBody, signature }) => {
  const { webhookSecret } = getRazorpayConfig();
  if (!webhookSecret || !rawBody || !signature) return false;

  const expected = crypto
    .createHmac("sha256", webhookSecret)
    .update(rawBody)
    .digest("hex");

  return safeEqualHex(expected, signature);
};
