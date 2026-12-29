# Changelog

All notable changes to PoojaDekho are documented in this file.

## [Unreleased]

### Security & Fixes (Phase 3B)
- Fixed `MandalaWatermark` SSR/client float hydration mismatch and `PanchangTeaser` `masa`/`vara` object rendering in `apps/website` (`d929439`).
- Fixed conditional React Hooks crash in `apps/admin/src/pages/SinglePooja.jsx` `BookPoojaModal` during Phase 10 verification sweep.
- Switched `apps/api/src/db/db.js` to `process.env.MONGO_URI` and replaced wildcard CORS with allowlisted `CORS_ORIGINS` + `credentials: true`.
- Implemented HttpOnly cookie auth (`accessToken` + rotated hashed `refreshToken`), `GET /api/v1/auth/me`, `POST /api/v1/auth/logout`, and `POST /api/v1/auth/refresh-token`.
- Hardened password reset with `crypto.randomInt` 6-digit OTP, generic anti-enumeration responses, 5-attempt lockout, and short-lived signed `resetToken`.
- Locked down all admin reads and catalog/CMS mutations with `authMiddleware` + `authorize("admin")` returning `403 Forbidden`.
- Fixed `userType` privilege escalation, `User.model.js` Linux import casing, `userAddress.controller.js` stray `r` & param mismatch, `book.controller.js` `bookCoverImage` omission, `bookedPooja.controller.js` email title/unique `PD-*` bookingID/double populate, `myBookings.controller.js` query, `changePassword` scoping, `traceBooking.controller.js` PII redaction, HTML escaping in contact emails, passwordless account-created email, global error handler, and `200 []` empty-list responses.
- Added `apps/api/tests/security-auth.test.js` using Node built-in test runner.

### Added
- Added end-to-end Razorpay payment integration (`apps/api/src/utils/razorpay.js`, `payment.controller.js`, `payment.route.js`, `BookedPooja` payment fields, raw-body webhook HMAC verification, `apps/website/src/services/payment.service.js`, and `/checkout` page), redirecting priced bookings directly to Razorpay checkout and showing payment status + retry links in booking tracking and account history. Added env placeholders in `.env` / `.env.example`. Test suite expanded to 44/44 passing.
- Added `isMostSelling` field on `PoojaDetails`, `GET /api/v1/pooja-details/most-selling`, toggle + badge in `apps/admin` `AddPooja.jsx`, and auto-moving marquee carousel on `/` homepage.
- Added bilingual English/Hindi Panchang (`?lang=en|hi`) via `apps/api/src/utils/panchangI18n.js`, `Noto Serif Devanagari` webfont, and print-friendly `/panchang` stylesheet.
- Enabled guest + logged-in booking via `optionalAuthMiddleware` on `POST /api/v1/booking/book-pooja`; rewrote `bookingSuccessEmail.js` with prominent `PD-XXXXXXXX` `bookingID`, escaped HTML, and fixed address rendering.
- Added 10 hardcoded Sanskrit mantras (`apps/website/src/data/mantras.js`) rotating on every homepage refresh.
- Added dedicated `apps/website` pages: `/book-pooja`, `/poojas/[id]`, `/consult-panditji`, `/panchang`, `/gift-pooja`, `/about-us`, `/contact-us`, `/track-booking`, `/my-bookings`, `/my-profile`, and `/change-password` with `framer-motion` animations and zero emojis.
- Added HTTP-level integration & RBAC test suite (`apps/api/tests/http-rbac.test.js`) verifying CORS allowlist, cookie logout clearing, `resetToken` validation, 19-route RBAC matrix (`401`/`403`), and live Panchang computation — 40/40 tests passing.
- Built `/forgot-password` (2-step email → 6-digit OTP with 60s resend countdown) and `/reset-password` (in-memory signed `resetToken` guard, password strength meter, visibility toggles) inside the shared heritage `AuthShell` (Phase 7).
- Built `/login` (with Remember Me + password toggle) and `/register` (no Remember Me + password strength indicator + password toggles) using Formik + Yup inside the shared heritage `AuthShell` (Phase 6).
- Built complete 7-section editorial Homepage (`/`) in `apps/website` with live pooja category filtering, pooja offerings grid, random daily mantra banner, city-selectable live Panchang Almanac folio, jaali 3-step progression, letterpress Bhagavad Gita tradition plate, and graceful loading/empty/error states (Phase 5).
- Scaffolded `apps/website` (Next.js 15 App Router, JavaScript, Tailwind CSS v4, Formik, Yup, Axios, `lucide-react`) with cohesive Hindu editorial design system (`#FFF8E9`, `#C46A24`, `#B58A3B`, `#472D22`), bespoke diya artwork, custom geometric SVG marks, `SiteHeader`, `SiteFooter`, `AuthShell`, `AuthContext`, `ToastContext`, reusable form/UI primitives, and Axios single-flight refresh interceptor (Phase 4).
- Initialized Git repository on `main` branch.
- Created monorepo structure (`apps/api`, `apps/admin`, `apps/website`, `packages/shared`, `docs/`).
- Added root `.gitignore`, `.env.example`, per-app `.env.example` files, and `LICENSE` (MIT).
- Added root documentation: `README.md`, `PROJECT_CONTEXT.md`, `DEVELOPMENT_GUIDELINES.md`, `CHANGELOG.md`.
- Added 13 documentation files in `docs/` covering audit, architecture, database, API, auth, security, testing, deployment, requirements, roadmap, log, overview, and decisions (ADRs).

### Changed
- Redesigned `apps/website` homepage, header, footer, brand mark, and global design tokens (`#FBF4E6`, `#FFFDF8`, `#F5E9D4`, `#E65D20`, `#123229`, `#C69A52`, `#E5BE73`, `#241D18`) to match the user-provided PoojaDekho reference layout: added bespoke sunlit temple Lord Ganesha hero photograph (`apps/website/public/images/ganesha-hero.jpg`) with seamless warm-cream mask and overlapping bottom wave on desktop plus stacked unobstructed framing on mobile, top trust micro-bar with `Track Booking Status` and `Book Now` pill button, rounded `Popular Poojas` cards with inset photos and circular arrow buttons, curved deep-forest-green `Find Your Perfect Pooja` banner with 5 cream icon tiles, warm almanac `Today's Panchang` panel, `Why PoojaDekho` horizontal ribbon, diagonal `.slant-panel` `Gift a Pooja & Special Occasions` showcase, bottom consultation + dark golden CTA split row, custom `src/app/icon.svg` favicon (fixing 404), and removed unused `HowItWorksStrip.jsx`. Verified via clean `next build` (20/20 static pages) and headless Chrome screenshots at `1440×900` and `390×844` (zero overflow, all images loaded).
- Applied mandatory brand colour system across `apps/website` (`#F8F5EF`, `#EFE7DB`, `#FFFFFF`, `#E85D24`, `#183B32`, `#C69A52`, `#24221F`) with `Cormorant Garamond` + `Manrope` + `Noto Serif Devanagari`, centralized Framer Motion animation system (`src/components/ui/motion.jsx`), exact staggered hero timings, `clipPath` image reveals, distinct featured/regular pooja card hover transitions, `motion.button` interactions, and viewport-animated footer.
- Redesigned all `apps/website` pages to match the Master Prompt direction: warm ivory (`#FBF8F3`), white (`#FFFFFF`), sandstone (`#F3EDE3`), deep forest green (`#1C4532`), saffron (`#C4511D`), antique gold (`#9E7428`), charcoal (`#1C1917`), `Newsreader` + `Plus Jakarta Sans` + `Noto Serif Devanagari`, scroll-parallax hero, alternating editorial pooja carousel, live `FindPoojaDiscovery` category index (`/book-pooja?category=`), 4-step booking strip, and strict Section 16 editorial copy standards (sentence case, straight quotes, zero em/en dashes, zero emojis, zero AI vocabulary).
- Redesigned all `apps/website` pages into a futuristic **Solar Obsidian & Molten Saffron** Vedic Observatory aesthetic (`#07080D` void, smoked glass bento, `#FF6B1A`, `#F5B942`, `#22D3EE`, `Space Grotesk` + `Plus Jakarta Sans` + `Noto Serif Devanagari`) with `ScrollProgress`, cursor-tracking `SpotlightCard` bento surfaces, `layoutId` floating nav & filter pills, rotating orbital SVG rings, and crisp white `@media print` Panchang styles.
- Completely redesigned all `apps/website` pages onto the **Kashi Sandstone & Twilight Slate** design system guided by `pbakaus/impeccable` (`Fraunces` + `Plus Jakarta Sans` + `Noto Serif Devanagari`, `#FAF8F5`/`#FFFFFF`/`#F2EDE6`/`#131620`/`#C2410C`/`#9A6B26`), anchored by 4 new bespoke editorial devotional photographs (`ganga-aarti.jpg`, `havan-ritual.jpg`, `puja-thali.jpg`, `temple-sunrise.jpg`), eliminating eyebrows, double borders, side-stripe boxes, gradient buttons, and glow halos.
- Removed `EnquiryForm` from `/contact-us` so it displays only email and mobile number (`apps/website/src/data/contact.js`, shared with `SiteFooter`); kept `EnquiryForm` exclusively on `/consult-panditji`.
- Unified `apps/admin` UI across all pages, shells, auth screens, tables, and forms to match the `apps/website` heritage Hindu editorial theme (`#FFF8E9`, `#C46A24`, `#B58A3B`, `#472D22`, `Cormorant Garamond` + `DM Sans`).
- Improved admin role detection (case-insensitive) and **Admin Panel** button visibility/routing on profile dropdowns across both `apps/admin` and `apps/website` (`/admin`, desktop & mobile).
- Migrated `apps/admin` to HttpOnly cookie auth with centralized `apiClient.js`, `AuthContext`, `ProtectedRoute`/`ProtectedAdminRoute`, normalized `/admin/*` routes, real admin header/logout, and fixed `home.jsx` casing, `Login`, `ForgotPassword` (`resetToken`), `ChangePassword`, `MyProfile` (`/update-me`), `DashboardHome` links, and `ManageSamagriList` delete fallback (Phase 9).
- Moved `backend/` → `apps/api/` (preserving existing source, `.env`, and local `uploads/`).
- Moved `frontend/vite-project/` → `apps/admin/` (preserving existing React + Vite app).

### Removed
- Removed `daily-mantra` model, controller, and route from `apps/api` (plus `totalMantras` from dashboard metrics) and removed `Daily Mantras` / `Devotional Books` sidebar links from `apps/admin`.
- Removed obsolete 7 legacy homepage components in `apps/website/src/components/home/` after replacing `/` with the new 6-section flow.
- Removed backend modules for `book`, `bookCategory`, `samagri-item`, `quantity-type`, `samagriList`, and `upload.middleware.js` (16 files) from `apps/api` (local gitignored `uploads/` untouched).
- Standardized all 7 remaining Mongoose models (`User`, `PoojaCategory`, `PoojaDetails`, `BookedPooja`, `UserAddress`, `ContactUs`, `DailyMantra`) and all remaining controllers with `apiResponse.js`, `asyncHandler.js`, ReDoS-safe `escapeRegex`, bounded pagination, `ObjectId` checks, `select: false` secrets, indexes, and explicit `createdBy: "self" | "admin"` + `createdByAdmin` tracking on `User`. Test suite expanded to 38/38 passing.
- Removed unused duplicate `apps/admin/src/index.css` (contained debug override).
- Removed stray empty `frontend/package-lock.json` and empty `frontend/` directory.
