# CLAUDE.md — Exclusive Car Care Website (Project Conventions)

This file defines the **conventions and "always-do" rules** for this project. Read it before making any
change. It is also the **single source of truth** for the business facts, brand tokens, and SEO patterns
reused across every page.

---

## 1. Project overview
A premium, **bilingual (English + Greek)**, multi-page **static website template** for **Exclusive Car Care**,
a car / yacht detailing & paint-protection studio in Limassol, Cyprus. No Shopify, no build tools, no
framework — plain HTML5 + CSS + vanilla JS so it opens by double-click and hosts free on Netlify / Vercel /
GitHub Pages. Design target: the dark, immersive, premium feel of inozetek.com, adapted to this brand.

Working folder: `C:\Users\pgorb\Downloads\marios template website`

---

## 2. ALWAYS-DO RULES (non-negotiable)
1. **Plan first.** Before any file change or mutating action, outline the logic / approach (use plan mode).
2. **Log everything to `PROGRESS.md`.** Every file created/edited, every asset downloaded, every external
   API/tool call = one timestamped audit-log entry. Append-only.
3. **Bilingual parity.** Every page in `/en/` MUST have a mirror in `/el/` with identical structure. When you
   add/edit a page you must: (a) update its mirror, (b) set correct `lang`, (c) update the `hreflang`
   alternates on BOTH, (d) add/update the entry in `sitemap.xml`.
4. **Per-page SEO checklist** (section 6) applied to every new page — no exceptions.
5. **Save new facts to Auto Memory.** If you learn something durable about this business/brand/site schema,
   write it to memory (namespaced `exclusive-car-care-*`, separate from the Drago Carbon memories).
6. **Reuse the design system.** Use the tokens/components in `assets/css/styles.css`; do not hardcode colors
   or invent one-off components. Keep the shared header/footer markup identical across pages.
7. **Placeholders are flagged.** Anything provisional (domain, hours, geo, brand logos) is marked with an
   HTML comment `<!-- TODO(owner): ... -->` and listed in `SEO-AUDIT.md` §"Owner action items".

---

## 3. Business facts (single source of truth)
| Field | Value |
|---|---|
| Name | **Exclusive Car Care** (Detailing Center) |
| Location | Τριών Ιεραρχών 4, 3016 Limassol (Lemesos), Cyprus · *Trion Ierarchon 4* |
| Phone (call) | +357 99 633990 → `tel:+35799633990` |
| WhatsApp | +357 99 633990 → `https://wa.me/35799633990` (same number as call — the ONLY number used anywhere on the site) |
| Email | exclusivecarcarecy@gmail.com |
| Instagram | https://www.instagram.com/exclusive_car_care_cy/ (@exclusive_car_care_cy, ~5.7k followers) |
| Facebook | https://www.facebook.com/ExclusiveCarCareCy/ |
| Hours | **TODO(owner): confirm.** Placeholder used site-wide: Mon–Sat 09:00–19:00, Sun closed |
| Geo | 34.6747212, 33.0272846 (confirmed from Google Maps listing) |
| Google Maps | https://maps.app.goo.gl/7bQcFGhrsvX5ne7T9 (map embed uses `?q=Exclusive+Car+Care+Limassol&output=embed`) |

### Services (match the owner's own list)
1. **Car & Yacht Detailing** — exterior + interior, paint correction/polish
2. **Paint Protection Film (PPF)** — *Colour PPF*: Inozetek, XPEL · *Clear PPF*: XPEL, STEK
3. **Ceramic Coating** — exterior + interior
4. **Car Wrap & Window Tint** — vinyl wrap (brands TODO) + window tint
5. **Leather Treatment** — repair, cleaning, leather ceramic protection

### Brands (partner is an installer of)
Inozetek (colour PPF/wrap) · XPEL (PPF + tint) · STEK (clear PPF). Vinyl-wrap brands = **TODO(owner)**.
Use text/SVG wordmark chips as placeholders — do NOT scrape trademarked logo images.

---

## 4. Design tokens (defined in `assets/css/styles.css` `:root`)
Derived from the partner's Instagram logo (pixel-sampled).
```
--bg:#0B0A0C  --bg-2:#111014  --surface:#16131A  --surface-2:#1E1922
--burgundy:#3A1620  --burgundy-2:#5A2233  --burgundy-glow:rgba(120,30,55,.35)
--chrome-1:#F4F4F6  --chrome-2:#C9CAD1  --chrome-3:#8C8E97  (silver ramp / gradient text)
--text:#ECECEF  --muted:#A4A5AD  --line:rgba(255,255,255,.09)
--wa:#25D366 (WhatsApp button only)
--maxw:1200px  radii: --r:14px --r-lg:22px   font: --f-display:"Sora"  --f-body:"Inter"
```
Motifs: fullscreen muted-loop video hero + dark gradient overlay; chrome-gradient headings
(`background-clip:text`); subtle burgundy radial glows; hairline borders; sticky blurred nav;
IntersectionObserver scroll-reveal (`.reveal`); respect `prefers-reduced-motion`.

---

## 5. File / URL conventions
```
/index.html            root language redirect (auto-detect → /en/ or /el/)
/en/  index.html · paint-protection-film.html · ceramic-coating.html ·
      car-wrap-window-tint.html · car-detailing.html · leather-treatment.html ·
      gallery.html · contact.html
/el/  (exact mirrors, Greek)
/assets/css/styles.css · /assets/js/main.js
/assets/img/{gallery,brands,og,logo}/ · /assets/img/hero-poster.jpg · /assets/video/hero.mp4
/robots.txt · /sitemap.xml · /site.webmanifest · /404.html
```
- Slugs are English in both languages (stable, SEO-friendly). The `/el/` path segment marks language.
- **Canonical base URL** = `https://exclusivecarcare.cy` (apex, no www) — the real registered domain
  (nic.cy, Active). Set everywhere (canonical, og:url, sitemap, hreflang). `www` should 301→apex at the host.
- Image filenames are descriptive/keyworded (e.g. `rolls-royce-cullinan-blue-ppf-limassol.jpg`).

---

## 6. Per-page SEO checklist (apply to EVERY page)
- [ ] One `<h1>`; logical `<h2>/<h3>`; semantic `<header><main><section><footer>`.
- [ ] Unique `<title>` (~55–60 chars) + `<meta name="description">` (~150–160 chars) with Limassol/Cyprus + service keywords.
- [ ] `<html lang="en">` or `lang="el"`.
- [ ] `<link rel="canonical">` (absolute) + `hreflang` alternates: `en`, `el`, and `x-default` (→ en).
- [ ] Open Graph (`og:title/description/image/url/type/locale`) + `twitter:card=summary_large_image`.
- [ ] JSON-LD: site-wide `LocalBusiness`; add `Service` on service pages; `BreadcrumbList` on inner pages;
      `FAQPage` where an FAQ exists. Keep NAP identical to §3.
- [ ] All `<img>` have descriptive `alt`, `loading="lazy"` (except LCP/hero), `decoding="async"`, width/height.
- [ ] Add the page to `sitemap.xml` with its `xhtml:link` hreflang alternates.

---

## 7. Accessibility & performance
Skip-link to `#main`; visible `:focus-visible`; WCAG-AA contrast; keyboard-operable nav/lightbox/FAQ;
`prefers-reduced-motion` disables animation. Preconnect fonts; `loading="lazy"` below the fold; hero video
`muted playsinline autoplay loop preload="metadata"` with `poster`. Target Lighthouse ≥90 all categories.

---

## 8. Preview & deploy
Preview locally from the project root:
```bash
python -m http.server 8080
```
then open http://localhost:8080/ . Deploy = drag the folder into Netlify, or `git push` to GitHub Pages /
Vercel. Set the real domain first (see §5). No build step.
