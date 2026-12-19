# FTIA Online Store — Precision Tech Storefront

A complete, connected e-commerce front end for FTIA, built from
`novaform_design_system.md` and the supplied reference pages.

## Open the site

Open `index.html` in a browser. No build step or local server is required.

The original files (`novaform_*.html`, the design-system markdown, and the
supplied reference images) are untouched. The new storefront is made of the seven
pages below plus shared assets in `assets/`.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home: hero, categories, PS5 shelf promo, best sellers, curated real-world picks, compact gear builder, guarantees, support form |
| `shop.html` | Catalog with category and curated filters, search, sorting, and URL-synced state |
| `console.html` | PS5 accessory lineup (charging dock, grip caps, protective case) plus a PS4 vs PS5 comparison and add-to-cart |
| `product.html` | Product detail with gallery, colorway, quantity, specs / box / reviews tabs, related products |
| `builder.html` | Full configurator with live pricing, build breakdown, saved builds, exploded-layer diagram |
| `checkout.html` | Cart summary, quantity editing, shipping options, promo code, demo payment, confirmation |
| `styleguide.html` | Design-system documentation, token swatches, components, motion, voice, and source references |

## Shared assets

- `assets/js/tailwind-config.js` — Tailwind theme extension generated from the design-system tokens.
- `assets/css/site.css` — shared shell styles, focus states, motion, cart drawer, toast, card and configurator states.
- `assets/js/data.js` — the thirty-four-product catalog, including six curated real-world picks, seven phones, and five console products, plus categories, specs, galleries, and the fallback image map.
- `assets/js/site.js` — header/footer/cart injection, localStorage cart, product cards, search, toasts, and UI helpers.
- `assets/img/` — FTIA brand logo, fallback artwork, styleguide illustration, and the studio product photography.
- `assets/img/products/` — one normalised 1000×1000 studio photo per desktop product plus a close-up detail crop used as the second gallery image.
- `assets/img/console/` — PS5 accessory and console crops taken from the supplied PS5 reference artwork, with square catalog renders and detail crops.

## Brand

The supplied logo (`1a577d50-c572-4cf4-9b2a-44361d74cf42.png`) is used across the
storefront:

| Asset | Use |
| --- | --- |
| `assets/img/ftia-logo-header.jpg` | Cropped FTIA wordmark in the site header |
| `assets/img/ftia-logo-full.jpg` | Full “FTIA Online Store” lockup in the footer |
| `assets/img/ftia-icon-128.png` / `ftia-icon-180.png` | Favicon and Apple touch icon from the crown detail |

## Currency

All prices are displayed in Egyptian pounds (**EGP**). Catalog values are stored
in USD in `assets/js/data.js` and converted by the single `USD_TO_EGP` rate in
`assets/js/site.js` (EGP 50 = USD 1), so cards, cart, builder, and checkout totals
always agree. Change that one constant to reprice the whole storefront.

## Curated real-world picks

The **FTIA Selects** collection adds six real products with realistic,
December-2026 prices:

| Product | Category | Price |
| --- | --- | --- |
| Logitech G502 X | Mice | EGP 4,000 |
| Keychron Q1 Pro | Keyboards | EGP 10,000 |
| Apple iPhone 17 Pro (256 GB) | Phones | EGP 89,999 |
| Audioengine A2+ | Speakers | EGP 13,450 |
| Sony WH-1000XM5 | Headphones | EGP 15,000 |
| Razer Viper V3 Pro | Mice | EGP 8,000 |

They appear in a dedicated homepage section and under the **Curated Picks**
filter on the shop page (`shop.html?category=curated`). Each card and detail
page uses the studio photography supplied in the project folder, normalised to a
square 1000×1000 frame with a matching background fill.

## Phone lineup

Every phone photo supplied in the project root is used in the catalog:

| Product | Price | Source photo |
| --- | --- | --- |
| Apple iPhone Fold (256 GB) | EGP 129,999 | `images (10).jpg` |
| Apple iPhone 17 Pro (256 GB) | EGP 89,999 | `images (11).jpg` |
| Samsung Galaxy A06 (128 GB) | EGP 6,499 | `images (12).jpg` |
| OPPO Reno12 Pro 5G (512 GB) | EGP 34,999 | `images (13).jpg` |
| OnePlus Nord CE 3 Lite 5G (256 GB) | EGP 14,999 | `images (14).jpg` |
| Xiaomi Redmi 13C + Buds (128 GB) | EGP 7,999 | `images (15).jpg` |
| Infinix Hot 50i (256 GB) | EGP 6,999 | `images (16).jpg` |

The fictional NovaPhone 16 has been removed; the former `phone-nova16` slot is now
the iPhone Fold and the former iPhone 16 entry now carries the iPhone 17 Pro photo.

## Additional catalog photos

The remaining product photos in the project root are also in the catalog:

| Product | Category | Price | Source photo |
| --- | --- | --- | --- |
| Party 200 RGB Speaker | Speakers | EGP 12,999 | `images (1).jpg` |
| Cube Mini Speaker Pair | Speakers | EGP 3,999 | `images (2).jpg` |
| Retro Tower Speaker Pair | Speakers | EGP 17,999 | `images (3).jpg` |
| Redmi Wireless Headphones | Headphones | EGP 4,499 | `images (5).jpg` |
| Beats Solo3 Wireless | Headphones | EGP 9,999 | `images (7).jpg` |
| Aurora RGB Gaming Headset | Headphones | EGP 3,499 | `images (9).jpg` |
| Microsoft Arc Wireless Mouse | Mice | EGP 4,499 | `images (19).jpg` |
| Nightfall TKL RGB Keyboard | Keyboards | EGP 4,499 | `images (22).jpg` |
| Aurora 98 RGB Keyboard | Keyboards | EGP 5,999 | `images (23).jpg` |
| Strike Pad RGB Keypad | Keyboards | EGP 2,999 | `images (24).jpg` |

## Console shelf

`console.html` adds the PS5 accessory lineup as its own page and as the
**Console** category in the shop:

| Product | Price |
| --- | --- |
| PS5 Dual Charging Station | EGP 1,950 |
| Precision Thumb Grip Caps (4-Pack) | EGP 950 |
| DualSense Silicone Protective Case | EGP 1,200 |
| PlayStation 5 Console (1TB) | EGP 24,950 |
| PlayStation 4 Slim (1TB) | EGP 14,950 |

The page reuses the same shell, cart, and product-detail pages as the rest of the
storefront. Artwork is cropped from the supplied PS5 accessory and PS4-vs-PS5
reference posters rather than hotlinked; each crop has a square catalog render
and a close-up detail crop.

## Behaviour

- The cart persists across pages in `localStorage` under `novaform.cart.v1`.
- A first visit is seeded with the Apex G502 mouse and KF-80 keyboard so the
  checkout summary has content to demonstrate.
- Promo code **`NOVA15`** applies a 15% discount at checkout.
- The full builder saves a configuration under `novaform.savedBuild.v1`.
- Checkout submission is a demo: it shows an order confirmation and clears the cart.
- Local product image fallbacks are wired to every `<img>` so the layout stays
  complete if an image is unavailable.

## Notes

- The remote image URLs referenced by the supplied HTML return a 403 sign-in
  page, so the product photos supplied in the project folder are used instead.
  Each was trimmed, squared, and saved under `assets/img/products/`; the original
  JPGs in the root folder are left untouched.
- Console artwork is cropped from the supplied PS5 accessory and PS4-vs-PS5
  reference posters in the project root and saved under `assets/img/console/`.
  The poster JPGs are left untouched.
- Every product image also keeps the original local SVG render as an `onerror`
  fallback.
- Tailwind is loaded from the Play CDN and configured by
  `assets/js/tailwind-config.js`. The config script loads after the CDN script.
- Typography is loaded from Google Fonts: Alata, Instrument Sans, Spline Sans
  Mono, and Material Symbols Outlined.
