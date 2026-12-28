import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { genrateOtp } from "../src/utils/genrateOtp.js";
import { parseCookies } from "../src/utils/cookies.js";
import { escapeHtml } from "../src/utils/escapeHtml.js";
import {
  hashToken,
  signAccessToken,
  signRefreshToken,
  signResetToken,
  verifyAccessToken,
  verifyRefreshToken,
  verifyResetToken,
} from "../src/utils/tokens.js";
import { authorize } from "../src/middleware/authorization.middleware.js";
import authMiddleware from "../src/middleware/auth.middleware.js";
import {
  escapeRegex,
  isValidObjectId,
  parsePagination,
} from "../src/utils/apiResponse.js";
import User from "../src/models/User.model.js";

process.env.JWT_SECRET = "test-access-secret-value";
process.env.JWT_REFRESH_SECRET = "test-refresh-secret-value";
process.env.RESET_TOKEN_SECRET = "test-reset-secret-value";

const mockRes = () => {
  const res = {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
  return res;
};

describe("OTP generation", () => {
  it("always produces a 6-digit integer between 100000 and 999999", () => {
    for (let i = 0; i < 500; i++) {
      const otp = genrateOtp();
      assert.equal(typeof otp, "number");
      assert.ok(otp >= 100000 && otp <= 999999, `Unexpected OTP: ${otp}`);
    }
  });
});

describe("Cookie parser", () => {
  it("parses multiple cookies and decodes values", () => {
    const parsed = parseCookies("accessToken=abc.def.ghi; note=hello%20world; empty=");
    assert.deepEqual(parsed, {
      accessToken: "abc.def.ghi",
      note: "hello world",
      empty: "",
    });
  });

  it("handles missing or blank header safely", () => {
    assert.deepEqual(parseCookies(""), {});
    assert.deepEqual(parseCookies(undefined), {});
  });
});

describe("HTML escaping", () => {
  it("escapes dangerous HTML characters", () => {
    assert.equal(
      escapeHtml(`<script>alert("x" & 'y')</script>`),
      "&lt;script&gt;alert(&quot;x&quot; &amp; &#39;y&#39;)&lt;/script&gt;"
    );
  });
});

describe("Token helpers", () => {
  const user = { _id: "65f000000000000000000001", email: "a@b.com", userType: "user" };

  it("signs and verifies access token", () => {
    const token = signAccessToken(user);
    const decoded = verifyAccessToken(token);
    assert.equal(decoded.userId, user._id);
    assert.equal(decoded.userType, "user");
    assert.equal(decoded.type, "access");
  });

  it("signs and verifies refresh token and preserves rememberMe", () => {
    const token = signRefreshToken(user, true);
    const decoded = verifyRefreshToken(token);
    assert.equal(decoded.userId, user._id);
    assert.equal(decoded.type, "refresh");
    assert.equal(decoded.rememberMe, true);
    assert.notEqual(hashToken(token), token);
  });

  it("rejects access token when verified as refresh or reset token", () => {
    const access = signAccessToken(user);
    assert.throws(() => verifyRefreshToken(access));
    assert.throws(() => verifyResetToken(access));
  });

  it("signs and verifies short-lived password reset token", () => {
    const reset = signResetToken(user);
    const decoded = verifyResetToken(reset);
    assert.equal(decoded.purpose, "password-reset");
    assert.equal(decoded.email, user.email);
  });
});

describe("Auth & Authorization middleware", () => {
  it("returns 401 when no cookie or bearer token is present", async () => {
    const req = { headers: {} };
    const res = mockRes();
    let nextCalled = false;
    await authMiddleware(req, res, () => { nextCalled = true; });
    assert.equal(nextCalled, false);
    assert.equal(res.statusCode, 401);
  });

  it("accepts accessToken from HttpOnly Cookie header", async () => {
    const token = signAccessToken({
      _id: "65f000000000000000000001",
      email: "user@example.com",
      userType: "user",
    });
    const req = { headers: { cookie: `accessToken=${token}` } };
    const res = mockRes();
    let nextCalled = false;
    await authMiddleware(req, res, () => { nextCalled = true; });
    assert.equal(nextCalled, true);
    assert.equal(req.user.email, "user@example.com");
  });

  it("returns 401 when req.user is missing in authorize", () => {
    const res = mockRes();
    let nextCalled = false;
    authorize("admin")({}, res, () => { nextCalled = true; });
    assert.equal(nextCalled, false);
    assert.equal(res.statusCode, 401);
  });

  it("returns 403 for authenticated non-admin user", () => {
    const res = mockRes();
    let nextCalled = false;
    authorize("admin")({ user: { userType: "user" } }, res, () => { nextCalled = true; });
    assert.equal(nextCalled, false);
    assert.equal(res.statusCode, 403);
  });

  it("allows authenticated admin user", () => {
    const res = mockRes();
    let nextCalled = false;
    authorize("admin")({ user: { userType: "admin" } }, res, () => { nextCalled = true; });
    assert.equal(nextCalled, true);
  });
});

describe("API utility helpers & User schema rules", () => {
  it("escapes regex special characters to prevent ReDoS/injection", () => {
    assert.equal(escapeRegex("a.*+?^${}()|[]\\b"), "a\\.\\*\\+\\?\\^\\$\\{\\}\\(\\)\\|\\[\\]\\\\b");
  });

  it("validates bounded pagination parameters", () => {
    assert.deepEqual(parsePagination({ page: "2", limit: "20" }), {
      page: 2,
      limit: 20,
      skip: 20,
    });
    assert.ok(parsePagination({ page: "0" }).error);
    assert.ok(parsePagination({ limit: "500" }).error);
  });

  it("validates MongoDB ObjectIds accurately", () => {
    assert.equal(isValidObjectId("65f000000000000000000001"), true);
    assert.equal(isValidObjectId("not-an-id"), false);
  });

  it("strips sensitive fields on User toJSON and defaults createdBy to self", () => {
    const doc = new User({
      fullName: "Test Devotee",
      email: "devotee@example.com",
      password: "hashed-password",
      otp: "hashed-otp",
      refreshTokens: [{ tokenHash: "abc", expiresAt: new Date() }],
    });
    assert.equal(doc.userType, "user");
    assert.equal(doc.createdBy, "self");
    assert.equal(doc.isActive, true);
    const json = doc.toJSON();
    assert.equal("password" in json, false);
    assert.equal("otp" in json, false);
    assert.equal("refreshTokens" in json, false);
    assert.equal("__v" in json, false);
  });
});
