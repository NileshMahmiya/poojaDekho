# PROJECT_CONTEXT.md — PoojaDekho

> **Single source of truth for developers and AI assistants.**  
> Read this file before starting any task. Update it after completing any task.

- **Project Name:** PoojaDekho
- **Owner:** Nilesh Mahmiya (`https://github.com/NileshMahmiya`)
- **Last Updated:** 2026-12-28
- **Current Phase:** Phase 3 Completed (Git init, monorepo restructuring, docs baseline)
- **Next Task:** **Phase 3B — Critical Backend Security, Auth & Bug Fixes**

---

## 1. Project Overview

PoojaDekho is a devotional services platform where devotees can discover and book poojas, view Panchang timings, browse devotional books & samagri lists, submit consultation/contact inquiries, and track bookings. Administrators manage bookings, inquiries, users, pooja categories/packages, samagri catalogs, daily mantras, and devotional books.

## 2. Overall Architecture

Simple zero-overhead monorepo (independent `package.json` per app, no Turborepo/Nx/pnpm workspaces yet):

1. **`apps/website`** — New **Next.js (App Router, JavaScript)** public website. Initial scope: `/`, `/login`, `/register`, `/forgot-password`, `/reset-password`.
2. **`apps/admin`** — Existing **React 19 + Vite 8** admin panel (will NOT be migrated to Next.js). Temporarily retains existing public pages (`ViewPooja`, `SinglePooja`, `ViewBooks`, `FullPanchang`, `ContactUs`, `AboutUs`, `GiftPooja`, `TrackBooking`, `ClientSamagriLists`, `ClientSingleSamagriList`, `MyProfile`, `MyBookings`, `ChangePassword`) until they migrate to `apps/website`.
3. **`apps/api`** — Existing **Express 5 + MongoDB/Mongoose 9** REST API under `/api/v1/*`.
4. **`packages/shared`** — Placeholder reserved only for genuine cross-app code later.

## 3. Technology Stack

| Layer | Technology |
|---|---|
| Public Website (`apps/website`) | Next.js (App Router, **JavaScript**), Tailwind CSS, Formik, Yup, Axios *(planned — Phase 4)* |
| Admin Panel (`apps/admin`) | React `19.2.8`, Vite `8.2.0`, `react-router-dom ^7.18.2`, Axios `^1.19.0`, `html2pdf.js ^0.14.0`, ESLint `10.8` |
| Backend API (`apps/api`) | Node.js (ESM), Express `^5.2.1`, Mongoose `^9.9.1`, `bcrypt ^6`, `jsonwebtoken ^9`, `multer ^2.2`, `nodemailer ^9`, `@ishubhamx/panchangam-js ^3`, `astronomy-engine ^2.1` |
| Database | MongoDB (currently hardcoded `mongodb://localhost:27017/testpoojadekho` — fixing in Phase 3B) |
| External Services | Gmail SMTP (Nodemailer), Geoapify autocomplete API |

## 4. Actual Repository Structure

```text
pooja_dekho/
├── apps/
│   ├── api/           # Moved from backend/ (src/, server.js, uploads/ [gitignored], .env [gitignored])
│   ├── admin/         # Moved from frontend/vite-project/ (src/, public/, vite.config.js, eslint.config.js)
│   └── website/       # Placeholder for Next.js App Router (JS) app (Phase 4)
├── packages/shared/   # Placeholder only
├── docs/              # 13 living documentation files
├── PROJECT_CONTEXT.md
├── DEVELOPMENT_GUIDELINES.md
├── README.md
├── CHANGELOG.md
├── .env.example
├── .gitignore
└── LICENSE
```

## 5. Existing Implementation Snapshot

### Backend (`apps/api`)
- **12 Models:** `User`, `PoojaDetails`, `PoojaCategory`, `BookedPooja`, `Book`, `BookCategory`, `ContactUs`, `DailyMantra`, `QuantityType`, `SamagriItem`, `SamagriList`, `UserAddress`.
- **18 Routers mounted under `/api/v1`:** `poojaCategory`, `book`, `admin`, `qt-type`, `samagri-item`, `pooja-details`, `daily-mantra`, `panchang`, `user`, `auth`, `booking`, `address`, `contact`, `search`, `myBookings`, `trace`, `samagriList`, `book-category`.
- **Media:** Local Multer uploads under `apps/api/uploads/` (13 book covers, 13 PDFs, 19 pooja photos, 7 thumbnails). Gitignored; files preserved locally.

### Frontend (`apps/admin`)
- 30 flat page files in `src/pages/` (~17,593 LOC), 2 shared components (`Navbar.jsx`, `Footer.jsx`), 1 layout (`AdminLayout.jsx`).
- Styling currently uses `src/App.css` (dark maroon legacy theme) + heavy inline styles. Unused duplicate `src/index.css` was removed in Phase 3.
- `AddPanditji.jsx` is a UI-only stub (no backend model/API).
- Branding currently says "Divine Pooja" in UI/emails (to be updated to "PoojaDekho").

## 6. Approved Architecture & Security Decisions

| Decision | Choice |
|---|---|
| `apps/website` language | **JavaScript** (Next.js App Router) |
| Auth token strategy | **HttpOnly cookies + `/auth/me` + `/auth/logout` + refresh tokens** (Phase 3B) |
| Password reset flow | **Signed short-lived `resetToken`** from `/verify-otp` + **`crypto.randomInt` 6-digit OTP** + **wrong-attempt lockout** (Phase 3B) |
| Legacy public pages in `apps/admin` | **Temporarily kept** until migrated to `apps/website` |
| Backend RBAC lockdown | Lock all admin reads & catalog mutations with `authMiddleware` + `authorize("admin")` (`403`) in Phase 3B |
| Website styling & forms | Tailwind CSS + Formik + Yup + devotional palette (`#FFF8E9`, `#C46A24`, `#B58A3B`, `#472D22`) |
| Git & cleanup | Git initialized on `main`, `apps/api/uploads/` gitignored, unused `index.css` & stray `frontend/package-lock.json` removed |

Full ADRs live in [docs/DECISIONS.md](./docs/DECISIONS.md).

## 7. Completed Features / Milestones
- Existing backend CRUD modules (12 models, 18 routers) + Panchangam & Geoapify integration.
- Existing React admin + legacy devotee views.
- **Phase 1:** Full read-only audit of backend and frontend.
- **Phase 2:** Architecture, auth strategy, and roadmap finalized & approved.
- **Phase 3:** Git initialized, monorepo restructured (`apps/api`, `apps/admin`, `apps/website`, `packages/shared`), unused files removed, `.gitignore`/`.env.example`/`LICENSE` added, full documentation baseline created.

## 8. Ongoing Features
- None currently in progress (ready to start Phase 3B).

## 9. Pending Features (Upcoming Phases)
- **Phase 3B:** Backend security fixes, HttpOnly cookie + refresh token auth, `/auth/me`, `/auth/logout`, hardened OTP/reset flow, RBAC enforcement, confirmed bug fixes.
- **Phase 4:** Next.js `apps/website` foundation (JS, App Router, Tailwind CSS, Formik, Yup, design tokens, reusable UI components).
- **Phase 5:** Premium devotional Homepage (`/`).
- **Phase 6:** Login (`/login` with Remember Me) & Registration (`/register`, no Remember Me).
- **Phase 7:** Forgot Password (`/forgot-password`) & Reset Password (`/reset-password`).
- **Phase 8:** Backend integration & auth testing across both frontends.
- **Phase 9:** React Admin refactoring into `features/*`, centralized Axios client, route guards, broken-link fixes.
- **Phase 10:** Cross-app integration & E2E testing.
- **Phase 11:** Security hardening, performance, SEO & production readiness.

## 10. Known Issues (Tracked for Phase 3B & Phase 9)
1. **Privilege escalation:** `apps/api/src/controller/user.controller.js` `updateUser` assigns `user.userType = req.body.userType`.
2. **Unprotected routes:** Only `GET /api/v1/admin/` uses `authMiddleware` + `authorization`; all other admin reads and mutations are unauthenticated.
3. **Hardcoded DB URI & wildcard CORS:** `apps/api/src/db/db.js` hardcodes localhost URI; `apps/api/src/app.js` sets `origin: "*"`.
4. **Linux case-sensitivity bugs:** `User.model.js` imported as `user.model.js` in 3 controllers; `home.jsx` imported as `Home` in `apps/admin/src/App.jsx`.
5. **Runtime bugs in `apps/api`:** Stray `r` in `userAddress.controller.js` line 20; `getSingleAddress` reads `addressId` vs route `:id`; `createBook` omits `bookCoverImage`; `bookedPooja.controller.js` uses `selectedPooja.name` instead of `.title`, double-populates `pooja`, uses `Math.random()` bookingID, and calls `console.group`; `genrateOtp.js` can generate 7-digit OTPs; `changePassword` trusts `req.body.email` & returns `status: "false"`; `authorization.middleware.js` returns `401` instead of `403`.
6. **Public tracking PII exposure:** `GET /api/v1/trace/trace` returns full booking PII.
7. **Admin/frontend bugs:** `ChangePassword.jsx` omits `Authorization` header; `MyProfile.jsx` calls `PUT /user/update-user` without `:id`; `DashboardHome.jsx` has broken links (`/admin/Admin-Bookings`, `/admin/users`, `/admin/contacts`); zero route guards on `/admin`; 50/50 split between raw `fetch()` and `axios`.
8. **Empty-list status codes:** Several `fetchAll*` controllers return `404` instead of `200 []`.
9. **No automated tests** in any app yet.

## 11. Workflow Checklist for Every Task
**Before starting:** Read `PROJECT_CONTEXT.md` → relevant `docs/*.md` → inspect affected source files.  
**After completing:** Update `PROJECT_CONTEXT.md`, `docs/DEVELOPMENT_LOG.md`, `CHANGELOG.md` (when applicable), `docs/API_DOCUMENTATION.md` (if API changed), `docs/SYSTEM_ARCHITECTURE.md` (if architecture changed), and `docs/DEVELOPMENT_ROADMAP.md`.
