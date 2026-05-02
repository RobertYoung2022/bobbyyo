# BobbyYo Website — Scaffold, Deploy & Connect Domain

## What I Need
Take the attached `bobbyyo-website.jsx` React artifact and port it into a deployable Next.js App Router project. Then walk me through deploying to Vercel and connecting my Cloudflare domain.

## Current State
- **Domain:** bobbyyo.com registered on Cloudflare (April 14, 2026). DNS managed in Cloudflare dashboard.
- **Website code:** Single React .jsx file with 4 pages using state-based routing (Home, Services, Portfolio, Contact). Needs to become file-based routing.
- **No existing repo.** Start from scratch.
- **I'm a software engineer** — be technical, skip basics, but I've never deployed a site before so walk me through Vercel + DNS step by step.

## Tech Stack
- Next.js 14+ with App Router (`/app` directory)
- React (already written — port the components)
- No Tailwind — all inline styles (keep it this way for now)
- Google Fonts: Sacramento (cursive logo), DM Sans (body), Playfair Display (headings)
- No external API calls — contact form is client-side only for now (will wire to Google Workspace or HoneyBook later)
- No localStorage or sessionStorage

## Project Structure Needed

```
bobbyyo-site/
├── app/
│   ├── layout.tsx          ← Global layout (fonts, metadata, global styles, Nav, Footer)
│   ├── page.tsx            ← Home page (Hero, Services overview, About, Testimonials, GetStarted)
│   ├── services/
│   │   └── page.tsx        ← Services page (full pricing breakdown)
│   ├── portfolio/
│   │   └── page.tsx        ← Portfolio page (filterable photo grid, placeholder)
│   └── contact/
│       └── page.tsx        ← Contact page (full inquiry form, pre-populated from home)
├── components/
│   ├── Nav.tsx             ← Navigation with scroll detection + booking banner
│   ├── Footer.tsx
│   ├── EQBars.tsx          ← Animated equalizer bars component
│   ├── FloatingDisc.tsx    ← Decorative spinning vinyl element
│   ├── FadeIn.tsx          ← Intersection Observer scroll animation wrapper
│   ├── SectionLabel.tsx
│   ├── SectionDivider.tsx
│   ├── GoldButton.tsx
│   ├── ServiceRow.tsx      ← Stacked service pricing row (services page)
│   ├── ContactForm.tsx     ← Full contact form (used on contact page)
│   └── GetStarted.tsx      ← Mini lead capture (name + email, used on home page)
├── lib/
│   └── data.ts             ← Service data, portfolio placeholders, HOW_I_WORK content
├── public/                 ← Static assets (future: images, favicon)
├── package.json
├── next.config.js
└── tsconfig.json
```

## Routing Behavior
- Home page mini lead capture (name + email) should pass data to the Contact page. Use URL search params (`/contact?name=X&email=Y`) or React context — whatever is cleanest with App Router.
- Nav "About" link scrolls to `#about` section on the Home page. If user is on another page, navigate to `/?scrollTo=about`.
- Nav "Contact" link navigates to `/contact` page.
- Slim gold booking banner slides in (fixed position) after scrolling past the hero section on the home page. On other pages, it should show after scrolling ~200px.
- Logo click → Home.

## Design Tokens (preserve exactly)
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

## Key Brand Details
- **Brand name:** BobbyYo (one word, Sacramento cursive font)
- **Tagline:** "Good music. Great energy. Curated sound for events worth showing up to."
- **Sub-line:** "Every set is personal. Every booking is intentional. I'm here to make an unforgettable experience — not just fill a time slot."
- **Email:** bookings@bobbyyo.com
- **Location:** San Antonio, TX
- **Footer:** "© 2026 BobbyYo. U.S. Military Veteran-Owned."

## CSS Animations Needed
```css
@keyframes eqBounce { 0% { height: 6px; } 100% { height: 100%; } }
@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes heroPulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.6; transform: scale(1.05); } }
@keyframes tagFloat { 0% { transform: translateY(0); } 100% { transform: translateY(-4px); } }
```

## After Scaffolding — Deployment Steps

### 1. Initialize Git & Push to GitHub
```bash
cd bobbyyo-site
git init
git add .
git commit -m "Initial commit — BobbyYo website"
gh repo create bobbyyo-site --private --push
```

### 2. Deploy to Vercel
- Go to vercel.com → Sign up / log in with GitHub
- Click "Add New Project" → Import the bobbyyo-site repo
- Framework: Next.js (auto-detected)
- Click Deploy — Vercel builds and gives you a .vercel.app URL
- Test the .vercel.app URL to confirm it works

### 3. Add Custom Domain in Vercel
- In Vercel dashboard → Project Settings → Domains
- Add `bobbyyo.com` and `www.bobbyyo.com`
- Vercel will show you the DNS records you need to add

### 4. Configure DNS in Cloudflare
- Log into Cloudflare dashboard → select bobbyyo.com
- Go to DNS → Records
- Vercel will tell you to add either:
  - **Option A (recommended):** Change nameservers to Vercel's — but since you're on Cloudflare and will need it for Google Workspace MX records later, keep Cloudflare nameservers and use Option B
  - **Option B:** Add these records in Cloudflare DNS:
    - `A` record: `@` → `76.76.21.21` (Vercel's IP)
    - `CNAME` record: `www` → `cname.vercel-dns.com`
    - **IMPORTANT:** Set both records to "DNS only" (gray cloud), NOT "Proxied" (orange cloud). Vercel handles its own SSL and proxying through Cloudflare breaks it.
- Back in Vercel, click "Verify" — it should pick up the DNS records within a few minutes
- Vercel auto-provisions SSL certificate

### 5. Verify
- Visit https://bobbyyo.com — should show your site
- Visit https://www.bobbyyo.com — should redirect to bobbyyo.com
- Check SSL padlock is showing

## Attached File
The `bobbyyo-website.jsx` file contains all components, data, styling, and routing logic. Port everything from this file into the Next.js structure above.
