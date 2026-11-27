// German-content checks for data/days.json (Node, no dependencies).
//   node scripts/check-content.js              check all days with content
//   node scripts/check-content.js --require-all  also fail if any day is still empty
// Covers the Section 5 accuracy rules, grammar sequencing (no modal, Perfekt,
// Dativ, or Sie-imperative before its introduction day), required per-day
// items, and review-day vocabulary reuse. Exit code 1 on any error.
const fs = require('node:fs');
const path = require('node:path');

const NEGATION = /\bnot\b|\bnicht\b|নয়|≠|\bnever\b/i;

// [first allowed day, label, pattern] — patterns run on German strings only.
const SEQUENCE_RULES = [
  [4, 'können', /\b(kann|kannst|können|könnt)\b/i],
  [4, 'möchten', /\b(möchte|möchtest|möchten|möchtet)\b/i],
  [12, 'mögen', /\b(mag|magst|mögen|mögt)\b/i],
  [20, 'wollen', /\b(will|willst|wollen|wollt)\b/i],
  [20, 'müssen', /\b(muss|musst|müssen|müsst)\b/i],
  [6, 'Perfekt', /\b(habe|hast|hat|haben|habt|bin|bist|ist|sind|seid)\b[^.!?]*\bge[a-zäöüß]{2,}(t|en)\b/i],
  [15, 'Dativ (article/pronoun form)', /\b(dem|einem|meinem|deinem|seinem|ihrem|Ihrem|keinem|zum|zur|beim|vom|mir|dir|ihm|Ihnen)\b/],
  [15, 'Dativ (preposition + article)', /\b(mit|bei|von|aus|zu|nach|seit)\s+(der|einer|meiner|deiner|ihrer|Ihrer|den)\b/i],
  [13, 'Sie-imperative', /(^|[.!?]\s+)[A-ZÄÖÜ][a-zäöüß]+en Sie\b[^?]*!/]
];
// Warnings only: masculine accusative forms before Day 8.
const WARN_RULES = [
  [8, 'masculine accusative', /\b(den|einen|keinen|meinen|deinen|seinen|Ihren)\b/]
];

function germanStrings(day) {
  const out = [];
  const push = (where, text) => { if (typeof text === 'string' && text.trim()) out.push({ where, text }); };
  (day.vocabulary || []).forEach((w, i) => { push(`vocabulary ${i + 1}`, (w.article ? w.article + ' ' : '') + w.de); push(`vocabulary ${i + 1} plural`, w.plural); });
  (day.survivalChunks || []).forEach((c, i) => push(`survival chunk ${i + 1}`, c.de));
  (day.dialogue || []).forEach((l, i) => push(`dialogue line ${i + 1}`, l.de));
  (day.microGrammar || []).forEach((m, i) => { push(`microGrammar ${i + 1} example`, m.example); });
  const p = day.practice || {};
  (p.mcq || []).forEach((q, i) => (q.options || []).forEach((o, j) => push(`mcq ${i + 1} option ${j + 1}`, o)));
  (p.sentenceBuilder || []).forEach((s, i) => push(`sentenceBuilder ${i + 1}`, s.answer));
  (p.typedProduction || []).forEach((t, i) => { push(`typed ${i + 1} answer`, t.answer); (t.acceptable || []).forEach((a) => push(`typed ${i + 1} acceptable`, a)); });
  (p.speakingPrompts || []).forEach((s, i) => push(`speaking ${i + 1}`, s));
  return out;
}

function allStrings(day) {
  const out = [];
  (function walk(value, where) {
    if (typeof value === 'string') out.push({ where, text: value });
    else if (Array.isArray(value)) value.forEach((v, i) => walk(v, `${where}[${i}]`));
    else if (value && typeof value === 'object') Object.entries(value).forEach(([k, v]) => walk(v, where ? `${where}.${k}` : k));
  }(day, ''));
  return out;
}

function hasContent(day) {
  return Array.isArray(day.vocabulary) && day.vocabulary.length > 0;
}

function checkContent(days, options = {}) {
  const errors = [];
  const warnings = [];
  const err = (d, msg) => errors.push(`day ${d}: ${msg}`);

  days.forEach((day) => {
    const n = day.day;
    if (!hasContent(day)) {
      if (options.requireAll) err(n, 'has no lesson content yet.');
      return;
    }
    const german = germanStrings(day);
    const every = allStrings(day);
    const germanText = german.map((g) => g.text).join('\n');
    const everyText = every.map((g) => g.text).join('\n');

    // Grammar sequencing.
    for (const [first, label, pattern] of SEQUENCE_RULES) {
      if (n >= first) continue;
      german.filter((g) => pattern.test(g.text)).forEach((g) => err(n, `${label} appears before Day ${first} in ${g.where}: "${g.text}"`));
    }
    for (const [first, label, pattern] of WARN_RULES) {
      if (n >= first) continue;
      german.filter((g) => pattern.test(g.text)).forEach((g) => warnings.push(`day ${n}: ${label} before Day ${first} in ${g.where}: "${g.text}"`));
    }

    // Forbidden facts (any language).
    every.forEach(({ where, text }) => {
      // "Deka = 100 g" is wrong unless the amount is ten (zehn Deka = 100 g is correct).
      for (const match of text.matchAll(/(\S+)?\s*Deka\s*(=|is|equals|ist|means|sind|are)\s*100\s*g/gi)) {
        if (!/^(zehn|10|ten)$/i.test((match[1] || '').replace(/[^\p{L}\d]/gu, ''))) err(n, `Deka given as 100 g in ${where}: "${text}"`);
      }
      if (/Topfen/i.test(text) && /cream cheese|Frischkäse/i.test(text) && !NEGATION.test(text)) err(n, `Topfen paired with cream cheese/Frischkäse in ${where}: "${text}"`);
      if (/halb drei/i.test(text) && /3[:.]30/.test(text) && !NEGATION.test(text)) err(n, `"halb drei" paired with 3:30 in ${where}: "${text}"`);
      if (/\b110\b/.test(text)) err(n, `110 (German police number) appears in ${where}: "${text}"`);
      if (/\b112\b[^0-9]{0,14}(Polizei|police|Feuerwehr|fire)/i.test(text) && !/EU/i.test(text)) err(n, `112 labelled as police/fire in ${where}: "${text}"`);
      if (/\b133\b[^0-9]{0,14}(Rettung|ambulance|Feuerwehr|fire)/i.test(text)) err(n, `133 mislabelled in ${where}: "${text}"`);
      if (/\b144\b[^0-9]{0,14}(Polizei|police|Feuerwehr|fire)/i.test(text)) err(n, `144 mislabelled in ${where}: "${text}"`);
      if (/\b122\b[^0-9]{0,14}(Polizei|police|Rettung|ambulance)/i.test(text)) err(n, `122 mislabelled in ${where}: "${text}"`);
      if (/\b(das|die)\s+(Österreich|Bangladesch)\b/.test(text)) err(n, `country without article given an article in ${where}: "${text}"`);
    });
    german.forEach(({ where, text }) => {
      if (n >= 22 && /\b(bin|bist|ist|sind)\s+(ein|eine)\s+(Student|Studentin|Arzt|Ärztin|Lehrer|Lehrerin|Ingenieur|Ingenieurin)\b/.test(text)) err(n, `profession after sein with an article in ${where}: "${text}"`);
    });

    // Required items per day.
    const need = (cond, msg) => { if (!cond) err(n, `missing required content: ${msg}`); };
    const has = (re, text = everyText) => re.test(text);
    switch (n) {
      case 2:
        need(has(/die Schweiz/) && has(/die USA/), '"die Schweiz" and "die USA" with article');
        need(has(/Österreich/) && has(/Bangladesch/), '"Österreich" and "Bangladesch" without article');
        break;
      case 3:
        need(has(/halb drei/i) && has(/2[:.]30/), '"halb drei" = 2:30');
        need(every.some((g) => /halb/i.test(g.text) && /3[:.]30/.test(g.text) && NEGATION.test(g.text)), 'explicit warning that halb drei is not 3:30');
        break;
      case 4:
        need(has(SEQUENCE_RULES[0][2], germanText) && has(SEQUENCE_RULES[1][2], germanText), 'können and möchten');
        break;
      case 6:
        need(has(SEQUENCE_RULES[5][2], germanText), 'a Perfekt example');
        need((day.microGrammar || []).some((m) => /Präteritum/.test(JSON.stringify(m)) && /Austria|Österreich|অস্ট্রিয়া/.test(JSON.stringify(m))), 'micro-grammar note that Austrian speech prefers Perfekt over Präteritum');
        break;
      case 9:
        need(has(/Deka/) && has(/\b10\s?g\b/), 'Deka = 10 g');
        need(has(/zehn Deka|10 Deka/) && has(/100\s?g/), 'zehn Deka = 100 g');
        break;
      case 10:
        need(has(/Topfen/) && has(/quark/i), 'Topfen = quark');
        break;
      case 12:
        need(has(SEQUENCE_RULES[1][2], germanText) && has(SEQUENCE_RULES[2][2], germanText), 'möchten and mögen');
        break;
      case 13:
      case 16:
        need(has(SEQUENCE_RULES[8][2], germanText), 'a Sie-imperative');
        break;
      case 15:
        ['mit', 'bei', 'von', 'nach', 'aus', 'zu'].forEach((p) => need(new RegExp(`\\b${p}\\b`, 'i').test(germanText), `dative preposition "${p}"`));
        need(/\bdem\b/.test(germanText), 'a dative article form (dem)');
        break;
      case 20:
        need(has(SEQUENCE_RULES[3][2], germanText) && has(SEQUENCE_RULES[4][2], germanText), 'wollen and müssen');
        break;
      case 25:
        need(has(SEQUENCE_RULES[4][2], germanText), 'müssen');
        break;
      case 26:
        ['Mag\\.', '\\bDI\\b', '(BSc|MSc)', 'Dr\\.'].forEach((t) => need(new RegExp(t).test(everyText), `title ${t.replace(/\\\\|\\b|\\/g, '')}`));
        need(has(/hängt vom Abschluss ab|depends on the degree/i), 'note that the title depends on the degree');
        need(has(/Ich bin (Student|Studentin|Ärztin|Arzt)\b/, germanText), 'profession without article (Ich bin Student / Ärztin)');
        break;
      case 27:
        ['Sehr geehrte Damen und Herren', 'Mit freundlichen Grüßen', 'Hallo', 'Liebe Grüße'].forEach((p) => need(everyText.includes(p), `"${p}"`));
        need(has(/die E-Mail/) && has(/das E-Mail/), '"die E-Mail" default and "das E-Mail" Austrian variant');
        break;
      case 29:
        ['112', '133', '144', '122'].forEach((num) => need(new RegExp(`\\b${num}\\b`).test(everyText), `emergency number ${num}`));
        break;
      default:
        break;
    }

    // Review days reuse earlier vocabulary only.
    if (day.review) {
      const earlier = new Set();
      days.filter((d) => d.day < n).forEach((d) => (d.vocabulary || []).forEach((w) => earlier.add(w.de)));
      (day.vocabulary || []).forEach((w, i) => {
        if (!earlier.has(w.de)) err(n, `review-day vocabulary ${i + 1} "${w.de}" is not from an earlier day.`);
      });
    }
  });

  return { errors, warnings };
}

if (require.main === module) {
  const custom = process.argv.slice(2).find((arg) => !arg.startsWith('--'));
  const days = JSON.parse(fs.readFileSync(custom ? path.resolve(custom) : path.join(__dirname, '..', 'data', 'days.json'), 'utf8'));
  const { errors, warnings } = checkContent(days, { requireAll: process.argv.includes('--require-all') });
  warnings.forEach((w) => console.log(`WARN: ${w}`));
  if (errors.length) {
    errors.forEach((e) => console.error(`FAIL: ${e}`));
    process.exit(1);
  }
  const filled = days.filter(hasContent).length;
  console.log(`PASS: content checks (accuracy rules, grammar sequencing, required items, review reuse) on ${filled} day(s) with content.`);
}

module.exports = { checkContent, germanStrings };
