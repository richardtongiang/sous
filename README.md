# Sous

A warm, pantry-first cooking companion: **what are we making today?** → recipe ideas → **Cook with Sous** step-by-step → feedback. Built with **Next.js**, **Supabase** (auth + Postgres + RLS), deployable to **Vercel**.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). With empty API keys, the app uses **demo recipes** and **mock AI** responses so you can click through the core flow.

### Supabase (database + auth)

1. Install [Supabase CLI](https://supabase.com/docs/guides/cli) and Docker.
2. From the repo root:

   ```bash
   supabase start
   ```

3. Run migrations (once CLI shows API URL):

   ```bash
   supabase db reset
   ```

   Or apply `supabase/migrations/*.sql` in the Supabase SQL editor (cloud).

4. Copy **Project URL** and **anon key** from `supabase status` into `.env.local` as `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

5. In Supabase Dashboard → Authentication → URL configuration, add redirect URLs:

   - `http://localhost:3000/**`
   - Your production URL when deployed

### Optional API keys

| Variable | Purpose |
| -------- | ------- |
| `OPENAI_API_KEY` | Real cook-step / adapt / receipt vision (omit = mocks) |
| `SPOONACULAR_API_KEY` | Live recipe search + detail (omit = demo list) |
| `USE_MOCK_AI=true` | Force mocks even if `OPENAI_API_KEY` is set |

## Scripts

| Command | Description |
| ------- | ----------- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |

## Deploy (Vercel)

1. Push the repo to GitHub and import the project in Vercel.
2. Set the same environment variables as `.env.local` in the Vercel project settings.
3. Update Supabase Auth redirect URLs to include your Vercel domain.

## License

Private / MIT — your choice when you publish.
