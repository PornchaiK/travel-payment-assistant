# Soft Launch Checklist

Use this checklist before sharing a Vercel preview URL outside the team.

## 1. Pre-deploy local checks

- Run `npm.cmd run build`
- Run `npm.cmd test`
- Run `npm.cmd run test:e2e`
- Confirm `.env.local` exists
- Confirm `NEXT_PUBLIC_SITE_URL` is set for local development

## 2. Vercel setup

- Import the repo into Vercel as a Next.js project
- Set `NEXT_PUBLIC_SITE_URL` to the preview or assigned domain
- Leave `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `NEXT_PUBLIC_GA_MEASUREMENT_ID` empty for soft launch if needed
- Trigger a Preview deployment first

## 3. Preview URL QA

Open and review each route:

- `/en`
- `/zh-cn`
- `/en/thailand/how-to-pay`
- `/en/thailand/best-esim`
- `/en/thailand/airport-arrival`
- `/en/thailand/plan`
- `/zh-cn/thailand/how-to-pay`
- `/zh-cn/thailand/best-esim`
- `/zh-cn/thailand/airport-arrival`
- `/zh-cn/thailand/plan`

## 4. Soft launch checks

- Hero message is understandable within 5-10 seconds
- English and Simplified Chinese both render correctly
- Planner generates a complete result
- Partner links redirect through `/go/[partnerKey]`
- Mobile layout looks correct on a small phone viewport
- Desktop layout looks correct on a typical laptop viewport
- Lead form submits without breaking the page even when Supabase env vars are not configured

## 5. Not in scope for soft launch

- Public marketing launch
- GA4 production tracking
- Supabase production persistence
- Extra countries or corridors
- Extra service categories beyond eSIM, insurance, and airport transfer
- Admin dashboard or auth

## 6. After preview approval

1. Create the Supabase project
2. Run `supabase/migrations/0001_v1_ops_tables.sql`
3. Add `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to Vercel
4. Retest `/api/leads`, `/api/events`, and `/go/[partnerKey]`
5. Add `NEXT_PUBLIC_GA_MEASUREMENT_ID`
6. Promote to public launch
