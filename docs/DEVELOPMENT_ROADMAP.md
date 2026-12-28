# Development Roadmap — PoojaDekho

| Phase | Name | Status | Dependencies | Objectives & Deliverables |
|---|---|---|---|---|
| **1** | Existing Project Audit | ✅ Done | — | Full read-only inspection of backend, frontend, models, routes, controllers, styles. |
| **2** | Architecture & Decisions | ✅ Done | Phase 1 | Approved monorepo structure, JS for Next.js, HttpOnly cookie auth, hardened reset flow, RBAC lockdown, roadmap. |
| **3** | Git Init, Restructuring & Docs Baseline | ✅ Done | Phase 2 | Git initialized on `main`, `apps/api`, `apps/admin`, `apps/website`, `packages/shared`, `.gitignore`, `.env.example`, `LICENSE`, unused files removed, root + 13 `docs/*.md` files created. |
| **3B** | Critical Backend Security, Auth & Bug Fixes | ✅ Done | Phase 3 | `MONGO_URI`, CORS allowlist, `User.model.js` casing fix, HttpOnly cookies + `/auth/me` + `/auth/logout` + refresh tokens, signed `resetToken` + `crypto.randomInt` OTP + attempt lockout, RBAC lockdown (`403`), `userType` escalation fix, `userAddress`/`book`/`bookedPooja`/`myBookings`/`changePassword`/`traceBooking` bug fixes, global error handler, `200 []` empty lists, `node:test` unit suite. |
| **4** | Next.js Public Website Foundation | ✅ Done | Phase 3B | Scaffolded `apps/website` (Next.js 15 App Router, **JavaScript**), Tailwind CSS v4 with `#FFF8E9`/`#C46A24`/`#B58A3B`/`#472D22` tokens, `Cormorant Garamond` + `DM Sans`, bespoke `sacred-diya.jpg`, custom diya/lotus/mandala SVGs, Formik, Yup, Axios (`withCredentials: true` + single-flight refresh), UI primitives, `SiteHeader`, `SiteFooter`, `AuthShell`, `AuthContext`, `ToastContext`. `next build` passes. |
| **5** | Homepage Development | ✅ Done | Phase 4 | Modular 7-section editorial `/` page (`HeroSection`, `DailyMantraBanner`, `SacredOfferings`, `HowItWorks`, `TraditionFeature`, `PanchangTeaser`, `FinalCta`) wired to live pooja, category, mantra, and city-selectable Panchang APIs with loading/empty/error states. |
| **6** | Login & Registration Pages | ✅ Done | Phases 3B, 5 | `/login` (Remember Me + password toggle) and `/register` (NO Remember Me + password toggle + warm strength meter) using Formik + Yup inside `AuthShell`. |
| **7** | Forgot & Reset Password Pages | ⏳ Next | Phases 3B, 6 | `/forgot-password` (request/verify OTP + resend timer) and `/reset-password` (signed `resetToken` + password rules). |
| **8** | Backend Integration & Auth Testing | Pending | Phases 5–7 | Automated API tests + cross-app auth matrix (user, admin, unauth, refresh, logout, reset). |
| **9** | React Admin Restructuring | Pending | Phases 3B, 8 | Refactor `apps/admin` into `features/*`, centralized Axios client (`withCredentials: true`), `ProtectedAdminRoute`, admin logout, fixed Dashboard links, split 700–1,300 line monoliths, fix Linux `home.jsx` casing & `ChangePassword`/`MyProfile` bugs. |
| **10** | Integration & E2E Testing | Pending | Phase 9 | Full end-to-end verification across all 3 apps; lint & build gates clean. |
| **11** | Security, Performance & Production Readiness | Pending | Phase 10 | `helmet`, rate limits, upload hardening, SEO/sitemap, image optimization, deployment verification, final docs. |
