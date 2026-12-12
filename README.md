# Rolls Rose: Redesign Prototype

A clickable, bilingual (English / Arabic, RTL) redesign prototype for a luxury florist in Cairo.
It is a **design prototype**: no real orders, payments or messages are processed, and every page is marked `noindex`.

## Pages
| Page | What it shows |
|---|---|
| `index.html` | Hero, occasion rail, seasonal banners, bestsellers, budget shortcuts, reviews |
| `new-year.html` | New Year's Eve campaign: countdown to midnight in Cairo, Dec 31 slot board that pre-fills checkout, curated collection, gift sets, card messages, FAQ |
| `shop.html` | Filters (collection, occasion, budget, color, type), custom sort, pagination on desktop and "Load more" on mobile, empty-search illustration |
| `product.html?id=104` | Gallery, sizes, delivery-zone fee and same-day countdown, add-ons, details tabs |
| `checkout.html` | 4-step gifting checkout: recipient and time slot, card message preview, payment (card, wallet, InstaPay, COD deposit), review |
| `track.html` | Order status timeline with a photo before dispatch |
| `faq.html` | Delivery, payment and care answers, plus FAQ schema |
| `404.html` | Not-found page with an animated illustration |

## Features
- Light and dark themes (follows the system, with a manual toggle)
- English and Arabic with full RTL; fonts are IBM Plex Sans and Cairo
- Motion plays once and respects `prefers-reduced-motion`
- No build step: plain HTML, CSS and JavaScript

## Seasonal theme
The whole site is dressed for New Year: a gold-accented announcement bar with a countdown, New Year copy on the home hero and banners, a free-delivery code (`NEWYEAR27`) on the shop strip and at checkout, "New Year pick" badges, a New Year occasion filter (`shop.html?occasion=newyear`), seasonal FAQs and a footer greeting.
On top of that, `assets/celebrations/new-year/` adds a decorative layer: a pine garland with twinkling lights across the top, ornaments hanging in the side gutters, "Happy New Year" lettering with a Santa hat, CSS fireworks, stars, confetti and gold particles in the home hero, balloons and ribbons on wide screens, and gift boxes on the footer corners. Every piece is `aria-hidden`, ignores clicks, animates only transform and opacity, scales down on tablet and phone, and stops moving for people who ask for reduced motion.

**New Year toggle:** the button in the bottom corner (also in the phone menu) switches the whole New Year experience off and back on, live and without a reload: decorations, copy, banners, badges, nav link, FAQs and offer. The choice is saved in `localStorage` (`rr_season_on`).
Set `settings.season` in `assets/js/data.js` to `null` to remove the campaign and the toggle entirely. Page copy that changes with the season lives in `data-ny-en` / `data-ny-ar` attributes next to the everyday `data-en` / `data-ar`.

## Run locally
```bash
python -m http.server 5178
# then open http://localhost:5178
```

Product photos load from the live store for demonstration only.
