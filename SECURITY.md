# Security Policy

## How your data is protected

- **Nothing personal lives in this repository.** Planner data is stored in the browser (`localStorage`) and, when sync is turned on, in the deployer's own Supabase project.
- **Row Level Security.** The `planner_state` table only allows a signed-in account to read, insert, update or delete the row whose `user_id` matches its own ID. Signed-out (anon) access is revoked entirely. See [`supabase/schema.sql`](supabase/schema.sql).
- **Public key only.** `config.js` contains the Supabase *publishable* key, which is designed to be public. The *secret* / `service_role` key must never be added to this project.
- **Size limit.** Each account's data is capped at 5 MB, so one account can't fill a free database.
- **No third-party tracking.** No analytics, ads or external fonts. A barcode you scan or type is looked up in Open Food Facts; only its number is sent.

## Reporting a vulnerability

Please **don't open a public issue** for security problems. Use GitHub's private reporting instead: **Security → Report a vulnerability** on this repository.

Please include:

- what you found and where (file and line, or the steps to reproduce it)
- the impact (for example, reading another account's data)
- a suggested fix, if you have one

You'll get a reply as soon as possible, and credit in the fix if you'd like it.

## If you deploy your own copy

- After creating your account, turn off **Allow new users to sign up** in Supabase (Authentication → Sign In / Providers).
- Keep **Row Level Security** enabled on `planner_state`.
- Treat **Export backup** files as private. They contain everything in your planner.
