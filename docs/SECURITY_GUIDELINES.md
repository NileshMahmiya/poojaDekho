# Security Guidelines — PoojaDekho

## Immediate Priorities (Phase 3B)
1. **Eliminate privilege escalation:** Never allow `req.body.userType` in self-update endpoints.
2. **Enforce auth + RBAC on every private/admin route:** Return `401` (unauthenticated) and `403` (forbidden).
3. **Move secrets & DB URI to `.env`:** Remove hardcoded MongoDB URI from `db.js`.
4. **Restrict CORS:** Use explicit `CORS_ORIGINS` allowlist with `credentials: true` (remove `origin: "*"`).
5. **HttpOnly Cookies:** Mitigate XSS token theft; never store refresh tokens in `localStorage`.
6. **Hardened OTP / Reset:** `crypto.randomInt` 6-digit OTP, wrong-attempt lockout, generic `forgot-password` message, short-lived signed `resetToken`, revoke sessions on password reset.
7. **Stop emailing plaintext passwords:** Replace admin `createUser` plaintext email with a secure set-password/reset link or temporary flow.
8. **Protect PII:** Redact address/mobile/email on public `GET /api/v1/trace/trace`.
9. **Sanitize HTML emails:** Escape user-provided fields in Nodemailer templates.

## Production Hardening (Phase 11)
- Add `helmet` security headers.
- Add `express-rate-limit` on `/auth/*`, `/contact/add-enquiry`, `/search/search`, `/trace/trace`.
- Restrict Multer upload MIME/extensions and randomize filenames safely; plan object storage (S3/Cloudinary) for horizontal scaling.
- Run `npm audit` across all 3 apps.
- Never commit `.env`, API keys, private keys, or `apps/api/uploads/`.
