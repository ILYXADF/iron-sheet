# Iron Sheet

Minimalistic Weightlifting & Powerlifting 1RM program sheet application for iOS, Android (PWA), and Web.

- **Guest-first:** No account required to browse programs, enter 1RMs, and view an adapted training sheet.
- **Optional Supabase Sync:** Sign in to sync 1RMs and completed sessions across devices.
- **Disciplines:**
  - **Weightlifting:** General Weightlifting Block, 4-Week Snatch Progression, Clean & Jerk Classic Block, Front Squat Strength Cycle
  - **Powerlifting:** General Powerlifting SBD Block, Russian Squat Routine, Smolov Jr. Bench Press, 5/3/1 Deadlift Cycle

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000 (or on your phone via your LAN IP to install as a PWA).

## Docker

```bash
docker compose up --build
```

## Optional Supabase Setup

1. Create a Supabase project and run [supabase/schema.sql](supabase/schema.sql) in the SQL Editor.
2. Copy `.env.example` to `.env.local` and fill in `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
