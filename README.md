# emptydinoproj

A README.md shipping and idea brainstorming program, under **Overclocked** (an initiative of DBRA CM SHRI School, Sector 6, Dwarka).

Next.js 14 (App Router) + Supabase (database only). Email/password accounts are handled by the app itself: passwords are hashed with bcrypt and sessions are signed cookies, so Supabase is used purely as the database.

## Setup (about 3 minutes)

1. Create a project at https://supabase.com.
2. In the Supabase **SQL Editor**, paste and run `supabase/schema.sql`.
3. Copy `.env.example` to `.env.local` and fill in:
   - `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (Project Settings → API)
   - `SESSION_SECRET` (any long random string, e.g. `openssl rand -base64 32`)
4. Install and run:
   ```
   npm install
   npm run dev
   ```
   Open http://localhost:3000.

## Deploying (Vercel)

Import the repo, add the same three environment variables, deploy.

## Notes

- The service role key is used **only on the server** (API routes and server components). Never expose it to the browser or prefix it with `NEXT_PUBLIC_`.
- Row Level Security is enabled on both tables with no policies, so the public anon key cannot read them.
- Fonts (Pixelify Sans, Single Day) live in `public/fonts`. Colours are only `#000` and `#fff`.
- To add rate limiting or email verification later, start in `app/api/auth/*`.
