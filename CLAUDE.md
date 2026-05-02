# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is the BobbyYo DJ website — a personal booking site for a San Antonio DJ. The repo currently holds a single-file React prototype (`bobbyyo-website.jsx`) and a migration spec (`bobbyyo-deploy-prompt.md`). The next step is scaffolding a Next.js App Router project from the prototype.

## Current State → Target Architecture

The prototype uses client-side state-based routing (`useState("home")`). The target is a **Next.js 14+ App Router** project with file-based routing:

```
bobbyyo-site/
├── app/
│   ├── layout.tsx          ← Global layout (fonts, metadata, Nav, Footer, global CSS)
│   ├── page.tsx            ← Home (Hero, HomeServices, AboutSection, Testimonials, GetStarted)
│   ├── services/page.tsx   ← Full pricing breakdown
│   ├── portfolio/page.tsx  ← Filterable photo grid
│   └── contact/page.tsx    ← Inquiry form
├── components/             ← Extracted shared components (see below)
└── lib/data.ts             ← SERVICE_OVERVIEW, DAYTIME_SERVICES, CORPORATE_SERVICES, HOW_I_WORK, PORTFOLIO_PLACEHOLDER
```

## Commands (once Next.js project is scaffolded)

```bash
npm run dev        # local dev server
npm run build      # production build
npm run lint       # ESLint
```

## Key Architectural Decisions

**No Tailwind** — all styling is inline React styles. Preserve this pattern.

**Fonts** — loaded via Google Fonts in layout: `Sacramento` (logo), `DM Sans` (body), `Playfair Display` (headings).

**Lead data flow** — the Home page mini lead capture (`GetStarted`) passes `name` and `email` to the Contact page. Use URL search params (`/contact?name=X&email=Y`) — not context or localStorage.

**About section scroll** — `Nav` "About" link scrolls to `#about` on the home page. If the user is on another page, navigate to `/?scrollTo=about` and scroll after mount.

**Booking banner** — fixed gold strip that slides in below the Nav. On the home page, appears after scrolling past the hero (`window.scrollY > window.innerHeight * 0.7`). On all other pages, appears after ~200px scroll.

**Contact form submission** — currently client-side only (sets `submitted: true` on click). No backend/API call. Will wire to Google Workspace or HoneyBook later.

## Design Tokens

```
Background:     #12100E
Gold accent:    #C4A46A
Gold hover:     #D4B87A
Text primary:   #F5F0E8
Text secondary: #B8AFA0
Text muted:     #8A8070
Text dim:       #706859
Text faint:     #5A5248
Text ghost:     #3A3632
Border subtle:  rgba(196,164,106,0.08)
Border medium:  rgba(196,164,106,0.12)
Border strong:  rgba(196,164,106,0.25)
```

## Shared Components (to extract from bobbyyo-website.jsx)

| Component | Purpose |
|-----------|---------|
| `EQBars` | Animated equalizer bars (purely decorative, `count`, `height`, `color` props) |
| `FloatingDisc` | Spinning vinyl decoration (absolute-positioned, `size`, `top`, `right`, `left`, `opacity` props) |
| `FadeIn` | IntersectionObserver scroll-in wrapper (`delay` prop for staggering) |
| `SectionLabel` | Gold uppercase small caps label above section headings |
| `SectionDivider` | Horizontal rule + label for subsections |
| `GoldButton` | Solid gold or ghost variant (`ghost` prop) |
| `ServiceRow` | Pricing row with numbered background glyph and hover state |
| `Nav` | Fixed nav with scroll-shrink, active page state, and booking banner |
| `Footer` | Minimal footer with nav links and contact info |

## CSS Animations (define in global stylesheet)

```css
@keyframes eqBounce { 0% { height: 6px; } 100% { height: 100%; } }
@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes heroPulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.6; transform: scale(1.05); } }
@keyframes tagFloat { 0% { transform: translateY(0); } 100% { transform: translateY(-4px); } }
```

The media query `@media (max-width: 768px)` collapses all 2-column and 3-column grids to a single column.

## Deployment

- **Hosting:** Vercel (GitHub-connected, auto-deploys on push to main)
- **Domain:** bobbyyo.com on Cloudflare (DNS-only mode — gray cloud, not proxied)
  - `A` record: `@` → `76.76.21.21`
  - `CNAME` record: `www` → `cname.vercel-dns.com`
- **Email:** bookings@bobbyyo.com (Google Workspace MX records on Cloudflare — separate from Vercel DNS)
