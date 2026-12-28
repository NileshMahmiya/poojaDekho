# Deployment Guide — PoojaDekho

*Draft baseline — finalized during Phase 11.*

## Applications & Environment Variables
| App | Recommended Host | Build / Start Command | Key Env Vars |
|---|---|---|---|
| `apps/website` (Next.js) | Vercel / Node host | `npm run build` / `npm start` | `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_MEDIA_URL`, `NEXT_PUBLIC_SITE_URL` |
| `apps/admin` (React + Vite) | Vercel / Netlify / static CDN | `npm run build` (serves `dist/`) | `VITE_API_BASE_URL`, `VITE_MEDIA_BASE_URL` |
| `apps/api` (Express 5) | Render / Railway / VPS (Linux) | `npm start` (`node server.js`) | `PORT`, `NODE_ENV=production`, `MONGO_URI`, `CORS_ORIGINS`, `JWT_SECRET`, `JWT_REFRESH_SECRET`, `RESET_TOKEN_SECRET`, `COOKIE_SECURE=true`, `COOKIE_SAME_SITE`, `PASSWORD_SALT`, `OTP_SALT`, `GMAIL_USER`, `GMAIL_PASS`, `ADMIN_EMAIL`, `GEOAPIFY_API_KEY` |

## Cross-Domain Cookie Checklist
- Use HTTPS everywhere in production.
- Place apps under the same parent domain if possible (e.g., `poojadekho.com`, `admin.poojadekho.com`, `api.poojadekho.com`) so `SameSite=Lax` HttpOnly cookies work reliably across subdomains (with `Domain=.poojadekho.com`).
- Otherwise use `SameSite=None; Secure=true` with explicit `CORS_ORIGINS` allowlist and `credentials: true`.

## Linux Production Gotchas
- Linux filesystems are **case-sensitive** — `User.model.js` and `home.jsx` import mismatches will crash/fail builds until fixed in Phase 3B / Phase 9.
- Local `uploads/` disk storage is ephemeral on many PaaS hosts; plan S3/Cloudinary migration before scaling.
