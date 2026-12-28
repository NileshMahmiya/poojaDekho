# PROJECT_CONTEXT.md — PoojaDekho

> **Single source of truth for developers and AI assistants.**  
> Read this file before starting any task. Update it after completing any task.

- **Project Name:** PoojaDekho
- **Owner:** Nilesh Mahmiya (`https://github.com/NileshMahmiya`)
- **Last Updated:** 2026-12-28
- **Current Phase:** Phase 8 Completed (HTTP integration & RBAC testing — 33/33 tests passing)
- **Next Task:** **Phase 9 — React Admin Restructuring & Fixes (`apps/admin`)**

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
| Public Website (`apps/website`) | Next.js `15.5` (App Router, **JavaScript**), React `19`, Tailwind CSS `4`, Formik, Yup, Axios, `lucide-react` |
| Admin Panel (`apps/admin`) | React `19.2.8`, Vite `8.2.0`, `react-router-dom ^7.18.2`, Axios `^1.19.0`, `html2pdf.js ^0.14.0`, ESLint `10.8` |
| Backend API (`apps/api`) | Node.js (ESM), Express `^5.2.1`, Mongoose `^9.9.1`, `bcrypt ^6`, `jsonwebtoken ^9`, `multer ^2.2`, `nodemailer ^9`, `@ishubhamx/panchangam-js ^3`, `astronomy-engine ^2.1` |
| Database | MongoDB Atlas (configured via `MONGO_URI` in gitignored `apps/api/.env`) |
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
- **Phase 3B:** Backend security & auth overhaul completed — `MONGO_URI` env connection, CORS allowlist with `credentials: true`, HttpOnly cookie auth (`accessToken` + rotated `refreshToken`), `GET /auth/me`, `POST /auth/logout`, `POST /auth/refresh-token`, signed short-lived `resetToken` + `crypto.randomInt` 6-digit OTP + 5-attempt lockout, RBAC lockdown (`403 Forbidden`) across all admin reads & catalog mutations, `userType` privilege-escalation fix, `PUT /user/update-me`, Linux `User.model.js` import fixes, `userAddress` stray `r`/param fix + `PATCH /set-default/:addressId`, `createBook` `bookCoverImage` fix, `bookedPooja` `.title` + unique `PD-*` bookingID fix, `myBookings` query fix, `traceBooking` PII redaction, HTML escaping, passwordless `createAccount` email, global error handler, `200 []` empty lists, and 13 passing `node:test` unit tests.
- **Phase 4:** Scaffolded `apps/website` (Next.js 15 App Router, JavaScript) with cohesive Hindu editorial design system (`#FFF8E9`, `#C46A24`, `#B58A3B`, `#472D22`), `Cormorant Garamond` + `DM Sans`, bespoke devotional photograph (`public/images/sacred-diya.jpg`), geometric diya/lotus/mandala SVG marks, jaali & double-hairline temple frames, reusable UI primitives (`Button`, `FormInput`, `PasswordInput`, `AlertBanner`, `Spinner`, `Container`), `ToastContext`, `AuthContext`, Axios client with `withCredentials: true` + single-flight refresh interceptor, `auth.service.js`, `pooja.service.js`, Yup `auth.schema.js`, `SiteHeader`, `SiteFooter`, `AuthShell`, themed foundation `/` and `404` page. `next build` verified cleanly (3.1s).
- **Phase 5:** Built modular 7-section Homepage (`/`): `HeroSection`, `DailyMantraBanner` (live `/daily-mantra/random-mantra`), `SacredOfferings` (live `/poojaCategory` filter tabs + `/pooja-details` cards with loading/empty/retry states), `HowItWorks` (jaali 3-step progression), `TraditionFeature` (letterpress Bhagavad Gita plate + promises), `PanchangTeaser` (printed Almanac folio + live city-selectable `/panchang/get-panchang`), `FinalCta`, and `panchang.service.js`. `next build` verified cleanly (1.7s, 145 kB First Load JS).
- **Phase 6:** Built `/login` and `/register` pages inside the shared heritage `AuthShell`, using Formik + Yup, reusable `FormInput`/`PasswordInput` (with visibility toggles), `AlertBanner`, toast notifications, warm password strength meter on registration, and **Remember Me exclusively on `/login`** (wired to HttpOnly cookie session TTL). `next build` verified cleanly (2.3s).
- **Phase 7:** Built `/forgot-password` (2-step email → 6-digit OTP verification with 60s resend cooldown, step indicator, anti-enumeration copy, in-memory `resetToken` handoff) and `/reset-password` (guarded against direct access without `resetToken`, password strength meter, visibility toggles, clears sessions & redirects to `/login`). All 5 initial Next.js website pages + themed 404 verified cleanly with `next build` (2.0s).
- **Phase 8:** Added `apps/api/tests/http-rbac.test.js` covering health, structured `404`, CORS allowlist (`403` on evil origin), auth validation & logout cookie clearing, **19-route RBAC matrix (`401` unauth / `403` normal user / admin passthrough)**, privilege-escalation protection, and real Panchang computation for Ujjain. **33/33 tests passing (601ms)**; updated `docs/API_DOCUMENTATION.md` to match verified implementation.

## 8. Ongoing Features
- None currently in progress (ready to start Phase 3B).

## 9. Pending Features (Upcoming Phases)
- **Phase 9:** React Admin refactoring into `features/*`, centralized Axios client (`withCredentials: true`), route guards, broken-link fixes.
- **Phase 10:** Cross-app integration & E2E testing.
- **Phase 11:** Security hardening, performance, SEO & production readiness.

## 10. Known Issues (Remaining — Tracked for Phase 9 & Phase 11)
1. **Admin/frontend integration & bugs (Phase 9):** `apps/admin` still uses legacy `localStorage` Bearer token auth (switch to Axios `withCredentials: true` + cookie auth in Phase 9); `home.jsx` imported as `Home` in `apps/admin/src/App.jsx` (Linux build crash); `ChangePassword.jsx` omits auth & sends `email`; `MyProfile.jsx` calls `PUT /user/update-user` without `:id` (should use `PUT /user/update-me`); `ForgotPassword.jsx` needs update for `resetToken`; `DashboardHome.jsx` has broken links (`/admin/Admin-Bookings`, `/admin/users`, `/admin/contacts`); zero route guards on `/admin`; 50/50 split between raw `fetch()` and `axios`.
2. **Database & schema improvements (future):** `pooja.price` is still `String`; `Book` does not yet reference `BookCategory`.
3. **Production hardening (Phase 11):** Add `helmet`, `express-rate-limit` on `/auth/*`, `/contact/add-enquiry`, `/search/search`, `/trace/trace`, and migrate local `uploads/` to cloud storage for scaling.
4. **Live MongoDB Atlas verification:** Run `apps/api` outside the offline sandbox to confirm Atlas IP allowlist & connection string work end-to-end.
5. **Frontend tests:** No automated tests in `apps/admin` or `apps/website` yet.

## 11. Workflow Checklist for Every Task
**Before starting:** Read `PROJECT_CONTEXT.md` → relevant `docs/*.md` → inspect affected source files.  
**After completing:** Update `PROJECT_CONTEXT.md`, `docs/DEVELOPMENT_LOG.md`, `CHANGELOG.md` (when applicable), `docs/API_DOCUMENTATION.md` (if API changed), `docs/SYSTEM_ARCHITECTURE.md` (if architecture changed), and `docs/DEVELOPMENT_ROADMAP.md`. **Then commit locally and push to GitHub (`origin main`) once remote is configured.**
