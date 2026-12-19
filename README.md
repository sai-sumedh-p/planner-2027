# Planner 2027

A personal planner for days, weeks and the whole of 2027: priorities, schedule, habits, classes and deadlines, projects, focus timer, money, diet, medication, gym and goals.

- **Frontend:** one `index.html` (plain HTML/CSS/JS, no build step), installable on your phone as an app.
- **Backend:** [Supabase](https://supabase.com), a hosted Postgres database with login and live updates. It keeps your phone and laptop in sync.
- **Hosting:** GitHub Pages (free).

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole app |
| `config.js` | Your Supabase project URL and public key, for sync |
| `supabase/schema.sql` | Database table and security rules. Run once in Supabase |
| `manifest.webmanifest`, `sw.js`, `icons/` | Make it installable and let it work offline |

## Setup (about 15 minutes, once)

### 1. Create the backend (Supabase)

1. Sign up at <https://supabase.com> and click **New project** (the free plan is enough). Pick a region close to you and save the database password somewhere safe.
2. When the project is ready, open **SQL Editor → New query**, paste everything from `supabase/schema.sql`, and click **Run**.
3. Open **Authentication → Sign In / Providers → Email**:
   - Leave **Email** enabled.
   - Optional: turn off **Confirm email** if you don't want to click a confirmation link.

### 2. Connect the app

Open **Project Settings → API** (or **Connect**) in Supabase and copy:

- **Project URL**, like `https://abcd1234.supabase.co`
- **anon / public key**, a long string starting with `eyJ` (or a `sb_publishable_…` key)

Paste both into `config.js`:

```js
window.PLANNER_CONFIG = {
  supabaseUrl: 'https://abcd1234.supabase.co',
  supabaseAnonKey: 'eyJhbGciOi...'
};
```

> The anon key is designed to be public. The Row Level Security rules from step 1 make sure only your signed-in account can read or change your data. **Never** put the `service_role` key anywhere in this project.

### 3. Host it on GitHub Pages

1. Create a new repository on GitHub, for example `planner-2027`. Free accounts need it to be **Public** for Pages. Only the code is public: your planner data lives in Supabase.
2. Push this folder to it (see the commands below).
3. On GitHub, go to **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, pick **main** and **/ (root)**, then save.
4. After a minute your app is live at `https://<your-username>.github.io/planner-2027/`.

```bash
git remote add origin https://github.com/<your-username>/planner-2027.git
git push -u origin main
```

### 4. Supabase redirect URL

In Supabase, go to **Authentication → URL Configuration** and set **Site URL** to your GitHub Pages address. Email links (confirm account, reset password) then open your planner.

### 5. Sign in on every device

1. Open the site on your **laptop**, go to **Me → Account & Sync**, and choose **Create account** (email and password). Do this first on the device that has your real data.
2. Open the same link on your **phone** and sign in with the same email and password. The phone downloads your planner.
3. Optional: once your account exists, turn off **Allow new users to sign up** in Supabase (Authentication → Sign In / Providers) so nobody else can create accounts on your project.

### 6. Install it on your phone

- **iPhone (Safari):** Share → **Add to Home Screen**
- **Android (Chrome):** ⋮ menu → **Install app** (or **Add to Home screen**)

It opens full-screen like a normal app and works offline. Changes sync when you're back online.

## How sync works

- Everything is saved on the device first, so the app is instant and works offline. Changes are uploaded about a second later.
- Other signed-in devices get the update within seconds, either through a live connection or when you reopen the app.
- Each item (an expense, a task, a habit tick, one day's water count and so on) remembers when it last changed. If you edit different things on two devices while one is offline, both edits are kept. If you edit **the same thing** on both, the newer edit wins.
- The status chip at the top right shows **Synced**, **Syncing…**, **Offline · saved** or **Sync issue**. Click it to sync right away.

## Updating the app

Edit `index.html`, commit and push. GitHub Pages redeploys in about a minute, and devices pick up the new version the next time they open the app.

## Backups

**Me → Export backup** downloads everything as JSON. **Import backup / setup file** restores a backup or applies a setup file (for example one prepared with your goals, courses, budget, meals and workouts).
