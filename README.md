# Everyday German for Austria (A1)

A mobile-first, 30-day learning app project for practical German in Austria. Day 1 includes a vocabulary and survival-chunk pilot, a dialogue reader with playback, independent English and Bengali translations, word breakdowns, and micro-grammar. Later days' lesson content remains intentionally empty.

## Run locally

Open `index.html` in a modern browser. For the JSON curriculum to load consistently, serve the project folder with a local static web server; browsers may block `fetch()` from `file://`. The app has an in-script fallback for Day 1 content if direct-file JSON loading is blocked. Tailwind CSS is loaded from its CDN, so styling provided by Tailwind requires an internet connection.

As lesson content is added, browsers may block loading `data/*.json` when the page is opened directly from `file://`. If so, serve the folder with a local static web server or embed the data in `index.html` as described in the project instructions.

## Add a day

Edit the corresponding object in `data/days.json`. Keep its `day`, `week`, and title aligned with `docs/DECISIONS.md`, preserve every schema field, and set `review` to `true` only for review days 7, 14, 21, and 30. Add lesson content only after checking it against `docs/CONTENT_REVIEW.md`. Every vocabulary entry needs an article (`der`, `die`, `das`, or `null`); entries with an article also need a plural. Run `node scripts/validate-days.js` to validate the roadmap structure.

## Deploy to GitHub Pages

See [docs/DEPLOY.md](docs/DEPLOY.md) for repository setup and the published URL format.

On a phone, open the deployed URL in the browser and use its menu's **Add to Home Screen** option to create a shortcut. This project has no web app manifest or service worker, so the shortcut does not make the site installable as a full offline PWA.

## Known limitations

- Only Day 1 vocabulary, survival chunks, dialogue, and micro-grammar are populated; Practice and all later-day lesson content remain placeholders.
- Speaker playback depends on an installed German browser voice. Playback offers 1.0x and 0.75x speeds, prefers de-AT, and warns when only de-DE or de-CH is available.
- Tailwind is loaded from a CDN and is not available offline unless separately cached by the browser.
- No PWA manifest or service worker is included.
