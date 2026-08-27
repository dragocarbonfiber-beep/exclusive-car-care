# PROGRESS.md — Audit Log

Append-only log of every external call, asset download, and file change on this project.
Newest entries at the bottom. Times are local (Europe/Nicosia, session date 2026-08-02).

---

## Session 1 — 2026-08-02 — Project kickoff & build

### Research (read-only, external calls)
| # | Tool / call | Purpose | Result |
|---|---|---|---|
| R1 | WebFetch `inozetek.com` | Design reference | Dark premium B2B aesthetic; nav Products/Resources/Programs; social IG/TikTok/YT/FB |
| R2 | WebSearch "Exclusive Car Care Cyprus…" | Find the business | Facebook page, services, email exclusivecarcarecy@gmail.com, Trion Ierarchon Limassol |
| R3 | WebSearch "…Cyprus competitors" | Competitor scan | shinymonkeyz, xfscardetailing, leveldetailingcy, cyprusmobiledetailing, vzautocare |
| R4 | Browser → instagram.com/exclusive_car_care_cy | Brand colours, logo, work photos | 5,695 followers; bio services; highlights (Ferrari PPF, 992 Turbo S, PPF projects) |
| R5 | JS extract on IG page | Get logo + 12 post image URLs | Captured profile pic + 12 signed CDN photo URLs |
| R6 | Pixel-sample logo (.NET System.Drawing) | Exact brand colours | bg #0F0000→#150102, burgundy glow #341D23, chrome/silver car + wordmark |

### Assets downloaded (partner's own public content; permission granted by owner)
| # | Source | Saved as | Notes |
|---|---|---|---|
| A1 | IG profile pic (s150x150) | `assets/img/logo/logo-source.jpg` | 150×150; s320 swap failed (signature). Owner to supply vector logo |
| A2 | 12 IG post images | `assets/img/gallery/*.jpg` | 360–640px web-res; SEO-renamed. Swap for hi-res later |
| A3 | (from A2) blue Cullinan | `assets/img/hero-poster.jpg` | video hero poster / fallback |
| A4 | (from A2) matte-black Cullinan | `assets/img/og/og-default.jpg` | OG share image (TODO: dedicated 1200×630) |
| — | Local video provided by user | `assets/video/hero.mp4` | 23 MB, copied from Downloads/video_without_ppf_phrase.mp4 |

Curation: `work-02` (services flyer) and `work-09` (heavy text overlay) moved to `assets/img/_unused/`
as backups — not shown on site. 10 curated gallery images remain.

### Files created
| # | File | Purpose |
|---|---|---|
| F1 | `CLAUDE.md` | Project conventions, brand/contact SoT, design tokens, SEO checklist |
| F2 | `PROGRESS.md` | This audit log |
| F3 | `README.md` | How to edit / preview / deploy |
| F4 | folder scaffold | `assets/{css,js,img/{gallery,brands,og,logo},video}`, `en/`, `el/` |

### Design system + pages built
| # | File(s) | Notes |
|---|---|---|
| F5 | `assets/css/styles.css` | Full design system: tokens, nav+dropdown, hero, cards, gallery, lightbox, FAQ, forms, footer, responsive, reduced-motion |
| F6 | `assets/js/main.js` | Nav/mobile menu, scroll-reveal (IO), gallery lightbox, FAQ accordion, back-to-top, contact→WhatsApp composer |
| F7 | `assets/img/logo/mark.svg` | Chrome supercar wordmark (favicon + nav), matches brand logo |
| F8 | `en/*.html` ×8 | index, paint-protection-film, ceramic-coating, car-wrap-window-tint, car-detailing, leather-treatment, gallery, contact |
| F9 | `el/*.html` ×8 | Greek mirrors of all EN pages |
| F10 | `index.html` (root) | Browser-language auto-redirect → /en/ or /el/ |
| F11 | `robots.txt`, `sitemap.xml`, `site.webmanifest`, `404.html` | Technical SEO (sitemap: 16 URLs, 48 hreflang alternates) |
| F12 | `SEO-AUDIT.md` | Implemented checklist + prioritised owner action items + keyword map |

**Build method:** the 16 HTML pages + technical files were emitted by throwaway Node generators kept in the
session scratchpad (`gen.mjs`, `gen2.mjs`) — NOT shipped. The delivered site is plain, hand-editable static
HTML with no build step. A local Node static server (`serve.js`, port 8080) was used only for preview/testing.

### Verification (all ✓)
- 16/16 pages HTTP 200 · exactly one `<h1>` each · 16/16 unique titles · 3 hreflang alternates each.
- JSON-LD parses on every page (home=3, service=4, gallery/contact=2 blocks).
- All assets 200 (CSS, JS, SVG, 23 MB video, sitemap, robots, manifest, 404). Gallery images all resolve.
- Home verified in-browser: video hero autoplays, Sora font + dark chrome theme applied, lightbox/reveal/FAQ JS runs, 0 console errors.
- EN⇄EL language toggle links resolve to correct mirrors; root redirect → /en/.

### Placeholders flagged for owner (see SEO-AUDIT.md §2)
Domain (`exclusivecarcare.cy`), opening hours, exact geo, sample testimonials, hi-res images, brand logos,
video compression, OG image, vinyl-wrap brand names.

### Auto Memory
Saved project facts to memory: `exclusive-car-care-project`, `exclusive-car-care-contact`,
`exclusive-car-care-design` (+ MEMORY.md index updated).

---

## Session 1 (cont.) — Map correction (owner-supplied)
- Owner provided real Google Maps link `https://maps.app.goo.gl/7bQcFGhrsvX5ne7T9`. Resolved it (curl) →
  listing "Exclusive Car Care Limassol", exact coords **34.6747212, 33.0272846**.
- Updated `gen.mjs` + regenerated all 16 pages: map embed now `?q=Exclusive+Car+Care+Limassol&output=embed`;
  address (contact/home) + footer "directions" links now point to the goo.gl share link; JSON-LD `geo` set to the
  real coords and `hasMap` added. Verified live: embed loads (EMBED_LOADED_OK), links/geo correct on EN + EL.
- Docs updated: CLAUDE.md (geo confirmed + map row), SEO-AUDIT.md (⭐5 marked done), memory contact file.

## Session 1 (cont.) — Publishing help + video compression
- Packaged site → `C:\Users\pgorb\Downloads\exclusive-car-care-site.zip` for drag-drop hosting.
- Served preview via temporary **Cloudflare quick tunnel** (`npx cloudflared`, no login) for any-device viewing;
  also generated a QR PNG. Tunnel/link are ephemeral (die with session/PC).
- **Compressed hero video** with `ffmpeg-static`: 23 MB → 3.8 MB (608×1080, CRF 30, faststart, no audio).
  Swapped into `assets/video/hero.mp4`; original backed up in scratchpad (`hero-original-23mb.mp4`). Re-zipped
  site → 4.6 MB (fits any free host tier). SEO-AUDIT item 9 marked done.

## Session (v2) — Instagram-forward update + more luxury photos
- **Backup first:** zipped current site → `Downloads/exclusive-car-care-BACKUP-<stamp>.zip`; backed up `gen.mjs`.
- Pulled Instagram again (logged-out exposes ~12 posts). Added 1 new luxury shot: purple Lamborghini Huracán
  (rear) → `lamborghini-huracan-purple-rear-limassol.jpg`. Team/rally photo set aside to `_unused/`.
- **Gallery re-curated** to lead with the most prestigious cars (Rolls-Royce Cullinan, Lamborghini, Ferrari/Bentley
  collage). Home shows 9, gallery page shows all 11.
- **Instagram made prominent (5 placements):** header IG icon button (top-right), floating IG button stacked with
  WhatsApp (all pages), new "Follow every build on Instagram" showcase section (6 photos → link to IG),
  "View on Instagram" button inside the gallery lightbox, plus the existing footer social.
- **Added "something cool":** a scrolling prestige-marques marquee (Ferrari · Rolls-Royce · Lamborghini · Bentley …).
- Files touched: `assets/css/styles.css` (+~90 lines), `assets/js/main.js` (lightbox IG btn), `gen.mjs` → regenerated
  all 16 pages. Verified: 13 sections, IG features present EN+EL, 0 console errors, new image 200. Rebuilt zip (4.7 MB).
- Note: logged-out IG caps the photo pool; owner can drop hi-res originals into `assets/img/gallery/` anytime.

## Session (v3) — Owner's curated photos (Word doc) → hi-res model-labelled gallery
- Owner shared `Document 4.docx` (OneDrive share needed login → owner sent the file directly). It contained a
  curation list: 16 cars, each with the MODEL name + the specific Instagram post to use.
- Downloaded each post's photo at **1080px** via `instagram.com/p/<code>/media/?size=l` (5× sharper than the old
  640px thumbs). Re-encoded (q78) + model-based SEO filenames → `assets/img/gallery/`.
- Cars: Rolls-Royce Cullinan Black Badge · Ferrari Roma · Ferrari Purosangue · Lamborghini Huracán · Lamborghini
  Urus (×2) · Porsche 911 Turbo S · 911 GT3 · 911 GT3 RS · 718 Spyder · Mercedes-Maybach S680 · AMG G63 (×3) ·
  BMW M4 Competition · Genesis G70. (Owner labelled #4 "Bentley" but the two-line headlamps/crest = Genesis G70 — FLAGGED for owner.)
- Repointed generator: gallery (home 9, gallery page 17, model captions), IG section (6 hero cars), home colour-PPF
  spotlight (purple Huracán), every service page hero+media image, video poster (Cullinan) + OG (Ferrari Roma).
- Old 640px car shots moved to `assets/img/_unused/`. Regenerated 16 pages; 17/17 image refs resolve, 16/16 pages 200,
  0 console errors. Rebuilt zip → 10.3 MB (hi-res). Backup of prior version kept from v2.

## Session (v3.1) — Bentley fix + Rolls interior on Leather page
- #4 confirmed **Bentley Continental First Edition** (post caption) — was mislabelled Genesis. Renamed file →
  `bentley-continental-first-edition-ppf-limassol.jpg`, caption/alt corrected. Wrap page hero→BMW M4, media→purple Huracán.
- Owner supplied full-res **Rolls-Royce Cullinan interior** (3024×4032, saved in Downloads). Resized→1200×1600,
  added to **Leather Treatment** page as the interior media (not the gallery, per owner). Detailing page keeps Maybach.
- PPF-installation photo: owner wants it higher quality, but Instagram caps the reel cover at 640px for logged-out —
  cannot upscale from IG. Needs the owner's original file (pending).
- Regenerated 16 pages, 0 broken refs, no leftover 'genesis'. Rebuilt zip.

## Session (v3.2) — Audi RS6 swap
- Owner supplied full-res **Audi RS6 Avant** (blue, 3024×4032, from Google listing). Resized→1080×1440,
  `audi-rs6-avant-blue-detailing-limassol.jpg`. Featured in home gallery (pos 4) + PPF page media.
- Retired the low-res PPF-installation reel photo (640px, un-upgradable from IG) → `_unused/ppf-install-lowres.jpg`.
  Gallery now 17 cars (all supercars, no process shot). 0 broken refs.

## Session (v3.3) — +3 owner photos (Ferrari 488, GT3 RS side, purple M4)
- Owner supplied 3 full-res Google-listing photos. Added to gallery (now 20 cars):
  Ferrari 488 Spider (red), Porsche 911 GT3 RS (silver side profile), BMW M4 Competition (matte purple).
- Prime spots: silver GT3 RS side → Detailing page hero (cleaner than grey rear shot); Ferrari 488 (landscape)
  → new OG social-share image. Gallery page count 17→20. 0 broken refs.

## Session (v3.5) — Service hero: revert to full-bleed, car made visible
- Owner disliked the two-column split hero. Reverted service page-hero to the original full-bleed background photo.
- Fixed the original "too dark / car cut off" issue: overlay lightened a lot (left-weighted gradient ~.84→.02 so text
  stays readable on the left while the car shows bright on the right/centre), object-position center 42%, min-height ~66vh.
- All 4 service pages back to full-bleed; leather stays gradient. Rebuilt zip.

## Session (v4) — Whole-site polish pass
- Applied the Detailing-hero treatment to ALL service pages: tall hero (84vh) + per-car framing via inline
  object-position (PPF Cullinan 56%, Ceramic Ferrari 56%, Wrap M4 50%, Detailing GT3 RS 66%). Refactored
  `pageHero` to take a `pos` arg; removed the one-off `page-hero--feature` class. Detailing renders identically to approved.
- QA sweep (desktop + mobile): 16/16 pages 200, 0 console errors, 0 broken image refs, no horizontal overflow,
  hamburger + floating buttons + full-height hero all correct on mobile. Rebuilt zip.

## Session (v5) — Mobile bug fixes + hero art direction (full car on every screen)
Three real mobile bugs (diagnosed from code + DOM, verified with cover-geometry math since screenshots don't composite):
- **Mobile menu blurred / dead taps** — `.nav-backdrop` (z-65) is a sibling of `.site-header` (z-60); since the drawer
  lives *inside* the header, the blurred backdrop painted above it. Fix: backdrop `z-index:65 → 58` (below header 60,
  above float buttons 55/56). Menu now paints above the backdrop and is tappable.
- **"Explore" service-card links dead** (all viewports, worst on mobile) — decorative `.card::before`
  (`position:absolute; inset:0`) had no `pointer-events`, so it swallowed every tap; hit-test at the link centre
  returned the ARTICLE. Fix: `.card::before{pointer-events:none}`. Link now the top hit.
- **Gallery black on mobile** — whole `.gallery` is one `.reveal`; at `columns:1` it's ~10,000px tall, so
  IntersectionObserver `threshold:0.12` (needs ~1,200px visible) could never fire in an ~800px viewport → stayed
  `opacity:0`. Fix: `threshold:0, rootMargin:"0 0 -10% 0"`. Fires as soon as it enters view. (Desktop `columns:3` was short enough to work — hence "fine on PC".)
- **Service-hero cars cut on desktop** — portrait images in a full-width hero show only a thin horizontal slice on wide
  screens (the wider the screen, the worse). Root metric: an image shows the full car only if `car_fraction/image_aspect`
  is small. Switched every service hero to a landscape full-car source and tuned `object-position` from cover-geometry math:
  PPF→Mercedes G63 wide (has XPEL PPF banner), Ceramic→Ferrari Roma (cropped 1080×810 from the portrait), Wrap→purple
  Lamborghini Huracán (cropped 1080×810), Detailing→silver GT3 RS (unchanged, owner-approved). Verified FULL CAR at
  1440×900 on all four; ≤1.5% sliver clip at 1920 (≤ the approved Porsche's 2.6%). Hero max-height 840→900px.
- **Mobile heroes** — added `<picture>` art direction: wide crop on desktop, full-car **portrait** on phones (≤760px):
  PPF→matte-black Cullinan, Ceramic→Roma portrait, Wrap→Huracán portrait, Detailing→grey GT3 RS (same car, rear angle).
  All show full car height, no vertical crop, on mobile.
- New cropped assets: `ferrari-roma-red-ceramic-hero.jpg`, `lamborghini-huracan-purple-wrap-hero.jpg` (in img/gallery/).
  Files touched: `assets/css/styles.css`, `assets/js/main.js`, generator `gen.mjs`. Regenerated 16/16, 0 console errors. Rebuilt zip.

## Session (v6) — Same car on PC & phone, menu-after-scroll fix, real video poster
- **Menu died after scrolling (mobile)** — reproduced: drawer 315×812 at top but 315×144 once scrolled. Cause:
  `.site-header.scrolled` had `backdrop-filter`, which makes the header the containing block for the
  `position:fixed` drawer inside it → drawer collapsed into the header bar. Fix: blur moved to
  `.site-header::before` (pseudo has no children), driven by opacity. Drawer now 812px tall at any scroll. Also
  gave `.nav-toggle` a glass chip (bg + blur + border) so it's visible over the bright hero ("doesn't look nice" fix).
- **Hero video showed a Rolls photo** — the poster was the Cullinan gallery photo, so PC flashed it before play
  and phones (blocked autoplay) sat on it forever. Poster replaced with the video's actual first frame
  (extracted via ffmpeg-static, 608×1080). Added JS autoplay kick (`muted` prop + `play()` on load + first
  touch, skipped for reduced-motion) and `preload="auto"`. iOS Low Power Mode now shows a natural paused-video
  frame instead of a wrong photo.
- **Owner wanted the ORIGINAL cars back + PC/phone synchronized** (phone Rolls vs PC G63 felt wrong). New pairs —
  same car both devices: PPF = Rolls Cullinan (desktop uses new `rolls-royce-cullinan-ppf-hero.jpg`, a 1280×810
  canvas: 1080-wide crop + 100px blurred/darkened mirror pads each side so the tall car fits the 1920 cover
  window; pos 41%), Ceramic = Ferrari Roma (crop, pos 54→50 so the roof never clips at 1920), Wrap = purple
  Huracán (green M4 physically can't fit whole in a wide hero — car fills 63% of frame height vs the ~47% the
  cover window allows), Detailing = silver GT3 RS side (PC, owner-approved) + same car rear angle (phone).
- Verified: FULL CAR on all 4 service heroes at 1440×900 and 1920×1080 (only sub-3% floor-shadow slivers, less
  than the approved Porsche's 2.6%); phone shows full-height portraits; menu/explore/gallery/overflow all pass;
  0 console errors. Rebuilt zip.

## Session (v7) — Revert heroes to the "911 looked nice" version (owner request)
- Owner: "bring website back to the version when the 911 started to look nice, both pc & mobile." Reverted the
  four service heroes to the **v4 state**: original full photos, single `<img>` (no `<picture>` art direction, so
  PC and phone show the SAME car), full-bleed, hero height back to `clamp(560px,84vh,840px)`. Positions:
  PPF = Rolls Cullinan 56%, Ceramic = Ferrari Roma 56%, Wrap = green BMW M4 50%, Detailing = silver 911 GT3 RS 66%
  (unchanged/approved). Deleted the orphaned crop/pad assets (`*-ppf-hero`, `*-ceramic-hero`, `*-purple-wrap-hero`).
- **Kept all functional fixes** (owner had just asked for these — reverting them would re-break the site):
  menu-drawer-after-scroll fix (blur on `.site-header::before`), nav-toggle glass chip, real video poster + JS
  autoplay kick, gallery IntersectionObserver `threshold:0`, `.card::before{pointer-events:none}`, backdrop z-index.
- Known tradeoff (inherent to single full-bleed photo): the 3 portrait heroes (Rolls/Roma/M4) show the car
  slightly cropped top/bottom on very wide desktop monitors — same as this "nice" version originally did; the 911
  (landscape) fits fully. Offered the owner the wide-crop option again if the desktop cropping bothers them.
- Verified: 911 detailing FULL CAR ✓ at 1440; single-photo heroes (no picture element); menu full-height after
  scrolling; video poster is the real first frame; gallery/explore/overflow pass; 0 console errors. Rebuilt zip.

## Session (v8) — Mobile menu redesign + stronger video autoplay (owner request)
- **Redesigned the mobile drawer** ("works perfect but looks very ugly; more space so users don't misclick").
  Replaced the flat bordered list with modern spaced rows: rounded 14px tap targets (min-height 54–58px), ~8px+
  gaps between every item, `Services` shown as an uppercase section label (chevron hidden) with the 5 service
  pages grouped/indented under it, current page marked with a burgundy inset-left accent + subtle fill, warmer
  gradient bg + burgundy top-glow + left shadow, full-width stacked action buttons (lang / Instagram-with-label /
  WhatsApp). All in the `@media (max-width:760px)` block; desktop nav untouched. Verified: 8 rows, ≥54px targets,
  8px+ gaps, opens full-height after scrolling, taps close the menu, no overflow, 0 console errors.
- **Video autoplay hardened for phones** ("make the video start automatically as soon as the site opens").
  Rewrote the JS kick: now runs **even under prefers-reduced-motion** (previous `!reduce` guard was likely why it
  stayed paused on phones with Reduce-Motion on), sets `muted/defaultMuted/playsInline` as properties, retries
  `play()` up to 8×, and re-kicks on loadedmetadata/loadeddata/canplay/canplaythrough, visibilitychange, and the
  first touch/pointer/click/scroll/keydown. Added `webkit-playsinline` to the markup. (In-app preview pane can't
  actually render video playback — `play()` resolves without rejection, confirming autoplay is *permitted*; real
  devices play. iOS Low-Power Mode is the only unfixable case → starts on first touch.) Rebuilt zip.

## Session (v9) — Menu horizontal-rubber-band fix
- Owner (iPhone): "touch the menu to the right of the buttons and all the text slides right and vanishes."
  Cause: the drawer had `overflow-y:auto` only, so CSS auto-promoted `overflow-x` to `auto`; combined with
  `-webkit-overflow-scrolling:touch` iOS let the drawer rubber-band sideways on a horizontal drag. Fix: explicit
  `overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain` on `.nav-menu` + `.nav-menu *{max-width:100%}`.
  Verified overflowX=hidden, 0 horizontal scroll at 375px and 430px, page overflow 0. Rebuilt zip.
- Video autoplay: confirmed the block is iOS **Low Power Mode** (owner's screenshot shows the native center
  play-button + yellow battery; plays on touch = our JS works, autoplay is policy-blocked). No code fix possible —
  Apple blocks all `<video autoplay>` in Low Power Mode. Documented for owner; offered animated-image alternative.

## Session (v10) — Cache-busting (the "menu still broken" was stale cache)
- Owner still saw the sideways-sliding menu after the v9 fix. Reproduced with CURRENT css at 375/390/430px:
  `overflow-x:hidden`, 0 horizontal scroll, service links left-aligned at x69 same as Home → **fix is correct; his
  mobile Safari was serving the STALE cached stylesheet** despite hard-refresh instructions.
- Root fix so it stops happening: (1) `gen.mjs` now stamps `?v=<build-timestamp>` on the `styles.css` and
  `main.js` URLs (`const V = Date.now()`), so every rebuild is a new URL browsers must re-fetch; (2) `serve.js`
  now sends `Cache-Control: no-store, no-cache, must-revalidate, max-age=0` + `Pragma:no-cache` + `Expires:0` on
  every response (200 and 206/range). Restarted serve.js on :8080; tunnel reconnected. Verified via tunnel:
  CF-Cache-Status DYNAMIC, no-store header passes through, HTML references the new `?v=` build. Rebuilt zip.

## Session (v11) — About/Est. 2013 section + AI (GEO) optimization
- Owner: wants the site recommended by ChatGPT for "best PPF / detailing shop Cyprus", plus a beautiful
  about-style section ("founded 2013, lots of experience, trusted with expensive cars").
- **New `#about` section** on home (EN+EL), between Colour-PPF spotlight and Process: split layout — prose left
  (founded 2013 story, in-house/controlled studio, official installer, warranties; feature ticks; two CTAs),
  studio photo right (G63 wide studio shot, 4/3) with a glass **"2013 · Est. in Limassol" badge** overlay
  (`.est-badge`, chrome gradient numeral). New CSS block "About / Est. 2013 (v11)" appended to styles.css.
- **Est. 2013 woven through the site:** hero eyebrow ("Limassol · Cyprus · Since 2013"), stats bar third stat
  (3 brands → **2013 Established in Limassol**), footer bottom line, home meta description.
- **GEO / AI visibility:** two new FAQ items at the TOP of home FAQ answering the literal AI queries ("Which is
  the best PPF and detailing studio in Cyprus?" — factual answer: est. 2013, official Inozetek/XPEL/STEK,
  supercars weekly, serves all Cyprus; "Do you serve clients outside Limassol?") — auto-included in FAQPage
  schema. Enriched AutomotiveBusiness JSON-LD (foundingDate, slogan, alternateName ×2, knowsAbout ×12,
  areaServed 5 regions, hasOfferCatalog 5 services, knowsLanguage en/el). Added root **llms.txt** (AI-readable
  business summary). robots.txt now explicitly allows GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot,
  PerplexityBot, Google-Extended, Applebot-Extended, Bingbot. SEO-AUDIT.md gained section "2b. AI / ChatGPT
  visibility" with the off-site owner to-dos (GBP+reviews, Bing WMT, third-party mentions).
- Server + tunnel had died; restarted serve.js and a fresh quick tunnel (URL rotates on restart).
- Verified in browser: 3 JSON-LD blocks parse, foundingDate/slogan/areaServed/offers present; #about renders
  with badge inside image (desktop + 375px), first FAQ = GEO question, stats show 2013, no overflow; tunnel
  serves EN page + llms.txt 200; EL page has "Από το 2013" ×3. Rebuilt zip.

## Session (v12) — Single phone number site-wide (owner correction)
- Owner: **+357 99 633990 is the ONLY number** — the WhatsApp number 99 295828 used everywhere was wrong.
- Replaced in: `gen.mjs` (`WA` const now = `CALL`; footer, CTA bands, contact info, form fallback note,
  2 FAQ answers EN+EL, contact-page meta), `assets/js/main.js` (form data-wa fallback), `llms.txt`,
  `CLAUDE.md` facts table, and hand-written `404.html`. Regenerated 16/16.
- Verified: `grep 295828` across the whole project = **0 occurrences**; live tunnel contact page shows only
  +357 99 633990 (10×) and wa.me/35799633990 (6×). Memory contact file corrected. Rebuilt zip.

## Session (v13) — Production zip for GitHub + Cloudflare Pages
- Owner is deploying now (domain already purchased). Audited against a production checklist: 0 localhost/local
  path refs in shipped files; all required files present (index.html root redirect, 404, robots, sitemap,
  llms.txt, webmanifest, SVG favicon = assets/img/logo/mark.svg); contact form needs no backend (WhatsApp
  compose); size 12 MB raw (video 3.8 MB is the only large asset).
- README.md: replaced the publish section with a full **GitHub → Cloudflare Pages** guide + tech table
  (static HTML/CSS/JS, no build, output dir `/`) + post-deploy step: search-replace placeholder domain
  `www.exclusivecarcare.cy` in en/*, el/*, sitemap.xml, robots.txt once the real domain is known.
- Rebuilt the deliverable as a production zip **excluding `assets/img/_unused/`** (772 KB junk): 56 files,
  10.7 MB. Sent to owner. NOTE: real domain still needed to replace the placeholder (BASE in gen.mjs).

## Session (v14) — Real domain baked in (exclusivecarcare.cy)
- Owner's screenshot of registry.nic.cy confirms domain **`exclusivecarcare.cy`** (apex), registrant Marios
  Mylona, Active, expires 2031. Set `BASE` in gen.mjs to `https://exclusivecarcare.cy` (apex, no www) and
  regenerated 16 pages; sed-replaced `www.exclusivecarcare.cy`→`exclusivecarcare.cy` in the non-generated files
  (root index.html, 404.html, sitemap.xml, robots.txt) + docs (README/CLAUDE/SEO-AUDIT updated to "done").
  Verified 0 `www.exclusivecarcare.cy` left in html/xml/txt/webmanifest; canonical/sitemap/robots all apex.
- Deployment guidance given: domain is at nic.cy (Univ. of Cyprus registry). Path to connect = change the
  domain's **nameservers** at nic.cy to the 2 Cloudflare nameservers (from Cloudflare "Add a site"), then add
  the custom domain in the Pages project. `www` 301→apex at Cloudflare. Rebuilt zip.
