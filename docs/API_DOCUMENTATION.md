# API Documentation — PoojaDekho (`/api/v1`)

*Reflects the **verified implemented** backend routes in `apps/api/src/router/` (tested by `apps/api/tests/http-rbac.test.js` & `security-auth.test.js`).*

## Authentication Mechanism
- **HttpOnly Cookies:** `POST /api/v1/auth/login` sets `accessToken` (15m) and `refreshToken` (30d persistent when `rememberMe: true`, session cookie / 1d JWT otherwise).
- **Backward Compatibility:** `authMiddleware` also accepts `Authorization: Bearer <token>` if present.
- **CORS:** Restricted to `CORS_ORIGINS` allowlist with `credentials: true` (disallowed origins receive `403`).
- **Errors:** Consistent `{ success: false, status: false, message }` via centralized error handler.

## 1. Auth (`/api/v1/auth`)
| Method | Path | Body | Auth | Notes |
|---|---|---|---|---|
| POST | `/sign-up` | `{ fullName, email, password }` | Public | Forces `userType: "user"`. Password ≥ 6 chars. |
| POST | `/login` | `{ email, password, rememberMe? }` | Public | Sets HttpOnly `accessToken` + `refreshToken` cookies. |
| GET | `/me` | — | `authMiddleware` | Returns current sanitized `user`. |
| POST | `/refresh-token` | Cookie `refreshToken` | Cookie | Verifies DB hash, rotates tokens preserving `rememberMe`. |
| POST | `/logout` | Cookie `refreshToken` (optional) | Public | Revokes matching DB refresh token & clears cookies. |
| POST | `/forgot-password` | `{ email }` | Public | Anti-enumeration generic `200`, CSPRNG 6-digit OTP (5m TTL, 60s cooldown, max 5/24h). |
| POST | `/resend-otp` | `{ email }` | Public | Same cooldown & limits. |
| POST | `/verify-otp` | `{ email, otp }` | Public | 5-attempt lockout; returns short-lived (10m) signed `resetToken`. |
| POST | `/reset-password` | `{ resetToken, newPassword, confirmNewPassword }` | Reset Token | Verifies `resetToken`, revokes all refresh sessions, clears cookies. |
| POST | `/change-password` | `{ currentPassword, newPassword, confirmNewPassword }` | `authMiddleware` | Derives user strictly from `req.user._id`; revokes all refresh sessions. |

## 2. Admin Dashboard (`/api/v1/admin`)
| Method | Path | Auth | Notes |
|---|---|---|---|
| GET | `/` | Admin (`403`) | Returns counts for books, bookings (by status), users, poojas, contacts (by status). |

## 3. Users (`/api/v1/user`)
| Method | Path | Auth | Notes |
|---|---|---|---|
| POST | `/create-user` | Admin (`403`) | Sends passwordless account-created notice email. |
| PUT | `/update-me` | `authMiddleware` | Updates authenticated user only; strips `userType`. |
| PUT | `/update-user/:id` | Self or Admin | Only Admin may change `userType`. |
| GET | `/get-all` | Admin (`403`) | Paginated (`?page&limit&search&userType`), returns `200 []` when empty. |
| GET | `/get-user/:id` | Self or Admin | Excludes `password`, `otp`, `refreshTokens`. |
| DELETE | `/delete-user/:id` | Admin (`403`) | Validates ObjectId. |

## 4. Pooja Categories (`/api/v1/poojaCategory`) & Poojas (`/api/v1/pooja-details`)
- **Public `GET`:**
  - `GET /poojaCategory/getAll-pooja-category`, `GET /poojaCategory/get-pooja-category/:id`
  - `GET /pooja-details/get-all-poojas`, `GET /pooja-details/get-pooja/:id`
- **Admin-only (`authMiddleware` + `authorization`):**
  - `POST /poojaCategory/create-pooja-category`, `PUT /update-pooja-category/:id`, `DELETE /delete-pooja-category/:id`
  - `POST /pooja-details/create-pooja` (multipart `poojaThumbnail` [1], `poojaPhotos` [≤10]), `PUT /update-pooja/:id`, `DELETE /delete-pooja/:id`

## 5. Bookings (`/api/v1/booking`, `/api/v1/myBookings`, `/api/v1/trace`)
- `POST /api/v1/booking/book-pooja` (`authMiddleware`) — Unique CSPRNG `PD-XXXXXXXX` `bookingID`.
- `GET /api/v1/booking/get-all-booking` (Admin `403`).
- `PUT /api/v1/booking/update-booking/:id` (Admin `403`).
- `GET /api/v1/myBookings/my-bookings` (`authMiddleware`) — Queries by `user: req.user._id` (with email fallback for legacy records).
- `GET /api/v1/trace/trace?bookingId=...` (Public) — Redacts phone, email, and street address.

## 6. Addresses (`/api/v1/address`) — All `authMiddleware`
- `POST /add-address`, `GET /get-all-address`, `GET /get-single-address/:id`, `PUT /update-address/:addressId`, `PATCH /set-default/:addressId`, `DELETE /delete-address/:addressId`.

## 7. Books & Book Categories (`/api/v1/book`, `/api/v1/book-category`)
- **Public `GET`:** `/book/get-all-books`, `/book/get-book/:id`, `/book-category/get-all-book-category`, `/book-category/get-single-book-category/:id`.
- **Admin-only:** `POST/PUT/DELETE` on both routers (`create-book` persists `bookCoverImage` + `bookPdfUrl`).

## 8. Samagri (`/api/v1/samagri-item`, `/api/v1/qt-type`, `/api/v1/samagriList`)
- **Public `GET`:** all list & single endpoints (returns `200 []` on empty lists).
- **Admin-only:** all `POST/PUT/DELETE` endpoints.

## 9. Daily Mantra, Panchang, Location Search & Contact
- **Daily Mantra:** `GET /get-all-mantras`, `GET /get-mantra/:id`, `GET /random-mantra` (Public); `POST/PUT/DELETE` (Admin `403`).
- **Panchang:** `GET /api/v1/panchang/get-panchang?date=YYYY-MM-DD&latitude=&longitude=&city=&state=&country=&elevation=` (Public).
- **City Search:** `GET /api/v1/search/search?query=` (Public Geoapify proxy).
- **Contact:** `POST /api/v1/contact/add-enquiry` (Public, HTML-escaped emails); `GET /fetch-all-inquiry` & `PUT /update-inquiry/:id` (Admin `403`).
