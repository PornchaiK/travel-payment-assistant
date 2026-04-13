# Thailand Arrival Readiness Assistant

Next.js App Router implementation of the Thailand-only v1 stack.

## Stack

- `Next.js` App Router with `TypeScript`
- `Tailwind CSS` with shared CSS variables in [`app/globals.css`](./app/globals.css)
- `MDX in repo` for localized guide content under [`content`](./content)
- `Supabase Postgres` hooks for leads, partner clicks, and planner events
- `GA4` client instrumentation plus first-party event capture
- `Vitest` for unit/API tests
- `Playwright` for e2e smoke coverage

## Routes

- `/{locale}`
- `/{locale}/thailand/how-to-pay`
- `/{locale}/thailand/best-esim`
- `/{locale}/thailand/airport-arrival`
- `/{locale}/thailand/plan`

Launch locales:

- `en`
- `zh-cn`

## API endpoints

- `POST /api/leads`
- `POST /api/events`
- `GET /go/[partnerKey]`

## Run locally

1. Install dependencies:

```powershell
npm.cmd install
```

2. Copy env values:

```powershell
Copy-Item .env.example .env.local
```

3. Start dev server:

```powershell
npm.cmd run dev
```

4. Open:

- `http://localhost:3000/en`
- `http://localhost:3000/zh-cn`

## Environment

Required for production persistence:

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

Optional:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_GA_MEASUREMENT_ID`
- `SUPABASE_ANON_KEY`

If Supabase env vars are missing, API writes return `persisted: false` but the app still runs for local development.

## Soft launch on Vercel

For the first private preview, you only need:

- `NEXT_PUBLIC_SITE_URL`

You can leave these empty during the first soft launch:

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_GA_MEASUREMENT_ID`

Suggested order:

1. Push this repo to your Git provider
2. Import it into Vercel as a `Next.js` project
3. Set `NEXT_PUBLIC_SITE_URL` in Vercel
4. Deploy a Preview build first
5. Review the preview URL using [`docs/soft-launch-checklist.md`](./docs/soft-launch-checklist.md)
6. Only after approval, wire Supabase and GA4

Preview deployments are set up to be `noindex` by default through metadata robots configuration. Production can be indexed once you are ready.

## Testing

```powershell
npm.cmd test
npm.cmd run build
npm.cmd run test:e2e
```

## Data model

Supabase migration is included at:

- [`supabase/migrations/0001_v1_ops_tables.sql`](./supabase/migrations/0001_v1_ops_tables.sql)

Tables:

- `leads`
- `partner_clicks`
- `planner_events`
