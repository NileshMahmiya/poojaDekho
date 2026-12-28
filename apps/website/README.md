# PoojaDekho Public Website (`apps/website`)

Heritage Hindu-inspired **Next.js 15 (App Router, JavaScript)** public website for PoojaDekho.

## Stack
- Next.js `15.5` (App Router, JavaScript), React `19`
- Tailwind CSS `4` with custom devotional theme tokens (`#FFF8E9` Cream, `#C46A24` Saffron, `#B58A3B` Antique Gold, `#472D22` Sandalwood Brown)
- Fonts: `Cormorant Garamond` (display) + `DM Sans` (body) via `next/font/google`
- Axios (`withCredentials: true` + single-flight `/auth/refresh-token` interceptor), Formik, Yup, `lucide-react`

## Local Development
```bash
cd apps/website
npm install
# Configure .env.local from .env.example
npm run dev
```
Runs on `http://localhost:3000`.
