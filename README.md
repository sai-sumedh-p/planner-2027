<div align="center">

<img src="icons/icon-192.png" width="88" alt="Planner 2027 logo">

# Planner 2027

**Your day, semester and year in one app.**<br>
A free, open-source planner for students: priorities, classes and deadlines, projects, a focus timer, budget, diet, medication, gym and habits.

[**Open the app →**](https://sai-sumedh-p.github.io/planner-2027/) &nbsp;·&nbsp; [Deploy your own](#deploy-your-own) &nbsp;·&nbsp; [Features](#features) &nbsp;·&nbsp; [Privacy](#privacy--security)

![License: MIT](https://img.shields.io/badge/license-MIT-orange)
![No build step](https://img.shields.io/badge/build-none-brightgreen)
![Works offline](https://img.shields.io/badge/offline-yes-blue)
![Installable PWA](https://img.shields.io/badge/PWA-installable-purple)

<br>

<img src="docs/screenshots/today.jpg" alt="Today dashboard" width="900">

</div>

---

## Why

Most planners only cover tasks. Student life also means classes, deadlines, group projects, money, food, the gym and sleep. Planner 2027 puts all of it on one calm dashboard. It opens instantly, works offline, installs on your phone like an app and costs nothing.

**Try it now:** open the [live app](https://sai-sumedh-p.github.io/planner-2027/). It works straight away in your browser with no account: your data is saved on your device and never leaves it.

<div align="center">
<img src="docs/screenshots/phones.png" alt="Planner 2027 on a phone" width="760">
</div>

## Features

| | |
| --- | --- |
| **☀️ Today** | What to do right now, with one button to finish it. Then water, push-ups, steps and sleep at a glance, and your whole day in order: meals, medicines, workout, classes and habits |
| **💪 Training** | Your workout with editable sets, plus a push-up tracker: log a set in one tap, daily goal, streaks, weekly max test and history |
| **📅 Week** | Seven-day view with classes, due dates, workouts and habit dots. Type "Gym Thu 7am" and it lands on Thursday |
| **🎓 Study** | Courses and timetable, assignments and exams sorted by urgency, a GPA estimate, project boards (to do / doing / done) and a Pomodoro focus timer that logs time per subject |
| **💸 Money** | Type "12.50 lunch with Sam" and it picks the category. Monthly budgets, where your money went, daily spending chart, a safe-to-spend-today figure, bills and subscriptions, savings goals |
| **✅ Tasks** | Add a task from any screen. Dates, times, repeats, lists, checklists, notes, search, and one tap to reschedule |
| **💊 Medicines** | Doses by time with one-tap ticks, stock and refill warnings, courses with end dates, and a 7-day view |
| **🍽️ Diet** | Meals as planned, swapped or skipped, extra food, daily targets and a meal plan |
| **🎯 2027** | Word of the year, a life-balance wheel, goals broken into steps, and a 365-day heatmap of your year |
| **📝 Notes** | A distraction-free scratchpad plus searchable, pinnable notes |
| **🎨 Me** | 8 themes (dark and light), custom colors, glass blur and corner radius, daily targets, show or hide any card |

Also included:

- **Sync:** optional cloud sync between your phone and laptop (Supabase). If you edit different things on two devices while offline, both edits are kept.
- **Focus timer:** a Pomodoro timer in the header of every screen, with a full-screen mode.
- **Installable:** add it to your home screen and it opens full-screen like a native app.
- **Offline-first:** it works without internet, and changes sync when you're back online.
- **Backups:** one-click JSON export and import.
- **Private by design:** no tracking, no ads, no analytics.

<details>
<summary><b>More screenshots</b></summary>
<br>

| Study | Money |
| --- | --- |
| <img src="docs/screenshots/study.jpg" alt="Study tab"> | <img src="docs/screenshots/money.jpg" alt="Money tab"> |

| Health | 2027 |
| --- | --- |
| <img src="docs/screenshots/health.jpg" alt="Health tab"> | <img src="docs/screenshots/year.jpg" alt="Year overview"> |

| Week | Light theme |
| --- | --- |
| <img src="docs/screenshots/week.jpg" alt="Week view"> | <img src="docs/screenshots/light.jpg" alt="Warm Paper theme"> |

</details>

## Use it on your phone

1. Open the app link in **Safari** (iPhone) or **Chrome** (Android).
2. **iPhone:** Share → **Add to Home Screen**. **Android:** ⋮ → **Install app**.
3. Open it from your home screen. It runs full-screen and works offline.

Without an account, each device keeps its own data. To keep your phone and laptop in sync, [deploy your own copy](#deploy-your-own). It's free and takes about 15 minutes.

## Deploy your own

You get your own copy of the site and your own private database. Nobody else, including the author of this repo, can see your data.

### 1. Fork and host (2 minutes)

1. Click **Fork** at the top of this page.
2. In your fork, go to **Settings → Pages → Deploy from a branch**, then choose **main** and **/ (root)**.
3. Your planner is live at `https://<your-username>.github.io/planner-2027/`.

It already works at this point, with data saved on each device separately.

### 2. Add sync (about 10 minutes, optional)

1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor → New query**, paste [`supabase/schema.sql`](supabase/schema.sql) and click **Run**.
3. Go to **Authentication → URL Configuration** and set **Site URL** to your GitHub Pages address.
4. In **Project Settings → API Keys**, copy the **Project URL** and the **Publishable key**. Put both in [`config.js`](config.js) in your fork:

   ```js
   window.PLANNER_CONFIG = {
     supabaseUrl: 'https://your-project.supabase.co',
     supabaseAnonKey: 'sb_publishable_...'
   };
   ```

5. Open your site and go to **Me → Account & Sync → Create account**. Then sign in with the same details on your phone.
6. Recommended: in **Authentication → Sign In / Providers**, turn off **Allow new users to sign up** so only you can use your project.

> **Never** put the `secret` / `service_role` key in this project. The publishable key is designed to be public; the database rules make sure each account can only reach its own data.

### Optional: lock-screen reminders (push notifications)

Reminders work out of the box while the app is open. To also get them on your phone's lock screen when the app is closed:

1. Make a key pair: `npx web-push generate-vapid-keys`. Put the **public** key in `config.js` as `vapidPublicKey`.
2. In Supabase → Edge Functions, create a function named `send-reminders` from `supabase/functions/send-reminders/index.ts` and turn off "Verify JWT".
3. Add the function secrets `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` (your site URL) and `CRON_SECRET` (any long random text).
4. Edit the two placeholders at the bottom of `supabase/push.sql` and run it in the SQL Editor. It adds the tables and an every-minute schedule.
5. In the app: **Me → Reminders & notifications → Turn on for this device**.

The private key and cron secret only live in your Supabase secrets — never commit them.

## Privacy & security

- **Your planner data is never stored in this repository.** It lives on your device (browser storage) and, if you turn on sync, in **your own** Supabase project.
- **Row Level Security:** every account can only read and write its own row ([`supabase/schema.sql`](supabase/schema.sql)). Signed-out requests are refused.
- **Size cap:** each account's data is capped at 5 MB, so no single account can fill a free-tier database.
- **No trackers, analytics, ads or third-party fonts.** The only outside requests are to your Supabase project and, when sync is on, to the CDN that serves the Supabase client library.
- Found a security issue? See [SECURITY.md](SECURITY.md).

## How it's built

| | |
| --- | --- |
| **Frontend** | One `index.html`: plain HTML, CSS and JavaScript, with no framework and no build step |
| **Storage** | `localStorage` first (instant and offline), then synced to Supabase Postgres as one JSON document per user |
| **Sync** | Every piece of data carries a last-changed time, so offline edits from two devices merge piece by piece. Optimistic version checks catch simultaneous saves, and Supabase Realtime pushes changes to your other devices within seconds |
| **PWA** | `manifest.webmanifest` plus `sw.js` (network-first for app files, cache fallback when offline) |
| **Hosting** | GitHub Pages |

```
planner-2027/
├── index.html            # the whole app
├── config.js             # your Supabase URL + publishable key (optional)
├── manifest.webmanifest  # install metadata
├── sw.js                 # offline support
├── icons/                # app icons
├── supabase/schema.sql   # database table + security rules
└── docs/                 # screenshots and the link-preview image
```

To run it locally, open `index.html` in a browser, or serve the folder (for example with `python -m http.server`) so offline support can register.

## Roadmap

- [ ] Calendar export (.ics) for classes and deadlines
- [ ] Reminders and notifications for meds and deadlines
- [ ] Charts for mood, sleep and spending trends over months
- [ ] CSV import from bank statements
- [ ] More languages

Have an idea? [Open a feature request](../../issues/new/choose).

## Contributing

Contributions are welcome, from typo fixes to new features. Read [CONTRIBUTING.md](CONTRIBUTING.md) to get started. Please follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## License

[MIT](LICENSE): free to use, change and share.

<div align="center"><sub>Made with care for students who juggle a lot. ⭐ Star the repo if it helps you.</sub></div>
