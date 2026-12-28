# Changelog

All notable changes to PoojaDekho are documented in this file.

## [Unreleased]

### Security & Fixes (Phase 3B)
- Switched `apps/api/src/db/db.js` to `process.env.MONGO_URI` and replaced wildcard CORS with allowlisted `CORS_ORIGINS` + `credentials: true`.
- Implemented HttpOnly cookie auth (`accessToken` + rotated hashed `refreshToken`), `GET /api/v1/auth/me`, `POST /api/v1/auth/logout`, and `POST /api/v1/auth/refresh-token`.
- Hardened password reset with `crypto.randomInt` 6-digit OTP, generic anti-enumeration responses, 5-attempt lockout, and short-lived signed `resetToken`.
- Locked down all admin reads and catalog/CMS mutations with `authMiddleware` + `authorize("admin")` returning `403 Forbidden`.
- Fixed `userType` privilege escalation, `User.model.js` Linux import casing, `userAddress.controller.js` stray `r` & param mismatch, `book.controller.js` `bookCoverImage` omission, `bookedPooja.controller.js` email title/unique `PD-*` bookingID/double populate, `myBookings.controller.js` query, `changePassword` scoping, `traceBooking.controller.js` PII redaction, HTML escaping in contact emails, passwordless account-created email, global error handler, and `200 []` empty-list responses.
- Added `apps/api/tests/security-auth.test.js` using Node built-in test runner.

### Added
- Initialized Git repository on `main` branch.
- Created monorepo structure (`apps/api`, `apps/admin`, `apps/website`, `packages/shared`, `docs/`).
- Added root `.gitignore`, `.env.example`, per-app `.env.example` files, and `LICENSE` (MIT).
- Added root documentation: `README.md`, `PROJECT_CONTEXT.md`, `DEVELOPMENT_GUIDELINES.md`, `CHANGELOG.md`.
- Added 13 documentation files in `docs/` covering audit, architecture, database, API, auth, security, testing, deployment, requirements, roadmap, log, overview, and decisions (ADRs).

### Changed
- Moved `backend/` → `apps/api/` (preserving existing source, `.env`, and local `uploads/`).
- Moved `frontend/vite-project/` → `apps/admin/` (preserving existing React + Vite app).

### Removed
- Removed unused duplicate `apps/admin/src/index.css` (contained debug override).
- Removed stray empty `frontend/package-lock.json` and empty `frontend/` directory.
