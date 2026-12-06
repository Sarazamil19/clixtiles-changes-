# CHANGES

Changes to copy into Figma Make. Every path below matches the project exactly — create the file at the same path and paste its contents.

**Source repo:** `Sarazamil19/clix-tiles` was empty when this was built, so there was nothing to compare against. **Every file is new — none are changed.** The layout follows Figma Make's standard project structure.

**Design source:** the ClixTiles Figma file (desktop page "ClixTiles Website" + page "Mobile").

## New files — code (30)

- `guidelines/Guidelines.md`
- `index.html`
- `package.json`
- `postcss.config.mjs`
- `src/app/App.tsx`
- `src/app/components/BagDrawer.tsx`
- `src/app/components/CheckoutModal.tsx`
- `src/app/components/Footer.tsx`
- `src/app/components/Header.tsx`
- `src/app/components/Logo.tsx`
- `src/app/components/ProductCard.tsx`
- `src/app/components/WhatsAppIcon.tsx`
- `src/app/components/figma/ImageWithFallback.tsx`
- `src/app/components/sections/Hero.tsx`
- `src/app/components/sections/HomeSections.tsx`
- `src/app/components/sections/SectionHead.tsx`
- `src/app/data/config.ts`
- `src/app/data/content.ts`
- `src/app/data/images.ts`
- `src/app/data/products.ts`
- `src/app/pages/HomePage.tsx`
- `src/app/pages/ProductPage.tsx`
- `src/app/pages/ShopPage.tsx`
- `src/app/store.tsx`
- `src/main.tsx`
- `src/styles/fonts.css`
- `src/styles/index.css`
- `src/styles/tailwind.css`
- `src/styles/theme.css`
- `vite.config.ts`

## Changed files

_None._

## New files — images (16)

You don't need to copy these into Figma Make: the app loads them straight from this GitHub repo (see `IMAGE_BASE` in `src/app/data/config.ts`).

- `public/images/arch-table-girl.jpg`
- `public/images/ball-run-tower.jpg`
- `public/images/balloon.jpg`
- `public/images/boy-car-track.jpg`
- `public/images/car-track-box.jpg`
- `public/images/castle-playroom.jpg`
- `public/images/hexagons.jpg`
- `public/images/inside-105.jpg`
- `public/images/kids-car-track.jpg`
- `public/images/letters-hand.jpg`
- `public/images/post-bright-colors.jpg`
- `public/images/post-click-ins.jpg`
- `public/images/post-hexagon.jpg`
- `public/images/pyramid.jpg`
- `public/images/rainbow-arch-box.jpg`
- `public/images/tiles-features.jpg`

### Still to add

These photos only exist in the Figma file. Until they're added to `public/images/`, their spots show a soft placeholder:

- `public/images/box-105.jpg`
- `public/images/box-ball-run.jpg`
- `public/images/box-car-track.jpg`
- `public/images/mini-farm.jpg`
- `public/images/mini-farm-play.jpg`
- `public/images/mini-fairy-tale.jpg`
- `public/images/mini-fairy-bag.jpg`
- `public/images/ball-run-play.jpg`
- `public/images/wall-ball-run.jpg`
- `public/images/car-track-play.jpg`
- `public/images/fairy-castle.jpg`
- `public/images/unicorn-castle.jpg`
- `public/images/duck-boat.jpg`

## Before going live

- `src/app/data/config.ts` → set `WHATSAPP_NUMBER` (currently a placeholder) and check `INSTAGRAM_URL`.
- `src/app/data/config.ts` → paste your hero clip into `HERO_VIDEO_URL` when it's ready.
- `src/app/data/products.ts` → confirm the prices (JD 75 / 65 / 55 / 22 / 22 are placeholders).
- Checkout sends the order to WhatsApp (cash on delivery or CliQ); there is no card payment.
