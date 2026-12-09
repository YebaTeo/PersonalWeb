# Yeba Teo | Personal Portfolio

Single-flow chronological portfolio for **Yeba Teo Reinhad Gunawan**, featuring an Apple-style floating Liquid Glass bottom dock (zero top navbar), clickable project menus embedded directly in the 2025 to 2026 chapters, multi-photo placeholder galleries with local browser preview, and a live `Light | Dark | Matrix` theme switcher. Built with **Vite + React + TypeScript + Tailwind CSS v4** for **Cloudflare Pages**.

## Local Development & Cloudflare Pages Build

```bash
npm install
npm run dev
npm run build
```

Cloudflare Pages settings:
- **Framework preset:** Vite
- **Build command:** `npm run build`
- **Build output directory:** `dist`

## Adding Real Project Pictures & Portrait

1. Click **Preview local photo** on any photo frame to test pictures directly in the browser.
2. Save final images into `public/assets/` (for example `public/assets/portrait.jpg`, `public/assets/recykuy-1.jpg`, `public/assets/hapbeep-1.jpg`).
3. Set the matching `src` path in `src/data/portfolio.ts`, rebuild (`npm run build`), and deploy `dist/`.
