# SNISER — Landing Page

A pixel-faithful, fully responsive Next.js 15 implementation of the SNISER landing page reference.

## Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS** (custom theme with brand tokens)
- **Framer Motion** (scroll & hover animations)
- **Lucide React** (icons)

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open in browser
# http://localhost:3000
```

## Build for production

```bash
npm run build
npm run start
```

## Project structure

```
app/
  layout.tsx        # Root layout + fonts (Plus Jakarta Sans + Sora)
  page.tsx          # Page composition
  globals.css       # Tailwind directives + base styles
components/
  Navbar.tsx        # Sticky nav with mobile drawer
  Hero.tsx          # Green hero with animated entrance
  Features.tsx      # "Only With Sniser" 3-card grid
  StepsBar.tsx      # 5-step process strip
  HowItWorks.tsx    # Alternating step rows (dark / green / light variants)
  TapIntoNetwork.tsx
  Footer.tsx
tailwind.config.ts  # Custom theme tokens (bg, panel, brand, etc.)
```

## Notes for the client

- All icon placeholders use Lucide. Replace `<Mic />` in `Hero.tsx`, the headphones in `HowItWorks.tsx`, etc. with real artist photography / illustrations when ready.
- Brand colors are centralized in `tailwind.config.ts` under `colors.brand`.
- Mobile breakpoints: `sm` (640px), `md` (768px), `lg` (1024px). All sections tested at 360px and up.
- Hamburger menu activates below `lg` — desktop nav stays fully visible on wider screens.

## Customization quick-reference

| What to change         | Where                                     |
| ---------------------- | ----------------------------------------- |
| Brand green color      | `tailwind.config.ts` → `colors.brand`     |
| Background colors      | `tailwind.config.ts` → `bg`, `panel`      |
| Fonts                  | `app/layout.tsx`                          |
| Nav links              | `components/Navbar.tsx` → `NAV_LINKS`     |
| Feature cards          | `components/Features.tsx` → `FEATURES`    |
| How-it-works steps     | `components/HowItWorks.tsx` → `STEPS`     |
| Footer links           | `components/Footer.tsx` → `SITE_LINKS`    |
