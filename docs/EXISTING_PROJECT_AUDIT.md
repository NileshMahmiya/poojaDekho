# Existing Project Audit — PoojaDekho

*Audit conducted read-only before restructuring (2026-12-28).*

## 1. Backend Audit (`apps/api`, formerly `backend/`)
- **Framework:** Node.js ES modules, Express `^5.2.1`, Mongoose `^9.9.1`, `bcrypt ^6`, `jsonwebtoken ^9`, `multer ^2.2`, `nodemailer ^9`, `@ishubhamx/panchangam-js ^3`, `astronomy-engine ^2.1`.
- **Entry:** `server.js` (`PORT || 8080`, `.env` uses `PORT=8000`) → `src/app.js` → 18 routers under `/api/v1/*`.
- **Models (12):** `User`, `PoojaDetails`, `PoojaCategory`, `BookedPooja`, `Book`, `BookCategory`, `ContactUs`, `DailyMantra`, `QuantityType`, `SamagriItem`, `SamagriList`, `UserAddress`.
- **Controllers (18):** Full CRUD on most catalog resources, booking creation/list/status update, user CRUD, auth OTP flow, Panchang, Geoapify city search, contact inquiries, admin dashboard counts.
- **Confirmed Security & Code Quality Issues:**
  - `user.controller.js` `updateUser`: assigns `user.userType = req.body.userType` (**privilege escalation**), ignores `:id` param.
  - Only `GET /api/v1/admin/` enforces `authMiddleware` + `authorization`. All other admin reads and mutations are unauthenticated.
  - `authorization.middleware.js` returns `401` instead of `403` and lacks `!req.user` guard.
  - `db.js` hardcodes `mongodb://localhost:27017/testpoojadekho`.
  - `app.js` sets CORS `origin: "*"`.
  - `User.model.js` imported as `user.model.js` in `auth.controller.js`, `user.controller.js`, `adminHome.controller.js` (crashes on Linux).
  - `userAddress.controller.js`: stray `r` on line 20 (`ReferenceError`), `getSingleAddress` reads `addressId` while route defines `:id`, `setDefaultAddress` unmounted.
  - `book.controller.js`: `createBook` omits `bookCoverImage: coverImage.path`; `fetchAllBooks` strips it via `.select("-bookCoverImage")`; unused `citySeach` import.
  - `bookedPooja.controller.js`: uses `selectedPooja.name` instead of `.title`, double-populates `pooja`, uses `Math.random()` non-unique `bookingID`, logs via `console.group(userId)`.
  - `myBookings.controller.js`: queries by `{ email }` instead of `{ user: req.user._id }`.
  - `genrateOtp.js`: `Math.floor(100000 + Math.random() * 999999)` can produce 7-digit OTPs and isn't CSPRNG.
  - `auth.controller.js`: `forgotPassword`/`resendOtp`/`verifyForgotPasswordOtp`/`resetPassword` don't normalize email; permanent `isOtpVerified` boolean instead of signed reset token; no wrong-attempt lockout; `changePassword` reads `email` from body and returns `status: "false"` (string); email enumeration on `forgotPassword`; no `/me`, `/logout`, `/refresh-token`.
  - `createUser` sends plaintext password by email.
  - `traceBooking` exposes full booking PII publicly.
  - Multiple `fetchAll*` controllers return `404` on empty lists instead of `200 []`.
  - No global Express error middleware, no `helmet`/rate limiting, no validation library, unescaped HTML email templates, inconsistent `status` vs `success` response keys.
  - Filename typos: `samgriList.controller.js`, `genrateOtp.js`, `send.main.js`.

## 2. React Frontend & Admin Audit (`apps/admin`, formerly `frontend/vite-project/`)
- **Stack:** React `19.2.8`, Vite `8.2.0`, `react-router-dom ^7.18.2`, `axios ^1.19.0`, `html2pdf.js ^0.14.0`, ESLint `10.8`.
- **Size:** 30 flat `src/pages/*.jsx` files totaling 17,593 lines (e.g., `AddPooja.jsx` 1,297 LOC, `SinglePooja.jsx` 1,243 LOC, `ManageSamagriList.jsx` 1,110 LOC, `ManageInquiries.jsx` 979 LOC, `SamagriListModule.jsx` 951 LOC, `home.jsx` 927 LOC).
- **Confirmed Bugs & Gaps:**
  - `App.jsx` imports `Home from "./pages/Home"` while file is `home.jsx` (Linux build crash).
  - Zero route protection on `/admin` and private user routes.
  - `ChangePassword.jsx` omits `Authorization: Bearer` header (always `401`).
  - `MyProfile.jsx` calls `PUT /user/update-user` missing `:id` (`404`).
  - `ManageSamagriList.jsx` falls back to `GET` on `DELETE /delete-list`.
  - `DashboardHome.jsx` links to broken routes (`/admin/Admin-Bookings`, `/admin/users`, `/admin/contacts`).
  - 50/50 split between raw `fetch()` (14 files) and `axios` (14 files); hardcoded `localhost:8000` and duplicated `getImageUrl()` helpers.
  - `AdminLayout.jsx` has no logout button, hardcoded "Acharya Administrator / Super Admin", no active submenu state, no mobile drawer.
  - `AddPanditji.jsx` is a UI-only `alert()` stub.
  - `src/index.css` (removed in Phase 3) was an unused duplicate of `App.css` containing `--primary-maroon: #04f695`.
  - Stray 87-byte `frontend/package-lock.json` (removed in Phase 3).
  - Brand says "Divine Pooja"; `index.html` title is `"vite-project"`.

## 3. Classification Summary
- **Keep & Move:** 10/12 Mongoose models, working Panchang/Geoapify/CRUD controller logic, email & bcrypt helpers, `apps/api/uploads/`.
- **Refactor:** `auth`, `user`, `userAddress`, `book`, `bookedPooja`, `myBookings`, `samgriList` controllers; middleware; `db.js`, `app.js`, `server.js`; `apps/admin` feature modules & `AdminLayout`.
- **Replace (in `apps/website`):** Public `home.jsx`, `Login.jsx`, `SignUp.jsx`, `ForgotPassword.jsx` (and later remaining public devotee pages).
- **Remove (Completed in Phase 3):** `index.css`, stray `frontend/package-lock.json`.
- **Missing (To Build):** `apps/website` (Next.js JS), HttpOnly cookie auth + `/me` + `/logout` + refresh tokens, hardened reset token flow, RBAC enforcement across backend, test suites.
