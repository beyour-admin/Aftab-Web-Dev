# Aftab Web Dev — Design Language & Architecture

This is the main architectural reference for the **Aftab Web Dev** portfolio website.

---

## 1. Design Language

### Brand Identity & Color System
Colors are derived directly from `Resources/Logo/logo.png`:

| Token | Hex | Role |
|---|---|---|
| `--color-brand` | `#0299DE` | Primary actions, active links, focus rings, icon accents |
| `--color-brand-bright` | `#02AEEC` | Hover states, subtle gradients, highlight badges |
| `--color-brand-navy` | `#063F74` | Brand wordmark anchor, high-contrast section accents |
| `--color-surface` | `#FFFFFF` | Primary page background (clean light theme) |
| `--color-surface-muted` | `#F8FAFC` | Alternating section backgrounds and card frames |
| `--color-border` | `#E2E8F0` | Crisp 1px structural hairlines |
| `--color-ink` | `#0F172A` | Primary headings and body emphasis |
| `--color-ink-muted` | `#475569` | Secondary copy, subtitles, metadata |

### Typography & Copy Tone
- **Font Family**: `Plus Jakarta Sans` (clean geometric sans-serif) with system sans fallback.
- **Tone**: Ultra-minimalist and straight to the point—short headlines, single-sentence descriptions, generous whitespace, and zero filler paragraphs.

---

## 2. Navigation & Page Architecture

### Sticky Navbar (`src/components/Navbar.astro`)
Links appear in the exact order:
1. `Home` → `/`
2. `About` → `/#about`
3. `Services` → `/#services`
4. `Projects` → `/projects` *(only link that navigates to a separate page)*
5. `Contact` → `/#contact`

### Homepage (`src/pages/index.astro`)
1. **Hero (`#hero`)**: 2-column split—minimal headline, 1-line positioning statement, and two direct CTAs (`Start a Project` → `#contact`, `View Projects` → `/projects`) on the left, paired with a custom inline SVG UI-wireframe & performance graphic (`src/components/HeroGraphic.astro`) on the right.
2. **Projects (`#projects`)**: 6 curated featured projects in a 3-column grid using `ProjectCard`, plus a **View More →** button leading to `/projects`.
3. **Services (`#services`)**: 2×2 minimalist grid covering:
   - **Website Development**
   - **E-Commerce Development**
   - **Web Application Development**
   - **Mobile App Development**
4. **About (`#about`)**: Concise 2-column summary of engineering approach and key delivery metrics (`48+` shipped projects, end-to-end execution, performance-first builds).
5. **Contact (`#contact`)**: Direct contact info paired with a minimalist inquiry form (`Name`, `Email`, `Service`, `Message`, hidden honeypot) backed by `/api/contact`.

### Projects Page (`src/pages/projects.astro`)
- Displays all **48** client screenshots from `src/assets/projects/*.webp`.
- Client-side category filter pills (`All`, `Business & Corporate`, `E-Commerce`, `Healthcare`, `Web & Portals`, `Hospitality & Fitness`).
- **Hover Auto-Scroll Mechanic**:
  - Each `ProjectCard` wraps the full-page screenshot inside a fixed `aspect-[4/3]` `.project-viewport` container (`container-type: size; overflow: hidden`).
  - On hover/focus (or tap on touch devices), the image translates smoothly from `translateY(0)` to `translateY(calc(-100% + 100cqh))` using GPU-composited CSS transforms.
  - A progressive enhancement script sets `--scroll-duration` proportionally to each image's rendered height (~240 px/s, clamped `2.5s`–`9s`) so short and tall screenshots scroll at a uniform pace.
  - Respects `@media (prefers-reduced-motion: reduce)`.

---

## 3. Tech Stack & Cloudflare Deployment

| Layer | Technology |
|---|---|
| Framework | **Astro 5** (`output: 'static'` with opt-in server endpoint) |
| Styling | **Tailwind CSS v4** (`@tailwindcss/vite`) |
| Icons | `lucide-astro` |
| Adapter / Hosting | **Cloudflare Pages / Workers** via `@astrojs/cloudflare` (`imageService: 'compile'`) |
| Contact Backend | **Brevo Transactional Email API v3** (`POST https://api.brevo.com/v3/smtp/email`) via `src/pages/api/contact.ts` |

### Environment Variables (Cloudflare & Local `.dev.vars`)
- `BREVO_API_KEY`: Brevo v3 API key (keep secret; never expose to client JS)
- `BREVO_FROM_EMAIL`: Verified sender email in Brevo
- `BREVO_FROM_NAME`: Sender display name (e.g., `Aftab Web Dev`)
- `BREVO_TO_EMAIL`: Recipient inbox for portfolio inquiries

### Local & Deployment Commands
```bash
npm install
npm run dev      # Local development
npm run check    # Astro + TypeScript checks
npm run build    # Static pages + compiled images + Cloudflare bundle in ./dist
npx wrangler pages deploy dist
```
