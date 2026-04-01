# PriceRoo Clone

A Next.js recreation of the Base44 grocery deal finder at [market-mate-deals.base44.app](https://market-mate-deals.base44.app), rebuilt with a custom UI, Neon Postgres, and Vercel deployment in mind.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Neon Serverless Postgres
- Vercel

## Features

- Home page with hero search, category shortcuts, specials, and best-price highlights
- Search page with query, category, store, and sort filters
- Product detail page with store-by-store price comparison
- Deals page with tabbed specials browsing
- Shopping list with quantity controls, completion state, and cheapest-total estimate
- Seeded grocery catalog based on the original Base44 app data

## Local setup

1. Install dependencies:

```bash
npm install
```

2. Add your Neon connection string to `.env.local`:

```bash
DATABASE_URL=postgresql://...
```

3. Prepare the database:

```bash
npm run db:prepare
```

4. Start the app:

```bash
npm run dev
```

## Scripts

- `npm run dev` starts the development server
- `npm run lint` runs ESLint
- `npm run build` creates a production build
- `npm run db:setup` creates the database schema
- `npm run db:seed` seeds the grocery catalog
- `npm run db:prepare` runs setup and seed together

## Deployment

The app is designed to deploy cleanly on Vercel with a single required environment variable:

- `DATABASE_URL`

Point that variable at a Neon pooled connection string for the best serverless behavior.
