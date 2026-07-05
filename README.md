# TriTrack 🔴🔵🟢

Personal habit tracker for three programs — **Gym** (red), **Content** (blue), **Vertical Jump** (green).

Zero-build static PWA: plain HTML/CSS/JS, no toolchain needed. Open `index.html` via any
static server, or deploy the folder as-is to GitHub Pages.

## Features
- **Today view** — the day's sessions up top; tap one to open its task checklist.
  A session auto-completes when every non-optional task is done.
- **Info cards** — tap (or hover on desktop) any task name for a demo image + form/breathing cues.
- **Week calendar** — the whole week's sessions at a glance; tap a day to back-fill.
- **Analytics** — 14-day line chart: Overall (black), Gym (red), Content (blue), Jumping (green) + 7-day averages.
- **Local-first persistence** — progress saved on-device; optional Supabase account sync across devices (see `SETUP_SYNC.md`).
- **Installable PWA** — on iPhone: Share → *Add to Home Screen*.

## Project map
| Path | What it is |
|---|---|
| `js/data.js` | All programs, weekly schedule, tasks, and info-card content — edit your program here |
| `js/storage.js` | Local persistence + completion/merge logic |
| `js/sync.js`, `js/config.js` | Optional Supabase account sync |
| `js/app.js` | UI rendering |
| `images/exercises/` | Drop exercise images/GIFs here — see `IMAGES_NEEDED.md` |

## Run locally
```bash
python3 -m http.server 4173 --directory .
# open http://localhost:4173
```
