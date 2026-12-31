# Development Log — PoojaDekho

## 2026-12-31 — Animated Admin Dashboard & Typographic Sidebar (`apps/admin`)
- Installed `framer-motion` in `apps/admin`.
- Rebuilt `AdminLayout.jsx` with pure typographic numbered links (`01–06`, zero emojis, zero generic sidebar icons), `layoutId` spring active indicator + gold left rail, smooth desktop width collapse (`264px ↔ 0px`), mobile frosted-scrim slide-over drawer, and animated route transitions.
- Rebuilt `DashboardHome.jsx` with forest-green Operations Overview masthead (rotating static-coordinate astrolabe + live radial Completion Rate gauge), spring count-up KPI cards, custom animated multi-segment SVG Bookings Donut Chart (refined forest/saffron/gold/terracotta palette), and animated Inquiry Progress horizontal bars.
- Verified with `npm --prefix apps/admin run build` (**596ms**) and headless Chrome checks (open dashboard, collapsed sidebar `closedWidth: 0`, and `390×844` mobile drawer, `errors: []`). Tightened mobile topbar pill padding after visual review.

## 2026-12-31 — Complete React Admin Panel Overhaul (`apps/admin`)
- Removed all 24 legacy public-portal and deleted-module files (`books`, `mantras`, `samagri*`, `pandits`, legacy `home`/`ViewPooja`/`FullPanchang`, `Navbar`/`Footer`); simplified `App.jsx` so `/` redirects to `/admin` with clean admin-only routes (`/login`, `/forgot-password`, `/admin/*`).
- Installed `lucide-react`, copied `temple-sunrise.jpg` & matching SVG favicon, and rebuilt `index.html`, `App.css`, `BrandMark.jsx`, `AuthShell.jsx`, `ProtectedRoute.jsx`, and `AdminLayout.jsx` onto the unified `apps/website` warm cream / deep forest green / saffron / antique gold design system (zero emojis).
- Rewrote `DashboardHome.jsx`, `AdminBookings.jsx` (added **Razorpay payment columns + dossier modal**), `ManageInquiries.jsx`, `ManageUsers.jsx`, `AddPoojaCategory.jsx` (`showOnHomepage` toggle), `AddPooja.jsx` (`isMostSelling` toggle + Multer upload), and `Login.jsx` to use centralized `apiClient.js` (HttpOnly cookies + refresh rotation).
- Verified `npm --prefix apps/admin run build` (built in **460ms**, `index.js` dropped from `700.47 kB` + `935.49 kB` `html2pdf` to **`355.79 kB` / `108.31 kB` gzip**) and inspected all 7 views in headless Chrome (`login`, `dashboard`, `bookings`, `booking-modal`, `categories`, `poojas`, `users`) with `errors: []`.

## 2026-12-30 — Homepage Category Flag & Panchang Refinements (`api` + `admin` + `website`)
- Added `showOnHomepage` (`Boolean`, default `false`, indexed) to `PoojaCategory` model & controller (`create`, `update`, and `?showOnHomepage=true` query filter), added `Display on Homepage` toggle checkboxes + badges + `credentials: "include"` in `apps/admin/src/pages/AddPoojaCategory.jsx`, and updated `FindPoojaDiscovery.jsx` + `pooja.service.js` to fetch only homepage-flagged categories.
- Removed the Print button and `@media print` Patra styles from `/panchang` (`FullPanchangClient.jsx`, `globals.css`).
- Replaced the Sun & Moon Cycle arc graphic with a paired checkerboard of **Solar Horizon** (`Sunrise → Sunset`) and **Lunar Horizon** (`Moonrise → Moonset`) ribbon cards; converted Muhurta & Daily Windows to a crisp 2-column layout.
- Replaced green/red Muhurta pills on the homepage (`PanchangSneakPeek.jsx`) with refined antique-gold / neutral charcoal editorial pills.
- Verified across all 3 apps: `apps/api` **44/44 tests passed**, `apps/admin` built cleanly (303ms), `apps/website` built cleanly (**20/20 static pages**), plus headless Chrome checks confirming zero Print button, zero Sun & Moon Cycle arc, both Horizon cards present, and `showOnHomepage=true` sent on homepage load (`errors: []`).

## 2026-12-30 — Redesigned `/panchang` Observatory & 1-Page A4 Print Patra (`apps/website`)
- Completely rebuilt `src/components/panchang/FullPanchangClient.jsx`, `src/app/panchang/page.js`, and `@media print` in `src/styles/globals.css`:
  - Deep forest-green observatory hero with rotating static-coordinate orbital rings and floating control dock (date, Geoapify city search, `EN / हिन्दी` pill toggle, `Print PDF Almanac` CTA).
  - Split Active Tithi / Active Nakshatra cards, 8-tile Core Almanac, static SVG solar horizon arc, and **gold/sandstone/charcoal Muhurta schedule** (removed green/red traffic-light pills).
  - 2×2 transition cards, interactive Day/Night Choghadiya switcher on screen, and side-by-side Day + Night Choghadiya in print.
  - Verified with `next build` (20/20 static pages), headless Chrome desktop/full/mobile captures (`sw === cw === 390`, `errors: []`), and real `Page.printToPDF` inspection confirming a balanced **single-page A4 folio (`page_count="1"`)**.

## 2026-12-30 — Redesigned `/about-us`, `/contact-us` & Simplified `/gift-pooja` (`apps/website`)
- Built `src/components/about/AboutExperience.jsx`: forest-green split hero with rotating static geometry, scroll-linked layered story imagery (`havan-ritual.jpg` + `sacred-diya.jpg`), shloka banner, 4 numbered interactive principle cards, and closing invite.
- Built `src/components/contact/ContactExperience.jsx`: forest-green curved signal stage with floating Email & Mobile Number cards (pointer-reactive shimmer, one-click `Copy`, direct `mailto:`/`tel:` pills, **zero form**), plus quick links to `/consult-panditji` and `/track-booking`.
- Simplified `src/components/gift/GiftPoojaExperience.jsx` by removing the create-card / blessing-note studio section and pairing a kinetic parallax hero with the diagonal `.slant-panel` showcase, 4 ceremony-by-occasion cards, scroll-linked 3-step timeline, and closing CTA.
- Verified all 3 pages via `next build` (20/20 static pages) and headless Chrome CDP full-page screenshots (`scrollWidth === clientWidth === 1440`, `hasForm: false` on `/contact-us`, `hasCopyCardStudio: false` on `/gift-pooja`, `imgsLoaded: true`, `errors: []`).

## 2026-12-30 — Animated Futuristic Redesign of `/gift-pooja` (`apps/website`)
- Built `src/components/gift/GiftPoojaExperience.jsx`:
  - Asymmetric hero with rotating static-coordinate lotus-diamond backdrop and interactive 3D tilting Sacred Gift Note card (`useMotionValue`, `useSpring`, `useTransform`, pointer-reactive gold shimmer).
  - Live Personalize Your Blessing Note studio (`layoutId` occasion & `Forest & Gold` / `Ivory & Saffron` finish pills, real-time card preview, clipboard copy button).
  - Diagonal `.slant-panel` 4-occasion forest-green showcase linked straight to the studio, scroll-linked drawing gold 3-step timeline, and closing `temple-sunrise.jpg` banner.
- Verified with `next build` (20/20 static pages) and headless Chrome CDP screenshots (`1440×900` desktop, full-page scroll, `390×844` mobile, theme toggle verified, `imgsLoaded: true`, zero errors, zero overflow). Fixed right text clearance on diagonal `.slant-panel` cards after visual review.

## 2026-12-30 — Animated Redesign of `/consult-panditji` (`apps/website`)
- Built `src/components/contact/ConsultationExperience.jsx` and upgraded `EnquiryForm.jsx` with rich, purposeful Framer Motion interactions while preserving `contactService.submitEnquiry` and Yup validation:
  - Forest-green hero with slowly rotating static-coordinate gold astrolabe rings and scroll-linked parallax on `puja-thali.jpg` + floating `sacred-diya.jpg` companion card.
  - Interactive 5-topic selector deck (`layoutId` spring ring) dynamically updating both a sandstone preparation checklist (`AnimatePresence`) and the form's `queryType`.
  - Scroll-linked gold 3-step timeline (`useScroll` + `useTransform`), sticky forest-green consultation brief card, animated message readiness bar, celebratory expanding gold-ring confirmation state, and FAQ accordion.
- Verified with `next build` (20/20 static pages) and headless Chrome CDP screenshots (`1440×900` desktop, full-page scroll, `390×844` mobile, topic click verified, zero runtime errors, zero overflow).

## 2026-12-30 — All Inner & Single Pages Redesigned (`apps/website`)
- Unified every inner route and shared primitive onto the reference rounded cream/forest-green/saffron design system: `PageHeader`, `Button` (pill), `FormInput`, `AlertBanner`, `LocationSearchInput`, `ToastContext`, `AuthShell`, `PoojaCatalog` (4-column `aspect-[16/10]` inset-photo `20px` cards with circular arrow buttons), `PoojaDetailClient`, `BookingForm`, `CheckoutClient`, `TrackBookingClient` (horizontal step progress bar), `FullPanchangClient`, `EnquiryForm`, `MyBookingsClient`, `MyProfileClient`, `ChangePasswordClient`, `about-us`, `gift-pooja`, `contact-us` (email + mobile only, no form), `consult-panditji`, and `not-found.js`.
- Verified all 9 primary inner pages via headless Chrome CDP screenshots with populated mock API responses (`scrollWidth === clientWidth === 1440` across every route). Fixed truncated email placeholder in `BookingForm` and switched price badges to crisp lining numerals (`font-sans font-bold tabular-nums`).

## 2026-12-30 — Reference UI Redesign & Ganesha Hero (`apps/website`)
- Implemented the user-provided PoojaDekho reference layout across `apps/website`: updated `src/styles/globals.css` (`#FBF4E6` warm cream, `#FFFDF8` ivory, `#F5E9D4` sandstone, `#E65D20` saffron, `#123229` deep forest green, `#C69A52` / `#E5BE73` gold, `#241D18` charcoal, `.slant-panel`, `.pooja-card`), `BrandMark.jsx`, `SiteHeader.jsx` (top trust micro-bar + `Book Now` pill), `SiteFooter.jsx`, `src/app/page.js`, and all 7 homepage sections (`MantraOpeningBand`, `MostSellingCarousel`, `FindPoojaDiscovery`, `PanchangSneakPeek`, `WhyChooseUs`, `WhyGiftPooja`, `ClosingInvite`).
- Generated bespoke 16:9 sunlit sandstone temple Lord Ganesha hero photograph (`apps/website/public/images/ganesha-hero.jpg`), inspected iconography at high resolution, and added `apps/website/src/app/icon.svg` to eliminate browser `/favicon.ico` 404s.
- Removed unused `apps/website/src/components/home/HowItWorksStrip.jsx`.
- Preserved all product rules: zero emojis, zero fake testimonials/pandits/books, `/contact-us` email + mobile only (no form), Razorpay `/checkout` flow intact.
- Verified with clean `npm --prefix apps/website run build` (20/20 static pages) and headless Chrome CDP screenshots (`1440×900` desktop, full-page scroll, `390×844` mobile, `/contact-us`, `/checkout`). Caught and fixed mobile hero text overlap (switched `< lg` to stacked unobstructed hero image), desktop bottom wave overlap, `FindPoojaDiscovery` mobile/desktop contrast, and `/favicon.ico` 404. Confirmed zero horizontal overflow and `complete: true` on all 9 rendered `<img>` elements.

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

## 2026-12-28 — Phase 4: Next.js Public Website Foundation (`apps/website`)
- Pushed baseline & Phase 3B commits to `https://github.com/NileshMahmiya/poojaDekho.git`.
- Scaffolded `apps/website` with Next.js 15.5 (App Router, JavaScript), React 19, Tailwind CSS v4, Axios, Formik, Yup, and `lucide-react`.
- Crafted cohesive heritage Hindu-inspired design system in `src/styles/globals.css`: Cream `#FFF8E9`, Saffron `#C46A24`, Antique Gold `#B58A3B`, Sandalwood Brown `#472D22`, `Cormorant Garamond` + `DM Sans`, temple double-hairline frames, jaali lattice bands, arch framing, and `prefers-reduced-motion` support.
- Generated bespoke editorial devotional photograph (`public/images/sacred-diya.jpg`) and crafted custom geometric diya/lotus/mandala SVG marks in `src/components/ui/BrandMark.jsx`.
- Added `src/services/apiClient.js` (`withCredentials: true` + single-flight `/auth/refresh-token` retry), `auth.service.js`, `pooja.service.js`, `auth.schema.js` (Yup), `AuthContext`, `ToastContext`, reusable UI primitives (`Button`, `FormInput`, `PasswordInput`, `AlertBanner`, `Spinner`, `Container`), shared layouts (`SiteHeader`, `SiteFooter`, `AuthShell`), foundation `/` and themed `not-found.js`.
- Verified `npm run build` compiled cleanly in 3.1s (139 kB First Load JS on `/`).
- **Next:** Phase 5 — Homepage Development (`/` wired to live pooja & mantra APIs).

## 2026-12-28 — Phase 5: Homepage Development (`apps/website`, `/`)
- Added `src/services/panchang.service.js` with 5 Indian cities (Ujjain, Varanasi, New Delhi, Jaipur, Mumbai) wired to `GET /api/v1/panchang/get-panchang`.
- Built 7 modular heritage homepage components under `src/components/home/`: `HeroSection`, `DailyMantraBanner`, `SacredOfferings`, `HowItWorks`, `TraditionFeature`, `PanchangTeaser`, and `FinalCta`.
- Note: Image generation for 2 extra secondary photos returned temporary HTTP 503 capacity errors; crafted letterpress sandalwood/gold editorial plates instead (zero broken image paths; photos can be swapped in anytime later).
- Verified `cd apps/website && npm run build` succeeded in 1.7s with zero errors (145 kB First Load JS on `/`).
- **Next:** Phase 6 — Login (`/login`) & Registration (`/register`) pages using Formik + Yup inside `AuthShell`.

## 2026-12-28 — Phase 6: Login & Registration Pages (`apps/website`)
- Built `src/components/auth/LoginForm.jsx` (Formik + Yup, password toggle, **Remember Me** checkbox wired to backend HttpOnly cookie TTL, Forgot Password link, auto-redirect when already signed in, inline + toast feedback).
- Built `src/components/auth/RegisterForm.jsx` (Formik + Yup, full name/email/password/confirmPassword, password toggles, warm strength indicator, **NO Remember Me**, inline + toast feedback, redirect to `/login`).
- Added thin App Router routes `src/app/login/page.js` and `src/app/register/page.js` wrapped in `AuthShell`.
- Verified `cd apps/website && npm run build` succeeded in 2.3s (`/login`: 1.35 kB, `/register`: 1.55 kB).
- **Next:** Phase 7 — Forgot Password (`/forgot-password`) & Reset Password (`/reset-password`).

## 2026-12-28 — Phase 7: Forgot Password & Reset Password Pages (`apps/website`)
- Built `src/components/auth/ForgotPasswordForm.jsx` (step indicator, Formik + Yup email request → 6-digit OTP verification, numeric sanitization, 60s resend countdown, change-email button, in-memory `resetSession` handoff).
- Built `src/components/auth/ResetPasswordForm.jsx` (token-guarded fallback UI when accessed directly without verified OTP, Formik + Yup, password visibility toggles, warm strength meter, calls `refreshUser` after reset & redirects to `/login`).
- Added thin App Router routes `src/app/forgot-password/page.js` and `src/app/reset-password/page.js` wrapped in `AuthShell`.
- Verified `cd apps/website && npm run build` succeeded in 2.0s across all 8 generated routes.
- **Next:** Phase 8 — Backend integration & auth testing.

## 2026-12-28 — Phase 8: Backend Integration & Auth Testing
- Added `apps/api/tests/http-rbac.test.js` (Node built-in `node:test` + `fetch`, ephemeral Express server).
- Verified health `GET /`, structured `404`, CORS allowlist (`localhost:3000`, `localhost:5173` allowed with credentials; evil origin blocked with `403`), auth validation & cookie clearing on `/logout`, `resetToken` check, full 19-route RBAC matrix (`401` unauth, `403` normal user, admin passthrough), cross-user profile/role-escalation blocks, and real Panchang calculation for Ujjain.
- Test suite result: **33/33 passing across 9 suites (601ms)**.
- Updated `docs/API_DOCUMENTATION.md` to reflect all implemented Phase 3B/8 contracts.
- **Next:** Phase 9 — React Admin restructuring, cookie auth migration, and bug fixes (`apps/admin`).

## 2026-12-28 — Phase 9: React Admin Restructuring & Fixes (`apps/admin`)
- Added `src/services/apiClient.js` (`withCredentials: true` + single-flight refresh interceptor), `src/utils/media.js`, `src/context/AuthContext.jsx` (cookie-based `/auth/me`), and `src/components/auth/ProtectedRoute.jsx` (`ProtectedRoute` & `ProtectedAdminRoute`).
- Updated `src/main.jsx` with `axios.defaults.withCredentials = true` and a targeted API `fetch` `credentials: "include"` shim so legacy CRUD pages work seamlessly with HttpOnly cookies without risky rewrites.
- Fixed Linux casing (`import Home from "./pages/home"`), normalized `/admin/*` kebab-case routes (with backwards-compatible redirects), updated `index.html` title, `AdminLayout` (real user, logout button, sidebar toggle, active state, PoojaDekho brand), `Navbar` (`useAuth()`, `<Link>`), `Login` (Remember Me, password toggle, role redirect), `ForgotPassword` (`resetToken`), `ChangePassword` (cookie auth, no email field), `MyProfile` (`PUT /user/update-me`), `DashboardHome` broken links, `AdminBookings`/`MyBookings` credentials, and `ManageSamagriList` GET delete fallback.
- Verified `cd apps/admin && npm run build` succeeded in **406ms**.
- **Next:** Phase 10 — Cross-app integration & build/lint verification.

## 2026-12-28 — Phase 10: Cross-App Integration & Verification
- Fixed live `apps/website` issues (`d929439`): deterministic SVG rotation in `MandalaWatermark` (no SSR/client float drift) and safe `formatPanchangValue`/`formatVara` helpers in `PanchangTeaser`.
- Verified `apps/api`: **33/33 tests passing** (613ms).
- Verified `apps/website`: `next build` clean in **1.40s** (all 6 routes prerendered).
- Audited `apps/admin` ESLint output: zero `no-undef`/`no-dupe`/`no-unreachable` bugs; caught & fixed real `react-hooks/rules-of-hooks` crash in `SinglePooja.jsx` (`BookPoojaModal` moved early return below hooks). `vite build` clean in **272ms**.
- Remaining non-blocking ESLint cleanup in legacy `apps/admin` files (unused `React` imports, `set-state-in-effect` style warnings) tracked alongside future modularization.
- **Next:** Phase 11 — Security headers, rate limiting, SEO/sitemap, and final production readiness.

## 2026-12-28 — Admin UI Parity & Profile Admin Panel Button
- Upgraded `apps/admin` to match `apps/website` heritage Hindu editorial design system 1:1 (`#FFF8E9`, `#FFFDF7`, `#F8EED8`, `#C46A24`, `#B58A3B`, `#472D22`, `Cormorant Garamond` + `DM Sans`).
- Added `apps/admin/src/components/BrandMark.jsx`, `apps/admin/src/components/auth/AuthShell.jsx`, and copied `sacred-diya.jpg` into `apps/admin/public/images/`.
- Redesigned `App.css`, `index.html`, `AdminLayout.jsx`, `Navbar.jsx`, `Footer.jsx`, `ProtectedRoute.jsx`, `Login.jsx`, `SignUp.jsx`, `ForgotPassword.jsx`, `ChangePassword.jsx`, and `DashboardHome.jsx`.
- Remapped 866 legacy dark-maroon/neon-gold inline styles across all 24 remaining pages in `apps/admin/src/pages/`; verified zero legacy dark-maroon/neon-gold colors remain.
- Made `isAdmin` role check case-insensitive (`userType`/`role`) in both `apps/admin` and `apps/website` `AuthContext`, highlighted prominent **Admin Panel** button in `apps/admin` `Navbar.jsx` profile menu (`/admin`), and fixed `apps/website` `SiteHeader.jsx` link to point directly to `http://localhost:5173/admin` (desktop + mobile).
- Verified `apps/admin` `vite build` (302ms) and `apps/website` `next build` (1.83s).

## 2026-12-29 — Backend Cleanup & Industry Standardization
- Removed 16 backend files for `book`, `bookCategory`, `samagri-item`, `quantity-type`, `samagriList`, and `upload.middleware.js` (unmounted in `app.js` and removed `totalBook` from `adminHome.controller.js`). Local `uploads/` files left untouched.
- Added `src/utils/apiResponse.js` (`sendSuccess`, `sendError`, `isValidObjectId`, `escapeRegex`, `cleanString`, `parsePagination`, `buildPaginationMeta`) and `src/utils/asyncHandler.js`.
- Upgraded all 7 remaining Mongoose models with strict validation, indexes, `toJSON` transforms, and `select: false` on sensitive fields.
- Upgraded `User.model.js` + `auth.controller.js` + `user.controller.js` so self-registration always creates `userType: "user"` with `createdBy: "self"`, while admin dashboard creation (`POST /user/create-user`) lets admins choose `"user"` or `"admin"` and records `createdBy: "admin"` + `createdByAdmin: req.user._id`.
- Standardized all remaining controllers (`adminHome`, `auth`, `user`, `poojaCategory`, `poojaDetails`, `bookedPooja`, `myBookings`, `traceBooking`, `userAddress`, `contact-us`, `daily.mantra`, `citySearch`).
- Verified syntax across all JS files and **38/38 passing tests** (579ms), including explicit `404` checks on all 5 removed route groups.
- Updated `docs/DATABASE_DESIGN.md`, `docs/API_DOCUMENTATION.md`, `PROJECT_CONTEXT.md`, and `CHANGELOG.md`.

## 2026-12-29 — Website UI Overhaul, Most-Selling Carousel, Bilingual Panchang, Guest Booking & Mantra API Removal
- **Backend (`apps/api`):**
  - Removed `daily.mantra.model.js`, `daily.mantra.controller.js`, `daily-mantra.route.js`; unmounted in `app.js` and removed `totalMantras` from `adminHome.controller.js`.
  - Added `src/utils/panchangI18n.js` and `?lang=en|hi` Devanagari Hindi translation support in `panchang.controller.js`.
  - Added `isMostSelling` Boolean + index to `pooja.model.js`, `fetchMostSellingPoojas` (`GET /api/v1/pooja-details/most-selling`), and FormData boolean parsing in `poojaDetails.controller.js`.
  - Added `optionalAuthMiddleware` on `POST /api/v1/booking/book-pooja` to support guest and logged-in bookings.
  - Rewrote `bookingSuccessEmail.js` (fixed `[object Object]` address bug, prominently displays `bookingID`, HTML-escaped, zero emojis) and passed `bookingID` from `bookedPooja.controller.js`.
  - Verified `apps/api` tests: **40/40 passing (556ms)**.
- **Admin (`apps/admin`):**
  - Added `isMostSelling` toggle button & `Most Selling` badge in `AddPooja.jsx`.
  - Removed `Daily Mantras` & `Devotional Books` sidebar links from `AdminLayout.jsx` and replaced `Devotional Books` KPI card with `Pooja Categories` in `DashboardHome.jsx`.
  - Verified `vite build` clean (**450ms**).
- **Website (`apps/website`):**
  - Installed `framer-motion` with `<MotionConfig reducedMotion="user">`, added `Noto Serif Devanagari` webfont, Sindoor `#6E241C` accent, marquee animation, and print-friendly `/panchang` CSS.
  - Added 10 hardcoded Sanskrit mantras (`src/data/mantras.js`) rotating on every homepage refresh.
  - Replaced old 7 homepage sections (deleted obsolete files) with 6-section flow: `MantraOpeningBand`, `MostSellingCarousel` (auto-moving marquee + fixed nudge button scrolling), `PanchangSneakPeek` (date/location/EN-HI toggle + link to full Panchang), `WhyGiftPooja`, `WhyChooseUs`, `ClosingInvite`.
  - Added dedicated routes: `/book-pooja`, `/poojas/[id]`, `/track-booking`, `/panchang`, `/consult-panditji`, `/gift-pooja`, `/about-us`, `/contact-us`, `/my-bookings`, `/my-profile`, `/change-password`.
  - Updated `SiteHeader` with exact logged-out (`Booking Status`, `Sign In`, `Create Account`) and logged-in (`Admin Panel` if admin, `My Bookings`, `My Profile`, `Change Password`, `Logout`) menus.
  - Audited `apps/website/src/` (0 emojis, 0 old `/daily-mantra` references) and verified `next build` (**18/18 static pages generated cleanly**).

## 2026-12-29 — Contact Page Simplification & Rich Visual UI Elevation (`apps/website`)
- Added `apps/website/src/data/contact.js` as single source of truth for email and mobile number (shared by `/contact-us` and `SiteFooter`).
- Updated `/contact-us` to display **only email and mobile number** (removed `EnquiryForm` completely; `/contact-us` route payload dropped to 835 B). `EnquiryForm` is now used **exclusively** on `/consult-panditji`.
- Enriched `globals.css` with vivid marigold-saffron (`#D96B16`), deep temple sindoor (`#7E1F1A`), luminous brass gold (`#C8962E`), teak (`#3B1F14`), tulsi green (`#1F5C43`), `.temple-banner`, `.toran-line`, `.silk-wash`, `.elevated-card`, and subtle `.animate-diya-glow`.
- Elevated `SiteHeader`, `SiteFooter`, `PageHeader`, `Button`, `MantraOpeningBand`, `MostSellingCarousel`, `PanchangSneakPeek`, `WhyGiftPooja`, `WhyChooseUs`, `ClosingInvite`, `about-us`, `gift-pooja`, `consult-panditji`, and `contact-us` with warm radial glows, brass accents, gradient medallions, and stronger contrast (zero emojis).
- Verified `apps/website`: 0 emojis, `next build` clean in **3.1s** (18/18 static pages).

## 2026-12-29 — Complete Website Redesign: Kashi Sandstone & Twilight Slate (`pbakaus/impeccable` Anti-AI-Slop Standards)
- Fetched and studied **`pbakaus/impeccable`** (`SKILL.src.md`, `craft-floor.md`, `typeset.md`, `colorize.md`, `layout.md`) to eliminate every AI-slop tell (uppercase eyebrows above headings, identical icon+heading+text card grids, nested double-border cards, one-sided colored stripes, gradient buttons, and zero-offset glow halos).
- Generated **4 bespoke editorial devotional photographs** copied to `apps/website/public/images/`: `ganga-aarti.jpg` (16:9 twilight hero), `havan-ritual.jpg` (4:3 courtyard yajna), `puja-thali.jpg` (4:3 overhead brass thali on dark slate), and `temple-sunrise.jpg` (3:4 sandstone shikhara).
- Replaced the entire typography & color system in `layout.js` and `globals.css`: **`Fraunces`** + **`Plus Jakarta Sans`** + **`Noto Serif Devanagari`**, Alabaster `#FAF8F5`, Gallery White `#FFFFFF`, Pale Limestone `#F2EDE6`, Ganga Twilight `#131620`, Sacred Vermilion `#C2410C`, Antique Brass `#9A6B26`, `tabular-nums`, `text-wrap: balance`/`pretty`, themed selection/caret/scrollbars.
- Rebuilt **every Next.js page and shared shell** (`SiteHeader`, `SiteFooter`, `AuthShell`, `PageHeader`, `BrandMark`, `Button`, `FormInput`, `AlertBanner`, `MantraOpeningBand`, `MostSellingCarousel`, `PanchangSneakPeek`, `WhyGiftPooja`, `WhyChooseUs`, `ClosingInvite`, `contact-us` [email + mobile only, no form], `consult-panditji` [exclusive form], `about-us`, `gift-pooja`, `book-pooja`, `poojas/[id]`, `panchang`, `track-booking`, `my-bookings`, `my-profile`, `change-password`, `login`, `register`, `forgot-password`, `reset-password`, `not-found`).
- Verified `apps/website`: **0 emojis**, **0 eyebrow props**, `next build` clean (**18/18 static pages in 3.5s**).

## 2026-12-30 — Futuristic Website Redesign: Solar Obsidian & Molten Saffron (`apps/website`)
- Replaced the light editorial theme with a dark futuristic Vedic Observatory aesthetic across every Next.js route: `#07080D` void canvas, smoked-glass bento surfaces (`glass-panel`), Solar Saffron `#FF6B1A`, Celestial Gold `#F5B942`, Cosmic Cyan `#22D3EE`, and **`Space Grotesk` + `Plus Jakarta Sans` + `Noto Serif Devanagari`**.
- Added high-craft motion & interaction primitives: `ScrollProgress.jsx` (`useScroll`/`useSpring` top telemetry bar), `SpotlightCard.jsx` (GPU cursor-tracking radial spotlight bento cards), floating pill `SiteHeader` with `layoutId` active pill, `layoutId` EN/HI Panchang & catalog filter pills, rotating Jantar Mantar orbital SVG rings in `MantraOpeningBand`, `AnimatePresence` blur/slide mantra reveal, and frosted glass `ToastContext`.
- Preserved all functional rules: `/contact-us` shows **only Email & Mobile Number (no form)**, `/consult-panditji` holds `EnquiryForm` exclusively, guest + logged-in booking with `bookingID`, bilingual EN/HI Panchang with crisp white `@media print` override, and 0 emojis.

## 2026-12-30 — Master Prompt Redesign: Warm Ivory, Saffron, Forest Green & Strict Editorial Copy (`apps/website`)
- Implemented the user's Master Prompt creative direction: warm ivory `#FBF8F3`, white `#FFFFFF`, sandstone `#F3EDE3`, deep forest green `#1C4532`, saffron `#C4511D`, antique gold `#9E7428`, charcoal `#1C1917`, with **`Newsreader` + `Plus Jakarta Sans` + `Noto Serif Devanagari`**.
- Built an 8-section art-directed homepage (`/`): parallax full-bleed Ganga Aarti hero with rotating bottom mantra strip, alternating wide/portrait `MostSellingCarousel`, live API-driven `FindPoojaDiscovery` category index (wired to `/book-pooja?category=` with `<Suspense>`), deep forest-green bilingual `PanchangSneakPeek`, parallax `WhyGiftPooja` split, `HowItWorksStrip` (Discover, Select, Book, Track), sticky asymmetric `WhyChooseUs` ledger, and charcoal split `ClosingInvite`.
- Removed `SpotlightCard.jsx` and dark-void glass effects; kept `ScrollProgress` thin saffron bar, `layoutId` nav underline / EN-HI / category filter transitions, and parallax scroll motion honoring `prefers-reduced-motion`.
- Enforced Section 16 editorial copy standards across all visible pages (sentence case headings, straight quotes, zero em/en dashes, zero banned AI words, zero abstract metaphor words, zero emojis, literal active copy).

## 2026-12-30 — Mandatory Brand Colour Tokens & Centralized Animation System (`apps/website`)
- Implemented exact CSS custom properties and Tailwind v4 `@theme` tokens in `globals.css`: `#F8F5EF` (ivory), `#EFE7DB` (sandstone), `#FFFFFF` (white), `#E85D24` (saffron), `#183B32` (forest green), `#C69A52` (antique gold), `#24221F` (charcoal). Verified zero stray hex values remain across `apps/website/src/`.
- Switched fonts to **`Cormorant Garamond` + `Manrope` + `Noto Serif Devanagari`**.
- Created centralized Framer Motion library (`src/components/ui/motion.jsx`: `EASE_EDITORIAL`, `VIEWPORT_ONCE`, `Reveal`, `StaggerGroup`, `StaggerItem`, `ImageReveal`, `GoldHairline`, `LotusOrnament`) and delegated `MotionReveal.jsx` to it.
- Wired hero exact timings (eyebrow `0.4s`, heading `0.7s`, description `0.5s`, buttons `0.4s`, image `clipPath` + scale `1.2s` + parallax), distinct `.pooja-card-featured` vs `.pooja-card` hover states (`scale(1.04)`, elevation, gold border, sliding arrow, `350–400ms`), `motion.button` press/hover in `Button.jsx`, smooth sticky `SiteHeader`, `FindPoojaDiscovery`, forest-green `PanchangSneakPeek`, `WhyGiftPooja`, `HowItWorksStrip`, `WhyChooseUs`, `ClosingInvite`, and animated `SiteFooter`.

## 2026-12-30 — Razorpay Payment Integration & Checkout Page
- Installed `razorpay` SDK in `apps/api` and added empty variable placeholders to `apps/api/.env`, `apps/api/.env.example`, `apps/website/.env.local`, and `apps/website/.env.example`.
- Added payment fields (`amount`, `currency`, `paymentStatus`, `razorpayOrderId`, `razorpayPaymentId`, `razorpaySignature` with `select: false`, `paidAt`) to `booked.pooja.model.js`.
- Added `src/utils/razorpay.js` (price parsing, lazy client, constant-time HMAC-SHA256 verification), `src/controller/payment.controller.js`, and `src/router/payment.route.js` mounted at `/api/v1/payment` with raw-body webhook capture in `app.js`.
- Updated `bookedPooja.controller.js`, `traceBooking.controller.js`, and `bookingSuccessEmail.js` for server-side price tracking and post-payment confirmation email.
- Added `apps/website/src/services/payment.service.js`, `/checkout` (`CheckoutClient.jsx`), redirect from `BookingForm.jsx` to `/checkout?bookingId=...`, and payment badges + `Pay ₹X` retry links in `TrackBookingClient.jsx` and `MyBookingsClient.jsx`.
- Added 4 Razorpay tests in `apps/api/tests/http-rbac.test.js`; verified **44/44 API tests passing** and `apps/website` `next build` clean (19/19 static pages).
