// Node test for the practice helpers (no dependencies): node scripts/test-practice.js
const path = require('node:path');
const practice = require(path.join(__dirname, '..', 'js', 'practice-utils.js'));

let failures = 0;
function check(label, actual, expected) {
  const pass = actual === expected;
  if (!pass) failures += 1;
  console.log(`${pass ? 'PASS' : 'FAIL'}: ${label} → ${JSON.stringify(actual)}${pass ? '' : ` (expected ${JSON.stringify(expected)})`}`);
}

const gruessGott = { answer: 'Grüß Gott!', acceptable: ['Grüß Gott'] };
const city = { answer: 'die Stadt', acceptable: [] };
const name = { answer: 'Ich heiße Anna.', acceptable: ['Mein Name ist Anna.'] };
const heissen = { answer: 'heißen', acceptable: [] };

console.log('Normalisation (case, trim, trailing punctuation, ae/oe/ue/ss):');
check('"Grüß Gott" matches "Grüß Gott!"', practice.isAccepted('Grüß Gott', gruessGott), true);
check('"  grüß gott!!  " matches', practice.isAccepted('  grüß gott!!  ', gruessGott), true);
check('"Grüss Gott" matches (ß typed as ss)', practice.isAccepted('Grüss Gott', gruessGott), true);
check('"gruess gott" matches (ü typed as ue, ß as ss)', practice.isAccepted('gruess gott', gruessGott), true);
check('"gruss gott" is NOT accepted (u is not a valid spelling of ü)', practice.isAccepted('gruss gott', gruessGott), false);
check('"gruss gott" gets missing-umlaut feedback', practice.checkTyped('gruss gott', gruessGott).kind, 'umlaut');
check('"Hallo" does not match "Grüß Gott"', practice.isAccepted('Hallo', gruessGott), false);
check('"Hallo" gets generic feedback with the expected answer', practice.checkTyped('Hallo', gruessGott).kind, 'wrong');
check('"heissen" matches "heißen"', practice.isAccepted('heissen', heissen), true);
check('"ICH HEISSE ANNA" matches', practice.isAccepted('ICH HEISSE ANNA', name), true);
check('acceptable variant "mein name ist anna" matches', practice.isAccepted('mein name ist anna', name), true);
check('inner comma ignored: "Ja gern" matches "Ja, gern."', practice.isAccepted('Ja gern', { answer: 'Ja, gern.' }), true);
check('sentence builder with inner comma matches', practice.sentenceMatches(['Ja', 'gern'], { answer: 'Ja, gern.' }), true);
check('empty input is not accepted', practice.checkTyped('   ', name).kind, 'empty');

console.log('\nTargeted feedback:');
check('"der Stadt" → wrong article', practice.checkTyped('der Stadt', city).kind, 'article');
check('"das Stadt." → wrong article', practice.checkTyped('das Stadt.', city).kind, 'article');
check('"Ich heißt Anna" → wrong ending', practice.checkTyped('Ich heißt Anna', name).kind, 'ending');
check('"Ich heisen Anna" → wrong ending', practice.checkTyped('Ich heisen Anna', name).kind, 'ending');
check('"heisen" → wrong ending', practice.checkTyped('heisen', heissen).kind, 'ending');

console.log('\nSentence builder:');
check('ordered words match', practice.sentenceMatches(['Ich', 'heiße', 'Anna'], name), true);
check('wrong order does not match', practice.sentenceMatches(['Anna', 'heiße', 'Ich'], name), false);
const words = ['Wie', 'heißen', 'Sie'];
const scrambled = practice.scramble(words, 3);
check('scramble keeps the same words', scrambled.slice().sort().join(' '), words.slice().sort().join(' '));
check('scramble changes the order', scrambled.join(' ') !== words.join(' '), true);

console.log('\nSpeaking-check comparison (feedback, not a score):');
check('all words heard', practice.compareSpeech('grüß gott wie heißen sie', 'Grüß Gott! Wie heißen Sie?').missing.join(','), '');
check('missing words listed', practice.compareSpeech('grüß gott wie sie', 'Grüß Gott! Wie heißen Sie?').missing.join(','), 'heißen');

console.log('\nWarm-up from previous day:');
const days = require(path.join(__dirname, '..', 'data', 'days.json'));
const warmup = practice.buildWarmup(days[0]);
check('Day 2 warm-up has 1–2 questions', warmup.length >= 1 && warmup.length <= 2, true);
const covered = warmup.reduce((sum, q) => sum + (q.type === 'article' ? q.items.length : 1), 0);
check('Day 2 warm-up covers 3–5 Day 1 items', covered >= 3 && covered <= 5, true);
check('empty previous day gives no warm-up', practice.buildWarmup({ day: 99, vocabulary: [] }).length, 0);

if (failures) {
  console.error(`\n${failures} check(s) failed.`);
  process.exit(1);
}
console.log('\nAll practice checks passed.');
