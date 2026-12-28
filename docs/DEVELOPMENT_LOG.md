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
