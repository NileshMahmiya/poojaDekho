# API Documentation — PoojaDekho (`/api/v1`)

*Reflects the **active verified** backend routes in `apps/api/src/router/` (44/44 passing tests).*
*Removed modules: `book`, `book-category`, `samagri-item`, `qt-type`, `samagriList`, `daily-mantra` (all return `404`).*

## Conventions
- **Auth:** HttpOnly `accessToken` (15m) + rotated `refreshToken` cookies (`rememberMe: true` → 30d persistent, else session/1d). `Authorization: Bearer` also supported for compatibility.
- **CORS:** Explicit `CORS_ORIGINS` allowlist with `credentials: true` (`403` on disallowed origins).
- **Responses:** Consistent `{ success, status, message, ...data }`. Empty lists return `200 []`.
- **Safety:** `escapeRegex` on all `$regex` searches, bounded pagination (`page >= 1`, `1 <= limit <= 100`), strict `ObjectId` validation (`400`), `asyncHandler` + centralized error middleware.

## 1. Auth (`/api/v1/auth`)
| Method | Path | Body | Auth | Notes |
|---|---|---|---|---|
| POST | `/sign-up` | `{ fullName, email, password }` | Public | **Always** creates normal user: `userType: "user"`, `createdBy: "self"`. |
| POST | `/login` | `{ email, password, rememberMe? }` | Public | Rejects deactivated (`isActive: false`) users with `403`. Sets HttpOnly cookies. |
| GET | `/me` | — | `authMiddleware` | Returns sanitized active user. |
| POST | `/refresh-token` | Cookie `refreshToken` | Cookie | Rotates hashed refresh token preserving `rememberMe`. |
| POST | `/logout` | Cookie `refreshToken` | Public | Revokes DB session & clears cookies. |
| POST | `/forgot-password` | `{ email }` | Public | Anti-enumeration generic `200`, CSPRNG 6-digit OTP (5m TTL, 60s cooldown, max 5/24h). |
| POST | `/resend-otp` | `{ email }` | Public | Same limits. |
| POST | `/verify-otp` | `{ email, otp }` | Public | 5-attempt lockout; returns short-lived (10m) signed `resetToken`. |
| POST | `/reset-password` | `{ resetToken, newPassword, confirmNewPassword }` | Reset Token | Revokes all refresh sessions, clears cookies. |
| POST | `/change-password` | `{ currentPassword, newPassword, confirmNewPassword }` | `authMiddleware` | Derived from `req.user._id`; revokes all refresh sessions. |

## 2. Admin Dashboard (`/api/v1/admin`)
| Method | Path | Auth | Notes |
|---|---|---|---|
| GET | `/` | Admin (`403`) | Returns `totalBookings`, `totalUser`, `totalAdmins`, `totalPooja`, `totalCategories`, `totalContacts`, plus booking & contact status counts. |

## 3. Users (`/api/v1/user`)
| Method | Path | Auth | Notes |
|---|---|---|---|
| POST | `/create-user` | Admin (`403`) | **Admin chooses `userType`: `"user"` or `"admin"`.** Records `createdBy: "admin"` and `createdByAdmin: req.user._id`. Sends passwordless welcome email. |
| PUT | `/update-me` | `authMiddleware` | Updates self only; strips `userType`, `createdBy`, `createdByAdmin`, `isActive`. |
| PUT | `/update-user/:id` | Self or Admin | Only Admin may update `userType` or `isActive`. |
| GET | `/get-all` | Admin (`403`) | Supports `?page&limit&search&userType&createdBy`. |
| GET | `/get-user/:id` | Self or Admin | Excludes sensitive fields via schema `select: false` + `toJSON`. |
| DELETE | `/delete-user/:id` | Admin (`403`) | Blocks admin self-deletion (`400`). |

## 4. Pooja Categories (`/api/v1/poojaCategory`) & Poojas (`/api/v1/pooja-details`)
- Public `GET`: `getAll-pooja-category`, `get-pooja-category/:id`, `get-all-poojas`, `most-selling`, `get-pooja/:id`.
- Admin-only `POST/PUT/DELETE`: category delete blocked with `409` if linked poojas exist; `isMostSelling` boolean supported on create/update; pooja image cleanup runs on update/delete.

## 5. Bookings & Razorpay Payments (`/api/v1/booking`, `/api/v1/payment`, `/api/v1/myBookings`, `/api/v1/trace`)
- `POST /booking/book-pooja` (`optionalAuthMiddleware`) — supports **both guest and authenticated bookings**; computes `amount` server-side from `PoojaDetails.price`, generates CSPRNG unique `PD-XXXXXXXX`, returns `{ booking, paymentRequired }`. Priced bookings send confirmation email after verified payment.
- `GET /payment/checkout-summary?bookingId=...` (Public, non-PII) — safe summary for `/checkout` refresh.
- `POST /payment/create-order` (Public with `bookingId`) — creates Razorpay order using server-side price only (returns `503` if keys are not configured yet).
- `POST /payment/verify` (Public with `bookingId`) — constant-time HMAC-SHA256 verification; marks booking `paid` / `processing` idempotently and sends confirmation email.
- `POST /payment/mark-failed` (Public with `bookingId`) — records failed checkout without affecting already-paid bookings.
- `POST /payment/webhook` (Raw-body HMAC via `RAZORPAY_WEBHOOK_SECRET`) — handles `payment.captured` and `payment.failed`.
- `GET /booking/get-all-booking` & `PUT /booking/update-booking/:id` (Admin `403`).
- `GET /myBookings/my-bookings` (`authMiddleware`) — scoped by `req.user._id` (email fallback for legacy records).
- `GET /trace/trace?bookingId=...` (Public) — masks name, exposes `paymentStatus`/`amount`, and omits phone/email/street address.

## 6. Addresses (`/api/v1/address`) — All `authMiddleware`
- `POST /add-address`, `GET /get-all-address`, `GET /get-single-address/:id`, `PUT /update-address/:addressId`, `PATCH /set-default/:addressId`, `DELETE /delete-address/:addressId`.

## 7. Panchang, City Search & Contact
- `panchang`: Public `GET /api/v1/panchang/get-panchang?date=YYYY-MM-DD&lat=...&lon=...&lang=en|hi` (bilingual English & Devanagari Hindi output via `panchangI18n.js`).
- `search`: Public `GET /api/v1/search/search?query=` (Geoapify proxy).
- `contact`: Public `POST /add-enquiry` (HTML-escaped emails); Admin-only `GET /fetch-all-inquiry` & `PUT /update-inquiry/:id`.
