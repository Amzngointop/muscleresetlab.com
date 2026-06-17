# MuscleResetLab — Project Guide for Claude

## Architecture

Next.js 15 App Router, React 19, TypeScript, Tailwind CSS (utility classes + CSS globals).

**Key directories:**
- `app/` — pages and layouts
- `components/` — shared UI components
- `data/` — all content data (products, categories, guides)
- `app/globals.css` — CSS hover classes and responsive grid breakpoints

## Design System Rules

**Colors (never change these):**
- Main background: `#ffffff`
- Dark sections (TopBar, Nav, Calculator, CTA, Footer): `#0d1020`
- Accent red: `#e83a3a` / hover: `#c62828`
- Text primary: `#111827` / secondary: `#4b5563`
- Card border: `1px solid #e5e8ef`

**Hover effects:** Use CSS classes from `globals.css` — NOT inline `onMouseEnter/onMouseLeave`. Server components cannot have event handlers.
- `.card-hover` — card lift effect
- `.category-card` — dark card with hover
- `.btn-amazon`, `.btn-primary`, `.btn-secondary`, `.btn-dark` — button variants
- `.sidebar-link`, `.footer-link` — link hover colors
- `.table-link` — comparison table action button

## Content Rules (STRICT)

- **No prices anywhere** on the site
- **No star ratings** or fake numerical scores  
- **No "we tested" / "we tried"** claims
- **No real photos of people**
- **Affiliate disclosure** appears: once top + once bottom on article/guide pages; ONLY in "How We Pick" section on homepage
- **2+ outbound authority links** per article/guide (PubMed, Mayo Clinic, ACE Fitness, .edu)

## Adding Products

In `data/products.ts`:
- `rank` 1–6 within each category
- Only `rank: 1` products get a `badge`
- `imageUrl` must be `m.media-amazon.com` domain
- Use plain `<img>` tags — never Next.js `<Image>` for Amazon products
- `shortName` max 60 chars

## Server vs Client Components

Pages (`app/**/*.tsx`) are server components — cannot use hooks or event handlers.
Components with interactivity must have `'use client'` at the top:
- `TopBar.tsx` ✓
- `Header.tsx` ✓  
- `NicheCalculator.tsx` ✓
- `FAQ.tsx` ✓
- `HorizontalScroll.tsx` ✓
- `ReviewsSidebar.tsx` ✓
- `GuidesSidebar.tsx` ✓
- `contact/page.tsx` ✓

## Responsive Breakpoints

Defined in `globals.css`:
- Desktop: 5 columns
- Tablet (≤1024px): 3 columns
- Mobile (≤640px): 2 columns
- Small mobile (≤400px): 1 column
- Sidebars hidden at ≤1024px

## Deployment

```bash
npm run build && npm run start
```

Use PM2 for process management, Nginx as reverse proxy on port 3000. See README.md for full deployment instructions.

## Sitemap / SEO

- `app/sitemap.ts` — auto-generates all URLs
- `app/robots.ts` — allows all crawlers
- Each page has `alternates: { canonical: ... }` in metadata
- FAQ pages have JSON-LD schema via `components/FAQ.tsx`
- Title format: `"Page Title | MuscleResetLab"` — no duplicate site name
