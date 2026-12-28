# Development Guidelines — PoojaDekho

## 1. Core Principles
- **Preserve working logic** before refactoring; do not rewrite from scratch.
- **Clean code & separation of concerns:** Keep routes thin, controllers focused on HTTP, services/helpers for business logic, and models strictly for data schemas.
- **No unnecessary abstractions or overengineering:** Simple monorepo, no speculative libraries.
- **Inspect before editing:** Understand imports, routes, and callers before changing any file.

## 2. Repository & Naming Conventions
- **Apps:** `apps/api` (Express/Mongoose, ESM), `apps/admin` (React/Vite, JS), `apps/website` (Next.js App Router, JS).
- **Files:** Use consistent casing — **always match exact filename casing in imports** (macOS is case-insensitive, Linux production is case-sensitive!).
  - Backend models/controllers/routes: kebab-case or consistent camelCase with matching suffix (`*.model.js`, `*.controller.js`, `*.route.js`, `*.middleware.js`).
  - React/Next.js components: `PascalCase.jsx`.
  - Hooks: `useSomething.js`.
  - Services: `something.service.js`.
  - Validation schemas: `something.schema.js`.
- **Routes:** Always lowercase kebab-case (e.g., `/forgot-password`, `/admin/pooja-categories`).

## 3. Frontend Standards (`apps/website` & `apps/admin`)
- Centralized Axios client per app — no raw `fetch()` mixed with `axios` and no hardcoded `localhost:8000` URLs.
- Use environment variables (`NEXT_PUBLIC_API_URL`, `VITE_API_BASE_URL`).
- Forms in `apps/website` (and refactored `apps/admin` forms): **Formik + Yup** with reusable input components, accessible labels, inline error display, loading states, and password visibility toggles.
- Never rely on frontend route guards alone for security; backend enforces RBAC.
- Avoid monolithic 800+ line page files — extract reusable UI primitives and feature modules.
- Respect `prefers-reduced-motion` for animations.

## 4. Backend Standards (`apps/api`)
- All configuration via `process.env` (never hardcode DB URIs, secrets, or origins).
- Protect every private route with `authMiddleware` and every admin route/mutation with `authorize("admin")` (`403 Forbidden`).
- Derive actor identity from `req.user` (never trust `userId`, `email`, or `userType` from `req.body` on user-scoped endpoints).
- Validate inputs and MongoDB `ObjectId` params; return consistent JSON response shapes:
  - Success: `{ success: true, message, data }`
  - Error: `{ success: false, message, errors? }`
- Return `200` with `[]` for empty list queries (never `404`).
- Handle errors via centralized Express error middleware (no leaking stack traces in production).
- Escape user-supplied strings in HTML email templates.
- Never log secrets, passwords, OTPs, or JWTs. Never email plaintext passwords.

## 5. Git & Documentation Workflow
- Branching: keep `main` runnable; create feature branches (e.g., `feat/api-auth-cookies`, `feat/website-homepage`).
- Commits: concise conventional style (`chore:`, `fix:`, `feat:`, `refactor:`, `docs:`).
- Never commit `.env`, secrets, `node_modules/`, build outputs, or `apps/api/uploads/`.
- After each completed phase/task, update `PROJECT_CONTEXT.md`, `docs/DEVELOPMENT_LOG.md`, and relevant `docs/*.md` files.
