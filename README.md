# epoch-converter

A fast, static-first Next.js microtool for converting Unix timestamps to human-readable dates and turning dates into epoch seconds or milliseconds.

## Features

- Next.js App Router with TypeScript
- Accessible, responsive UI
- Timestamp to date and date to timestamp conversion
- Local time, UTC, and ISO 8601 output
- SEO-friendly pages: `/`, `/about`, `/privacy`, `/terms`, `/contact`
- `robots.txt` and `sitemap.xml` generated from `NEXT_PUBLIC_SITE_URL`

## Getting started

```bash
npm install
npm run dev
```

Set your deployment URL before production builds:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Build

```bash
npm run build
```

## AdSense note

AdSense is intentionally not included yet because the production domain is not ready. When the site is live on its final domain, add the approved AdSense script and disclosure copy.
