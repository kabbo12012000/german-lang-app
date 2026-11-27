# Decisions & Requirements Summary

## Requirements summary

Build a distraction-free, mobile-first A1 learning app for a Bengali-speaking learner who is fluent in English and is preparing for everyday life, study, or work in Austria. The 30-day intensive roadmap should build a strong recognition base and practical survival ability, not promise certification or full A1 mastery; explain that full A1 commonly involves about 100 hours of instruction. Teach standard German grammar with Austrian vocabulary, greetings, culture, and etiquette (including Sie/du and title culture) clearly identified. Use frequent words, ready-to-use survival phrases, comprehensible input, English and Bengali scaffolding, production practice, and spaced review.

Organize all 30 topics into four weeks, with navigation to every day and a Quick Reference Drawer for pronunciation, basic noun-gender guidance, and Austria/Germany vocabulary differences. Provide a completion button, progress bar, and saved progress. Show noun articles and plurals, der=blue, die=red/rose, das=green (always show the article too), Austrian-term badges, English and Bengali meanings/explanations with usage context, and 2–3 survival chunks per topic. Include short, realistic A1 dialogues or passages set in places such as Vienna, Graz, or Linz, line-by-line and full-dialogue speech, independently controllable translations (German only initially), clickable word/grammar breakdowns, and concise bilingual micro-grammar. Each topic includes a spaced-review warm-up, contextual multiple choice, article matching, sentence ordering, typed German production (including fill-in-the-blank and translating a chunk) with feedback on small errors such as articles/endings, and an optional speaking check that compares speech to a target and identifies unclear words rather than scoring.

Build a single-file HTML5 app using Tailwind CSS via CDN and vanilla JavaScript, with no build step, backend, or other runtime dependency beyond the browser APIs. Provide browser speech synthesis with de-AT preferred over de-DE, 1.0x/0.75x controls on every playback control, and—if only de-DE or de-CH voices are found—the notice: “এই ভয়েসটি Deutschland-Deutsch; অস্ট্রিয়ান উচ্চারণ (বিশেষ করে ei/ai ও vowel-length-এর পার্থক্য) আলাদা হতে পারে।” Use speech recognition in de-AT with de-DE fallback; hide or explain the speaking feature if unsupported without affecting the rest of the app. Keep content, navigation, and saved progress usable offline; audio may depend on installed voices and must not be advertised as fully offline. Save completed days/progress in localStorage and tolerate storage failures. The interface must work at 360px and desktop widths, be keyboard-accessible with visible focus, use semantic markup and adequate contrast, and not use color alone to convey gender.

The curriculum progresses through introductions and core grammar; shopping, food, and café life; transport, directions, dative, and city life; then housing, health, work/study, official tasks, communication, and emergencies. Review days are 7, 14, 21, and 30 and add no new grammar. Keep German accurate, Bengali natural and simple, and English the meaning reference. Do not add accounts, analytics, ads, third-party API calls, personal data, or unsupported cultural claims. Document limitations and the honest learning scope.

## Day titles

### Week 1: Foundations & Core Grammar
1. Begrüßung & Vorstellung
2. Herkunft & Wohnort
3. Zahlen, Uhrzeit & Termine
4. Fragen & Antworten
5. Familie & Possessive
6. Tagesablauf: Trennbare Verben, Reflexiv & Perfekt
7. Week 1 Review & Roleplay

### Week 2: Shopping, Food & Café Culture
8. Im Supermarkt (Billa, Spar, Hofer)
9. Mengen, Preise & Bezahlen
10. Bäckerei & Greißler
11. Kaffeehaus & Beisl
12. Vorlieben & Abneigungen
13. Kleidung & Einkaufen
14. Week 2 Review & Shopping Simulation

### Week 3: Transport, Dative & City Life
15. In der Stadt & Dativ-Einführung
16. Nach dem Weg fragen
17. Am Bahnhof (ÖBB) & Fahrkarten
18. Bim, U-Bahn & Bus
19. Wetter & Jahreszeiten
20. Freizeit & Verabredungen
21. Week 3 Review & Travel Simulation

### Week 4: Housing, Health & Practical Life
22. Meine Wohnung & Miete
23. Probleme in der Wohnung
24. Körper & Gesundheit
25. Beim Arzt & Apotheke
26. Arbeit, Studium & Behörden
27. Telefonieren & E-Mails
28. Gefühle, Entschuldigungen & Höflichkeit
29. Notfälle & Hilfe
30. Grand Finale

## German accuracy rules

1. A Deka is 10 g, so zehn Deka is 100 g; never equate one Deka with 100 g.
2. Translate *Topfen* as quark/curd cheese and *Frischkäse* as cream cheese; keep them distinct.
3. *Halb drei* means 2:30 (“half before three”), not 3:30. Day 3 must explicitly warn learners about this.
4. Use no article for professions after *sein* (*Ich bin Student / Ich bin Ärztin*); teach this on Day 26.
5. Present Mag., DI, BSc/MSc, and Dr. as dependent on qualification and institutional practice; state that the correct title depends on both.
6. On Day 2, use *die Schweiz* and *die USA*, but no article with *Österreich* or *Bangladesch*.
7. Introduce *können* and *möchten* on Day 4 (REQUIREMENTS.md §4, Day 4). Day 12 revisits *möchten* for ordering and wishes. Introduce *wollen* and *müssen* on Day 20. Do not use a modal in dialogue before its introduction. See “Direct contradictions” below.
8. Introduce Perfekt on Day 6 and explain that Austrian spoken German generally prefers Perfekt for past events over Präteritum.
9. Teach dative explicitly on Day 15 with *mit, bei, von, nach, aus,* and *zu*.
10. Give the emergency numbers and services correctly: 112 EU-wide, 133 police, 144 ambulance, 122 fire brigade. Do not assign German 110 or 112 to Austrian police or fire services.
11. Use exactly *Sehr geehrte Damen und Herren* / *Mit freundlichen Grüßen* for formal email examples and *Hallo* / *Liebe Grüße* for informal ones.
12. Show *die E-Mail* as the default and note *das E-Mail* as an Austrian variant.
13. Do not guess quantity expressions or conversions. Use only supported forms: 1 Deka = 10 g, zehn Deka = 100 g, ein Kilo = 1000 g, and ein Pfund = 500 g. Treat *Stück* and *Packung* as units unless a form or amount is explicitly supported.

## Ambiguities and contradictions

### Direct contradictions

- **When *möchten* is introduced.** REQUIREMENTS.md introduces *möchten* on Day 4 together with *können* („Modal Verb 1: können (Können Sie...?) ও möchten (Ich möchte...)“) and revisits it on Day 12 („Modal Verb 2: möchten in Bestellung ও Wunsch“). The agent file (Section 5, rule 7) says *möchten* comes on Day 12. Under the agent file’s own precedence rule, the requirements win: *möchten* may appear from Day 4. Step 1 missed this; the post-Step-6 project review found it.

### Fixed chunks that look like later grammar

- Day 2 (*Ich komme aus …*, *Ich wohne in Wien*) and Day 9 (*Mit Karte, bitte*) use prepositions that Day 15 later teaches as dative prepositions. Before Day 15 they are taught as fixed chunks, without case explanation. “No Dativ before Day 15” means no dative case *teaching* and no dative article forms (*dem/der*) before Day 15. It does not forbid these chunks, which the requirements list explicitly.

### Ambiguities

- **Spaced-review timing and size:** The learning-method section says each session begins with a quick review of 3–5 important words from the previous day, while the practice specification places a Quick Warm-up at each topic’s end and specifies 1–2 questions. These could be separate activities or the same review at the day/session boundary. **Proposed resolution:** Treat the prior-day review as the start-of-session warm-up, with 1–2 questions covering 3–5 review items where practical.
- **Translation controls:** “English and Bengali on/off” does not say whether both translations toggle together or separately. **Proposed resolution:** Use independent English and Bengali controls, both off initially, consistent with the builder acceptance criterion; German remains visible.
- **Day 3 “Dreiviertel”:** The curriculum names this time expression but gives no explicit clock-time examples or convention. **Proposed resolution:** Add reviewed, explicit time equivalents and identify the convention used; do not make unsupported claims about regional usage.

The builder instructions are not treated as conflicting requirements.

## Suggested additions

- Add a printable or downloadable vocabulary and survival-phrase review sheet.
- Offer an optional learner-controlled review schedule beyond the fixed 30-day sequence.
- Provide a human-reviewed audio/text pronunciation reference where browser voices are unavailable or unsuitable.

## Confirmed resolutions

1. The prior-day review is a start-of-session warm-up, with 1–2 questions covering 3–5 review items where practical. Each topic still ends with its own Quick Warm-up as specified.
2. English and Bengali translations have independent toggles, both off initially; German remains visible at all times.
3. Day 3 includes explicit clock-time examples for *Dreiviertel*. Mark an example `needsReview` unless it matches a standard convention that can be stated; make no claims about regional usage.

## Step 2 schema decisions

- The curriculum titles and week groupings in the day data follow the list above. `grammarFocus` contains concise English topic labels only; German lesson text is deferred. Vocabulary, survival-chunk, dialogue, micro-grammar, and practice arrays remain empty until content is written.
- Each `practice` value remains an object matching the required schema, with `warmupFromDay` set to `0` on Day 1 and the prior day number thereafter; its practice arrays are empty.
- `data/wordlist.json` is an empty array until the Austria/Germany reference entries are prepared.

## Build Step 3 decisions

- The page attempts to load `data/days.json` relative to `index.html`; because browsers can block `fetch()` from `file://`, `js/app.js` includes a compact fallback containing only day number, week, title, titleBn, grammarFocus, and review status. The JSON remains the source of truth when the app is served normally.
- Week groups use the curriculum's established 7/7/7/9-day split, so Days 22–30 remain together in Week 4.
- Completed-day persistence is one JSON array of unique day numbers at `austriaA1.completed`. Invalid saved entries are ignored; storage errors leave the current session's in-memory progress usable and trigger a transient notice.
- Lesson body content and all non-gender reference guidance remain placeholders until their later build steps; this shell only renders the existing title, Bengali title, grammar-focus fields, review flag, and the specified article-color legend.

## Build Step 4 decisions

- The day view reads the selected day object from `data/days.json` when available. A matching small in-script Day 1/empty-days fallback keeps the current pilot view usable when browser `file://` security blocks JSON fetches.
- Day 1 is the only populated day in this step: vocabulary and survival chunks are rendered, while Dialogue, Micro-grammar, and Practice remain explicit empty placeholders. Empty Vocabulary and Survival Chunks sections show the same “No content yet for this day” message on days without entries. All other days' content arrays remain empty.
- Vocabulary uses semantic lists and responsive cards; article text remains visible alongside the noun, in addition to the colored gender label and matching left border. Austrian notes are visibly paired with an Austrian-flag badge. `article: null` marks a non-noun and receives no gender styling or plural display.
- Speaker playback is available only on survival chunks. It selects a `de-AT` system voice first and falls back to `de-DE`; when neither exists, the speaker control is hidden and an availability note is shown. No voice-rate controls or other audio controls are included in this step.
- “Servus” is included as a non-noun greeting entry and marked `needsReview` because its regional distribution and greeting/farewell use should be checked by a German-language reviewer.

## Build Step 6 decisions

- Practice renders six activities in this order: Quick Warm-up, Context Quiz (MCQ), Article Match, Sentence Builder, Typed Production, Speaking Check (optional, last).
- **Warm-up is generated, not authored.** It reads `practice.warmupFromDay` and builds 1–2 questions from that day's vocabulary: one article question covering up to three nouns, and one meaning question for another item (covers 3–5 items where the data allows). No new German is written for it. Day 1 shows "Warm-up starts from Day 2"; a previous day without vocabulary shows "No review items yet from Day N". The validator now enforces `warmupFromDay` = day − 1.
- MCQ options lock after the first choice; the correct option and the learner's choice are labelled in text, not only by colour, and the `explanation` is shown. Article Match allows retries and gives feedback on every attempt.
- Sentence Builder stores `words` in the correct order; the UI shows a deterministic scramble that is never identical to the answer. The validator checks that `words` spell the `answer` (punctuation ignored).
- **Typed-production normalisation:** case-insensitive, trimmed, repeated spaces collapsed, trailing punctuation ignored, and ä/ö/ü/ß accepted as ae/oe/ue/ss. A bare vowel (u for ü) is *not* accepted; it triggers "missing umlaut" feedback instead. Targeted feedback order: wrong article (one differing token, both article words) → missing umlaut → wrong ending (one differing token with a shared stem of ≥3 letters) → otherwise the expected answer is shown.
- Typed items may carry an optional `promptBn` (Bengali prompt), matching the requirement that prompts come from English or Bengali.
- The Day 1 typed item "My name is Anna." also accepts *Mein Name ist Anna.* as a correct alternative. It is accepted, not taught; the taught form stays *Ich heiße Anna.*
- **Speaking check** uses `SpeechRecognition`/`webkitSpeechRecognition` with `de-AT`, retrying once with `de-DE` on `language-not-supported`. Output lists target words not found in the transcript and shows the target sentence and what was heard; there is no score. If the API is missing, the activity shows only "Speaking check is not supported in this browser." The UI notes that the browser may send audio to its own speech service: the app makes no network call itself, but Chrome's implementation is server-based.
- Answer-checking logic lives in `js/practice-utils.js` (no DOM), so `scripts/test-practice.js` can test it in Node. `index.html` loads it before `js/app.js`.
- Practice state is not saved; it resets when the day is re-rendered (for example after Mark as Completed).

## Project review fixes (after Step 6)

- **One data path for the browser.** The hand-copied Day 1 fallback in `js/app.js` and the `fetch('data/days.json')` call are gone. `scripts/build-data.js` generates `js/days-data.js` from `data/days.json`, and `index.html` loads it with a script tag, so the app works the same from `file://` and from GitHub Pages. `data/days.json` stays the only file people edit. The validator fails if `js/days-data.js` is stale. This prevents drift when Step 8 fills all 30 days.
- **Validation before deploy.** The Pages workflow runs `scripts/validate-days.js` and `scripts/test-practice.js` before uploading. It uses only `run:` steps, no new actions.
- **Tailwind CSS is not loaded.** It was added in Step 2 and removed in Step 3. No Tailwind classes are used; all styles are hand-written in `index.html`, which keeps styling working offline without a CDN. The requirements name Tailwind via CDN as the stack, so the owner should confirm whether it must be re-added. The README no longer claims it is loaded.
- Mark as Completed updates the button, sidebar, and progress bar in place instead of re-rendering the day. Practice answers and keyboard focus are kept.
- Day navigation renders once: the `hashchange` handler skips the day `selectDay` already rendered. Navigation also moves focus to the new lesson title.
- While the Quick Reference drawer is open, it handles all keys. Escape no longer also closes a word breakdown behind it.
- The lesson card is no longer one large `aria-live` region. Feedback regions and the progress label keep their own polite live regions.
- The closed mobile sidebar is `visibility: hidden`, so its 30 off-screen buttons are not in the Tab order.
- German text in vocabulary cards, survival chunks, and the sidebar has `lang="de"`. The sidebar also shows `titleBn` (Step 3 requirement).
- The Austrian badge reads “🇦🇹 In Österreich” (Step 4 requirement).
- Dialogue lines with `needsReview` now show the “Needs review” tag, like vocabulary and practice items.
- Speaking check: after a de-AT → de-DE retry, the first recogniser’s late `end` event no longer overwrites “Listening…” or re-enables the button.
- Answered MCQ options keep full text contrast (CSS specificity fix).
- The validator also checks vocabulary `de`/`en`/`bnNote` and survival-chunk `de`/`en`/`bn`.

## Build Step 7 decisions

- `js/audio.js` (`window.AustriaA1Audio`) is the only code that touches `speechSynthesis`. It waits for `voiceschanged`, picks de-AT → de-DE → de-CH (also matching underscore spellings such as `de_AT`), cancels current speech before new speech, and runs Full Dialogue as a cancellable sequence. The old voice logic in `js/app.js` was removed.
- Every playback control uses it: vocabulary cards (new speaker button that says the article and noun, e.g. "der Name"), survival chunks, dialogue lines, and Full Dialogue.
- One "Audio speed" control (1.0x / 0.75x) sits at the top of the day view and applies to every button. It is kept in memory for the page session, so it survives day changes but not a reload.
- With no German voice, every play button is hidden and the audio bar shows one note, instead of a note on every card.
- The Bengali voice notice is a dismissible banner shown at most once per browser session (`sessionStorage` key `austriaA1.voiceNoticeShown`, with an in-memory fallback). The per-dialogue copy from Step 5 was removed.
- The audio bar says audio depends on installed voices. There is no offline-audio claim.

## Build Step 8 decisions (content)

- All 30 days were written in four batches (Week 1: Days 2–7; Week 2: 8–14; Week 3: 15–21; Week 4: 22–30), each merged and committed separately after passing every check. Day 1 was kept from the pilot. Day 30 was written last so its review vocabulary could draw on the whole course. The user's request for Steps 7–10 in one go was treated as approval to continue between batches; each batch was still checked and committed on its own.
- Quotas per day (enforced by the validator): 8–12 vocabulary items, 2–3 survival chunks, one dialogue of 4–10 lines, 2–3 micro-grammar points, 6–10 MCQs, 4–8 article-match nouns, 2–4 sentence-builder items, 4–8 typed items, and 2–4 speaking prompts.
- `scripts/check-content.js` automates the Step 8 grep checks and the sequencing rule. Modals: können/möchten from Day 4, mögen from Day 12, wollen/müssen from Day 20. Perfekt from Day 6. Dative forms from Day 15. Sie-imperative from Day 13. Masculine accusative before Day 8 is a warning. It also checks the required items for Days 2, 3, 4, 6, 9, 10, 12, 13, 15, 16, 20, 25, 26, 27, and 29, and that review-day vocabulary is copied from earlier days.
- Before Day 8, content avoids the masculine accusative (e.g. „Der Termin ist um drei.“ rather than „Ich habe einen Termin.“).
- Before Day 15, country articles appear only in the nominative („Die Schweiz ist schön.“); „aus der Schweiz“ waits for the Dativ lesson. „Mit Karte, bitte“ (Day 9) is a fixed chunk, and the full form „mit der Karte“ is explained on Day 15.
- Nouns normally used without a plural have `plural: "— (usually no plural)"`. Plural-only nouns (die Eltern, die Alpen, die Möbel, die USA, die Betriebskosten) say so in the plural field.
- Austrian words that differ from Germany carry `germanyTerm`. `scripts/build-data.js` turns them into `data/wordlist.json` and `window.AustriaA1Wordlist` for the Quick Reference drawer (20 entries).
- Quick Reference: the pronunciation rules (standard German, with a note that Austrian pronunciation differs in places) and the gender hints (endings as hints, not rules) were written as static content in `index.html`.
- Answer normalisation now ignores all punctuation, not only trailing punctuation, so answers with inner commas can match. Word breakdowns prefer an exact-case match (e.g. „Sie“ vs. „sie“).
- Every `needsReview` item must have a `reviewNote` (validator). `scripts/review-list.js` generates the review table in `docs/CONTENT_REVIEW.md` from the data, and the deploy workflow fails if the table is stale.
- One email convention was corrected during review: closings („Mit freundlichen Grüßen“, „Liebe Grüße“) take no comma, and the name goes on the next line.

## Build Step 9 decisions (acceptance)

- `scripts/browser-check.js` (with `scripts/browser/harness.js`) drives headless Chrome over the DevTools protocol using only Node built-ins (Node 22+ for the global WebSocket). It is a developer tool, not a runtime dependency. It is not run in the Pages workflow, because Chrome's path differs on the CI runner.
- The "Pages URL" and "phone" acceptance items cannot be run locally: there is no git remote yet. They are listed as open in DEPLOY.md.

## Build Step 10 decisions (documentation)

- README covers purpose, learning scope, running locally, adding or editing a day (with the generate-and-check steps), clearing progress, deployment, and limitations (voices, speech recognition, offline).
- DEPLOY.md documents the workflow's checks, the one-time setup, and the public URL format `https://<user>.github.io/<repo>/`. The real URL depends on the repository you create.

