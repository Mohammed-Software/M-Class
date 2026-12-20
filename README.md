# M CLASS website

M CLASS is a responsive, client-rendered storefront for shoes, shirts and formalwear. It includes product browsing, filtering, product details, a local shopping bag, demo checkout, device-local demo accounts and order history, plus English, Kurdish Sorani and Arabic with RTL layouts.

## Run locally

Use Node.js 18 or newer; the project has no npm dependencies. From this folder run:

```powershell
node server.js
```

Open `http://127.0.0.1:3000`. To use another port, set `$env:PORT` before starting the server. It binds to loopback only and serves the website files.

## Demo limitations

Products may load from the public 4AKC storefront feed. If that feed is blocked or unavailable, sample catalogue products appear instead. Cart, profile and order data stay in this browser's local storage. Passwords are represented by salted PBKDF2 verifiers, but these local profiles are not real or secure customer accounts. Checkout never takes payment; it only stores a demo order on this device. The contact form does not send messages.

## Project map

| File | Purpose |
| --- | --- |
| `index.html` | Semantic page shell, navigation, metadata, fonts and script order. |
| `css/style.css` | Component and layout foundation. |
| `css/rtl.css` | Right-to-left layout adjustments. |
| `css/editorial.css` | Dark editorial design layer and responsive styling. |
| `js/core.js` | Sample items, shared state helpers and pricing calculations. |
| `js/products.js` | Optional 4AKC product feed and sample-catalogue fallback. |
| `js/translations.js` | Kurdish Sorani and Arabic language dictionaries. |
| `js/i18n.js` | Text translation, direction and language switching. |
| `js/demo-auth.js` | Salted, device-only demo password verification. |
| `js/app.js` | Page rendering, product filters, routing and interactions. |
| `js/enhancements.js` | Editorial home, honest demo states, stock limits and demo-account/order handling. |
| `server.js` | Built-in-module-only loopback preview server. |
| `public/manus-routes.json` | Browser route manifest. |
| `tests/demo-auth.test.cjs` | Focused account credential tests. |

Run `node --test tests/demo-auth.test.cjs` for the account test. Syntax-check the browser scripts with `node --check`.