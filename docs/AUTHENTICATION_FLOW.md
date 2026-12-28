# Authentication & Authorization Flow — PoojaDekho

## Current State (Pre-Phase 3B)
- Stateless JWT returned in JSON body on `POST /api/v1/auth/login` (`expiresIn: 7d`).
- Frontend stores token in `localStorage`.
- `authMiddleware` verifies `Authorization: Bearer <token>`.
- No `/me`, `/logout`, or refresh token endpoint.
- Password reset uses a persistent `isOtpVerified` boolean on `User` without a signed reset token.

## Approved Target Architecture (To Implement in Phase 3B)

```mermaid
sequenceDiagram
    participant C as Client (website / admin)
    participant API as apps/api
    participant DB as MongoDB

    C->>API: POST /auth/login { email, password, rememberMe }
    API->>DB: Verify bcrypt password hash
    API->>DB: Store hashed refreshToken (expiry 30d if rememberMe else 1d/session)
    API-->>C: Set-Cookie: accessToken (HttpOnly, 15m), refreshToken (HttpOnly) + { user }

    C->>API: GET /auth/me (cookie sent automatically)
    API-->>C: 200 { user } (or 401 if expired)

    C->>API: POST /auth/refresh-token (refreshToken cookie)
    API->>DB: Validate hashed refreshToken (rotate)
    API-->>C: Set-Cookie: new accessToken + rotated refreshToken

    C->>API: POST /auth/logout
    API->>DB: Revoke stored refreshToken
    API-->>C: Clear accessToken & refreshToken cookies
```

### Cookie Settings
- `httpOnly: true`
- `secure: process.env.COOKIE_SECURE === "true"` (`true` in production HTTPS)
- `sameSite: process.env.COOKIE_SAME_SITE || "lax"`
- **Remember Me (Login ONLY, never on Registration):** controls `refreshToken` lifetime (`30d` persistent cookie vs session/`1d` cookie).

### Hardened Password Reset Flow
1. **`POST /auth/forgot-password`:** Normalize email. Always return a generic success message (prevent email enumeration). Generate 6-digit OTP via `crypto.randomInt(100000, 1000000)`, hash with `bcrypt`, set `otpExpiresAt` = +5m, reset `otpAttempts = 0`. Enforce 60s resend cooldown and max 5 sends/24h.
2. **`POST /auth/verify-otp`:** Normalize email. Reject if expired or `otpAttempts >= 5` (lockout). Increment `otpAttempts` on mismatch. On match, clear OTP fields and issue a **short-lived (10m) single-use signed `resetToken`** (`RESET_TOKEN_SECRET`, payload `{ userId, purpose: "password-reset", jti }`).
3. **`POST /auth/reset-password`:** Verify `resetToken` signature, expiry, and `purpose`, hash new password, reject reuse of current password, revoke all existing refresh tokens so old sessions are invalidated.

### Role-Based Access Control (RBAC)
- Backend enforces `authMiddleware` (`401` if unauthenticated) → `authorize("admin")` (`403` if authenticated non-admin).
- Frontend guards (`ProtectedAdminRoute`, Next.js auth checks) are strictly for UX, never the security boundary.
