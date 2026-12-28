# API Documentation — PoojaDekho (`/api/v1`)

*Reflects the **actual** current backend routes in `apps/api/src/router/`. Planned Phase 3B endpoints and protection upgrades are marked separately.*

## 1. Auth (`/api/v1/auth`)
| Method | Path | Body / Params | Current Auth | Notes |
|---|---|---|---|---|
| POST | `/sign-up` | `{ fullName, email, password }` | Public | Forces `userType: "user"`. Sends welcome email. |
| POST | `/login` | `{ email, password }` | Public | Currently returns `{ token, user }`. Phase 3B: HttpOnly cookies + `rememberMe`. |
| POST | `/forgot-password` | `{ email }` | Public | Sends OTP (5-min expiry, 60s resend cooldown, max 5/24h). |
| POST | `/resend-otp` | `{ email }` | Public | Resends OTP with same cooldown/limit. |
| POST | `/verify-otp` | `{ email, otp }` | Public | Currently sets `isOtpVerified: true`. Phase 3B: returns/sets signed short-lived `resetToken`. |
| POST | `/reset-password` | `{ email, newPassword, confirmNewPassword }` | Public | Phase 3B: requires valid signed `resetToken`. |
| POST | `/change-password` | `{ email, currentPassword, newPassword, confirmNewPassword }` | `authMiddleware` | Phase 3B: derive user strictly from `req.user`. |

### Planned Endpoints (Phase 3B — Not Yet Implemented)
- `GET /api/v1/auth/me` — Return authenticated user from HttpOnly cookie.
- `POST /api/v1/auth/logout` — Revoke refresh token & clear auth cookies.
- `POST /api/v1/auth/refresh-token` — Issue fresh access token using HttpOnly refresh cookie.

## 2. Admin Dashboard (`/api/v1/admin`)
| Method | Path | Current Auth | Notes |
|---|---|---|---|
| GET | `/` | `authMiddleware` + `authorization` | Returns counts for books, bookings (by status), users, poojas, contacts (by status). |

## 3. Users (`/api/v1/user`)
| Method | Path | Current Auth | Target Auth (Phase 3B) |
|---|---|---|---|
| POST | `/create-user` | None ⚠️ | Admin only |
| PUT | `/update-user/:id` | `authMiddleware` | Self (no `userType`!) or Admin |
| GET | `/get-all` | None ⚠️ | Admin only (`?page&limit&search&userType`) |
| GET | `/get-user/:id` | None ⚠️ | Self or Admin |
| DELETE | `/delete-user/:id` | None ⚠️ | Admin only |

## 4. Pooja Categories (`/api/v1/poojaCategory`) & Poojas (`/api/v1/pooja-details`)
- Categories: `POST /create-pooja-category`, `GET /getAll-pooja-category`, `GET /get-pooja-category/:id`, `PUT /update-pooja-category/:id`, `DELETE /delete-pooja-category/:id`.
- Poojas: `POST /create-pooja` (multipart `poojaThumbnail` [1], `poojaPhotos` [≤10]), `GET /get-all-poojas`, `GET /get-pooja/:id`, `PUT /update-pooja/:id`, `DELETE /delete-pooja/:id`.
- *Target Phase 3B:* `GET` public; `POST/PUT/DELETE` Admin only.

## 5. Bookings (`/api/v1/booking`, `/api/v1/myBookings`, `/api/v1/trace`)
- `POST /api/v1/booking/book-pooja` (`authMiddleware`) — `{ pooja, poojaDate, fullName, mobile, email, address }`
- `GET /api/v1/booking/get-all-booking` (None ⚠️ → Phase 3B: Admin only)
- `PUT /api/v1/booking/update-booking/:id` (None ⚠️ → Phase 3B: Admin only)
- `GET /api/v1/myBookings/my-bookings` (`authMiddleware`) — Phase 3B: query by `user: req.user._id`.
- `GET /api/v1/trace/trace?bookingId=...` (Public) — Phase 3B: redact sensitive PII.

## 6. Addresses (`/api/v1/address`) — All `authMiddleware`
- `POST /add-address`, `GET /get-all-address`, `GET /get-single-address/:id`, `PUT /update-address/:addressId`, `DELETE /delete-address/:addressId`.
- *Planned Phase 3B:* fix stray `r` in `addAddress`, param mismatch `:id` vs `addressId`, mount `PATCH /set-default/:addressId`.

## 7. Books & Book Categories (`/api/v1/book`, `/api/v1/book-category`)
- Books: `POST /create-book` (multipart `bookCoverImage`, `bookPdf`), `GET /get-all-books`, `GET /get-book/:id`, `PUT /update-book/:id`, `DELETE /delete-book/:id`.
- Categories: `POST /create-book-category`, `GET /get-all-book-category`, `GET /get-single-book-category/:id`, `PUT /update-book-category/:id`, `DELETE /delete-book-category/:id`.
- *Target Phase 3B:* `GET` public; mutations Admin only. Fix `bookCoverImage` save bug.

## 8. Samagri (`/api/v1/samagri-item`, `/api/v1/qt-type`, `/api/v1/samagriList`)
- Items: `POST /create-samagri-items`, `GET /get-all-items`, `GET /get-item/:id`, `PUT /update-item/:id`, `DELETE /delete-item/:id`.
- Quantity Types: `POST /create-quantity-type`, `GET /get-all-quantity-types`, `GET /get-quantity-type/:id`, `PUT /update-quantity-type/:id`, `DELETE /delete-quantity-type/:id`.
- Lists: `POST /add-list`, `GET /get-all`, `GET /get-single/:id`, `PUT /update-list/:id`, `DELETE /delete-list/:id`.
- *Target Phase 3B:* `GET` public; mutations Admin only.

## 9. Daily Mantra, Panchang, Location Search & Contact
- `POST /api/v1/daily-mantra/create-mantra` (single or array), `GET /get-all-mantras`, `GET /get-mantra/:id`, `PUT /update-mantra/:id`, `DELETE /delete-mantra/:id`, `GET /random-mantra` (*mutations → Admin only in Phase 3B*).
- `GET /api/v1/panchang/get-panchang?date=&latitude=&longitude=&city=&state=&country=&elevation=` (Public).
- `GET /api/v1/search/search?query=` (Public Geoapify proxy — rate-limit in Phase 11).
- `POST /api/v1/contact/add-enquiry` (Public), `GET /api/v1/contact/fetch-all-inquiry` (None ⚠️ → Admin only), `PUT /api/v1/contact/update-inquiry/:id` (None ⚠️ → Admin only).
