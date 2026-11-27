# Everyday German for Austria (A1)

A mobile-first, 30-day learning app for practical German in Austria, for a Bengali-speaking learner who is fluent in English. Day 1 is the content pilot. It has vocabulary cards, survival chunks, a dialogue reader with playback, independent English and Bengali translations, word breakdowns, micro-grammar, and the practice modes (warm-up, context quiz, article match, sentence builder, typed production, optional speaking check). Later days' lesson content is still empty.

## Learning scope

This app builds a recognition base and everyday survival German for life in Austria. It is not a course certificate and does not prepare for or replace an exam such as ÖSD or Goethe. A full A1 level usually takes about 100 hours of study. Thirty days with this app is a strong start, not full A1.

## Run locally

Open `index.html` in a modern browser. No server, build step, or install is needed: the lesson data is loaded from `js/days-data.js`, which works from `file://` as well as from a web server. All styling is in `index.html`, so content, navigation, and progress work offline.

## Add or edit a day

1. Edit the day in `data/days.json`, the source of truth. Keep its `day`, `week`, and title aligned with `docs/DECISIONS.md`, keep every schema field, and set `review` to `true` only for days 7, 14, 21, and 30. Every vocabulary entry needs an article (`der`, `die`, `das`, or `null`); entries with an article also need a plural. Mark any uncertain German with `"needsReview": true` and list it in `docs/CONTENT_REVIEW.md`.
2. Regenerate the browser copy: `node scripts/build-data.js` (writes `js/days-data.js`; do not edit that file by hand).
3. Check: `node scripts/validate-days.js` (schema, practice items, and that `js/days-data.js` is up to date) and `node scripts/test-practice.js` (answer normalisation and feedback).

The GitHub Pages workflow runs both checks and will not deploy if either fails.

## Clear progress

Completed days are stored in the browser's `localStorage` under the key `austriaA1.completed`. Clear this site's data in the browser settings, or run `localStorage.removeItem('austriaA1.completed')` in the developer console.

## Deploy to GitHub Pages

See [docs/DEPLOY.md](docs/DEPLOY.md) for repository setup and the published URL format.

On a phone, open the deployed URL and use the browser menu's **Add to Home Screen** option to create a shortcut. There is no web app manifest or service worker, so this is a shortcut, not an installable offline app.

## Known limitations

- Only Day 1 content (including practice) is populated. Later days show placeholders, except that Day 2's warm-up already reviews Day 1 vocabulary.
- Audio uses the browser's installed voices. It prefers de-AT, falls back to de-DE, and shows a notice when only a non-Austrian voice is available. Some browser voices need a network connection, so audio is not guaranteed offline.
- The speaking check needs browser speech recognition (for example Chrome or Edge). Where it is missing, the activity shows a short message and the rest of the lesson works. Some browsers send this audio to their own speech servers.
- Practice answers are not saved between visits; only completed days are.
