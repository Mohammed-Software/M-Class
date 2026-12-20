# M CLASS Storefront — Architecture & Design

## Product architecture

M CLASS is a static, client-rendered menswear storefront for shoes, shirts and formalwear. The existing dependency-free HTML/CSS/classic-JavaScript structure remains in place. Hash routes are rendered in `js/app.js`; catalogue mapping/fallback data lives in `js/products.js`; reusable UI, demo state and pricing helpers live in `js/core.js`; language dictionaries and direction switching remain in `js/translations.js` and `js/i18n.js`. Browser `localStorage` holds the cart, demo account profiles/credential verifiers and demo order history on the current device only. No real authentication, payment processing, contact delivery or inventory reservation is provided. The local Node preview server uses only built-in modules.

Live catalogue requests to 4AKC are optional external data. The site must remain navigable with deterministic sample products when the feed is unavailable or a browser blocks cross-origin access. Product details, sorting and filtering must operate on the current in-memory catalogue; cart lines retain snapshots so items remain readable when the live feed changes.

Manus managed website services are enabled for project versioning, but this product stage does not request a backend or database (`server:false`, `database:false`). Do not collect payment details or describe demo local data as a secure account or delivered message.

## Design direction

**Design Movement:** Contemporary tailoring editorial: a restrained dark boutique with magazine-like photography and precise product labels.

**Core Principles:** Let the garments lead; use contrast for hierarchy rather than decoration; keep shopping actions calm and obvious; preserve clarity and usable controls across LTR and RTL languages.

**Color Philosophy:** Ink and blue-black ground the shop in evening formality. Warm brass/champagne is reserved for emphasis and action, with soft ivory for reading and cool slate for secondary information.

**Layout Paradigm:** An editorial split hero leads into a broad collection strip and an uncrowded product catalogue; shopping pages keep their working controls close to the products and order totals.

**Signature Elements:** Fine brass rules and small uppercase section labels; full-bleed fashion photography framed by dark surfaces; generous, square-cornered product cards and measured serif headlines.

**Interaction Philosophy:** Immediate, legible feedback; explicit empty and fallback states; no false success claims for demo-only actions; controls remain keyboard-focusable and announce state.

**Animation:** Short opacity/translation reveals and restrained image hover movement; respect `prefers-reduced-motion` and avoid motion that blocks shopping.

**Typography System:** Cormorant Garamond for editorial headlines and Manrope for navigation, controls and product details; Noto Sans Arabic for Kurdish Sorani and Arabic.

**Brand Essence:** Considered menswear for people who want lasting, versatile pieces. Personality: composed, precise, enduring.

**Brand Voice:** Direct and quietly confident. Example lines: “A sharper line, worn your way.” “Considered pieces. No unnecessary noise.”

**Wordmark & Logo:** Keep the existing tracked M CLASS wordmark, sharpened with brass accents rather than replacing it with an unrelated symbol.

**Signature Brand Color:** Warm brass `#c7a66a`.

## Runtime and project structure

- `index.html`: semantic shell, navigation, footer, fonts and ordered script loading.
- `css/style.css` + `css/rtl.css` + `css/editorial.css`: base components, RTL corrections and the approved editorial visual layer.
- `js/core.js`, `js/products.js`, `js/i18n.js`, `js/translations.js`, `js/app.js`: existing no-build storefront modules.
- `server.js`: dependency-free local preview server, bound only to `127.0.0.1` and the Session-assigned port.
- `public/manus-routes.json`: route manifest for the local preview.

No package manager or third-party runtime dependency is required. Keep prices and delivery rules in the existing shared pricing helper so cart and checkout totals stay consistent.
