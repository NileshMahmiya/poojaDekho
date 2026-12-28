# Architectural Decisions Log (ADRs) — PoojaDekho

## ADR-001: Zero-Overhead Monorepo Structure
- **Date:** 2026-12-28 | **Status:** Approved
- **Decision:** Organize as `apps/api`, `apps/admin`, `apps/website`, and placeholder `packages/shared`, each with its own `package.json`. No Turborepo/Nx/pnpm workspace tooling initially.
- **Rationale:** Matches team size and avoids tooling complexity while keeping clean independent app boundaries.

## ADR-002: Next.js Public Website in JavaScript (App Router)
- **Date:** 2026-12-28 | **Status:** Approved
- **Decision:** Build `apps/website` with Next.js App Router using **JavaScript** (not TypeScript), Tailwind CSS, Formik, and Yup.
- **Rationale:** User preference; keeps language consistent with existing `apps/api` and `apps/admin` codebases.

## ADR-003: Keep React + Vite for Admin Panel
- **Date:** 2026-12-28 | **Status:** Approved
- **Decision:** Keep `apps/admin` on React 19 + Vite 8. Do not migrate it to Next.js. Temporarily retain existing public devotee pages inside `apps/admin` until migrated to `apps/website`.
- **Rationale:** Preserves working functionality and avoids unnecessary rewrites.

## ADR-004: Preserve Existing Express 5 + MongoDB Backend
- **Date:** 2026-12-28 | **Status:** Approved
- **Decision:** Keep `apps/api` on Express 5 + Mongoose 9. Fix confirmed bugs and harden security incrementally rather than rewriting.

## ADR-005: HttpOnly Cookies + Refresh Tokens + Auth Endpoints
- **Date:** 2026-12-28 | **Status:** Approved (Implemented in Phase 3B)
- **Decision:** Upgrade auth from JSON Bearer token to **HttpOnly cookies** (short-lived access token + rotated hashed refresh token), plus `GET /api/v1/auth/me`, `POST /api/v1/auth/logout`, and `POST /api/v1/auth/refresh-token`. `rememberMe` on Login only controls persistent vs short/session refresh cookie lifetime.
- **Rationale:** Protects tokens from XSS and supports proper session revocation.

## ADR-006: Hardened OTP & Signed Short-Lived Reset Token
- **Date:** 2026-12-28 | **Status:** Approved (Implemented in Phase 3B)
- **Decision:** Replace `Math.random()` OTP with `crypto.randomInt(100000, 1000000)`, add wrong-attempt lockout (5 attempts), prevent email enumeration on `/forgot-password`, and replace persistent `isOtpVerified` boolean with a short-lived signed `resetToken` returned by `/verify-otp` and required by `/reset-password`.

## ADR-007: Backend RBAC Lockdown
- **Date:** 2026-12-28 | **Status:** Approved (Implemented in Phase 3B)
- **Decision:** Enforce `authMiddleware` (`401`) and `authorize("admin")` (`403`) on all admin reads and catalog/CMS mutations. Strip `userType` from self-profile updates.

## ADR-008: Keep Uploads Local & Gitignored for Now
- **Date:** 2026-12-28 | **Status:** Approved
- **Decision:** Add `apps/api/uploads/` to `.gitignore` while keeping existing local files intact on disk. Revisit S3/Cloudinary in Phase 11.
