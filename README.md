# The Royal Man — Website Package

A cinematic, scroll-driven front-end for **The Royal Man** bespoke menswear brand:
preloader → hero → brand story → anatomy of a suit → craftsmanship timeline →
horizontal fabric scroll → product reveal → shop with filters & quick view →
live suit customizer → appointment booking (with your real Nagpur map pin) →
testimonials → Instagram gallery → footer.

This is a **static site** (plain HTML/CSS/JS) — no build step, no server required.
It uses GSAP + ScrollTrigger for scroll animation and Lenis for smooth scrolling,
loaded from CDN.

## What's real vs. placeholder

- **Real:** your Google Maps pin (embedded map + "Get Directions" link both point
  to your actual location), your Instagram handle
  (`@theroyalman.ethnic_official`) linked from the gallery section and footer,
  contact phone/email shown on the moodboard, and a WhatsApp click-to-chat button.
- **Placeholder:** product photography. There were no licensed product photos
  supplied, so garments are represented with hand-drawn line-art SVGs in your
  brand's bronze/chocolate palette (matching the "Anatomy of a Suit" style in
  your moodboard) instead of stock or AI images that could carry copyright or
  brand-accuracy issues. Swap in your own studio photography by replacing the
  `productSVG()` output in `js/main.js` and the hero/anatomy SVGs in `index.html`
  with `<img>` tags pointing at your photos.
- Product names, prices, and descriptions in the Shop section are sample data —
  edit the `PRODUCTS` array near the top-middle of `js/main.js`.

## How to preview locally

Just open `index.html` in a browser — or, for the smoothest experience (some
browsers restrict local file access oddly), run a tiny local server from this
folder:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## How to host it

This folder can be deployed as-is to any static host:

- **Netlify / Vercel:** drag-and-drop the folder (or its zip) into the dashboard.
- **GitHub Pages:** push the contents to a repo and enable Pages on the `main`
  branch.
- **Any shared hosting / cPanel:** upload the contents of this folder into
  `public_html`.

No environment variables, database, or build tools are needed for the front-end
you see today.

## What would come next (not included in this static package)

The original brief also described a full commerce backend: real checkout with
Stripe/Razorpay, an admin dashboard (inventory, orders, coupons, CMS), user
accounts, and a Shopify-connected catalog. That requires an actual application
stack (e.g. Next.js + a database + payment provider), server hosting, and
ongoing accounts with those services — genuine software engineering beyond a
single static file bundle. This package gives you the complete *front-of-house*
cinematic experience and a working client-side shop/filter/customizer UI, ready
to wire up to a real backend when you're ready to take payments.

## File structure

```
index.html          → all page sections/markup
css/style.css        → full visual design system (colors, type, layout, motion)
js/main.js           → preloader, scroll animations, shop logic, configurator, forms
assets/favicon.svg    → browser tab icon
```

## Editing the essentials

- **Contact info / phone / email:** search `index.html` for
  `+918956265852` and `info@theroyalman.com`.
- **Map pin:** the `<iframe>` in the Appointment section uses your coordinates
  directly; the "Get Directions" link points to your Google Maps short link.
- **Instagram:** all gallery tiles and the footer icon link to
  `https://www.instagram.com/theroyalman.ethnic_official/`.
- **Colors:** all defined once as CSS variables at the top of `css/style.css`
  under `:root`.
