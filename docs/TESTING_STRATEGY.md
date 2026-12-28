# Testing Strategy — PoojaDekho

## Current State
- No automated test suites exist in `apps/api` or `apps/admin`.

## Planned Testing Pyramid
1. **API / Integration Tests (`apps/api`, Phase 3B & Phase 8):**
   - Tool: Node built-in test runner (`node --test`) or Vitest/Supertest.
   - Priority coverage:
     - Auth: signup (forces `userType: "user"`), login (sets HttpOnly cookies, Remember Me TTL), `/auth/me`, `/auth/refresh-token` rotation, `/auth/logout` revocation.
     - Password reset: 6-digit OTP, cooldown, 5 wrong-attempt lockout, expired OTP, invalid `resetToken`, successful reset revokes refresh tokens.
     - RBAC matrix: unauth → `401`, normal user on admin endpoints → `403`, admin → `200`.
     - Regression checks: `updateUser` cannot escalate `userType`, `createBook` saves `bookCoverImage`, `addAddress` works without `ReferenceError`.
2. **Component & Form Tests (`apps/website` & `apps/admin`, Phases 6–10):**
   - Formik + Yup validation rules, password visibility toggle, Remember Me present ONLY on `/login`.
   - Error banner and loading state behavior.
3. **End-to-End Verification (Phase 10):**
   - Devotee: visit `/` → register → login → refresh session → forgot/reset password → logout.
   - Admin: login at `apps/admin` → verify Dashboard stats → CRUD pooja/category/book/samagri/mantra → update booking & inquiry status.
   - Security: verify non-admin cannot access admin panel or call admin APIs.
4. **Build & Lint Gates:**
   - Every PR/phase runs `eslint` and `build` for affected frontends and syntax/test checks for `apps/api`.
