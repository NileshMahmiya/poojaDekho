# System Architecture — PoojaDekho

## High-Level Architecture

```mermaid
flowchart LR
    W["apps/website (Next.js App Router, JS :3000)"] -->|"Axios (withCredentials: true)"| API["apps/api (Express 5 :8000)"]
    A["apps/admin (React 19 + Vite 8 :5173)"] -->|"Axios (withCredentials: true)"| API
    API --> DB[("MongoDB")]
    API --> SMTP["Gmail SMTP (Nodemailer)"]
    API --> GEO["Geoapify API"]
    API --> FS["Local /uploads (future: cloud storage)"]
```

## Monorepo Layout & Rationale
- **Independent `package.json` per app** — avoids premature Turborepo/Nx/pnpm complexity while keeping clear app boundaries.
- **`apps/api/`:** Owns database schemas, business logic, RBAC, email delivery, Panchangam engine, Geoapify proxy, and Multer uploads.
- **`apps/admin/`:** Independent React SPA for operations teams. Temporarily preserves legacy public pages until migrated to `apps/website`.
- **`apps/website/`:** Next.js App Router (JavaScript) for SEO-friendly public marketing, devotional branding, and devotee authentication flows.
- **`packages/shared/`:** Reserved placeholder — populate only when genuine shared code appears across ≥2 apps.

## Target Internal Layouts
### `apps/website/src/` (Phase 4+)
`app/` (`page.js`, `login/page.js`, `register/page.js`, `forgot-password/page.js`, `reset-password/page.js`), `components/ui/`, `components/layout/`, `components/home/`, `components/auth/`, `services/`, `hooks/`, `context/`, `validation/`, `lib/`, `styles/`.

### `apps/admin/src/` (Phase 9 refactor target)
`app/`, `layouts/`, `components/ui/`, `components/common/`, `features/{dashboard,bookings,inquiries,users,pooja-categories,pooja-packages,samagri,mantras,books,pandits}/`, `services/`, `context/`, `hooks/`, `utils/`, `styles/`.

### `apps/api/src/`
`app.js`, `config/`, `db/`, `models/`, `controller/` (to be normalized carefully if needed), `router/`, `middleware/`, `services/`, `utils/`.

## Communication Protocol
- JSON over HTTP(S), base prefix `/api/v1`.
- Multipart `form-data` for book cover/PDF and pooja thumbnail/photos uploads.
- Target Auth (Phase 3B): HttpOnly `accessToken` + `refreshToken` cookies with `CORS_ORIGINS` allowlist and `credentials: true`.
