// Regenerates the browser data from data/days.json (Node, no dependencies).
// Run after every edit to data/days.json:  node scripts/build-data.js
// Writes:
//   js/days-data.js     window.AustriaA1Days and window.AustriaA1Wordlist (works from file://)
//   data/wordlist.json  Austria vs. Germany wordlist, built from vocabulary items that
//                       have a "germanyTerm" (e.g. der Paradeiser → die Tomate)
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const sourcePath = path.join(root, 'data', 'days.json');
const outputPath = path.join(root, 'js', 'days-data.js');
const wordlistPath = path.join(root, 'data', 'wordlist.json');

function buildWordlist(days) {
  const seen = new Set();
  const list = [];
  days.forEach((day) => (day.vocabulary || []).forEach((word) => {
    if (!word || typeof word.germanyTerm !== 'string' || !word.germanyTerm.trim()) return;
    const austria = (word.article ? word.article + ' ' : '') + word.de;
    if (seen.has(austria)) return;
    seen.add(austria);
    list.push({ austria, germany: word.germanyTerm, en: word.en, day: day.day });
  }));
  return list;
}

function render(days) {
  return '// GENERATED FILE: do not edit. Edit data/days.json, then run: node scripts/build-data.js\n'
    + 'window.AustriaA1Days = ' + JSON.stringify(days, null, 2) + ';\n'
    + 'window.AustriaA1Wordlist = ' + JSON.stringify(buildWordlist(days), null, 2) + ';\n';
}

if (require.main === module) {
  const days = JSON.parse(fs.readFileSync(sourcePath, 'utf8'));
  fs.writeFileSync(outputPath, render(days));
  const wordlist = buildWordlist(days);
  fs.writeFileSync(wordlistPath, JSON.stringify(wordlist, null, 2) + '\n');
  console.log(`Wrote js/days-data.js (${days.length} days) and data/wordlist.json (${wordlist.length} entries).`);
}

module.exports = { render, buildWordlist, sourcePath, outputPath };
