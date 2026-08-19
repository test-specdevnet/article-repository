# Andrew — Emerging Technology Writer

A static, searchable writing portfolio built with Astro and deployed to Cloudflare Pages.

## Local development

```bash
npm install
npm run dev
```

Run the complete validation and production build with:

```bash
npm run build
```

## Article database

The canonical database is `src/data/articles.json`. Every record follows this shape:

```json
{
  "id": "runonflux-synthetic-data-in-ai",
  "category": "artificial-intelligence",
  "title": "Synthetic Data in AI",
  "url": "https://runonflux.com/synthetic-data-in-ai/",
  "source": "runonflux.com",
  "publishedAt": "2026-07-06",
  "description": "How synthetic datasets expand model training—and the risks they carry.",
  "featured": true
}
```

Valid category slugs are defined in `src/data/catalog.ts`. After changing the database, run `npm run validate:data` to catch duplicate URLs, malformed records, and invalid category assignments.

## Cloudflare Pages

The project builds to `dist/`. For a Git-connected Pages project, use:

- Build command: `npm run build`
- Build output directory: `dist`
- Production branch: `main`

For a direct deployment from an authenticated workstation:

```bash
npm run deploy
```
