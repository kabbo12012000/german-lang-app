// Regenerates js/days-data.js from data/days.json (Node, no dependencies).
// Run after every edit to data/days.json:  node scripts/build-data.js
// The generated script lets index.html work from file://, where fetch() is blocked.
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const sourcePath = path.join(root, 'data', 'days.json');
const outputPath = path.join(root, 'js', 'days-data.js');

function render(days) {
  return '// GENERATED FILE: do not edit. Edit data/days.json, then run: node scripts/build-data.js\n'
    + 'window.AustriaA1Days = ' + JSON.stringify(days, null, 2) + ';\n';
}

if (require.main === module) {
  const days = JSON.parse(fs.readFileSync(sourcePath, 'utf8'));
  fs.writeFileSync(outputPath, render(days));
  console.log('Wrote js/days-data.js from data/days.json (' + days.length + ' days).');
}

module.exports = { render, sourcePath, outputPath };
