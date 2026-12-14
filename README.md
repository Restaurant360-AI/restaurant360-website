# Restaurant360 AI Website

Marketing site for [Restaurant360 AI](https://restaurant360ai.com), built with **Astro** and deployed to GitHub Pages via `.github/workflows/deploy.yml`.

This repository is public. Keep it to marketing content only: no internal documentation, credentials, or customer data.

## Structure

Hub-and-spoke multi-page site covering the full AI-First Restaurant Operating System:
- `/` — Overview homepage (AI-first philosophy, human-in-the-loop guardrails, 6-module hub, ecosystem, FAQ, contact)
- `/sales/` — Sales, Prime Cost & Optimization
- `/cogs/` — COGS, Inventory & Price Watchdog
- `/mise/` — Worker Scheduling with Mise
- `/reputation/` — Reputation Management
- `/cater360/` — Cater360 CRM & AI Lead Generation (standalone-capable)
- `/ask-360/` — Ask 360 & Autonomous Agents

## Local Development

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Production static build -> dist/
npm run preview  # Preview production build
```

## GitHub Pages Deployment

In repository Settings → Pages, set **Source** to **GitHub Actions**. Pushing to `main` runs `.github/workflows/deploy.yml`, builds `dist/` (including `CNAME`, `robots.txt`, and `sitemap-index.xml`), and deploys to `restaurant360ai.com`.
