// Regenerates the "Items needing review" table in docs/CONTENT_REVIEW.md from
// every `needsReview: true` item in data/days.json (Node, no dependencies).
//   node scripts/review-list.js          rewrite the table
//   node scripts/review-list.js --check  exit 1 if the table is out of date
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const docPath = path.join(root, 'docs', 'CONTENT_REVIEW.md');
const START = '<!-- review-list:start -->';
const END = '<!-- review-list:end -->';

function describe(where, item) {
  const text = item.de || item.question || item.prompt || item.point || item.noun || '';
  return { where, text: String(text) };
}

function collect(days) {
  const rows = [];
  days.forEach((day) => {
    const visit = (list, label) => (list || []).forEach((item, i) => {
      if (item && item.needsReview) rows.push({ day: day.day, ...describe(`${label} ${i + 1}`, item), note: item.reviewNote || '' });
    });
    visit(day.vocabulary, 'Vocabulary');
    visit(day.survivalChunks, 'Survival chunk');
    visit(day.dialogue, 'Dialogue line');
    visit(day.microGrammar, 'Micro-grammar');
    const p = day.practice || {};
    visit(p.mcq, 'MCQ');
    visit(p.sentenceBuilder, 'Sentence builder');
    visit(p.typedProduction, 'Typed production');
  });
  return rows;
}

function cell(text) {
  return String(text).replace(/\|/g, '\\|').replace(/\s+/g, ' ').trim();
}

function render(rows) {
  const lines = [START, '', `Generated from \`data/days.json\` by \`node scripts/review-list.js\`. ${rows.length} open item(s). Fill in the Reviewer and Status columns while reviewing; regenerate after content changes, then remove \`needsReview\` from items that pass.`, ''];
  let currentDay = null;
  rows.forEach((row) => {
    if (row.day !== currentDay) {
      currentDay = row.day;
      lines.push(`### Day ${row.day}`, '', '| Item | German / prompt | What to check | Reviewer | Status |', '|---|---|---|---|---|');
    }
    lines.push(`| ${cell(row.where)} | ${cell(row.text)} | ${cell(row.note)} | | |`);
    const next = rows[rows.indexOf(row) + 1];
    if (!next || next.day !== currentDay) lines.push('');
  });
  if (!rows.length) lines.push('No open items.', '');
  lines.push(END);
  return lines.join('\n');
}

function updatedDoc(doc, table) {
  if (doc.includes(START) && doc.includes(END)) {
    return doc.slice(0, doc.indexOf(START)) + table + doc.slice(doc.indexOf(END) + END.length);
  }
  return doc.trimEnd() + '\n\n## Items needing review\n\n' + table + '\n';
}

if (require.main === module) {
  const days = JSON.parse(fs.readFileSync(path.join(root, 'data', 'days.json'), 'utf8'));
  const rows = collect(days);
  const doc = fs.readFileSync(docPath, 'utf8').replace(/\r\n/g, '\n');
  const next = updatedDoc(doc, render(rows));
  if (process.argv.includes('--check')) {
    if (next !== doc) {
      console.error('FAIL: docs/CONTENT_REVIEW.md review table is out of date. Run: node scripts/review-list.js');
      process.exit(1);
    }
    console.log(`PASS: docs/CONTENT_REVIEW.md lists all ${rows.length} needsReview item(s).`);
  } else {
    fs.writeFileSync(docPath, next);
    console.log(`Wrote ${rows.length} needsReview item(s) to docs/CONTENT_REVIEW.md.`);
  }
}

module.exports = { collect };
