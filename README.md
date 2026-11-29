# Rolls Rose: Redesign Prototype

A clickable, bilingual (English / Arabic, RTL) redesign prototype for a luxury florist in Cairo.
It is a **design prototype**: no real orders, payments or messages are processed, and every page is marked `noindex`.

## Pages
| Page | What it shows |
|---|---|
| `index.html` | Hero, occasion rail, seasonal banners, bestsellers, budget shortcuts, reviews |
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

## Run locally
```bash
python -m http.server 5178
# then open http://localhost:5178
```

Product photos load from the live store for demonstration only.
