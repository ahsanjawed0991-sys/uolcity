# Jauhar Computer and Laptops — 3D e-commerce store

> **JAUHAR** · COMPUTER AND LAPTOPS · *Shop Smart. Work Better.*
>
> A production-ready, 3D-animated storefront for a premium IT hardware shop in Pakistan,
> built with Next.js (App Router), TypeScript, Tailwind CSS, react-three-fiber, Framer Motion,
> GSAP and Zustand.

![Open Graph preview](public/og.jpg)

---

## 1. What is in the box

| Area | Details |
| :--- | :--- |
| **Home** | 3-slide hero carousel with a live WebGL hardware scene, category grid, featured products, trust bar, new arrivals rail, services strip, budget picks, CTA |
| **Catalog** | `/category/[slug]` with brand filters, max-price slider, in-stock toggle, sorting (featured, price, rating, newest) |
| **Product** | `/product/[slug]` — photo gallery + 360° 3D viewer, spec table, reviews with rating breakdown, related products, Product JSON-LD |
| **Cart** | Zustand + `localStorage`, slide-out drawer, free-delivery progress bar, WhatsApp order message |
| **Checkout** | Pakistani address form, COD / bank transfer / JazzCash-Easypaisa, order reference, "Order on WhatsApp", reserved slot for a card gateway |
| **More pages** | Wishlist, search results, About, Contact (map + WhatsApp form), Login / Sign Up UI (auth intentionally not wired), 404, loading skeletons |
| **SEO** | Per-page metadata + Open Graph, `sitemap.xml`, `robots.txt`, Store + Product + Breadcrumb JSON-LD, canonical URLs from `NEXT_PUBLIC_SITE_URL` |
| **A11y** | Keyboard navigation, visible focus rings, skip link, ARIA labels/live regions, `prefers-reduced-motion` respected everywhere |

### Brand configuration — one file

The shop name, short name and tagline live **only** in [`src/config/site.ts`](src/config/site.ts):

```ts
export const SHOP_NAME = "Jauhar Computer and Laptops";
export const SHORT_NAME = "JAUHAR";
export const TAGLINE = "Shop Smart. Work Better.";
```

Logo, page titles, metadata, Open Graph, footer, WhatsApp order messages and JSON-LD all
import those constants — nothing is hard-coded elsewhere. Contact details, delivery fee,
free-delivery threshold and payment instructions live in the same file.

### Colour grading — one file

All colours are CSS variables in [`src/app/globals.css`](src/app/globals.css) under `:root`
(sampled from the reference design: page `#010919`, panels `#091A32`, electric blue `#0056F1`,
cyan `#19C3FF`, purple `#6D3CF0`, green `#14B87A`, orange `#E8772E`, gold `#FFC107`).
Tailwind maps them to utilities in [`tailwind.config.ts`](tailwind.config.ts) — re-grade the whole
site by editing the variables.

---

## 2. Tech stack

- **Next.js 15** (App Router, RSC, route-level metadata) + **TypeScript**
- **Tailwind CSS 3.4** with a CSS-variable palette
- **Three.js** via `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing` (bloom, vignette)
- **Framer Motion** for UI/carousel/grid animation, **GSAP ScrollTrigger** for scroll parallax
- **Zustand** (persisted) for cart & wishlist
- Poppins (400–800, incl. italics) self-hosted through `next/font/local`

---

## 3. Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (must pass before deploying)
npm start        # serve the production build
```

Node 18.18+ (Node 20/22 recommended).

### Environment variables

Copy `.env.example` → `.env.local`:

| Variable | Required | Purpose |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | recommended | Canonical origin for metadata, Open Graph, `sitemap.xml` and `robots.txt`. In production set it to your real domain (e.g. `https://jauharcomputers.pk`). Falls back to the Vercel URL, then `http://localhost:3000`. |

No secrets are needed and none are committed.

---

## 4. Editing products

Everything lives in [`src/data/products.ts`](src/data/products.ts):

```ts
{
  id: "p-hp-pavilion-15",
  slug: "hp-pavilion-15-laptop",      // used in the URL
  name: "HP Pavilion 15 Laptop",
  brand: "HP",
  category: "laptops",                // laptops | desktop-pcs | display-monitors | accessories
  price: 199999,
  oldPrice: 229999,                    // optional strikethrough price
  rating: 4.8,
  reviewCount: 120,
  badge: { label: "Best Seller", tone: "blue" }, // blue | purple | green | orange
  image: "/images/products/pavilion-15.jpg",
  shortDescription: "...",
  description: "...",
  highlights: ["..."],
  specs: [{ label: "Processor", value: "Intel Core i7-1355U" }],
  stock: 14,
  model: "laptop",                     // 3D model: laptop | tower | monitor | keyboard | mouse | headset
  createdAt: "2026-10-02",
  reviews: [...],
}
```

UI components never import the array directly — they call `getAllProducts()`,
`getProductBySlug()`, `getProductsByCategory()`, `getRelatedProducts()`, `getFeaturedProducts()`.
To move to Postgres/Prisma/Sanity later, re-implement **only those helpers** (they already return
plain typed objects, so pages can stay unchanged or become async with `await`).

Product photos go in `public/images/products/`. Use ~1024×1024 or 4:3 JPEGs on a dark background.

---

## 5. 3D and performance notes

- All models are **procedurally generated** from primitives in
  [`src/components/three/models.tsx`](src/components/three/models.tsx) — laptop, RGB tower with
  spinning fans, curved monitor with a painted mountain-lake wallpaper, RGB keyboard, mouse and
  headset. **No GLB downloads, no brand logos, no texture files**, so there is nothing to credit
  and nothing over 1 MB. Swapping in author-made Draco GLBs later only touches that one file.
- The hero canvas is **dynamic-imported** (no SSR), pixel ratio capped at 1.6, and switches to
  `frameloop="never"` when it scrolls out of view or the tab is hidden.
- Category cards show an optimized generated still; a live model is mounted only on hover, on
  capable desktops — so at most one extra WebGL context exists at a time.
- Phones, low-core/low-memory devices, `saveData` connections and `prefers-reduced-motion`
  users get the static composition (`public/images/hero-fallback.jpg`) instead of WebGL.

---

## 6. Asset credits

| Asset | Source / licence |
| :--- | :--- |
| Product photography (12 images) | AI-generated for this project, unbranded, no third-party marks. Yours to use. |
| Hero fallback composition + Open Graph image | Composed in-repo from the above product imagery. |
| 3D models | Written from scratch with three.js primitives (this repo). |
| Poppins font | © The Poppins Project Authors — **SIL Open Font License 1.1** (self-hosted in `public/fonts`). |
| Icons | [Lucide](https://lucide.dev) — **ISC licence**. |

> Product names shown in the demo catalogue (HP, Lenovo, ASUS, Logitech) are used for
> descriptive resale listings only; no brand logos are reproduced in any 3D model or image.

---

## 7. Deploying

### Vercel (production on `main`)

1. Push this repo to GitHub (already done for the `main` branch).
2. In Vercel: **Add New → Project → import the repo**.
3. Framework preset **Next.js** — no build overrides needed (`npm run build`).
4. Add the environment variable `NEXT_PUBLIC_SITE_URL` = `https://<your-project>.vercel.app`
   (or your custom domain) to **Production** and **Preview**.
5. Deploy. Every push to `main` becomes the production deployment, PRs get preview URLs.

### Connecting a custom domain later

1. Vercel → your project → **Settings → Domains → Add**.
2. Enter the domain (e.g. `jauharcomputers.pk`) and add both the apex and `www`.
3. At your registrar, point DNS to Vercel: `A 76.76.21.21` for the apex, and
   `CNAME cname.vercel-dns.com` for `www` (Vercel shows the exact values per domain).
4. Wait for DNS propagation (minutes to a few hours) — Vercel issues the TLS certificate automatically.
5. Update `NEXT_PUBLIC_SITE_URL` to the custom domain and redeploy so canonical URLs,
   Open Graph tags and `sitemap.xml` point at it.

---

## 8. Repository layout

```
src/
├─ app/                   # routes (home, category, product, search, checkout, …)
├─ components/
│  ├─ three/              # procedural models, hero scene, model stage, safe canvas
│  ├─ shop/               # hero carousel, catalog, product card, product detail, rail
│  ├─ layout/             # sidebar, top bar, cart drawer, footer, intro, app shell
│  └─ ui/                 # reveal animations, fly-to-cart layer
├─ config/site.ts         # brand, contact, payments, delivery (single source of truth)
├─ data/products.ts       # typed product catalogue + data-access helpers
├─ lib/utils.ts           # price formatting, WhatsApp order builder, JSON-LD
└─ store/                 # zustand cart, wishlist, ui
public/
├─ fonts/                 # self-hosted Poppins (latin)
└─ images/                # product photography, hero fallback, og.jpg
```

The original `UOLCity/` .NET WinForms coursework in this repository is untouched.

---

## 9. Lighthouse / quality notes

- Images are lazy-loaded below the fold, fonts are self-hosted with `font-display: swap`,
  and the first-load JS is ~103 kB shared (the 3D bundle only downloads with the hero canvas).
- Add a real card gateway by mounting its component in the dashed slot on `/checkout`
  (search for "Card payments coming soon") and adding the key in Vercel settings.
- Login/Sign Up is intentionally a UI shell — wire NextAuth/Clerk when you are ready.
