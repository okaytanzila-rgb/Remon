# SDF Clothing Website

Production-grade clothing manufacturer website built with Astro, deployed to Cloudflare Pages.

## Phase C-0: Design Spike

This phase builds ONLY the homepage with full Precision Manufacturing design for owner approval.

### Tech Stack

- **Framework:** Astro 5.0
- **Adapter:** Cloudflare Pages
- **Styling:** CSS with custom design tokens
- **Fonts:** Inter + JetBrains Mono (self-hosted via @fontsource)
- **TypeScript:** Strict mode enabled

### Design System

**Colors:**
- Background: Pure black #000000
- Text: Pure white #ffffff
- Accent: Red #cc0000 (CTAs, section numbers, links)
- Grays: Muted text #a3a3a3, subtle #6b6b6b

**Typography:**
- Inter: All prose, headings, UI text
- JetBrains Mono: Numbers, stats, section numbers, country codes
- Fluid type scale with clamp()

**Layout:**
- 12-column CSS Grid, max-width 1280px
- Hairline borders (1px solid #1a1a1a)
- Sharp rectangles, no rounded corners
- Asymmetric hero split (7/5 columns)

## Development

### Prerequisites

- Node.js 18+
- npm or yarn

### Setup

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Environment Variables

Copy `.env.example` to `.env` and add any required values.

## Deployment to Cloudflare Pages

### Option A: Cloudflare Dashboard

1. Go to Cloudflare Pages dashboard
2. Create new project
3. Connect repo or manual deploy
4. Build command: `npm run build`
5. Build output directory: `dist`
6. Preview URL: `sdf-clothing-[hash].pages.dev`

### Option B: Wrangler CLI (Recommended)

```bash
# Deploy to Cloudflare Pages
npx wrangler pages deploy dist --project-name=sdf-clothing-preview
```

## Project Structure

```
sdf-clothing/
├── astro.config.mjs
├── package.json
├── tsconfig.json
├── .gitignore
├── .env.example
├── public/
│   ├── favicon.svg
│   ├── fonts/
│   └── images/
├── src/
│   ├── utils/
│   │   └── company.ts
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── components/
│   ├── styles/
│   ├── pages/
│   │   └── index.astro
│   └── scripts/
└── functions/
```

## Known Limitations (Phase C-0)

- Only homepage implemented
- No sitemap generation (installed but not active)
- No RSS feed (installed but not active)
- No search functionality
- WhatsApp icon placeholder (will activate in Phase C-1)

## Validation

Phase C-0 includes:
- Lighthouse Desktop: 95+ on all 4 categories
- Lighthouse Mobile: 90+ Performance, 100 SEO, 95+ Accessibility, 100 Best Practices
- Core Web Vitals: LCP <2.5s, CLS <0.1, INP <200ms
- JSON-LD schema validates in Google Rich Results Test
- All design directives followed (color, typography, layout, interactions)

## License

Copyright © 1998–2026 SDF Clothing Ltd. All rights reserved.
