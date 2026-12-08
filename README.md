# VixDev Digital Studio – website

Commercial website for **VixDev Digital Studio** (Düsseldorf), built on the existing
React + Vite project of the former personal portfolio. The original portfolio stays on
the `main` branch; this redesign lives on the `digital-studio` branch.

```
frontend/              React 19 + Vite site (this is the website)
  legacy-portfolio/    real projects + screenshots from the old portfolio (not published)
my-Website-Backend/    small Express + Nodemailer API that delivers the forms by email
```

## Local development

```bash
cd frontend
npm install
cp .env.example .env.local   # optional, see "Environment variables"
npm run dev                  # http://localhost:5173  (German at /, then /en/, /ru/, /ua/)
```

Other commands (run in `frontend/`):

| Command           | What it does                                             |
| ----------------- | -------------------------------------------------------- |
| `npm run build`   | Production build to `dist/` (+ per-language HTML, robots, sitemap) |
| `npm run preview` | Serves the production build locally                      |
| `npm run lint`    | ESLint                                                   |
| `npm test`        | Calculator logic + translation completeness tests        |

Backend (only needed to actually deliver form messages):

```bash
cd my-Website-Backend
cp .env.example .env   # fill in CONTACT_TO, EMAIL_USER, EMAIL_PASS
npm install
npm start              # http://localhost:5000/contact
```

## Where to change things

| What                                   | File                                   |
| -------------------------------------- | -------------------------------------- |
| Prices, packages, package features, services, add-ons, calculator prices | `frontend/src/config/pricing.js` |
| Portfolio projects                     | `frontend/src/config/portfolio.js`     |
| Images (hero, founder portrait)        | `frontend/src/config/images.js`        |
| Contact details, social links, legal data, form endpoint | `frontend/src/config/site.js` (+ env vars) |
| All texts in DE / EN / RU / UA         | `frontend/src/i18n/locales/{de,en,ru,uk}.js` |
| Languages and URL prefixes             | `frontend/src/i18n/languages.js`       |
| Colors, fonts, spacing, radii, shadows | `frontend/src/styles/tokens.css`       |
| Navigation items                       | `frontend/src/config/navigation.js`    |

Feature texts are referenced by key: e.g. a package feature `"booking"` in `pricing.js`
is translated under `pricing.features.booking` in each locale file. `npm test` fails if a
language is missing a key.

## Images

No images are included on purpose. Every image slot shows an on-brand placeholder with the
correct aspect ratio until you configure a file, so adding a photo never shifts the layout.

1. Put your files here (WebP or AVIF recommended, JPEG is fine):

   | Folder                               | Use                             | Recommended size |
   | ------------------------------------ | ------------------------------- | ---------------- |
   | `frontend/public/images/hero/`       | Hero background (right half)    | 1600 × 1200      |
   | `frontend/public/images/about/`      | Founder portrait (shown round)  | 800 × 800, square |
   | `frontend/public/images/portfolio/`  | Project screenshots             | 1200 × 900 (4:3) |
   | `frontend/public/images/services/`   | Optional service images         | 1200 × 675 (16:9) |

2. Connect them:

   - **Hero:** in `src/config/images.js` set `hero.src: "/images/hero/hero.webp"` (and `alt` if the photo carries meaning).
   - **Portrait:** in `src/config/images.js` set `founder.src: "/images/about/viktoriya.webp"`.
   - **Portfolio:** in `src/config/portfolio.js` replace a placeholder entry with a real project and set
     `image: { src: "/images/portfolio/my-project.webp", alt: "…" }` (an example entry is in the file).
   - **Services (optional):** in `src/config/pricing.js` set `image: "/images/services/web.webp"` on a service.

If a configured file is missing or fails to load, the placeholder is shown instead
(no broken-image icon). All non-hero images are lazy-loaded.

## Portfolio

`src/config/portfolio.js` contains three empty placeholder slots. Each real entry supports:
name, category, description, technologies, website URL, optional case-study URL, image and
`type` (`client`, `professional` or `demo`, shown as a label). Texts can be plain strings or
`{ de, en, ru, uk }` objects.

The projects from the old portfolio (Tattoo Platform, Ukrainian Ferien, Urday, Lode40,
Design Studio) and their screenshots are kept in `frontend/legacy-portfolio/`. They are
**not** shown. Decide per project whether and how to publish it; work done for an employer
should be marked `professional`, not presented as a VixDev client project.

## Contact form and free website check

Both forms post JSON to `VITE_CONTACT_ENDPOINT` (the backend's `POST /contact`; a `type`
field distinguishes `contact` and `website-check`). The success message is shown **only**
when the server answers `{ "success": true }`. Without an endpoint the form shows a clear
"not connected yet" error, never a fake success.

To go live:

1. Deploy `my-Website-Backend` (e.g. Render) with `CONTACT_TO`, `EMAIL_USER`, `EMAIL_PASS`
   (Gmail: an App Password) and `ALLOWED_ORIGINS` set to your site's origin.
2. Set `VITE_CONTACT_ENDPOINT=https://<backend>/contact` for the frontend build.
3. Send yourself a test message.

The calculator's "Request a personalized quote" button and the pricing cards' buttons
pre-fill the contact form (service + a summary of the selection in the message).

WhatsApp: set `VITE_WHATSAPP_NUMBER` (digits only, international format). Links use
`https://wa.me/<number>` and appear in the contact section and footer.

## Environment variables

Frontend (`frontend/.env.example`; all are public, never put secrets here):

| Variable                | Purpose |
| ----------------------- | ------- |
| `VITE_SITE_URL`         | Production origin, e.g. `https://www.your-domain.de`. Used for canonical URLs, hreflang, Open Graph and the sitemap. **Leave empty until the domain is confirmed.** |
| `VITE_ALLOW_INDEXING`   | `true` only in production. Otherwise every page is `noindex` and `robots.txt` blocks all crawlers. |
| `VITE_CONTACT_ENDPOINT` | Form endpoint (see above). |
| `VITE_CONTACT_EMAIL`, `VITE_CONTACT_PHONE`, `VITE_WHATSAPP_NUMBER` | Public contact details. Empty = hidden. |

Backend: see `my-Website-Backend/.env.example`.

## Languages and SEO

- German is the default at `/`; English `/en/`, Russian `/ru/`, Ukrainian `/ua/` (hreflang `uk`).
- The language switcher keeps the current page and section.
- `npm run build` writes a static HTML file per language and page with the right `<html lang>`,
  title, description, Open Graph tags, canonical and hreflang links, plus `robots.txt` and
  (when `VITE_SITE_URL` is set) `sitemap.xml`.
- Legal pages are always `noindex`.
- Fonts (Playfair Display, Manrope) are self-hosted via Fontsource: no requests to Google.
- No cookies, analytics or tracking are included. Add them only together with a consent
  solution and an updated privacy policy.

## Legal pages (must be completed before going live)

`/impressum` and `/datenschutz` read all data from `legal` in `src/config/site.js`.
Every missing value is shown as a highlighted **[Fehlende Angabe: …]** marker and a warning
banner appears until the required fields are filled. Nothing has been invented. Still to provide:

- full name, business address, business email (phone recommended)
- VAT ID (USt-IdNr.) **or** confirmation of the small-business rule (§ 19 UStG)
- hosting provider and email provider (for the privacy policy)
- confirmation of the consumer dispute resolution statement
- date of the privacy policy

The privacy policy is a **template** matching how this site works (self-hosted fonts, no
cookies, no tracking, contact form by email). Have it reviewed before publishing.

## Deployment

Nothing is deployed automatically from this branch: `frontend/vercel.json` disables Vercel
Git deployments for the `digital-studio` branch (`git.deploymentEnabled`). Remove that entry
when you want previews. The file also contains the rewrites the language routes need.
Vercel preview URLs additionally get `X-Robots-Tag: noindex` from Vercel.
