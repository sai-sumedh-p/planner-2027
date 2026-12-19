# Contributing to Planner 2027

Thanks for helping make Planner 2027 better! Bug reports, ideas, design tweaks and code are all welcome.

## Ways to help

- **Report a bug:** [open a bug report](../../issues/new?template=bug_report.yml) with steps to reproduce it and a screenshot.
- **Suggest a feature:** [open a feature request](../../issues/new?template=feature_request.yml).
- **Improve the docs:** clearer setup steps and translations help everyone.
- **Write code:** pick an open issue or something from the roadmap in the README.

## Run it locally

There's no build step. Clone the repo and serve the folder:

```bash
git clone https://github.com/sai-sumedh-p/planner-2027.git
cd planner-2027
python -m http.server 8000   # or: npx serve .
```

Open <http://localhost:8000>. You can also just open `index.html` directly, but then offline support won't register.

Sync is optional. Leave `config.js` empty to work fully offline, or point it at your own Supabase project (see "Deploy your own" in the README). **Never commit a `secret` / `service_role` key.**

## How the code is organized

Everything lives in `index.html`:

| Part | What's there |
| --- | --- |
| `<style>` | Design tokens (`--bg`, `--surface`, `--accent`, …), layout and components |
| State | `defaults()`, `normalize()` and `seedModules()` (example data), and `localStorage` save/load |
| Today cards | the `CARD` object: one function per card returning HTML |
| Tabs | `renderWeek`, `renderStudy`, `renderMoney`, `renderHealth`, `renderYear`, `renderNotes`, `renderMe` |
| Actions | `ACT` (clicks via `data-act`), `EN` (Enter in inputs via `data-enter`), `IN` / `CH` (input/change via `data-in` / `data-ch`) |
| Sync | the "CLOUD SYNC" section: `flatten`, `mergeStates`, `syncPull`, `syncPushNow` |

Conventions:

- Escape every piece of user text with `esc()` before putting it in HTML.
- Use the CSS variables, not hard-coded colors, so every theme keeps working.
- Keep it dependency-free. The only outside script is the Supabase client, loaded only when sync is configured.
- Mobile matters: check new UI at 375px wide, and make sure nothing depends on hover alone.

## Pull requests

1. Fork the repo and create a branch: `git checkout -b feature/short-name`.
2. Keep each PR focused on one change. Include before/after screenshots for UI changes.
3. Test in at least one desktop browser and at a phone width (browser dev tools are fine).
4. If you changed how data is stored, make sure old data still loads (`normalize()` should fill in anything missing).
5. Open the PR and fill in the template.

By contributing you agree that your work is released under the [MIT License](LICENSE) and that you'll follow the [Code of Conduct](CODE_OF_CONDUCT.md).
