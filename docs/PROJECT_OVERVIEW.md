# Project Overview — PoojaDekho

PoojaDekho is a devotional services platform designed to help devotees discover and book authentic Vedic poojas, consult pandits, explore daily mantras and Panchang timings, browse devotional books (PDFs), access structured samagri lists, and track bookings.

## Platform Pillars
1. **Public Website (`apps/website` — Next.js App Router, JavaScript):** Premium devotional storefront & devotee portal. Initial focus: Homepage, Login, Registration, Forgot Password, Reset Password.
2. **Admin Panel (`apps/admin` — React 19 + Vite 8):** Operations dashboard for managing bookings, contact inquiries, users, pooja categories/packages, samagri items/quantity types/lists, daily mantras, and devotional books.
3. **Backend API (`apps/api` — Express 5 + MongoDB):** Single REST API (`/api/v1/*`) shared by both frontends, handling authentication, RBAC, catalog CRUD, bookings, Panchang calculations, Geoapify location search, file uploads, and transactional emails.

## Brand Direction
- **Brand Name:** PoojaDekho *(replacing legacy "Divine Pooja" text across UI and email templates)*
- **Website Palette:** Cream `#FFF8E9`, Saffron `#C46A24`, Gold `#B58A3B`, Brown `#472D22`
- **Owner:** Nilesh Mahmiya (`https://github.com/NileshMahmiya`)
