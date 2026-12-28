# PoojaDekho

A devotional platform monorepo for booking poojas, browsing devotional books and samagri lists, viewing Panchang details, and managing operations through an independent admin panel.

Maintained by [Nilesh Mahmiya](https://github.com/NileshMahmiya).

## Monorepo Structure

```text
pooja_dekho/
├── apps/
│   ├── website/       # Next.js (App Router, JavaScript) public website (Phase 4+)
│   ├── admin/         # Existing React 19 + Vite 8 admin panel (temporarily retaining legacy public routes)
│   └── api/           # Existing Express 5 + MongoDB (Mongoose 9) REST API
├── packages/
│   └── shared/        # Reserved for genuinely shared constants/helpers (future)
├── docs/              # Detailed architecture, audit, API, security & roadmap docs
├── PROJECT_CONTEXT.md # Central living state document (read before every task)
├── DEVELOPMENT_GUIDELINES.md
├── CHANGELOG.md
├── .env.example
├── .gitignore
└── LICENSE
```

## Quick Start (Current State)

### 1. Backend API (`apps/api`)
```bash
cd apps/api
npm install
# Ensure apps/api/.env is configured (see apps/api/.env.example) and MongoDB is running
npm run dev
```
Runs on `http://localhost:8000` (with `PORT=8000` in `.env`; fallback in `server.js` is `8080` until Phase 3B).

### 2. React Admin Panel (`apps/admin`)
```bash
cd apps/admin
npm install
# Optional: copy .env.example -> .env
npm run dev
```
Default Vite dev server runs on `http://localhost:5173`.

### 3. Next.js Public Website (`apps/website`)
Not yet scaffolded — scheduled for **Phase 4** (JavaScript, App Router, Tailwind CSS, Formik + Yup).

## Documentation

Start with [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md), then explore `docs/`:
- [Existing Project Audit](./docs/EXISTING_PROJECT_AUDIT.md)
- [System Architecture](./docs/SYSTEM_ARCHITECTURE.md)
- [API Documentation](./docs/API_DOCUMENTATION.md)
- [Authentication Flow](./docs/AUTHENTICATION_FLOW.md)
- [Development Roadmap](./docs/DEVELOPMENT_ROADMAP.md)
- [Decisions (ADRs)](./docs/DECISIONS.md)
- [Development Log](./docs/DEVELOPMENT_LOG.md)

## Current Status

**Phase 3 completed (Git init, restructuring, docs baseline).**  
Next up: **Phase 3B — Critical Backend Security & Bug Fixes** (HttpOnly cookies, `/auth/me`, `/auth/logout`, refresh tokens, hardened reset flow, RBAC lockdown, bug fixes).

## License

MIT — see [LICENSE](./LICENSE).
