# German Content Review Checklist

Day 1's vocabulary, survival chunks, dialogue, and micro-grammar are the content pilot. Complete this checklist during content authoring and have a German-language reviewer verify the finished material before release.

- [ ] Check every German word, article, plural, sentence, and translation.
- [ ] Check each dialogue line and its English and Bengali translations; confirm dialogue words have suitable breakdowns.
- [ ] Confirm Austrian vocabulary and usage notes are accurate and appropriately scoped.
- [ ] Verify the Day 3 *halb* warning and every *Dreiviertel* time example; flag uncertain examples with `needsReview`.
- [ ] Verify Deka, Topfen, country articles, modal sequencing, Perfekt, Dativ, profession articles, and academic-title notes against the requirements.
- [ ] Verify email phrases, *E-Mail* variants, and all emergency numbers and services.
- [ ] Confirm that any uncertain item is marked `needsReview` and documented for reviewer attention.
- [ ] Confirm Bengali text is natural and simple, with English used as the reference meaning.

## Items needing review

- [ ] Day 1 vocabulary, “Servus” (non-noun; Austrian note: “An informal greeting or farewell commonly heard in Austria.”): verify the note's regional scope and greeting/farewell use. It is marked `"needsReview": true` in `data/days.json`.
- [ ] Day 1 dialogue, line 3, “Sagen wir du?”: verify that this is a natural and appropriate informal way to propose switching from *Sie* to *du*. It is marked `"needsReview": true` in `data/days.json`.
- [ ] Day 1 practice, MCQ 4 (“Anna and Paul have agreed to use du. Paul says goodbye informally.” → „Servus, Anna!“): depends on the same *Servus* greeting/farewell usage as the vocabulary item above. It is marked `"needsReview": true` in `data/days.json`.
- [ ] Day 1 dialogue, lines 4–5: both speakers repeat their names. Anna says „Ich heiße Anna“ again in line 4 after line 2, and Paul says „Ich heiße Paul“ again in line 5 after line 3. Decide whether to drop the repeated introductions. Line 4 is marked `"needsReview": true` in `data/days.json`.
- [ ] Day 1 survival chunk „Guten Tag!“: the Bengali was changed from „নমস্কার!“ to „শুভদিন!“ to match the dialogue and to keep it distinct from „Grüß Gott!“. Confirm both Bengali greetings read naturally for a Bangladeshi learner.
