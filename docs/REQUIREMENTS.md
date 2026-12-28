# Requirements — PoojaDekho

## Functional Requirements
### Public Website (`apps/website`, Next.js App Router, JS)
- **Initial Scope (Phases 4–7):**
  - Homepage (`/`) showcasing PoojaDekho hero, featured poojas (live API), daily mantra/Panchang teaser, value propositions, Gift a Pooja CTA, and devotional footer.
  - Login (`/login`) with Formik + Yup, password visibility toggle, **Remember Me checkbox (Login only)**, loading/error/success notifications.
  - Registration (`/register`) with Formik + Yup, password visibility toggle, **no Remember Me**, duplicate-email handling.
  - Forgot Password (`/forgot-password`) — Request OTP → Verify 6-digit OTP → Resend cooldown.
  - Reset Password (`/reset-password`) — Signed short-lived `resetToken` required, new/confirm password with Formik + Yup.
- **Future Scope:** Full Pooja listing/details & booking, Books viewer, Samagri lists, Full Panchang, Track Booking, Contact Us, About Us, Gift a Pooja, My Profile, My Bookings, Change Password.

### Admin Panel (`apps/admin`, React 19 + Vite 8)
- Independent React app (not migrated to Next.js).
- Protected admin login & route guards (role enforced by backend).
- Feature modules: Dashboard, Bookings, Inquiries, Users, Pooja Categories, Pooja Packages, Samagri (Items, Quantity Types, Lists), Daily Mantras, Devotional Books (+ Categories), Panditji (future backend).
- Reusable tables, pagination, search, filters, modals, loading/error states.

### Backend API (`apps/api`, Express 5 + MongoDB)
- Preserve existing `/api/v1/*` domain functionality.
- HttpOnly cookie auth + `/auth/me` + `/auth/logout` + refresh tokens.
- Hardened password reset (signed `resetToken`, `crypto.randomInt` 6-digit OTP, wrong-attempt lockout).
- Strict backend RBAC (`401` unauthenticated, `403` non-admin).

## Non-Functional Requirements
- Responsive design across mobile, tablet, and desktop.
- Premium devotional aesthetic on `apps/website`: `#FFF8E9`, `#C46A24`, `#B58A3B`, `#472D22`.
- Security: CORS allowlist, env-based secrets, input validation, `helmet`, rate limiting, no PII leaks.
- Performance: subtle GPU-friendly transitions respecting `prefers-reduced-motion`, Next.js image optimization.
- Maintainability: modular structure, centralized Axios clients, living documentation.
