# PROJECT_CONTEXT.md — PoojaDekho

> **Single source of truth for developers and AI assistants.**  
> Read this file before starting any task. Update it after completing any task.

- **Project Name:** PoojaDekho
- **Owner:** Nilesh Mahmiya (`https://github.com/NileshMahmiya`)
- **Last Updated:** 2026-12-30
- **Current Phase:** React Admin Panel Complete Overhaul Finished (`apps/admin`)
- **Next Task:** **Paste Razorpay keys into `.env`, run end-to-end live test (`apps/api` + `apps/website` + `apps/admin`), then Phase 11 (Production Readiness)**

---

## 1. Project Overview

PoojaDekho is a devotional services platform where devotees can discover and book poojas, view Panchang timings, browse devotional books & samagri lists, submit consultation/contact inquiries, and track bookings. Administrators manage bookings, inquiries, users, pooja categories/packages, samagri catalogs, daily mantras, and devotional books.

## 2. Overall Architecture

Simple zero-overhead monorepo (independent `package.json` per app, no Turborepo/Nx/pnpm workspaces yet):

1. **`apps/website`** — **Next.js 15.5 (App Router, JavaScript)** public website. Live routes: `/`, `/book-pooja`, `/poojas/[id]`, `/consult-panditji`, `/panchang` (print-friendly EN/HI), `/gift-pooja`, `/about-us`, `/contact-us`, `/track-booking`, `/my-bookings`, `/my-profile`, `/change-password`, `/login`, `/register`, `/forgot-password`, `/reset-password`.
2. **`apps/admin`** — Existing **React 19 + Vite 8** admin panel (will NOT be migrated to Next.js). Temporarily retains legacy public pages until fully retired; `Daily Mantras` and `Devotional Books` sidebar links removed, and `AddPooja` supports the `isMostSelling` toggle.
3. **`apps/api`** — Existing **Express 5 + MongoDB/Mongoose 9** REST API under `/api/v1/*`.
4. **`packages/shared`** — Placeholder reserved only for genuine cross-app code later.

## 3. Technology Stack

| Layer | Technology |
|---|---|
| Public Website (`apps/website`) | Next.js `15.5` (App Router, **JavaScript**), React `19`, Tailwind CSS `4`, `framer-motion ^15.0.3`, Formik, Yup, Axios, `lucide-react`, **`Cormorant Garamond` + `Manrope` + `Noto Serif Devanagari`** |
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
- **6 Active Models:** `User` (`createdBy: "self" | "admin"`, `createdByAdmin`, `isActive`, `select: false` secrets), `PoojaDetails` (includes `isMostSelling` Boolean), `PoojaCategory`, `BookedPooja` (supports guest & logged-in bookings with unique `PD-XXXXXXXX` `bookingID`), `ContactUs`, `UserAddress`.
- **13 Routers mounted under `/api/v1`:** `poojaCategory`, `admin`, `pooja-details` (includes `GET /most-selling`), `panchang` (supports `?lang=en|hi` via `src/utils/panchangI18n.js`), `user`, `auth`, `booking` (`optionalAuthMiddleware` on `POST /book-pooja`), `payment` (Razorpay checkout summary, create-order, HMAC verify, mark-failed, raw-body webhook), `address`, `contact`, `search`, `myBookings`, `trace`.
- **Removed Modules:** `book`, `bookCategory`, `samagri-item`, `qt-type`, `samagriList`, `daily-mantra`, and `upload.middleware.js` (book Multer). All removed routes return `404`.
- **Media:** Local Multer uploads under `apps/api/uploads/` (gitignored; files preserved locally).

### Frontend (`apps/admin`)
- Pure, focused React 19 + Vite 8 Admin Panel (**legacy public user pages and dead `book`/`mantra`/`samagri*` files removed** — root `/` redirects to `/admin`).
- 8 active pages: `Login`, `ForgotPassword`, `DashboardHome`, `AdminBookings` (with Razorpay `amount`, `paymentStatus`, `razorpayOrderId`, `razorpayPaymentId`, `paidAt`), `ManageInquiries`, `ManageUsers` (dual user/admin creation), `AddPoojaCategory` (`showOnHomepage` toggle), and `AddPooja` (`isMostSelling` toggle + photo uploads).
- All active pages use centralized `apiClient.js` (HttpOnly cookies + single-flight `/auth/refresh-token`).
- **Styling:** Exact parity with `apps/website` (`#FBF4E6` cream, `#FFFDF8` ivory, `#F5E9D4` sandstone, `#123229` deep forest green sidebar & auth panel, `#E65D20` saffron pills, `#C69A52` / `#E5BE73` antique gold, `Cormorant Garamond` + `Manrope`, `lucide-react` icons, zero emojis).
- Production bundle reduced from `1.65 MB` to **`355.79 kB`** (`108.31 kB` gzip).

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
- **Phase 9:** Upgraded `apps/admin` to HttpOnly cookie auth without breaking working CRUD: added `services/apiClient.js` (Axios `withCredentials: true` + single-flight refresh), `utils/media.js`, `context/AuthContext.jsx`, `components/auth/ProtectedRoute.jsx` (`ProtectedRoute` & `ProtectedAdminRoute`), and cookie-forwarding shim in `main.jsx`. Fixed `home.jsx` Linux casing crash, normalized `/admin/*` kebab-case routes (with backwards-compatible redirects), updated `AdminLayout` (real user, working Logout, sidebar toggle, active states, PoojaDekho branding), `Navbar`, `Login` (Remember Me + password toggle + role redirect), `ForgotPassword` (`resetToken`), `ChangePassword` (cookie auth, no email field), `MyProfile` (`PUT /user/update-me`), `DashboardHome` broken links, `AdminBookings`/`MyBookings` credentials, `ManageSamagriList` broken GET delete fallback, and `index.html` title. `vite build` verified cleanly (406ms).
- **Phase 10:** Fixed live `BrandMark.jsx` Mandala SVG hydration mismatch and `PanchangTeaser.jsx` `masa`/`vara` rendering bug (`d929439`); ran full verification sweep (`apps/api`: **33/33 tests pass**; `apps/website`: `next build` clean in 1.4s; `apps/admin`: `vite build` clean in 272ms); caught and fixed real conditional React Hooks crash in `apps/admin/src/pages/SinglePooja.jsx` (`BookPoojaModal`).
- **Phase 9B (Admin UI Parity):** Brought ALL pages and shells of `apps/admin` onto the exact Next.js heritage Hindu editorial UI (`App.css`, `index.html`, `BrandMark.jsx`, `AuthShell.jsx`, `AdminLayout.jsx`, `Navbar.jsx`, `Footer.jsx`, `ProtectedRoute.jsx`, `Login`, `SignUp`, `ForgotPassword`, `ChangePassword`, `DashboardHome`, plus 866 color/font updates across all 24 remaining pages) and ensured the **Admin Panel** button shows clearly on the profile dropdown for admin users in both `apps/admin` and `apps/website` (pointing to `/admin`, desktop + mobile, case-insensitive role check).
- **Backend Cleanup & Industry Standardization:** Removed all 16 files for `book`, `bookCategory`, `samagri-item`, `quantity-type`, `samagriList`, and `upload.middleware.js`; added `src/utils/apiResponse.js` & `src/utils/asyncHandler.js`; standardized all remaining Mongoose models (`select: false` secrets, `toJSON` sanitization, indexes, `createdBy: "self"|"admin"`, `createdByAdmin`, `isActive` on `User`) and controllers.
- **Website Overhaul, Contact Simplification & Rich Visual Upgrade:**
  - Deleted `daily-mantra` model/controller/route from `apps/api`; added 10 hardcoded Sanskrit mantras in `apps/website/src/data/mantras.js` rotating on every homepage refresh.
  - Added `isMostSelling` on `PoojaDetails`, `GET /api/v1/pooja-details/most-selling`, toggle + badge in `apps/admin/src/pages/AddPooja.jsx`, and auto-moving marquee carousel on `/`.
  - Added `apps/api/src/utils/panchangI18n.js` and `?lang=en|hi` support in `panchang.controller.js`, paired with `Noto Serif Devanagari` font and print-friendly `/panchang` stylesheet.
  - Enabled guest + logged-in booking via `optionalAuthMiddleware` on `POST /api/v1/booking/book-pooja`; rewrote `bookingSuccessEmail.js`.
  - Removed the enquiry form from `/contact-us` so it displays **only email and mobile number** (`src/data/contact.js`, shared with `SiteFooter`); kept `EnquiryForm` exclusively on `/consult-panditji`.
  - Applied mandatory brand colour tokens across `apps/website`: warm ivory `#F8F5EF`, sandstone `#EFE7DB`, white `#FFFFFF`, deep saffron `#E85D24`, forest green `#183B32`, antique gold `#C69A52`, charcoal `#24221F` (`globals.css` CSS vars + `@theme`, zero stray hex codes), paired with `Cormorant Garamond` + `Manrope` + `Noto Serif Devanagari`.
- **Razorpay Payment & Checkout Flow:**
  - Installed `razorpay` SDK in `apps/api`, added empty placeholders for `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` in `apps/api/.env` + `.env.example`, and `NEXT_PUBLIC_RAZORPAY_KEY_ID` in `apps/website/.env.local` + `.env.example`.
  - Extended `BookedPooja` with `amount`, `currency`, `paymentStatus` (`pending|paid|failed|not_required`), `razorpayOrderId`, `razorpayPaymentId`, `razorpaySignature` (`select: false`), `paidAt`.
  - Created `src/utils/razorpay.js`, `src/controller/payment.controller.js`, and `src/router/payment.route.js` mounted at `/api/v1/payment` (server-side price calculation, constant-time HMAC-SHA256 verification, raw-body webhook support, idempotent confirmation email after verified payment).
  - Built `/checkout` (`CheckoutClient.jsx` + `payment.service.js`), updated `BookingForm.jsx` to redirect priced bookings to `/checkout?bookingId=...`, and added payment status badges + `Pay ₹X` retry links in `TrackBookingClient.jsx` and `MyBookingsClient.jsx`.
  - Verified: `apps/api` **44/44 tests passing**, `apps/website` `next build` clean (19/19 static pages).
  - Verified: `apps/api` **40/40 tests passing**, `apps/admin` `vite build` clean (450ms), `apps/website` `next build` clean (3.5s, 18/18 static pages, 0 emojis, 0 eyebrow props).

## 8. Ongoing Features
- None currently in progress (ready to start Phase 3B).

## 9. Pending Features (Upcoming Phases)
- **Phase 11:** Security headers, rate limiting, SEO/sitemap, deployment verification, and production readiness.

## 10. Known Issues (Remaining — Tracked for Phase 10 & Phase 11)
1. **Admin modularization backlog (non-blocking):** Existing large CRUD pages (`AddPooja.jsx`, `ManageSamagriList.jsx`, etc.) work with HttpOnly cookies via `main.jsx` shim; splitting them into `features/*` with shared `DataTable`/`Modal` primitives can proceed incrementally post-MVP without blocking launch.
2. **Database & schema improvements (future):** `pooja.price` is still `String`; `Book` does not yet reference `BookCategory`.
3. **Production hardening (Phase 11):** Add `helmet`, `express-rate-limit` on `/auth/*`, `/contact/add-enquiry`, `/search/search`, `/trace/trace`, and migrate local `uploads/` to cloud storage for scaling.
4. **Live MongoDB Atlas verification:** Run `apps/api` locally against Atlas to confirm IP allowlist & live CRUD end-to-end.
5. **Frontend tests:** No automated UI tests in `apps/admin` or `apps/website` yet.

## 11. Workflow Checklist for Every Task
**Before starting:** Read `PROJECT_CONTEXT.md` → relevant `docs/*.md` → inspect affected source files.  
**After completing:** Update `PROJECT_CONTEXT.md`, `docs/DEVELOPMENT_LOG.md`, `CHANGELOG.md` (when applicable), `docs/API_DOCUMENTATION.md` (if API changed), `docs/SYSTEM_ARCHITECTURE.md` (if architecture changed), and `docs/DEVELOPMENT_ROADMAP.md`. **Then commit locally and push to GitHub (`origin main`) once remote is configured.**
