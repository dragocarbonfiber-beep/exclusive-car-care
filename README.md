# Exclusive Car Care — Website Template

A premium, bilingual (English + Ελληνικά) website for **Exclusive Car Care**, Limassol.
Pure HTML/CSS/JavaScript — **no build tools, no accounts, no monthly software**. Just files you can open,
edit, and host anywhere.

---

## Preview it on your computer
**Easiest:** double-click `index.html` — it opens in your browser and sends you to the English or Greek
home page. You can click through the whole site this way.

**Exactly like the live site** (recommended before publishing): if you have Node.js installed, open a
terminal/PowerShell in this folder and run:

```bash
npx --yes serve -l 8080
```

Then open <http://localhost:8080/>. (Any static file server works — this is just the simplest.)

---

## Folder map
```
index.html          → sends visitors to English or Greek
en/                 → English pages (home, services, gallery, contact)
el/                 → Greek pages (same, in Ελληνικά)
assets/css/         → the single style file (colours, fonts, layout)
assets/js/          → the single script (menu, gallery, etc.)
assets/img/         → logo, gallery photos, brand chips
assets/video/       → hero.mp4 (the background video)
CLAUDE.md           → project rules + all your business details in one place
PROGRESS.md         → a log of everything that was built/changed
SEO-AUDIT.md        → what's done for Google + your to-do list to rank higher
```

## Editing text
Open any file in `en/` or `el/` with a text editor (Notepad, VS Code) and change the words between the tags.
**If you change an English page, change the matching Greek page too** (and vice-versa) so both stay in sync.

## Replacing photos
Drop your own images into `assets/img/gallery/` (keep the same file names to swap instantly, or update the
`<img src=...>` lines). Higher-resolution photos = a sharper site.

## Before you go live (important)
Open **SEO-AUDIT.md** — it lists the few things only you can do: pick a domain name, confirm your opening
hours, and set up a free Google Business Profile so you show on Google Maps. These matter most for getting
found in Limassol.

## Deployment (GitHub + Cloudflare Pages)

**Tech summary for any hosting platform:**
| Question | Answer |
|---|---|
| Technology | Pure static HTML + CSS + vanilla JS (no framework, no React/Vite) |
| Folder to deploy | The **whole repository root** (this folder) |
| Build command needed? | **No** |
| Build command | *(leave empty)* — or `exit 0` if the platform insists on one |
| Output directory | `/` (repository root) |
| package.json / lock file | Not needed — there are no dependencies |

**Step by step:**
1. **GitHub:** create a new repository → upload *all* files in this folder (drag & drop on github.com works:
   "Add file → Upload files"). Keep the folder structure exactly as is (`index.html` must be at the root).
2. **Cloudflare Pages:** dash.cloudflare.com → Workers & Pages → **Create → Pages → Connect to Git** →
   pick the repo. Framework preset: **None**. Build command: *empty*. Build output directory: `/`.
   Deploy — you'll get `https://<project>.pages.dev` in ~1 minute.
3. **Custom domain:** in the Pages project → **Custom domains → Add** → enter your domain and follow the DNS
   step it shows. HTTPS certificate is automatic.
4. **Domain is already set** to `https://exclusivecarcare.cy` (apex, no www) throughout — canonical, hreflang,
   Open Graph, JSON-LD, `sitemap.xml`, `robots.txt`. Nothing to edit here.
5. **Search engines:** submit `sitemap.xml` in Google Search Console *and* Bing Webmaster Tools
   (see `SEO-AUDIT.md` — the AI/ChatGPT visibility checklist is in section 2b).

**Contact form:** needs **no backend and no API keys** — it opens WhatsApp (+357 99 633990) with the message
pre-filled. Nothing to configure. (If you ever want email delivery instead, connect a form service like
Formspree/Web3Forms and I'll wire it — that's the only case where a key would be needed, kept out of the code.)

**Alternatives:** Netlify (drag & drop the folder), Vercel, or GitHub Pages — all free for a site this size.

---
Questions or changes? Everything is documented in `CLAUDE.md`.
