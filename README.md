# Rehva

Premium Pakistani fashion storefront. Next.js + TypeScript + Tailwind.

## Run it
    npm install
    npm run dev      # http://localhost:3000

## Where to edit
- Brand name, contact, shipping: `config/site.ts`
- Menu links: `config/navigation.ts`
- Homepage hero and text: `config/home.ts`
- Colours and fonts: `app/globals.css` (the `@theme` block)
- Products (temporary): `data/products.ts` (moves to the admin dashboard in Stage 6)
- Homepage hero: `public/images/hero.webp`, configured in `config/home.ts`
- Product photos: `public/images/products/<product-slug>/`; each product's numbered gallery is configured in `data/products.ts`

## Status
Stage 2 done: storefront, shop, product page (view only).
Next: Stage 3 images + catalogue, Stage 4 cart.
