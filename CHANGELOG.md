# Changelog

All notable changes to PoojaDekho are documented in this file.

## [Unreleased]

### Added
- Initialized Git repository on `main` branch.
- Created monorepo structure (`apps/api`, `apps/admin`, `apps/website`, `packages/shared`, `docs/`).
- Added root `.gitignore`, `.env.example`, per-app `.env.example` files, and `LICENSE` (MIT).
- Added root documentation: `README.md`, `PROJECT_CONTEXT.md`, `DEVELOPMENT_GUIDELINES.md`, `CHANGELOG.md`.
- Added 13 documentation files in `docs/` covering audit, architecture, database, API, auth, security, testing, deployment, requirements, roadmap, log, overview, and decisions (ADRs).

### Changed
- Moved `backend/` → `apps/api/` (preserving existing source, `.env`, and local `uploads/`).
- Moved `frontend/vite-project/` → `apps/admin/` (preserving existing React + Vite app).

### Removed
- Removed unused duplicate `apps/admin/src/index.css` (contained debug override).
- Removed stray empty `frontend/package-lock.json` and empty `frontend/` directory.
