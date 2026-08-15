# Mission Bay Park Conservancy — Website Rebuild

Public website rebuild for [missionbaypark.org](https://www.missionbaypark.org): the citizen-led nonprofit founded in 2026 to help San Diego deliver on the Mission Bay Park Master Plan.

This repository replaces the prior static HTML site with a modern Next.js App Router app. Content and civic voice are preserved; launch-day / pending-vote language has been updated for August 2026.

## Stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS v4 + Conservancy design system (Bebas Neue, DM Sans, DM Mono; ink / cream / ocean / sunset / seafoam)
- Mailto-based contact and donor interest forms (no payment processor, no CMS backend)

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Deploy

Any Node host that supports Next.js works. On Vercel: import the repo, leave defaults, deploy. No secrets are required for the public site as shipped.

## Routes

Clean URLs (`/about`, `/engage`, …) with permanent redirects from legacy `*.html` paths. Working `/sitemap.xml` and `/robots.txt` are included.

## Notes

- Tax-exempt status remains **pending** (EIN 42-1904564).
- Founding Board is still **recruiting** (7–11 trustees); Bradley Schnell is the named founder.
- Restroom narrative uses the post–May Revise 13 + 7 figure, plus verified June adoption / July closures / August reopening announcements from public reporting.
- Privacy policy matches what this site actually ships (mailto-only; no GA, Ideas Board, Supabase, Resend, or payment widget).
