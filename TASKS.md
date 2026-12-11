# Aftab Web Dev Portfolio — Task List

## Phase 1: Project Setup & Documentation
- [x] Initialize Astro + Tailwind CSS v4 + `@astrojs/cloudflare` configuration
- [x] Copy `Resources/Logo/logo.png` and 48 `.webp` screenshots into `src/assets/` and `public/`
- [x] Create `DESIGN_AND_ARCHITECTURE.md`
- [x] Create `TASKS.md`
- [x] Verify `npm install` completes cleanly

## Phase 2: Design System & Data Layer
- [x] Configure brand blue theme tokens (`#0299DE`, `#02AEEC`, `#063F74`) and hover-scroll CSS in `src/styles/global.css`
- [x] Create `src/data/site.ts` (navbar links, 4 core services, about copy, contact metadata)
- [x] Create `src/data/projects.ts` cataloging all 48 projects with categories and 6 featured picks

## Phase 3: Components & Pages
- [x] Build `src/layouts/BaseLayout.astro` with SEO metadata and `Plus Jakarta Sans` font
- [x] Build `src/components/Navbar.astro` (`Home`, `About`, `Services`, `Projects`, `Contact`)
- [x] Build `src/components/ProjectCard.astro` with GPU-composited top-to-bottom hover auto-scroll
- [x] Build `src/components/Footer.astro`
- [x] Build `src/pages/index.astro` (Hero, Projects + View More, Services, About, Contact)
- [x] Build `src/pages/projects.astro` (All 48 projects + category filters + hover auto-scroll)

## Phase 4: Brevo Contact Integration & Verification
- [x] Implement `src/pages/api/contact.ts` (`prerender = false`) for Brevo SMTP API v3
- [x] Run `npm run check` and `npm run build`
- [x] Verify homepage, `/projects` hover auto-scroll, and `/api/contact` validation in browser

## Phase 5: Cloudflare Deployment (Post-Build)
- [ ] Configure `BREVO_API_KEY`, `BREVO_FROM_EMAIL`, `BREVO_FROM_NAME`, and `BREVO_TO_EMAIL` in Cloudflare Pages environment variables
- [ ] Deploy `./dist` to Cloudflare Pages (`npx wrangler pages deploy dist` or Git integration)
- [ ] Smoke-test live contact form submission on production URL
