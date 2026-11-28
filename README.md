# Everyday German for Austria (A1)

A browser-based, 30-day learning app for practical German in Austria, designed for a Bengali-speaking learner who is fluent in English. It currently includes vocabulary, survival phrases, dialogues with optional English and Bengali translations, micro-grammar, warm-up, context quiz, article match, sentence builder, typed production, an optional speaking check, progress tracking, and a Quick Reference drawer.

## Learning scope

The goal is a strong recognition base and everyday survival ability, not a certificate or exam preparation. Thirty days with this app do **not** amount to full A1: a full A1 course commonly represents about 100 hours of instruction. Use the app as a learning aid, not a substitute for a complete course or qualified instruction.

German content still needs review by a human German-language reviewer, and the Bengali should be checked by a native speaker. See [docs/CONTENT_REVIEW.md](docs/CONTENT_REVIEW.md). Automated checks cover data structure and selected content rules; they cannot establish that every phrase, translation, or cultural detail is natural and correct.

## Run locally

Open `index.html` in a modern browser. Learners do not need a build step, server, package installation, or account. The app reads its browser-ready curriculum from `js/days-data.js`, which is generated from `data/days.json`; this lets the app run from disk (`file://`) without fetching JSON.

## Add or edit a day

The roadmap currently has 30 fixed days. To edit lesson content:

1. Edit the appropriate day in `data/days.json`. Keep its schema, day title, week, and review-day setting consistent with `docs/DECISIONS.md`. The review days are 7, 14, 21, and 30.
2. For uncertain German, add `"needsReview": true` and a specific `reviewNote`; the human-review list is generated from these flags. Use `article: null` for non-nouns; nouns need an article and plural.
3. Regenerate browser data and the Austria/Germany wordlist:
   ```sh
   node scripts/build-data.js
   ```
4. Regenerate the reviewer checklist and run the relevant checks:
   ```sh
   node scripts/review-list.js
   node scripts/validate-days.js
   node scripts/check-content.js --require-all
   node scripts/test-practice.js
   node scripts/review-list.js --check
   ```
   `node scripts/browser-check.js` runs browser acceptance checks in headless Chrome (Node.js 22+). Set `CHROME_PATH` if Chrome is not at the script's default Windows location.

Do not edit `js/days-data.js` or `data/wordlist.json` by hand; they are generated. Adding days beyond the 30-day roadmap would also require changing the app and its validation rules, not just adding a JSON object.

## Clear progress

Completed days are stored in browser `localStorage` under `austriaA1.completed`. Clear site data in the browser, or run this in the developer console:

```js
localStorage.removeItem('austriaA1.completed')
```

Only completion status is saved; practice answers reset when the page reloads. If browser storage is blocked, the app can keep progress in memory for the current page, but it will not persist after reload.

## Deploy to GitHub Pages

See [docs/DEPLOY.md](docs/DEPLOY.md) for repository setup, workflow checks, and the public URL format.

## Known limitations

- **Pronunciation audio:** Uses Web Speech Synthesis and voices available to the browser/operating system. It prefers de-AT, then de-DE, then de-CH; a non-Austrian voice triggers a notice, and playback controls are unavailable if no supported German voice is found. Voice quality and availability vary, and some voices require network access.
- **Speaking check:** Optional and dependent on browser Web Speech Recognition support and microphone permission. It requests de-AT and retries with de-DE if that language is unsupported. It compares recognized words with the prompt; it is not a pronunciation score or a full language assessment. Browser speech services may process audio outside the device.
- **Offline use:** Lesson content and navigation are local, and the app can be opened from disk. There is no service worker or installable offline mode; a hosted copy must first be loaded, and speech features may need network access.
- **Progress:** Only completed days persist, using local storage. Practice answers are not saved.
- **Human review:** The German and Bengali content, regional usage, and real-world details still need human review. See the open checklist in [docs/CONTENT_REVIEW.md](docs/CONTENT_REVIEW.md).
