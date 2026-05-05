# Racket AI Landing Page

A Next.js waitlist landing page for a pickleball AI mobile app.

## Local Development

Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Supabase Setup

Create the waitlist table using:

```sql
supabase/migrations/20260505210000_create_waitlist_signups.sql
```

Then set these environment variables locally and in Vercel:

```bash
NEXT_PUBLIC_SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
```

Use `.env.example` as the template. Keep `SUPABASE_SERVICE_ROLE_KEY` server-only.

## Checks

```bash
npm run lint
npm run build
```

