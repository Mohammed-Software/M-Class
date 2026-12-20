# M CLASS Storefront — Requirements

## Storefront and navigation

- Present a refined, dark M CLASS menswear storefront for shoes, shirts and formalwear.
- Provide responsive Home, Shop, About, Contact and FAQ pages, plus product details, bag, checkout, account and order history views.
- Preserve accessible labels, keyboard focus, mobile navigation and reduced-motion support.

## Catalogue and product detail

- Show product name, image or graceful illustration fallback, price, category, stock state, colors and sizes.
- Support search, category, size, color and maximum-price filters, plus featured, popularity, price and alphabetical sorting.
- Keep browsing usable if 4AKC cannot be reached; sample data must be clearly identifiable as demo data.
- Product choice actions must maintain valid color/size/quantity state and enforce available stock in the demo catalogue.

## Bag, checkout and orders

- Add a selected product variant to the bag; change quantities and remove lines; persist the bag locally on this device.
- Keep item counts, subtotal, delivery and total consistent between bag and checkout. Standard shipping is 150 TL, express is 300 TL, and standard shipping is free at/above 3,000 TL.
- Checkout gathers delivery details and saves a demo order locally. It must not request or process payment information.
- Users can view demo order history associated with their local profile/email.

## Accounts and contact

- Demo profiles are created and accessed on the current device only; there is no real identity provider or server account.
- Sign-in must verify a locally created demo account, not silently accept any email and password. Do not store a plaintext password; communicate the local-demo limitation in the interface.
- Contact submission must never claim a message was delivered unless a real sending service is configured. Make the demo limitation clear.

## Internationalization and quality

- Support English, Kurdish Sorani and Arabic; Kurdish and Arabic pages use RTL direction and an appropriate Arabic-script font.
- Preserve valid UTF-8 source and translations.
- Validate JavaScript syntax, the local HTTP responses/route manifest, key shopping calculations, account credential checks, and responsive/RTL styles.
- Do not publish the site as part of this rebuild.
