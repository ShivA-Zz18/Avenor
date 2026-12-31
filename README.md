# Avenor Studio

Independent software engineering studio marketing site and inquiry intake platform built with React, TypeScript, Tailwind CSS, Framer Motion, Lenis, and Supabase.

## Prerequisites

- **Node.js**: `>= 20.x` (verified on `v22.17.0`)
- **npm**: `>= 10.x`

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Configure environment variables by copying `.env.example` to `.env`:

   ```bash
   cp .env.example .env
   ```

   Fill in your public Supabase project credentials:
   - `VITE_SUPABASE_URL` — your Supabase project HTTPS URL
   - `VITE_SUPABASE_ANON_KEY` — your Supabase public `anon` key (protected by Row-Level Security)

3. Start the development server:
   ```bash
   npm run dev
   ```

## Scripts

| Command                | Description                                         |
| ---------------------- | --------------------------------------------------- |
| `npm run dev`          | Start Vite development server                       |
| `npm run build`        | Build optimized production bundle to `dist/`        |
| `npm run preview`      | Preview production build locally                    |
| `npm run typecheck`    | Run TypeScript typechecking for app and Vite config |
| `npm run lint`         | Run ESLint across all source files                  |
| `npm run format`       | Format source files with Prettier                   |
| `npm run format:check` | Check formatting without modifying files            |

## Project Structure

```text
src/
├── components/
│   ├── common/      # ErrorBoundary and shared resilience wrappers
│   ├── layout/      # Navbar, Footer, GrainOverlay, ScrollProgress, ScrollToTop, WhatsAppButton
│   ├── sections/    # Hero, WorkCurtains, ProjectCurtain, MoreInTheMakingCarousel, CaseStudyDrawer, etc.
│   └── ui/          # BrandMark, MagneticLiquidButton, and reusable UI primitives
├── config/          # Runtime env validation and site copy/configuration
├── constants/       # Motion easing and lazy Framer Motion feature loader
├── data/            # featuredProjects, archiveProjects, and preview metadata
├── hooks/           # useLenis, useIsMobile, useInquiryForm
├── schemas/         # Zod validation schemas
├── services/        # Lazy-loaded Supabase client and inquiry submission service
├── types/           # Shared TypeScript interfaces
└── utils/           # URL sanitization and WhatsApp link builder
```

## Security Notes

- **Never commit `.env`**. Only `VITE_`-prefixed public client keys belong in client env files; never expose a `service_role` key in the browser.
- **Database RLS:** Run both migrations in `supabase/migrations/` so `inquiries` enforces `INSERT`-only anonymous access, `btrim()` length checks, and allow-list constraints.
- **Anti-spam hardening:** The client includes `zod` validation, a honeypot field, and a submission cooldown; for production traffic, front the public insert with a Supabase Edge Function + CAPTCHA (e.g. Cloudflare Turnstile) and IP rate limiting.
- **HTTP headers:** Production security headers (CSP, HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) are configured in `vercel.json` and `public/_headers`.
