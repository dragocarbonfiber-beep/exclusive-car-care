# SEO Audit & Action Plan — Exclusive Car Care

_Site built SEO-first (Aug 2026). This is a brand-new site, so the "audit" documents what was
implemented and — more importantly — the short list of things **only you (the owner) can do** to rank in
Limassol. Do the ⭐ items first: they matter most._

---

## 1. What's already built in (verified ✓)

**On-page**
- ✓ Unique, keyword-rich `<title>` + `<meta description>` on all 16 pages (EN + EL), each verified unique.
- ✓ Exactly one `<h1>` per page; clean `<h2>/<h3>` hierarchy; semantic `<header>/<main>/<section>/<footer>`.
- ✓ Descriptive, keyworded `alt` text on every image; SEO-friendly image filenames.
- ✓ Internal linking: nav dropdown + services grid + footer all link to every service page.

**Technical**
- ✓ `robots.txt` (+ sitemap reference) and `sitemap.xml` (16 URLs, 48 hreflang alternates) — valid XML.
- ✓ Canonical URL on every page.
- ✓ Bilingual done right: separate `/en/` and `/el/` URLs with `hreflang` (`en`, `el`, `x-default`) on
  every page and in the sitemap; correct `<html lang>`.
- ✓ Root `/` auto-detects browser language and redirects to `/en/` or `/el/`.
- ✓ `site.webmanifest`, SVG favicon, branded `404.html`, `theme-color`.
- ✓ Mobile-first responsive (tested 360 / 768 / 1280), `prefers-reduced-motion` support, WCAG-AA contrast,
  skip-link, keyboard-operable nav/gallery/FAQ.

**Structured data (JSON-LD, all parse cleanly)**
- ✓ `AutomotiveBusiness` (LocalBusiness) on every page — name, address, geo, phone, hours, `sameAs` (IG/FB), services.
- ✓ `Service` on each of the 5 service pages · `BreadcrumbList` on inner pages · `FAQPage` where FAQs exist · `WebSite`.

**Performance**
- ✓ Lazy-loaded below-the-fold images (`loading="lazy"` + `decoding="async"` + width/height to prevent layout shift).
- ✓ Font preconnect; single CSS + single JS file, no framework, no render-blocking libraries.

---

## 2. ⭐ Owner action items (do these to actually rank)

| # | Action | Why it matters | Effort |
|---|--------|----------------|--------|
| ~~⭐1~~ ✅ | **Domain set** to `exclusivecarcare.cy` (apex) everywhere — canonical, hreflang, OG, JSON-LD, sitemap, robots. Registered at nic.cy, Active. _Done._ | Canonical/OG/sitemap use the live domain. | — |
| ⭐2 | **Create a free Google Business Profile** for "Exclusive Car Care", Trion Ierarchon 4, Limassol. Add photos, hours, services. | #1 driver of local "near me" searches and Google Maps. Bigger impact than anything on the website. | 30 min |
| ⭐3 | **Verify in Google Search Console** and submit `sitemap.xml`. Repeat with Bing Webmaster Tools. | Tells Google the site exists and to crawl it. | 20 min |
| ⭐4 | **Confirm opening hours.** Currently a placeholder (Mon–Sat 09:00–19:00). Update the visible text **and** the JSON-LD `openingHoursSpecification` — search files for `TODO(owner): confirm real hours`. | Wrong hours in schema/Google is worse than none. | 5 min |
| ~~⭐5~~ ✅ | **Map coordinates confirmed** (34.6747212, 33.0272846) from your Google Maps listing and set in the `geo` + `hasMap` schema; the map embed and address/footer links now point to your real listing. _Done._ | Accurate map pin + local ranking. | — |
| 6 | **Replace the 3 sample testimonials** (marked `TODO(owner)` in the reviews section) with real Google/Facebook reviews. Only add star-rating schema once reviews are genuinely verifiable. | Trust + rich results. Fake review schema violates Google policy — avoided on purpose. | 15 min |
| 7 | **Upload hi-res photos.** The gallery uses ~640px images pulled from Instagram. Drop full-resolution originals into `assets/img/gallery/` (same filenames = instant swap). | Sharper site, better image SEO. | 30 min |
| 8 | **Add official brand logos.** Inozetek / XPEL / STEK currently show as text chips. Request installer logo kits from each brand and place in `assets/img/brands/`. | Credibility; don't scrape trademarked images. | varies |
| ~~9~~ ✅ | **Hero video compressed** 23 MB → 3.8 MB (608×1080, H.264). Whole site is now ~4.6 MB. Original backed up in session scratchpad as `hero-original-23mb.mp4`. _Done._ | Faster load = better mobile ranking + UX. | — |
| 10 | **Make a proper 1200×630 OG share image** and replace `assets/img/og/og-default.jpg`. | Clean previews when links are shared on WhatsApp/FB/IG. | 20 min |
| 11 | **Add Google Analytics 4** (or Plausible) + a cookie-consent banner. | Measure what works. | 20 min |
| 12 | **Have a native Greek speaker proof the `/el/` pages.** Translations are solid but a local review adds polish. | Trust with Greek-speaking clients. | 20 min |
| 13 | **Build backlinks:** put the website link in your Instagram & Facebook bios; list the business on Cyprus directories and car-community pages. | Off-page authority — how Google trusts you. | ongoing |
| 14 | Fill in your **vinyl-wrap brand names** (left generic) on the Car Wrap page and in `CLAUDE.md`. | Completeness + brand keywords. | 5 min |

---

## 2b. AI / ChatGPT visibility (GEO — Generative Engine Optimization)

**Built into the site (Aug 2026):**
- ✓ "Est. 2013" facts woven through the site: hero, stats bar, About section (`#about`), footer, meta description.
- ✓ Home FAQ opens with the exact questions people ask AI ("Which is the best PPF and detailing studio in
  Cyprus?", "Do you serve clients outside Limassol?") answered with verifiable facts — mirrored in FAQPage schema.
- ✓ Enriched `AutomotiveBusiness` JSON-LD: `foundingDate: 2013`, slogan, `alternateName`, `knowsAbout` (all
  services + brands), `areaServed` (Limassol, Nicosia, Larnaca, Paphos, Cyprus), `hasOfferCatalog` (5 services
  with URLs), `knowsLanguage`.
- ✓ `llms.txt` at the root — a machine-readable business summary AI crawlers can ingest directly.
- ✓ `robots.txt` explicitly welcomes AI crawlers: GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot,
  Google-Extended, Applebot-Extended, Bingbot.

**What actually moves the AI needle (owner to-dos — AI answers are built from OTHER sites, not just yours):**
1. Google Business Profile + a steady stream of real Google reviews (AI quotes ratings & reviews heavily).
2. Bing Webmaster Tools verification (ChatGPT search leans on Bing's index).
3. Mentions on third-party sites: Cyprus directories, car blogs/forums, "best detailing in Limassol" articles,
   local press. This is the single strongest factor for being recommended by ChatGPT.
4. Identical Name-Address-Phone everywhere (site = Google = Facebook = directories).
5. Keep the Instagram active — AI systems see social proof signals too.

## 3. Keyword map (primary target per page)

| Page | Primary keywords |
|------|------------------|
| Home | car detailing Limassol, PPF Cyprus, paint protection Limassol |
| Paint Protection Film | PPF Limassol, paint protection film Cyprus, colour PPF, XPEL / STEK / Inozetek Cyprus |
| Ceramic Coating | ceramic coating Limassol, ceramic coating Cyprus, hydrophobic coating |
| Car Wrap & Window Tint | car wrap Limassol, vinyl wrap Cyprus, window tint Limassol |
| Car & Yacht Detailing | car detailing Limassol, paint correction Cyprus, yacht detailing |
| Leather Treatment | leather repair Limassol, leather cleaning Cyprus |

---

## 4. Recommended next steps (after the essentials)
- **Split Car Wrap and Window Tint** into two dedicated pages once you have content — each targets a distinct search.
- **Add a short blog / tips section** ("How long does PPF last?", "PPF vs ceramic") — evergreen content wins long-tail searches.
- **Add before/after sliders** and per-project case studies with their own pages.
- **Collect reviews systematically** (a WhatsApp follow-up asking for a Google review) — reviews compound.

## 5. How to measure progress
- **Lighthouse** (Chrome DevTools → Lighthouse) — target 90+ across Performance, SEO, Accessibility, Best Practices. Run after compressing the video.
- **Google Search Console** — watch impressions/clicks per query; fix any "Coverage" errors.
- **Rich Results Test** (search.google.com/test/rich-results) — paste each URL to confirm LocalBusiness/Service/FAQ show as valid.
