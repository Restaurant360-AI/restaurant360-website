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

## Analytics, ads and consent

Google tags are configured at build time from repository **variables** (Settings → Secrets and variables → Actions →
Variables). They're public IDs, not secrets:

| Variable | Example | Effect |
|---|---|---|
| `PUBLIC_GA4_ID` | `G-XXXXXXX` | Loads gtag.js with GA4 and shows the cookie consent banner |
| `PUBLIC_ADS_ID` | `AW-XXXXXXXXX` | Configures Google Ads on every page |
| `PUBLIC_ADS_LEAD_LABEL` | `AbC-dEfGh` | With `PUBLIC_ADS_ID`, fires the lead conversion on `/thank-you/` |
| `PUBLIC_GSC_VERIFICATION` | token | Emits the Search Console `google-site-verification` meta tag |

When the variables are empty, the site sends no tracking data and shows no banner. Consent Mode v2 defaults to `denied`
in the EEA, UK, and Switzerland (until the visitor clicks Accept) and `granted` elsewhere unless the visitor clicks
Reject. After a successful contact-form submit, the visitor is redirected to
`/thank-you/?src=<page>`, which fires `conversion` and `generate_lead` once per real submission. Refreshing the page or
visiting it directly doesn't fire them again. Try it locally with `PUBLIC_GA4_ID=G-TEST123 npm run dev`.
