# Clix-Tiles — design guidelines

Use these rules whenever you change or add screens.

## Brand
- Name: **Clix-Tiles**. Tagline: **Where learning meets play.** Story line: **Made by a mom, loved by families.**
- Logo: use the `Logo` component (`src/app/components/Logo.tsx`).
  - Header → `variant="secondary"` (icon | CLIX-TILES)
  - Footer → `variant="main"` (icon above CLIX)
  - Never recolour or redraw the logo.

## Colour
- Page base: warm beige `#FBF3EA` (`bg-clix-base`). Cards and bands: white.
- Brand colours only: purple `#9580BA`, green `#A7CC5F`, orange `#FAAE46`, red `#E93D56`.
- Primary buttons are purple with white text. Text is `#3D3631` (`text-clix-ink`), secondary text `#7D726A`.
- **Never use navy**, and don't use the deeper beige `#F8E6D4`.

## Type
- Manrope for everything (`font-sans`). Nunito only inside the logo.
- Headings bold with slightly tight letter-spacing.

## Photos
- Product cards use the white-background box photos and must **never be cropped** (`object-contain` on white).
- Lifestyle photos fill their frames (`object-cover`).
- All image files live in `public/images` and are referenced by name in `src/app/data/images.ts`.

## Commerce rules
- Payment: **cash on delivery or CliQ only** — no Visa/Mastercard.
- Delivery: **not free** — say “Fast delivery across Jordan”; the fee is confirmed at checkout.
- Orders can also be placed on WhatsApp (`WHATSAPP_NUMBER` in `src/app/data/config.ts`).

## Mobile first
- Most visitors arrive from Instagram on a phone. Check every change at 390px wide.
- Swipe rows on mobile (bestsellers, what's new, reels), grids on desktop.
