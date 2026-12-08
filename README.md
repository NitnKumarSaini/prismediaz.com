# Photographer Website Template — SEO + AEO + GEO First

Reusable, agency-grade Next.js 16 + Tailwind CSS v4 static-export photography template built for speed, technical SEO, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO), ready for GoDaddy cPanel hosting.

## Tech Stack
- **Next.js 16** (App Router, `output: "export"`, `trailingSlash: true`)
- **JavaScript** (ES2024)
- **Tailwind CSS v4**
- **Framer Motion** (restrained motion: Hero, Section reveals, Counters, Gallery hover)
- **Lucide React** icons

## Reusing for Any Creative Client
Edit only the JSON files in `data/` and replace images in `public/images/`:
- `data/settings.json` — Brand name, founder/author bio, NAP address, geo coordinates, aggregate rating, navigation
- `data/services.json` — 6 core services with AEO direct answers, workflow steps, pricing, deliverables, FAQs
- `data/locations.json` — Unique Local SEO city/service area pages
- `data/portfolio.json` — Portfolio stories & photo gallery items
- `data/videos.json` — YouTube URL cinema films (supports `youtube.com/watch?v=`, `youtu.be/`, `shorts/`, `embed/`) with local poster images for deferred loading
- `data/packages.json` — Pricing tiers & add-ons
- `data/testimonials.json` — Verified client reviews (`Review` + `AggregateRating` schema)
- `data/faq.json` — Categorized FAQs (`FAQPage` schema)
- `data/blogs.json` — SEO/AEO/GEO editorial articles (`BlogPosting` + `Article` schema)
- `public/llms.txt` — AI crawler summary index

## Image Optimization Checklist (for Client Photography)
1. Resize originals into responsive WebP/AVIF assets (hero < 300 KB).
2. Use descriptive SEO filenames (e.g., `wedding-photography-haridwar-mandap.webp`).
3. Keep explicit `width` and `height` in `data/*.json` so CLS remains `< 0.05`.

## Build & GoDaddy cPanel Deployment
```bash
cp .env.example .env.local   # Add GA4 / Clarity / GSC / Turnstile / Form endpoint if needed
npm install
npm run build                # Outputs static files into out/
```
Upload the entire contents of `out/` (including `.htaccess`) directly into your GoDaddy cPanel `public_html/` folder.
