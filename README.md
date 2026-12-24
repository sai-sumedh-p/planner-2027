<div align="center">

<img src="icons/icon-192.png" width="88" alt="Planner 2027 logo">

# Planner 2027

**Your day, semester and year in one app.**<br>
A free, open-source planner and habit tracker for students, with a calorie counter that knows Indian food. Your day runs along the path of the sun, and everything you finish lights up.

[**Open the app →**](https://sai-sumedh-p.github.io/planner-2027/) &nbsp;·&nbsp; [Deploy your own](#deploy-your-own) &nbsp;·&nbsp; [Features](#features) &nbsp;·&nbsp; [Privacy](#privacy--security)

![License: MIT](https://img.shields.io/badge/license-MIT-orange)
![No build step](https://img.shields.io/badge/build-none-brightgreen)
![Works offline](https://img.shields.io/badge/offline-yes-blue)
![Installable PWA](https://img.shields.io/badge/PWA-installable-purple)

<br>

<img src="docs/screenshots/today.jpg" alt="Today: the sun's path across a mountain lake, with a light for everything finished" width="900">

</div>

---

## Why

Most planners only cover tasks. Student life also means classes, deadlines, group projects, money, food, the gym and sleep. Planner 2027 puts all of it in one calm place. It opens instantly, works offline, installs on your phone like an app and costs nothing.

**Try it now:** open the [live app](https://sai-sumedh-p.github.io/planner-2027/). It works straight away in your browser with no account: your data is saved on your device and never leaves it.

<div align="center">
<img src="docs/screenshots/phones.webp" alt="Planner 2027 on a phone: Today, Diet, Habits and Timetable" width="860">
</div>

## Features

| | |
| --- | --- |
| **Today** | A live landscape that follows the time of day. Everything you have to do hangs on the sun's path; finish something and its light comes on, with its reflection on the lake. One button does the next thing. Water, push-ups, steps and sleep sit right below |
| **Habits** | A week you fill in with a tap. Every habit has its own colour and icon, streaks, a month calendar, how consistent you are, your best weekday and a 12-week trend. Skip a day without losing your streak |
| **Tasks** | Add a task, a meal, a plan or an expense from any screen. Dates, times, repeats, lists, checklists, notes, search, and one tap to reschedule |
| **Week** | Seven days side by side. Type "Dentist Thu 4pm" and it lands on Thursday; drag a plan to another day |
| **Medicines** | Doses by time with one-tap ticks, stock and refill warnings, courses with end dates |
| **Diet** | Type "2 roti, 1 katori dal, 100 g chicken curry" and it counts the calories, protein, carbs, fat and fibre. It knows 595 foods, most of them Indian, veg and non-veg, each worked out from its recipe. Change the portion, the oil or the recipe itself, scan a packet, log a planned meal in one tap, and learn what your own body burns. [Where the numbers come from](docs/food-data.md) |
| **Training** | Your workout with editable sets, a push-up tracker with goals and streaks, records and a weekly split |
| **Study** | A weekly timetable you can paste as text, attendance that says how many classes you can miss and still keep 75%, assignments and exams by urgency, a GPA estimate, project boards |
| **Money** | Type "12.50 lunch with Sam" and it picks the category. Budgets, bills, savings goals and what is safe to spend today |
| **Goals** | The next step for each goal, a word and a vision for the year, and a life-balance wheel |
| **Insights** | Your year in lights: the more you finish, the brighter the day. Trends for every tracker, food included, over 7, 30, 90 or 365 days, and a CSV export |
| **Focus** | A full-screen timer where the sun sets as your session runs out |
| **Ten looks** | Dark and light, each with its own sky, or pick your own colours |

Also included:

- **Sync:** optional cloud sync between your phone and laptop (Supabase). If you edit different things on two devices while offline, both edits are kept.
- **Fix any day:** step back to yesterday (or last week) and log what you forgot. Deleting always offers Undo.
- **Reminders:** for medicines, meals, workouts and tasks, even on your lock screen.
- **Gentle on your device:** the sky pauses when you can't see it, and animations can be reduced or switched off.
- **Installable:** add it to your home screen and it opens full-screen like a native app.
- **Offline-first:** it works without internet, and changes sync when you're back online.
- **Backups:** one-click JSON export and import.
- **Private by design:** no tracking, no ads, no analytics.

<details>
<summary><b>More screenshots</b></summary>
<br>

| Diet | Timetable and attendance |
| --- | --- |
| <img src="docs/screenshots/diet.jpg" alt="Diet: typing a meal and seeing its calories and macros"> | <img src="docs/screenshots/study.jpg" alt="A week of classes"> |

| Habits | One habit, up close |
| --- | --- |
| <img src="docs/screenshots/habits.jpg" alt="Habits: a week of coloured ticks with streaks"> | <img src="docs/screenshots/habit.jpg" alt="A habit's calendar, streaks and consistency"> |

| Insights | Week |
| --- | --- |
| <img src="docs/screenshots/insights.jpg" alt="Insights: a year of lights"> | <img src="docs/screenshots/week.jpg" alt="Week view"> |

| Focus | Ten looks |
| --- | --- |
| <img src="docs/screenshots/focus.jpg" alt="Focus timer over a sunset"> | <img src="docs/screenshots/looks.jpg" alt="Ten looks to choose from"> |

<img src="docs/screenshots/light.jpg" alt="The Clear morning look" width="640">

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

5. Open your site and go to **Settings → Account and data → Create account**. Then sign in with the same details on your phone.
6. Recommended: in **Authentication → Sign In / Providers**, turn off **Allow new users to sign up** so only you can use your project.

> **Never** put the `secret` / `service_role` key in this project. The publishable key is designed to be public; the database rules make sure each account can only reach its own data.

### Optional: lock-screen reminders (push notifications)

Reminders work out of the box while the app is open. To also get them on your phone's lock screen when the app is closed:

1. Make a key pair: `npx web-push generate-vapid-keys`. Put the **public** key in `config.js` as `vapidPublicKey`.
2. In Supabase → Edge Functions, create a function named `send-reminders` from `supabase/functions/send-reminders/index.ts` and turn off "Verify JWT".
3. Add the function secrets `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` (your site URL) and `CRON_SECRET` (any long random text).
4. Edit the two placeholders at the bottom of `supabase/push.sql` and run it in the SQL Editor. It adds the tables and an every-minute schedule.
5. In the app: **Settings → Reminders → Turn on for this device**.

The private key and cron secret only live in your Supabase secrets — never commit them.

## Privacy & security

- **Your planner data is never stored in this repository.** It lives on your device (browser storage) and, if you turn on sync, in **your own** Supabase project.
- **Row Level Security:** every account can only read and write its own row ([`supabase/schema.sql`](supabase/schema.sql)). Signed-out requests are refused.
- **Size cap:** each account's data is capped at 5 MB, so no single account can fill a free-tier database.
- **No trackers, analytics, ads or third-party fonts.** The only outside requests are to your Supabase project and, when sync is on, to the CDN that serves the Supabase client library. If you scan or type a barcode, that number is looked up in [Open Food Facts](https://world.openfoodfacts.org/); nothing else is sent.
- Found a security issue? See [SECURITY.md](SECURITY.md).

## How it's built

| | |
| --- | --- |
| **Frontend** | One `index.html`: plain HTML, CSS and JavaScript, with no framework and no build step. The landscape is a small WebGL shader, with a plain gradient where WebGL is missing |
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
├── fonts/                # Mona Sans (SIL Open Font License)
├── supabase/schema.sql   # database table + security rules
└── docs/                 # screenshots and the link-preview image
```

To run it locally, open `index.html` in a browser, or serve the folder (for example with `python -m http.server`) so offline support can register.

## Roadmap

- [ ] Calendar export (.ics) for classes and deadlines
- [ ] CSV import from bank statements
- [ ] More languages

Have an idea? [Open a feature request](../../issues/new/choose).

## Contributing

Contributions are welcome, from typo fixes to new features. Read [CONTRIBUTING.md](CONTRIBUTING.md) to get started. Please follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Credits

Indian ingredient values: Indian Food Composition Tables 2017, ICMR-National Institute of Nutrition. Other ingredients: USDA FoodData Central. Packet values: Open Food Facts, under the Open Database License. Font: Mona Sans by GitHub, SIL Open Font License. Details in [docs/food-data.md](docs/food-data.md).

## License

[MIT](LICENSE): free to use, change and share.

<div align="center"><sub>Made with care for students who juggle a lot. ⭐ Star the repo if it helps you.</sub></div>
