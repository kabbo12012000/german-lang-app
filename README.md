# Everyday German for Austria (A1)

A mobile-first, 30-day learning app project for practical German in Austria. The current project skeleton contains the roadmap schema; lesson content and app behavior have not been implemented yet.

## Run locally

Open `index.html` in a modern browser. It currently provides an empty app shell. Tailwind CSS is loaded from its CDN, so styling provided by Tailwind requires an internet connection.

As lesson content is added, browsers may block loading `data/*.json` when the page is opened directly from `file://`. If so, serve the folder with a local static web server or embed the data in `index.html` as described in the project instructions.

## Add a day

Edit the corresponding object in `data/days.json`. Keep its `day`, `week`, and title aligned with `docs/DECISIONS.md`, preserve every schema field, and set `review` to `true` only for review days 7, 14, 21, and 30. Add lesson content only after checking it against `docs/CONTENT_REVIEW.md`. Run `node scripts/validate-days.js` to validate the roadmap structure.

## Deploy to GitHub Pages

See [docs/DEPLOY.md](docs/DEPLOY.md) for repository setup and the published URL format.

On a phone, open the deployed URL in the browser and use its menu's **Add to Home Screen** option to create a shortcut. This project has no web app manifest or service worker, so the shortcut does not make the site installable as a full offline PWA.

## Known limitations

- The HTML shell is empty; navigation, lessons, audio, practice, and progress persistence are not implemented yet.
- Day objects contain structural fields only; lesson content arrays are intentionally empty.
- Tailwind is loaded from a CDN and is not available offline unless separately cached by the browser.
- No PWA manifest or service worker is included.
