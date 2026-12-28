# Development Log — PoojaDekho

## 2026-12-28 — Phase 1 & Phase 2: Audit & Architecture Plan
- Performed full read-only audit of `backend/` (12 models, 18 routers, 18 controllers, middleware, config, utils) and `frontend/vite-project/` (30 page files, 17,593 LOC, layouts, components, styles).
- Identified critical security gaps (`userType` privilege escalation, unprotected admin/mutation routes, hardcoded DB URI, wildcard CORS, OTP weaknesses, public tracking PII) and runtime/build bugs (Linux import casing, stray `r` in `userAddress`, missing `bookCoverImage` save, `selectedPooja.name`, missing auth header in `ChangePassword.jsx`, missing `:id` in `MyProfile.jsx`, broken Dashboard links).
- Finalized and obtained approval on monorepo layout, JavaScript for Next.js, HttpOnly cookie + refresh token auth, hardened reset flow, temporary retention of legacy public pages in `apps/admin`, Git init & cleanup, and RBAC lockdown schedule.

## 2026-12-28 — Phase 3: Git Init, Restructuring & Documentation Baseline
- Initialized Git repository on `main` branch (`NileshMahmiya`).
- Moved `backend/` → `apps/api/` (preserving `.env` and local `uploads/`).
- Moved `frontend/vite-project/` → `apps/admin/`.
- Removed unused duplicate `apps/admin/src/index.css` and empty stray `frontend/package-lock.json`; removed empty `frontend/`.
- Created `apps/website/` and `packages/shared/` placeholders with READMEs.
- Added root `.gitignore`, `.env.example`, `LICENSE` (MIT), per-app `.env.example` files.
- Created root documentation (`README.md`, `PROJECT_CONTEXT.md`, `DEVELOPMENT_GUIDELINES.md`, `CHANGELOG.md`) and all 13 `docs/*.md` files.
- **Next:** Phase 3B — Critical backend security fixes, HttpOnly cookie auth + `/me` + `/logout` + refresh tokens, hardened password reset, RBAC lockdown, and confirmed bug fixes.

## 2026-12-28 — Phase 3B: Critical Backend Security, Auth & Bug Fixes
- Configured local Git identity (`Nilesh Mahmiya <nileshmahmiya111@gmail.com>`) and committed Phase 3 baseline (`958fabe`).
- Updated gitignored `apps/api/.env` with `MONGO_URI` (Atlas), `CORS_ORIGINS`, `NODE_ENV`, and CSPRNG secrets for `JWT_REFRESH_SECRET` and `RESET_TOKEN_SECRET`.
- Added zero-dependency utilities: `src/utils/cookies.js`, `src/utils/tokens.js`, `src/utils/escapeHtml.js`, and `src/middleware/error.middleware.js`.
- Fixed `db.js` (`MONGO_URI`), `server.js` (default `8000`, `await connectDb()`), `package.json` (`main`, `start`, `test`), `app.js` (CORS allowlist + `credentials: true` + 404/error handlers).
- Updated `User.model.js` (`otpAttempts`, `refreshTokens[]`) and `booked.pooja.model.js` (`bookingID` unique index).
- Upgraded `auth.controller.js` + `auth.route.js` to HttpOnly cookies + rotated hashed refresh tokens + `GET /me` + `POST /logout` + `POST /refresh-token` + generic `forgot-password` + `crypto.randomInt` 6-digit OTP + 5-attempt lockout + signed 10m `resetToken` + `changePassword` scoped to `req.user._id`.
- Fixed `authorization.middleware.js` (`403 Forbidden` + `!req.user` guard) and `auth.middleware.js` (HttpOnly cookie or Bearer header).
- Locked down all admin reads & catalog/CMS mutations across 12 routers.
- Fixed confirmed bugs: `User.model.js` import casing, `user.controller.js` privilege escalation + passwordless `createAccount.email.js` + `PUT /user/update-me`, `userAddress.controller.js` stray `r` + param mismatch + `PATCH /set-default/:addressId`, `book.controller.js` `bookCoverImage` save, `bookedPooja.controller.js` `.title`/CSPRNG `bookingID`/double populate/`console.group`, `myBookings.controller.js`, `traceBooking.controller.js` PII redaction, `contact-us.controller.js` HTML escaping & pagination, and `200 []` empty lists.
- Added `apps/api/tests/security-auth.test.js` (`node --test`).
- **Next:** Phase 4 — Next.js Public Website Foundation (`apps/website`, JavaScript).
