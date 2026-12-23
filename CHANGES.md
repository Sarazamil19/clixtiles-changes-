# CHANGES

Files to copy into Figma Make. Every path matches the project exactly: create (or replace) the file at the same path and paste its contents.

## Update 10 — Meta Pixel (ads tracking)

The site now reports visits, product views, add-to-bag, checkout and orders to the Clix-Tiles Meta Pixel (846017883458980), so ads can be measured and optimised for real orders.

### New file (create it)
- `src/app/data/pixel.ts`

### Changed files (replace the whole file)
- `src/app/data/config.ts` — `META_PIXEL_ID`
- `src/app/store.tsx` — loads the pixel; page views; add to bag
- `src/app/pages/ProductPage.tsx` — product views
- `src/app/components/CheckoutModal.tsx` — checkout started; order placed (Purchase, with the total in JOD)

---

## Update 9 — quick add, Buy now, built-to-last section, bag suggestions, CliQ, delivery fees

**Before copying files: run `supabase/update-delivery-fees.sql` once in Supabase (SQL Editor), and update the two EmailJS templates (see SETUP-ORDERS.md).**

- Product cards: small round “add to bag” button on every product picture.
- Product page: “Order on WhatsApp” removed; “Buy now” added under “Add to bag”.
- Home page: new “Magnetic tiles, built to last” section — floating purple tile + swipeable feature cards.
- Bag: “You might also like” list with one-tap “+ Add”; delivery price shown.
- Delivery fees: JD 3 (Amman and other cities), JD 4 (Aqaba) — added at checkout, saved with the order, shown everywhere.
- CliQ: thank-you page shows alias **saraalzami** (Sara Alzamil), the exact amount, a Copy button and “Send payment screenshot on WhatsApp”. The confirmation email repeats the CliQ details.
- Thank-you page: “check your Spam folder” note. Dashboard: shows EmailJS's reason if an email fails.

### New files
- `public/images/tile-big-square.png` (served from GitHub — nothing to copy)
- `supabase/update-delivery-fees.sql` (run in Supabase — not part of the website)

### Changed files (replace the whole file)
- `src/styles/theme.css`
- `src/app/store.tsx`
- `src/app/data/config.ts`, `images.ts`, `orders.ts`
- `src/app/components/ProductCard.tsx`, `BagDrawer.tsx`, `CheckoutModal.tsx`
- `src/app/components/sections/HomeSections.tsx`
- `src/app/pages/HomePage.tsx`, `ProductPage.tsx`, `OrderPage.tsx`, `AdminPage.tsx`

---

## Update 8 — new-order alerts by EmailJS

New-order alerts to you now go through EmailJS (FormSubmit didn't deliver from the preview).

### Changed files (replace the whole file)
- `src/app/data/config.ts` — new `EMAILJS_OWNER_TEMPLATE_ID` setting.
- `src/app/data/orders.ts` — sends both emails (new order → you, confirmed → customer) through EmailJS.

---

## Update 7 — email the customer when you confirm their order

Checkout has a new (optional) email field. When you change an order to **Confirmed** in the dashboard, the customer automatically gets a “your order is confirmed” email with their items, total, payment info and order link. Set up EmailJS once — **SETUP-ORDERS.md, step 6**.

### Changed files (replace the whole file)
- `src/app/data/config.ts` — 3 new EmailJS settings.
- `src/app/data/orders.ts` — saves the customer's email; sends the confirmation email.
- `src/app/components/CheckoutModal.tsx` — email field.
- `src/app/pages/AdminPage.tsx` — sends the email when you pick “Confirmed”; shows the customer's email, “Confirmation emailed …” and a Send/Resend button.
- `src/app/pages/OrderPage.tsx` — says “We’ve received your order” (it's not confirmed until you confirm it).
- `supabase/setup.sql` — two new columns (safe to re-run if you already ran it).
- `SETUP-ORDERS.md` — new step 6.

---

## Update 6 — saved orders, confirmation page, owner dashboard, WhatsApp number

Checkout now saves every order (customer details + items + status) to your Supabase database, shows the customer a confirmation page with their order number and status, emails you, and gives you a dashboard at **#admin**. **Follow SETUP-ORDERS.md once** to connect it.

### New files (create them at exactly these paths)
- `src/app/data/orders.ts` — saving orders, order lookup, dashboard sign-in, status changes, email alert.
- `src/app/pages/OrderPage.tsx` — customer confirmation page (order number, status steps, items, “copy my order link”).
- `src/app/pages/AdminPage.tsx` — owner dashboard: sign in, orders with status dropdown, search, filters, totals, customers list.
- `supabase/setup.sql` — run once in Supabase (not part of the website).
- `SETUP-ORDERS.md` — step-by-step setup guide (not part of the website).

### Changed files (replace the whole file)
- `src/app/data/config.ts` — your WhatsApp number (971553679676) and the 3 order settings to fill in.
- `src/app/store.tsx` — new pages: order confirmation (#order/…) and dashboard (#admin).
- `src/app/App.tsx` — shows the two new pages.
- `src/app/components/CheckoutModal.tsx` — “Place order” saves the order and opens the confirmation page (no WhatsApp step).
- `src/app/components/BagDrawer.tsx` — “Order via WhatsApp” is now “Questions? Chat with us”, so every order goes through checkout and into your dashboard.

---

## Update 5 — hero redesign, same-day delivery

### Changed files (replace the whole file)

- `src/app/components/sections/Hero.tsx` — the photo and the text now read as one picture (matching background, faded edges, no line). Headline “Imagine it. Click it.” with “Click it.” in yellow, and “WHERE KIDS CAN PLAY AND LEARN” under it. Girl in the middle; on desktop the text sits on the left wall of the photo.
- `src/app/components/Header.tsx` — the top bar now reads “Same-day delivery · Cash on delivery or CliQ”.

---

## Update 4 — new hero, full product galleries, mini-set sale, trust icons, reel covers

Photos load straight from this repo on GitHub, so you don't need to copy any images into Figma Make. Only the code files below need copying.

### Changed files (replace the whole file)

- `src/app/components/sections/Hero.tsx` — new hero: the girl with the Clix box, shown whole on white. Headline “Imagine it. Click it.” Below the photo on mobile, side by side on desktop.
- `src/app/components/sections/HomeSections.tsx` — the trust pills are now one horizontal row of 4 coloured icons with short labels (Non-toxic & BPA-free · Welded & riveted · Letters & numbers · Ages 3+).
- `src/app/pages/ProductPage.tsx` — charts, idea sheets and posts are shown whole (never cropped) on white, on mobile and desktop.
- `src/app/data/products.ts`
  - 105 Infinity Set gallery: box → Inside 105 → Vibrant → One set → Click-ins → Hexagon → Bright colours → Stronger magnets → booklet → open box.
  - Ball Run: “Inside Ball Run 90” chart is the second image; the “What's inside” text now matches the chart.
  - Car Track: renamed **59 Pcs Car Track** to match the box chart. The “Inside 59” chart is second, followed by 3 new photos; the “What's inside” text now matches the chart.
  - Mini sets: ~~JD 29~~ → **JD 19** (both).
- `src/app/data/images.ts` — names for the new photos, plus the list of graphics that must never be cropped.
- `src/app/data/content.ts` — reel cards use the real Instagram covers; “Wall ball run” is now “Magnetic wall”; the Car track category reads 59 pieces.

### New images (already in `public/images`, nothing to copy)

hero-girl-click, inside-car-track, inside-ball-run, post-vibrant, post-one-set, post-stronger-magnets, car-track-boy-bridge, car-track-shelf, car-track-girl, reel-ball-maze, reel-car-track, reel-palestine-flag, reel-magnetic-wall. Updated: inside-105, post-click-ins, post-hexagon, post-bright-colors.

---

## Update 3 — fix blank preview in Figma Make

Figma Make's starter loads `src/App.tsx` and `src/index.css`, but the app lives in `src/app/` and `src/styles/`, so the preview showed the empty starter. These files now point to the real app.

### New files

- `src/App.tsx` — loads the app from `src/app/App.tsx`.
- `src/index.css` — loads the styles from `src/styles/index.css`.
- `src/vite-env.d.ts` — standard Vite type file.

### Changed files

- `src/main.tsx` — now loads `./App` and `./index.css`, matching Figma Make's starter.

---

## Update 2 — product photos, discount prices, no hero video

### Changed files (replace the whole file)

- `src/app/data/products.ts` — new sale prices with the old price kept for the crossed-out display; product galleries now use the real box and tin photos.
  - 105 Infinity Set: ~~JD 55~~ → **JD 49**
  - 90 Pcs Ball Run: ~~JD 47~~ → **JD 39**
  - 65 Pcs Car Track: ~~JD 59~~ → **JD 52**
  - Mini sets stay at JD 22.
- `src/app/data/images.ts` — names for the new product photos.
- `src/app/data/config.ts` — hero video setting removed.
- `src/app/components/ProductCard.tsx` — shows the sale price, the crossed-out old price and a red “Save JD X” tag.
- `src/app/components/BagDrawer.tsx` — sale prices per item and a “You save” line in the total.
- `src/app/components/sections/Hero.tsx` — photo only (no video, no “Watch the film”).
- `src/app/pages/ProductPage.tsx` — sale price, old price and “Save JD X” on the product page.
- `src/app/pages/ShopPage.tsx` — the “Mix & match” tile no longer shows a video play button.

### New files

- `src/app/components/Price.tsx` — the sale price display used on cards and the product page.

### New images (no need to copy — the app loads them from this GitHub repo)

- `public/images/box-105.jpg`
- `public/images/box-105-booklet.jpg`
- `public/images/box-105-open.jpg`
- `public/images/box-ball-run.jpg`
- `public/images/box-car-track.jpg`
- `public/images/mini-farm.jpg`
- `public/images/mini-farm-play.jpg`
- `public/images/mini-farm-bag.jpg`
- `public/images/mini-farm-inside.jpg`
- `public/images/mini-farm-ideas.jpg`
- `public/images/mini-fairy-tale.jpg`
- `public/images/mini-fairy-bag.jpg`
- `public/images/mini-fairy-car.jpg`
- `public/images/mini-fairy-inside.jpg`
- `public/images/mini-fairy-ideas.jpg`
- `public/images/ball-run-play.jpg`
- `public/images/wall-ball-run.jpg`
- `public/images/car-track-play.jpg`
- `public/images/fairy-castle.jpg`
- `public/images/unicorn-castle.jpg`
- `public/images/duck-boat.jpg`
- `public/images/castle-animals.jpg`

All photos are now in place — no placeholders remain.

---

## Update 1 — first version

The source repo `Sarazamil19/clix-tiles` was empty, so every file in this update was **new** (none changed). It follows Figma Make's standard project structure.

### New files

- `guidelines/Guidelines.md`
- `index.html`
- `package.json`
- `postcss.config.mjs`
- `vite.config.ts`
- `src/main.tsx`
- `src/styles/index.css`
- `src/styles/fonts.css`
- `src/styles/tailwind.css`
- `src/styles/theme.css`
- `src/app/App.tsx`
- `src/app/store.tsx`
- `src/app/data/config.ts`
- `src/app/data/content.ts`
- `src/app/data/images.ts`
- `src/app/data/products.ts`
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
- `src/app/pages/HomePage.tsx`
- `src/app/pages/ProductPage.tsx`
- `src/app/pages/ShopPage.tsx`

---

## Before going live

- `src/app/data/config.ts` → set `WHATSAPP_NUMBER` (currently a placeholder) and check `INSTAGRAM_URL`.
- Checkout sends the order to WhatsApp (cash on delivery or CliQ); there is no card payment.

## Update 11 — Base plates
- New category **Base plates** (shop tab, shop section, home "Our bestsellers" row, footer link, breadcrumb).
- New products: **2 Pcs Magnetic Base Plates** (blue & green) and **2 Pcs Crystal Base Plates** — JD 15 (was JD 25), badge "New".
- 15 new photos in `public/images/` (base-plates-*, crystal-plates-*, plates-benefits).

## Update 12 — Shareable shop links
- Links like `#shop`, `#shop/plates` and `#product/<id>` now open that page directly (used by the Meta ads), and the address bar updates as you browse the shop.

## Update 13 — Shop page tidy-up
- Removed the "Mix & match your own collection" banner from the Shop page.
- Delivery / payment / certified-safe box moved below all the products.

## Update 14 — Floating WhatsApp button
- Small green chat button (bottom-right) on home, shop and product pages for questions. On a product page the message names the product. Hidden on the order page, the bag and checkout.
- New file: `src/app/components/WhatsAppButton.tsx`; `App.tsx` renders it.

## Update 15 — Free delivery over JD 40 (limited offer)
- `FREE_DELIVERY_FROM = 40` in config.ts (set to 0 to end the offer). Orders with items worth JD 40 or more get JD 0 delivery.
- Top bar, bag (progress bar "Add JD X more for free delivery"), checkout, product page, order page, admin and emails show "Free".

## Update 16 — Gift bundle
- New product **Gift Bundle: 105 Infinity Set + Base Plates** — JD 59 (was JD 64), badge "Gift bundle", shown first in the shop.
- New home-page banner right under the main picture (desktop and mobile versions) that opens the bundle.
- New images: bundle-banner-desktop.jpg, bundle-banner-mobile.jpg, bundle-packshot.jpg.

## Update 17 — Offers slider (Connetix-style, Clix colours)
- New `src/app/components/sections/PromoSlider.tsx`: 4 slides under the hero — gift bundle (purple), free delivery over JD 40 (orange), new base plates (green), gift guide (red). Coloured text panel + photo with a round offer badge; swipe, arrows, dots, auto-advance every 6 s.
- `HomePage.tsx` shows the slider instead of the single bundle banner.

## Update 18 — Final offers slider design
- Slide 1 Gift bundle (white panel, pedestal photo, 59 JD circle), 2 Free delivery (white panel, boy + car track photo, grey FREE circle), 3 Base plates (purple panel, full castle photo without text), 4 Mini sets (red panel, two tins in backpacks, 19 JD circle).
- Price circles: main line in the exact centre, small lines close above and below. On computers next to the button (bundle: top-right of the photo); on phones where the photo meets the panel.
- Prices on the slides are written "59 JD" (number first).
- New images: bundle-pedestal.jpg, base-plates-castle-clean.jpg, boy-car-track-wall.jpg. The old single bundle banner section was removed.

## Update 19 — Car track price + gift wrapping
- 59 Pcs Car Track now JD 47 after discount (was JD 52; crossed-out price stays JD 59) — `products.ts`.
- Optional **gift wrapping (+JD 2 per order)** at checkout. `GIFT_WRAP_PRICE` in config.ts (set to 0 to hide it). It doesn't count towards the JD 40 free-delivery total.
- Saved as an extra line "Gift wrapping 🎁" in the order, so it shows on the order page, the dashboard (with a red "🎁 Gift wrap" tag) and in the emails. No database change needed.

## Update 20 — Which ad brought each order
- New `src/app/data/adSource.ts`: when someone opens the site from an ad, it remembers the ad (from the utm_content tag in the link, kept 7 days).
- `orders.ts`: each order's notes get "[From ad: Gift reel]" (or the ad's name), so it shows in the dashboard and the new-order email.
- `store.tsx`: links like `#shop?utm_…` now open the shop correctly.
