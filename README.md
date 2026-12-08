# TechWeld Brothers Engineering Work — Static Website

Next.js 16 (App Router) + React 19 + TypeScript. Builds to plain HTML/CSS/JS in `/out`,
so it can be hosted anywhere (Netlify, Vercel, GitHub Pages, Hostinger, cPanel, S3...).

## Run it

```bash
npm install       # once
npm run dev       # http://localhost:3000
npm run build     # creates the static site in ./out
npm start         # preview ./out locally (uses `npx serve`)
```

Upload the **contents of `out/`** to your hosting's `public_html` (or web root).

## Project structure

```
app/                 pages (Home, Services, About, Gallery, Contact) + globals.css
components/
  ServicesGrid.tsx   ★ common services widget (3 per row → 2 → 1) + popup
  ServiceCard.tsx    ★ one service card
  Lightbox.tsx       ★ popup gallery (next/prev, thumbnails, Esc, swipe)
  GalleryView.tsx    gallery page with filter tabs (/gallery/?service=slug)
  QuoteForm.tsx      WhatsApp quotation form (no server needed)
  Header / Footer / WhatsAppButton / PageHero
data/
  company.ts         name, phone, address, GST, WhatsApp number
  services.ts        ★ all services + their photos (single source of truth)
public/images/
  brand/             banner, logo and crops from the visiting card
  services/<slug>/   photos for each service (sample SVGs for now)
```

## Using the services widget

```tsx
import ServicesGrid from "@/components/ServicesGrid";

<ServicesGrid />                      // all services, with details
<ServicesGrid limit={3} />            // first 3 services only
<ServicesGrid showDetails={false} />  // compact cards (used on Home)
```

Clicking a card opens that service's photos in a popup. The "Gallery →" button opens
`/gallery/?service=<slug>` with that service's tab selected.

## Adding your real photos

1. Put photos in `public/images/services/<slug>/` (e.g. `gate-grill-work/gate-1.jpg`).
2. In `data/services.ts`, update that service's `images` list:
   `img("gate-grill-work", "gate-1.jpg", "Main gate – Saravanampatti")`.
3. The first image is used as the card cover. Tip: resize photos to about 1600px wide.

## Adding a new service

Copy one object in `data/services.ts`, give it a new `slug`, name, icon, text and images.
Cards, popup, gallery tabs, footer links and the quote form all update automatically.

## Before going live

- `data/company.ts`: set `gstNumber` (it is hidden while empty), `hours`, and `siteUrl` (your domain).
- `app/page.tsx`: the stats (10+ years, 500+ projects) are sample numbers; change them.
- Replace the sample SVG images with real project photos.
