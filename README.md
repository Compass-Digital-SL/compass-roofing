# Halden Roofworks — concept roofing website

**"Built Above the Elements."** A premium, single-page roofing company landing page, built by [Compass Digital](https://compassdigital.space) as a portfolio concept. Halden Roofworks is fictional.

Live: https://compass-roofing-one.vercel.app (the `compass-roofing.vercel.app` subdomain belongs to an unrelated site)

## Stack

Plain `index.html`, `style.css` and `script.js`. No build step. GSAP 3 + ScrollTrigger are loaded from jsDelivr; if they fail to load, or the visitor prefers reduced motion, every section renders fully without animation.

Fonts (Google Fonts): League Gothic (display), Schibsted Grotesk (body), Martian Mono (labels).

## Before using this for a real business

Edit the `CONFIG` object at the top of `script.js`:

| Key | Purpose |
|---|---|
| `whatsappNumber` | Digits only, international format. Empty = demo (WhatsApp asks the visitor to choose a chat). |
| `email` | Pre-fills the email fallback. Empty = the visitor types the address. |
| `phoneDisplay`, `serviceArea`, `hours` | Footer contact details. Empty values show a dashed placeholder. |
| `social` | Full `https://` URLs. Links only appear when set. |

The quote form has **no backend**. It validates input, shows a summary, and hands the message to WhatsApp or the visitor's email app. Nothing is sent until the visitor presses send there, and the page never claims otherwise. Photos are attached by the visitor inside WhatsApp or email; the page does not upload files.

Also replace the concept disclosure, the concept-project gallery and the stock photography with the real company's own work.

## Assets

`assets/img/` holds every photo at two widths (`-1600`/`-800`, or `-2400`/`-1200` for full-bleed images), served with `srcset`. Sources and licences: [CREDITS.md](CREDITS.md).

## Deploy

Vercel project `compass-roofing` (team `nuvira2`), deployed with the Vercel CLI: `vercel deploy --prod --yes --scope nuvira2`.
