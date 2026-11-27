# Everyday German for Austria (A1)

A mobile-first, 30-day learning app for practical German in Austria, for a Bengali-speaking learner who is fluent in English. Each day has:

- vocabulary cards: article colour plus article text, plural, English and Bengali, and 🇦🇹 Austrian notes;
- survival chunks;
- a short dialogue set in Vienna, Graz, Linz, or Salzburg, with audio, optional English and Bengali translations, and word-by-word breakdowns;
- micro-grammar;
- six practice activities: warm-up, context quiz, article match, sentence builder, typed production, and an optional speaking check.

A Quick Reference drawer has pronunciation rules, gender hints, and an Austria vs. Germany wordlist.

## Learning scope

This app builds a recognition base and everyday survival German for life in Austria. It is not a course certificate and does not prepare for or replace an exam such as ÖSD or Goethe. A full A1 level usually takes about 100 hours of study. Thirty days with this app is a strong start, not full A1.

All content has passed automated checks. A German-language reviewer has not yet reviewed it: see [docs/CONTENT_REVIEW.md](docs/CONTENT_REVIEW.md) for the open items.

## Run locally

Open `index.html` in a modern browser. No server, build step, or install is needed. The lesson data loads from `js/days-data.js`, which works from `file://` as well as from a web server. All styling is in `index.html`, so content, navigation, and progress work offline. Audio depends on the voices installed on your device (see Known limitations).

## Add or edit a day

1. Edit the day in `data/days.json`, the source of truth.
   - Keep its `day`, `week`, and title aligned with `docs/DECISIONS.md`, and keep every schema field. Set `review` to `true` only for days 7, 14, 21, and 30.
   - Every noun needs `article` (`der`, `die`, `das`) and `plural`; non-nouns use `article: null`.
   - Give each dialogue line a `breakdown` entry for every word.
   - Mark uncertain German with `"needsReview": true` plus a `reviewNote`.
   - An Austrian word that differs from Germany gets an `austrianNote` and a `germanyTerm` (with article); it then appears in the wordlist.
2. Regenerate the generated files:
   - `node scripts/build-data.js` writes `js/days-data.js` and `data/wordlist.json`. Do not edit either by hand.
   - `node scripts/review-list.js` updates the review table in `docs/CONTENT_REVIEW.md`.
3. Run the checks:
   - `node scripts/validate-days.js`: schema, quotas per day, breakdowns, article-match nouns, and that the generated data is current.
   - `node scripts/check-content.js --require-all`: the German accuracy rules (Deka, Topfen, *halb*, emergency numbers, …); that no modal, Perfekt, Dativ, or Sie-imperative appears before its day; required items per day; and that review days reuse earlier vocabulary.
   - `node scripts/test-practice.js`: answer normalisation and feedback.
   - `node scripts/browser-check.js`: browser acceptance checks in headless Chrome. Set `CHROME_PATH` if Chrome is not at the default Windows path.

The GitHub Pages workflow runs the first three checks and the review-list check, and will not deploy if any fails.

## Clear progress

Completed days are stored in the browser's `localStorage` under the key `austriaA1.completed`. To reset them, clear this site's data in the browser settings, or run `localStorage.removeItem('austriaA1.completed')` in the developer console. The once-per-session voice notice uses `sessionStorage` (`austriaA1.voiceNoticeShown`).

## Deploy to GitHub Pages

See [docs/DEPLOY.md](docs/DEPLOY.md).

## Known limitations

- **Voices:** audio uses the browser's installed speech voices. It prefers de-AT and falls back to de-DE (de-CH as a last resort); when only a non-Austrian voice is available, it shows a notice in Bengali. Voice quality varies by browser and operating system. Some voices need a network connection, so audio is not guaranteed offline. With no German voice, the play buttons are hidden.
- **Speech recognition:** the optional speaking check needs browser speech recognition (for example Chrome or Edge); elsewhere it shows a short message. Some browsers send this audio to their own speech servers. The check lists unclear words; it does not score pronunciation.
- **Offline:** content, navigation, and progress work offline once the page is loaded or opened from disk. There is no service worker, so the site is not an installable offline app; "Add to Home Screen" creates a shortcut only.
- **Progress:** only completed days are saved; practice answers reset when the page reloads.
- **Content review:** open `needsReview` items are listed in `docs/CONTENT_REVIEW.md`.
