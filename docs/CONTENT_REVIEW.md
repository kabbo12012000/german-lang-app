# German Content Review Checklist

This is a checklist for human review, not a sign-off. The repository includes `scripts/validate-days.js` for data structure and quotas and `scripts/check-content.js` for selected accuracy rules and grammar sequencing; those scripts cannot judge naturalness, regional usage, or translation quality. A German-language reviewer must check the content before release, and a Bengali native speaker should review the Bengali.

The generated list below currently contains 30 open `needsReview` items. The Reviewer and Status fields are blank, so none of those items is recorded as reviewed. Review the general checklist as well as each flagged item.

## How to review

1. Open the app and work through the days, or read `data/days.json` directly.
2. Fill in the **Reviewer** and **Status** columns of the table below.
3. When an item passes, remove `"needsReview": true` and its `reviewNote` from `data/days.json`. When it fails, correct it.
4. Run `node scripts/build-data.js`, then `node scripts/review-list.js` to update the table. Then run `node scripts/validate-days.js` and `node scripts/check-content.js --require-all`.

The generated table is rebuilt from the data flags; rerunning `node scripts/review-list.js` replaces its rows and clears manually entered Reviewer/Status values. Record any sign-off elsewhere before regenerating, or re-enter the table values afterward.

## Checklist (all days)

- [ ] Every German word, article, plural, sentence, and translation.
- [ ] Every dialogue line, its English and Bengali translations, and its word breakdowns.
- [ ] Austrian vocabulary and usage notes, and every Austria vs. Germany pair (Quick Reference wordlist).
- [ ] Day 3 *halb* warning and the *dreiviertel* example.
- [ ] Deka (Day 9), Topfen (Day 10), country articles (Day 2), modal sequencing (Days 4, 12, 20), Perfekt (Day 6), Dativ (Day 15), professions without article and academic titles (Day 26).
- [ ] Email phrases and *die/das E-Mail* (Day 27); emergency numbers and services (Day 29).
- [ ] Factual details in dialogues: transport lines, stops, and the Meldezettel rules.
- [ ] Bengali is natural and simple, with English as the reference meaning.

## Notes for the reviewer (not flagged in the data)

The content authors were less than certain about these points but judged them correct. Please check them too.

- Day 1: "Guten Tag!" is translated as „শুভদিন!“ and "Grüß Gott!" as „নমস্কার!“, and Days 23, 25, 26, and 30 follow Day 1. Confirm both read naturally for a Bangladeshi learner.
- Day 4: the chunk „Ich möchte ein Wasser, bitte.“ has Bengali „এক বোতল/গ্লাস পানি“, while the dialogue line has „একটা পানি“; harmonise if needed.
- Day 7: „Wir können gern du sagen.“ is used to offer *du*; *Wir können uns duzen* is an alternative.
- Day 9: *das Deka* (plural *die Deka*) and the unit plurals *die Kilos*, *die Pfunde*, and *die Euros* are each shown with the form used after numbers (*zwei Kilo*). Day 8: *die Kassa*, plural *die Kassen*.
- Day 15: *der Magistrat* as city administration. *Trafik* is described only as tobacco, newspapers, and magazines.
- Day 17: *das Klimaticket* (official spelling *KlimaTicket*) as an annual public-transport ticket.
- Day 19: the rare plurals *die Frühlinge* and *die Herbste*. Day 20: the Pöstlingberg (Linz) reference.
- Day 25: *E-Card* follows the requirements' spelling; the official spelling is *e-card*, as the vocabulary note says.
- Day 28: *Bim* in a Vienna context.

## Items needing review

<!-- review-list:start -->

Generated from `data/days.json` by `node scripts/review-list.js`. 30 open item(s). Fill in the Reviewer and Status columns while reviewing; regenerate after content changes, then remove `needsReview` from items that pass.

### Day 1

| Item | German / prompt | What to check | Reviewer | Status |
|---|---|---|---|---|
| Vocabulary 9 | Servus | Verify the regional scope of Servus and its use as both greeting and farewell. | | |
| Dialogue line 3 | Ich heiße Paul. Sagen wir du? | Check that „Sagen wir du?“ is a natural informal way to propose switching from Sie to du. | | |
| Dialogue line 4 | Ja, gern. Ich heiße Anna. Und du? | Lines 4–5 repeat both names already given in lines 2–3; decide whether to drop the repeated introductions. | | |
| MCQ 4 | Anna and Paul have agreed to use du. Paul says goodbye informally. What fits? | Depends on the same Servus greeting/farewell usage as the Day 1 vocabulary item. | | |

### Day 3

| Item | German / prompt | What to check | Reviewer | Status |
|---|---|---|---|---|
| Micro-grammar 3 | dreiviertel drei = 2:45 | Convention used: dreiviertel + next hour = 45 minutes past the previous hour (dreiviertel drei = 2:45). No regional claim is made; verify the convention. | | |

### Day 8

| Item | German / prompt | What to check | Reviewer | Status |
|---|---|---|---|---|
| Vocabulary 3 | Karfiol | Check the plural „die Karfiole“ (the word is mostly used in the singular). | | |
| Vocabulary 4 | Sackerl | Check the plural: standard „die Sackerl“; colloquially also „die Sackerln“. | | |

### Day 10

| Item | German / prompt | What to check | Reviewer | Status |
|---|---|---|---|---|
| Vocabulary 3 | Kipferl | Check the plural „die Kipferl“ (colloquially also „Kipferln“). | | |
| Vocabulary 7 | Greißler | Check the German (Germany) equivalent and whether Greißler means the shop, the owner, or both. | | |

### Day 11

| Item | German / prompt | What to check | Reviewer | Status |
|---|---|---|---|---|
| Vocabulary 1 | Melange | Check the description of Melange (similar to cappuccino) and the plural „die Melangen“. | | |
| Vocabulary 2 | Verlängerte | Check the coffee description and the adjective-noun forms (der Verlängerte / ein Verlängerter / die Verlängerten). | | |
| Vocabulary 3 | Braune | Check the description of kleiner/großer Brauner and the adjective-noun forms. | | |
| Vocabulary 6 | Beisl | Check the plural („die Beisln“) and the Germany equivalent („die Kneipe“). | | |
| Micro-grammar 2 | „Zahlen, bitte!“ und „Stimmt so.“ | Check the description of tipping by rounding up in Austria (no amount is stated on purpose). | | |
| MCQ 4 | What is „ein Verlängerter“ in an Austrian café? | Same coffee description as the Day 11 vocabulary item „der Verlängerte“. | | |

### Day 13

| Item | German / prompt | What to check | Reviewer | Status |
|---|---|---|---|---|
| Vocabulary 8 | Leiberl | Check the meaning (T-shirt / top) and the plural „die Leiberl“ (colloquially also „Leiberln“). | | |

### Day 14

| Item | German / prompt | What to check | Reviewer | Status |
|---|---|---|---|---|
| Vocabulary 2 | Sackerl | Check the plural: standard „die Sackerl“; colloquially also „die Sackerln“. | | |
| Vocabulary 7 | Melange | Check the description of Melange (similar to cappuccino) and the plural „die Melangen“. | | |

### Day 16

| Item | German / prompt | What to check | Reviewer | Status |
|---|---|---|---|---|
| Vocabulary 5 | Eck | Confirm the plural of Austrian „das Eck“ (die Ecken or die Ecke). | | |

### Day 18

| Item | German / prompt | What to check | Reviewer | Status |
|---|---|---|---|---|
| Vocabulary 1 | Bim | Confirm the plural „die Bims“ and that „Bim“ is the usual colloquial word in Vienna. | | |
| Dialogue line 4 | Die U2. Steigen Sie am Karlsplatz um. | Check that the U2 stops at both Karlsplatz and Rathaus, so this route advice is accurate. | | |

### Day 21

| Item | German / prompt | What to check | Reviewer | Status |
|---|---|---|---|---|
| Dialogue line 4 | Nehmen Sie die Bim. Die Haltestelle ist gleich vor dem Bahnhof. | Check that a tram stop is directly in front of Graz Hauptbahnhof, and whether „Bim“ is also usual in Graz (it is mainly described as Viennese). | | |
| Dialogue line 6 | Nein, die Bim fährt direkt zum Hauptplatz. | Check that trams from Graz Hauptbahnhof run directly to Hauptplatz without changing. | | |

### Day 23

| Item | German / prompt | What to check | Reviewer | Status |
|---|---|---|---|---|
| Vocabulary 7 | Installateur | Confirm „der Klempner“ as the usual Germany equivalent (regional terms in Germany vary, e.g. Installateur, Flaschner). | | |

### Day 26

| Item | German / prompt | What to check | Reviewer | Status |
|---|---|---|---|---|
| Micro-grammar 3 | Meldezettel: den Wohnsitz anmelden | Confirm the current registration deadline (three days after moving in) and that the accommodation provider signs the Meldezettel. | | |

### Day 28

| Item | German / prompt | What to check | Reviewer | Status |
|---|---|---|---|---|
| Micro-grammar 3 | „Habe die Ehre!“ | Verify the usage description of „Habe die Ehre“ (who uses it, greeting and/or farewell, tone). | | |
| MCQ 6 | „Habe die Ehre!“ is … | Same usage question as the Day 28 micro-grammar note on „Habe die Ehre“. | | |

### Day 29

| Item | German / prompt | What to check | Reviewer | Status |
|---|---|---|---|---|
| Vocabulary 6 | Krankenwagen | Plural: standard „die Krankenwagen“; check whether to also note the southern/Austrian plural „die Krankenwägen“. | | |
| Dialogue line 1 | Rettung Wien, Notruf 144. Wo ist der Notfall? | Check the typical wording when the 144 emergency line answers a call in Vienna. | | |

### Day 30

| Item | German / prompt | What to check | Reviewer | Status |
|---|---|---|---|---|
| Vocabulary 7 | Bim | Confirm the plural „die Bims“ and that „Bim“ is the usual colloquial word in Vienna. | | |

<!-- review-list:end -->
