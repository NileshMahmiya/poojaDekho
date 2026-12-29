import assert from "node:assert/strict";
import crypto from "node:crypto";
import { after, before, describe, it } from "node:test";

// Set required env secrets before loading the Express app
process.env.NODE_ENV = "test";
process.env.JWT_SECRET = "integration-test-access-secret";
process.env.JWT_REFRESH_SECRET = "integration-test-refresh-secret";
process.env.RESET_TOKEN_SECRET = "integration-test-reset-secret";
process.env.CORS_ORIGINS = "http://localhost:3000,http://localhost:5173";
process.env.COOKIE_SECURE = "false";

const { app } = await import("../src/app.js");
const { signAccessToken } = await import("../src/utils/tokens.js");
const {
  parsePoojaAmountRupees,
  verifyRazorpaySignature,
  verifyWebhookSignature,
} = await import("../src/utils/razorpay.js");

let server;
let baseUrl;
let userCookie;
let adminCookie;

before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, "127.0.0.1", resolve);
  });
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${addr.port}`;

  userCookie = `accessToken=${signAccessToken({
    _id: "65f000000000000000000001",
    email: "devotee@example.com",
    userType: "user",
  })}`;

  adminCookie = `accessToken=${signAccessToken({
    _id: "65f000000000000000000002",
    email: "admin@example.com",
    userType: "admin",
  })}`;
});

after(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
});

const request = async (path, options = {}) => {
  const res = await fetch(`${baseUrl}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });
  let body = null;
  try {
    body = await res.json();
  } catch {
    body = null;
  }
  return { res, body };
};

describe("Health, 404, and CORS allowlist", () => {
  it("GET / returns API health JSON", async () => {
    const { res, body } = await request("/");
    assert.equal(res.status, 200);
    assert.equal(body.success, true);
  });

  it("unknown route returns structured 404", async () => {
    const { res, body } = await request("/api/v1/does-not-exist");
    assert.equal(res.status, 404);
    assert.equal(body.success, false);
  });

  it("allows configured website origin with credentials", async () => {
    const { res } = await request("/", {
      headers: { Origin: "http://localhost:3000" },
    });
    assert.equal(res.status, 200);
    assert.equal(
      res.headers.get("access-control-allow-origin"),
      "http://localhost:3000"
    );
    assert.equal(res.headers.get("access-control-allow-credentials"), "true");
  });

  it("allows configured admin origin with credentials", async () => {
    const { res } = await request("/", {
      headers: { Origin: "http://localhost:5173" },
    });
    assert.equal(res.status, 200);
    assert.equal(
      res.headers.get("access-control-allow-origin"),
      "http://localhost:5173"
    );
  });

  it("blocks disallowed origin with 403", async () => {
    const { res } = await request("/", {
      headers: { Origin: "https://evil.example.com" },
    });
    assert.equal(res.status, 403);
  });
});

describe("Auth endpoints (no-DB paths & cookie lifecycle)", () => {
  it("POST /auth/sign-up rejects missing fields with 400", async () => {
    const { res, body } = await request("/api/v1/auth/sign-up", {
      method: "POST",
      body: JSON.stringify({ email: "a@b.com" }),
    });
    assert.equal(res.status, 400);
    assert.equal(body.success, false);
  });

  it("POST /auth/login rejects missing credentials with 400", async () => {
    const { res } = await request("/api/v1/auth/login", {
      method: "POST",
      body: JSON.stringify({}),
    });
    assert.equal(res.status, 400);
  });

  it("GET /auth/me requires authentication (401)", async () => {
    const { res } = await request("/api/v1/auth/me");
    assert.equal(res.status, 401);
  });

  it("POST /auth/refresh-token returns 401 when refresh cookie missing", async () => {
    const { res } = await request("/api/v1/auth/refresh-token", {
      method: "POST",
    });
    assert.equal(res.status, 401);
  });

  it("POST /auth/logout returns 200 and clears auth cookies", async () => {
    const { res, body } = await request("/api/v1/auth/logout", {
      method: "POST",
    });
    assert.equal(res.status, 200);
    assert.equal(body.success, true);
    const setCookies = res.headers.getSetCookie
      ? res.headers.getSetCookie().join(";")
      : res.headers.get("set-cookie") || "";
    assert.match(setCookies, /accessToken=/);
    assert.match(setCookies, /refreshToken=/);
  });

  it("POST /auth/reset-password rejects invalid resetToken with 401", async () => {
    const { res } = await request("/api/v1/auth/reset-password", {
      method: "POST",
      body: JSON.stringify({
        resetToken: "not-a-valid-token",
        newPassword: "newPassword123",
        confirmNewPassword: "newPassword123",
      }),
    });
    assert.equal(res.status, 401);
  });

  it("POST /auth/verify-otp rejects missing fields with 400", async () => {
    const { res } = await request("/api/v1/auth/verify-otp", {
      method: "POST",
      body: JSON.stringify({ email: "a@b.com" }),
    });
    assert.equal(res.status, 400);
  });

  it("POST /auth/change-password requires authentication (401)", async () => {
    const { res } = await request("/api/v1/auth/change-password", {
      method: "POST",
      body: JSON.stringify({}),
    });
    assert.equal(res.status, 401);
  });
});

describe("RBAC matrix — admin-only endpoints", () => {
  const adminRoutes = [
    ["GET", "/api/v1/admin/"],
    ["POST", "/api/v1/user/create-user"],
    ["GET", "/api/v1/user/get-all"],
    ["DELETE", "/api/v1/user/delete-user/65f000000000000000000099"],
    ["GET", "/api/v1/booking/get-all-booking"],
    ["PUT", "/api/v1/booking/update-booking/65f000000000000000000099"],
    ["GET", "/api/v1/contact/fetch-all-inquiry"],
    ["PUT", "/api/v1/contact/update-inquiry/65f000000000000000000099"],
    ["POST", "/api/v1/poojaCategory/create-pooja-category"],
    ["DELETE", "/api/v1/poojaCategory/delete-pooja-category/65f000000000000000000099"],
    ["POST", "/api/v1/pooja-details/create-pooja"],
    ["DELETE", "/api/v1/pooja-details/delete-pooja/65f000000000000000000099"],
  ];

  it("confirms removed book, samagri, and mantra routes return 404", async () => {
    const removed = [
      "/api/v1/book/get-all-books",
      "/api/v1/book-category/get-all-book-category",
      "/api/v1/samagri-item/get-all-items",
      "/api/v1/qt-type/get-all-quantity-types",
      "/api/v1/samagriList/get-all",
      "/api/v1/daily-mantra/random-mantra",
    ];
    for (const path of removed) {
      const { res } = await request(path);
      assert.equal(res.status, 404, `Expected removed ${path} to return 404`);
    }
  });

  it("blocks unauthenticated requests with 401 on all admin routes", async () => {
    for (const [method, path] of adminRoutes) {
      const { res } = await request(path, { method });
      assert.equal(
        res.status,
        401,
        `Expected 401 for unauth ${method} ${path}, got ${res.status}`
      );
    }
  });

  it("blocks authenticated normal user with 403 on all admin routes", async () => {
    for (const [method, path] of adminRoutes) {
      const { res } = await request(path, {
        method,
        headers: { Cookie: userCookie },
      });
      assert.equal(
        res.status,
        403,
        `Expected 403 for user ${method} ${path}, got ${res.status}`
      );
    }
  });

  it("lets authenticated admin pass RBAC middleware into validation (non-401/403)", async () => {
    const { res } = await request("/api/v1/poojaCategory/create-pooja-category", {
      method: "POST",
      headers: { Cookie: adminCookie },
      body: JSON.stringify({}),
    });
    assert.equal(res.status, 400);
  });

  it("blocks normal user from viewing another user's profile (403)", async () => {
    const { res } = await request(
      "/api/v1/user/get-user/65f000000000000000000099",
      { headers: { Cookie: userCookie } }
    );
    assert.equal(res.status, 403);
  });

  it("blocks normal user from self role escalation on PUT /user/update-user/:id", async () => {
    const { res } = await request(
      "/api/v1/user/update-user/65f000000000000000000099",
      {
        method: "PUT",
        headers: { Cookie: userCookie },
        body: JSON.stringify({ userType: "admin" }),
      }
    );
    assert.equal(res.status, 403);
  });
});

describe("Public Panchang endpoint (used by website Homepage)", () => {
  it("rejects missing date with 400", async () => {
    const { res } = await request("/api/v1/panchang/get-panchang");
    assert.equal(res.status, 400);
  });

  it("computes real Panchang data for Ujjain in English", async () => {
    const { res, body } = await request(
      "/api/v1/panchang/get-panchang?date=2026-12-28&city=Ujjain&state=Madhya%20Pradesh&country=India&latitude=23.1765&longitude=75.7885&lang=en"
    );
    assert.equal(res.status, 200);
    assert.equal(body.success, true);
    assert.equal(body.lang, "en");
    assert.equal(body.panchang?.vara, "Monday");
    assert.ok(Array.isArray(body.panchang?.tithi) && body.panchang.tithi.length > 0);
    assert.ok(
      Array.isArray(body.panchang?.nakshatra) &&
        body.panchang.nakshatra.length > 0
    );
    assert.ok(body.panchang?.sunrise);
    assert.ok(body.panchang?.sunset);
  });

  it("computes real Panchang data for Ujjain in Hindi (Devanagari)", async () => {
    const { res, body } = await request(
      "/api/v1/panchang/get-panchang?date=2026-12-28&city=Ujjain&state=Madhya%20Pradesh&country=India&latitude=23.1765&longitude=75.7885&lang=hi"
    );
    assert.equal(res.status, 200);
    assert.equal(body.lang, "hi");
    assert.equal(body.panchang?.vara, "सोमवार");
    assert.match(body.panchang?.masa || "", /[\u0900-\u097F]/);
    assert.match(body.panchang?.paksha || "", /[\u0900-\u097F]/);
    assert.match(body.panchang?.tithi?.[0]?.name || "", /[\u0900-\u097F]/);
  });

  it("allows guest booking requests past optional auth middleware", async () => {
    const { res } = await request("/api/v1/booking/book-pooja", {
      method: "POST",
      body: JSON.stringify({}),
    });
    // Should reach validation (400), NOT 401
    assert.equal(res.status, 400);
  });
});

describe("Razorpay payment utilities & endpoints", () => {
  it("parses stored pooja prices safely into positive rupee amounts", () => {
    assert.equal(parsePoojaAmountRupees("2100"), 2100);
    assert.equal(parsePoojaAmountRupees("₹2,100.50"), 2100.5);
    assert.equal(parsePoojaAmountRupees(501), 501);
    assert.equal(parsePoojaAmountRupees("On consultation"), 0);
    assert.equal(parsePoojaAmountRupees(""), 0);
  });

  it("verifies valid Razorpay Checkout HMAC-SHA256 signatures and rejects tampered data", () => {
    const prev = process.env.RAZORPAY_KEY_SECRET;
    process.env.RAZORPAY_KEY_SECRET = "test_secret_12345";
    const orderId = "order_test_001";
    const paymentId = "pay_test_001";
    const validSig = crypto
      .createHmac("sha256", "test_secret_12345")
      .update(`${orderId}|${paymentId}`)
      .digest("hex");

    assert.equal(
      verifyRazorpaySignature({ orderId, paymentId, signature: validSig }),
      true
    );
    assert.equal(
      verifyRazorpaySignature({
        orderId,
        paymentId: "pay_tampered",
        signature: validSig,
      }),
      false
    );
    assert.equal(
      verifyRazorpaySignature({ orderId, paymentId, signature: "bad" }),
      false
    );
    process.env.RAZORPAY_KEY_SECRET = prev || "";
  });

  it("verifies raw-body webhook HMAC signatures", () => {
    const prev = process.env.RAZORPAY_WEBHOOK_SECRET;
    process.env.RAZORPAY_WEBHOOK_SECRET = "wh_secret_abc";
    const rawBody = JSON.stringify({ event: "payment.captured" });
    const validSig = crypto
      .createHmac("sha256", "wh_secret_abc")
      .update(rawBody)
      .digest("hex");

    assert.equal(verifyWebhookSignature({ rawBody, signature: validSig }), true);
    assert.equal(
      verifyWebhookSignature({ rawBody: rawBody + " ", signature: validSig }),
      false
    );
    process.env.RAZORPAY_WEBHOOK_SECRET = prev || "";
  });

  it("validates required fields on payment endpoints and rejects invalid webhook signatures", async () => {
    const summary = await request("/api/v1/payment/checkout-summary");
    assert.equal(summary.res.status, 400);

    const create = await request("/api/v1/payment/create-order", {
      method: "POST",
      body: JSON.stringify({}),
    });
    assert.equal(create.res.status, 400);

    const verify = await request("/api/v1/payment/verify", {
      method: "POST",
      body: JSON.stringify({}),
    });
    assert.equal(verify.res.status, 400);

    const failed = await request("/api/v1/payment/mark-failed", {
      method: "POST",
      body: JSON.stringify({}),
    });
    assert.equal(failed.res.status, 400);

    const hook = await request("/api/v1/payment/webhook", {
      method: "POST",
      headers: { "x-razorpay-signature": "invalid" },
      body: JSON.stringify({ event: "payment.captured" }),
    });
    assert.equal(hook.res.status, 400);
  });
});
