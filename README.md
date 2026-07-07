# Brand Identity Toolkit

A self-directed case study: a complete brand identity system for **Solstice Coffee Co.**, a fictional specialty coffee roaster. Built as a static site so the whole system — logo, color, type, usage rules, and applied mockups — is browsable rather than a flat PDF.

**Note:** Solstice Coffee Co. is a sample brand created for this portfolio piece, not a real past client.

## What's inside

- **Logo system** — a hand-built SVG mark (sunrise arc + horizon line, tying back to the brand line "roasted at first light"), plus wordmark and combined lockup variants for light/dark backgrounds
- **Color palette** — 5-color system with hex values and usage notes
- **Typography** — Fraunces (display/headings) paired with Inter (body/UI), with a full type scale
- **Usage guidelines** — clear space, minimum size, do's and don'ts
- **Applied mockups** — cup sleeve, business card, and social post examples

## Tech

Vanilla JS + Vite, no framework — the logo variants are generated from a small `logo.js` module so every instance on the page stays in sync if the palette changes.

## Getting started

```bash
npm install
npm run dev
```
