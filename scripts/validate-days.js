const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
// Optional argument: another days JSON file to check (used while drafting content).
const customPath = process.argv[2] && !process.argv[2].startsWith('--') ? path.resolve(process.argv[2]) : null;
const daysPath = customPath || path.join(root, 'data', 'days.json');
const decisionsPath = path.join(root, 'docs', 'DECISIONS.md');
const errors = [];
const requiredDayFields = [
  'day',
  'week',
  'title',
  'titleBn',
  'grammarFocus',
  'vocabulary',
  'survivalChunks',
  'dialogue',
  'microGrammar',
  'practice',
  'review'
];
const requiredPracticeFields = [
  'warmupFromDay',
  'mcq',
  'articleMatch',
  'sentenceBuilder',
  'typedProduction',
  'speakingPrompts'
];
const arrayFields = [
  'grammarFocus',
  'vocabulary',
  'survivalChunks',
  'dialogue',
  'microGrammar'
];
const practiceArrayFields = [
  'mcq',
  'articleMatch',
  'sentenceBuilder',
  'typedProduction',
  'speakingPrompts'
];
const reviewDays = new Set([7, 14, 21, 30]);
// Shared with js/app.js: letters incl. umlauts, hyphenated words kept whole (E-Mail, U-Bahn).
const WORD_PATTERN = /[A-Za-zÄÖÜäöüß]+(?:-[A-Za-zÄÖÜäöüß]+)*/g;


let days;
try {
  days = JSON.parse(fs.readFileSync(daysPath, 'utf8'));
} catch (error) {
  console.error(`FAIL: could not parse data/days.json: ${error.message}`);
  process.exit(1);
}
console.log('PASS: data/days.json parses.');

let expectedDays = [];
try {
  const decisions = fs.readFileSync(decisionsPath, 'utf8');
  let currentWeek = null;
  const weekCounts = new Map();

  for (const line of decisions.split(/\r?\n/)) {
    const weekHeading = line.match(/^### Week (\d+):/);
    if (weekHeading) {
      currentWeek = Number(weekHeading[1]);
      weekCounts.set(currentWeek, (weekCounts.get(currentWeek) || 0) + 1);
      continue;
    }

    if (/^#{1,6} /.test(line)) {
      currentWeek = null;
      continue;
    }

    const dayTitle = line.match(/^\s*(\d+)\.\s+(.+?)\s*$/);
    if (currentWeek !== null && dayTitle) {
      expectedDays.push({
        day: Number(dayTitle[1]),
        week: currentWeek,
        title: dayTitle[2]
      });
    }
  }

  if (weekCounts.size !== 4 || [...weekCounts.keys()].some((week, index) => week !== index + 1)) {
    errors.push('docs/DECISIONS.md must list exactly four numbered week sections in order.');
  }
  if ([...weekCounts.values()].some((count) => count !== 1)) {
    errors.push('docs/DECISIONS.md contains duplicate week sections.');
  }
  if (expectedDays.length !== 30) {
    errors.push(`docs/DECISIONS.md must list 30 day titles; found ${expectedDays.length}.`);
  }
} catch (error) {
  errors.push(`could not read docs/DECISIONS.md: ${error.message}`);
}

if (!Array.isArray(days)) {
  errors.push('data/days.json must contain an array.');
} else {
  if (days.length !== 30) {
    errors.push(`expected exactly 30 day objects; found ${days.length}.`);
  }

  for (let index = 0; index < days.length; index += 1) {
    const entry = days[index];
    const expectedDay = index + 1;
    const expected = expectedDays[index];

    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
      errors.push(`entry ${expectedDay} must be an object.`);
      continue;
    }

    for (const field of requiredDayFields) {
      if (!Object.prototype.hasOwnProperty.call(entry, field)) {
        errors.push(`day ${expectedDay} is missing required field "${field}".`);
      }
    }

    if (entry.day !== expectedDay) {
      errors.push(`entry ${expectedDay} must have day number ${expectedDay}; found ${entry.day}.`);
    }

    if (expected) {
      if (entry.week !== expected.week) {
        errors.push(`day ${expectedDay} must be in week ${expected.week}; found ${entry.week}.`);
      }
      if (entry.title !== expected.title) {
        errors.push(`day ${expectedDay} title must match docs/DECISIONS.md ("${expected.title}").`);
      }
    }

    if (typeof entry.title !== 'string' || typeof entry.titleBn !== 'string') {
      errors.push(`day ${expectedDay} must have string title and titleBn fields.`);
    }

    for (const field of arrayFields) {
      if (!Array.isArray(entry[field])) {
        errors.push(`day ${expectedDay} field "${field}" must be an array.`);
      }
    }

    if (Array.isArray(entry.dialogue)) {
      entry.dialogue.forEach((line, lineIndex) => {
        const label = `day ${expectedDay} dialogue line ${lineIndex + 1}`;
        if (!line || typeof line !== 'object' || Array.isArray(line)) {
          errors.push(`${label} must be an object.`);
          return;
        }
        for (const field of ['speaker', 'de', 'en', 'bn']) {
          if (typeof line[field] !== 'string' || line[field].trim() === '') {
            errors.push(`${label} must have a non-empty string "${field}".`);
          }
        }
        if (typeof line.speaker === 'string' && !['A', 'B'].includes(line.speaker)) {
          errors.push(`${label} speaker must be "A" or "B".`);
        }
      });
    }

    if (Array.isArray(entry.microGrammar)) {
      entry.microGrammar.forEach((point, pointIndex) => {
        const label = `day ${expectedDay} microGrammar point ${pointIndex + 1}`;
        if (!point || typeof point !== 'object' || Array.isArray(point)) {
          errors.push(`${label} must be an object.`);
          return;
        }
        for (const field of ['point', 'example', 'bnExplanation']) {
          if (typeof point[field] !== 'string' || point[field].trim() === '') {
            errors.push(`${label} must have a non-empty string "${field}".`);
          }
        }
      });
    }

    if (Array.isArray(entry.vocabulary)) {
      entry.vocabulary.forEach((word, wordIndex) => {
        const label = `day ${expectedDay} vocabulary entry ${wordIndex + 1}`;
        if (!word || typeof word !== 'object' || Array.isArray(word)) {
          errors.push(`${label} must be an object.`);
          return;
        }
        for (const field of ['de', 'en', 'bnNote']) {
          if (!isNonEmptyString(word[field])) errors.push(`${label} must have a non-empty string "${field}".`);
        }
        if (!['der', 'die', 'das', null].includes(word.article)) {
          errors.push(`${label} article must be "der", "die", "das", or null.`);
        } else if (word.article !== null && (typeof word.plural !== 'string' || word.plural.trim() === '')) {
          errors.push(`${label} with an article must have a non-empty plural.`);
        }
      });
    }

    if (Array.isArray(entry.survivalChunks)) {
      entry.survivalChunks.forEach((chunk, chunkIndex) => {
        for (const field of ['de', 'en', 'bn']) {
          if (!chunk || !isNonEmptyString(chunk[field])) {
            errors.push(`day ${expectedDay} survival chunk ${chunkIndex + 1} must have a non-empty string "${field}".`);
          }
        }
      });
    }

    if (typeof entry.review !== 'boolean') {
      errors.push(`day ${expectedDay} field "review" must be a boolean.`);
    } else if (entry.review !== reviewDays.has(expectedDay)) {
      errors.push(`day ${expectedDay} has an incorrect review flag.`);
    }

    if (!entry.practice || typeof entry.practice !== 'object' || Array.isArray(entry.practice)) {
      errors.push(`day ${expectedDay} field "practice" must be an object.`);
      continue;
    }

    for (const field of requiredPracticeFields) {
      if (!Object.prototype.hasOwnProperty.call(entry.practice, field)) {
        errors.push(`day ${expectedDay} practice is missing required field "${field}".`);
      }
    }

    if (typeof entry.practice.warmupFromDay !== 'number') {
      errors.push(`day ${expectedDay} practice.warmupFromDay must be a number.`);
    }

    for (const field of practiceArrayFields) {
      if (!Array.isArray(entry.practice[field])) {
        errors.push(`day ${expectedDay} practice field "${field}" must be an array.`);
      }
    }

    validatePractice(entry.practice, expectedDay);
    validateFilledDay(entry, expectedDay, days.slice(0, index + 1));
  }
}

function validateFilledDay(entry, dayNumber, daysSoFar) {
  if (!Array.isArray(entry.vocabulary) || entry.vocabulary.length === 0) return;
  const label = `day ${dayNumber}`;
  const p = entry.practice || {};
  const ranges = [
    ['vocabulary', entry.vocabulary, 8, 12],
    ['survivalChunks', entry.survivalChunks, 2, 3],
    ['dialogue lines', entry.dialogue, 4, 10],
    ['microGrammar points', entry.microGrammar, 2, 3],
    ['practice.mcq', p.mcq, 6, 10],
    ['practice.articleMatch', p.articleMatch, 4, 8],
    ['practice.sentenceBuilder', p.sentenceBuilder, 2, 4],
    ['practice.typedProduction', p.typedProduction, 4, 8],
    ['practice.speakingPrompts', p.speakingPrompts, 2, 4]
  ];
  for (const [name, list, min, max] of ranges) {
    const count = Array.isArray(list) ? list.length : 0;
    if (count < min || count > max) errors.push(`${label} needs ${min}–${max} ${name}; found ${count}.`);
  }

  // Article Match nouns must be taught (this day or earlier) with the same article.
  const taught = new Map();
  daysSoFar.forEach((day) => (day.vocabulary || []).forEach((word) => {
    if (word && word.article) taught.set(word.de, word.article);
  }));
  (p.articleMatch || []).forEach((item, i) => {
    if (!item) return;
    if (!taught.has(item.noun)) errors.push(`${label} articleMatch ${i + 1} "${item.noun}" is not in the vocabulary of this or an earlier day.`);
    else if (taught.get(item.noun) !== item.article) errors.push(`${label} articleMatch ${i + 1} "${item.noun}" has article "${item.article}" but the vocabulary says "${taught.get(item.noun)}".`);
  });

  // Every dialogue word has a breakdown entry.
  (entry.dialogue || []).forEach((line, i) => {
    if (!line || typeof line.de !== 'string') return;
    const known = new Set((Array.isArray(line.breakdown) ? line.breakdown : []).map((b) => String(b.word).toLocaleLowerCase('de')));
    const missing = (line.de.match(WORD_PATTERN) || []).filter((w) => !known.has(w.toLocaleLowerCase('de')));
    if (missing.length) errors.push(`${label} dialogue line ${i + 1} has no breakdown for: ${[...new Set(missing)].join(', ')}.`);
  });

  // Flagged items must say what to review.
  (function walk(value, where) {
    if (Array.isArray(value)) value.forEach((v, i) => walk(v, `${where}[${i}]`));
    else if (value && typeof value === 'object') {
      if (value.needsReview === true && !isNonEmptyString(value.reviewNote)) errors.push(`${label} ${where} has needsReview but no "reviewNote".`);
      Object.entries(value).forEach(([k, v]) => { if (k !== 'breakdown') walk(v, where ? `${where}.${k}` : k); });
    }
  }(entry, ''));
}

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim() !== '';
}

function validatePractice(practice, dayNumber) {
  const prefix = `day ${dayNumber} practice`;

  if (Array.isArray(practice.mcq)) {
    practice.mcq.forEach((item, index) => {
      const label = `${prefix} mcq ${index + 1}`;
      if (!item || typeof item !== 'object') {
        errors.push(`${label} must be an object.`);
        return;
      }
      if (!isNonEmptyString(item.question)) errors.push(`${label} must have a non-empty "question".`);
      if (!Array.isArray(item.options) || item.options.length < 2 || !item.options.every(isNonEmptyString)) {
        errors.push(`${label} must have an "options" array of at least 2 non-empty strings.`);
      } else if (!Number.isInteger(item.answer) || item.answer < 0 || item.answer >= item.options.length) {
        errors.push(`${label} "answer" must be an integer index within options (0–${item.options.length - 1}).`);
      }
      if (!isNonEmptyString(item.explanation)) errors.push(`${label} must have a non-empty "explanation".`);
    });
  }

  if (Array.isArray(practice.articleMatch)) {
    practice.articleMatch.forEach((item, index) => {
      const label = `${prefix} articleMatch ${index + 1}`;
      if (!item || !isNonEmptyString(item.noun)) errors.push(`${label} must have a non-empty "noun".`);
      if (!item || !['der', 'die', 'das'].includes(item.article)) {
        errors.push(`${label} article must be "der", "die", or "das".`);
      }
    });
  }

  if (Array.isArray(practice.sentenceBuilder)) {
    practice.sentenceBuilder.forEach((item, index) => {
      const label = `${prefix} sentenceBuilder ${index + 1}`;
      if (!item || !Array.isArray(item.words) || item.words.length < 2 || !item.words.every(isNonEmptyString)) {
        errors.push(`${label} must have a "words" array of at least 2 non-empty strings.`);
        return;
      }
      if (!isNonEmptyString(item.answer)) {
        errors.push(`${label} must have a non-empty "answer".`);
        return;
      }
      const strip = (text) => text.replace(/[.!?,;:]/g, ' ').split(/\s+/).filter(Boolean).join(' ');
      if (strip(item.words.join(' ')) !== strip(item.answer)) {
        errors.push(`${label} "words" in order must spell the "answer" (punctuation ignored).`);
      }
    });
  }

  if (Array.isArray(practice.typedProduction)) {
    practice.typedProduction.forEach((item, index) => {
      const label = `${prefix} typedProduction ${index + 1}`;
      if (!item || !isNonEmptyString(item.prompt)) errors.push(`${label} must have a non-empty "prompt".`);
      if (!item || !isNonEmptyString(item.answer)) errors.push(`${label} must have a non-empty "answer".`);
      if (item && item.acceptable !== undefined
        && (!Array.isArray(item.acceptable) || !item.acceptable.every(isNonEmptyString))) {
        errors.push(`${label} "acceptable" must be an array of non-empty strings.`);
      }
    });
  }

  if (Array.isArray(practice.speakingPrompts)) {
    practice.speakingPrompts.forEach((item, index) => {
      if (!isNonEmptyString(item)) errors.push(`${prefix} speakingPrompts ${index + 1} must be a non-empty string.`);
    });
  }

  if (typeof practice.warmupFromDay === 'number') {
    const expectedWarmup = dayNumber - 1;
    if (practice.warmupFromDay !== expectedWarmup) {
      errors.push(`${prefix}.warmupFromDay must be ${expectedWarmup} (the previous day).`);
    }
  }
}

// js/days-data.js is generated from data/days.json and is what the browser loads.
if (!customPath) try {
  const generated = fs.readFileSync(path.join(root, 'js', 'days-data.js'), 'utf8');
  const start = generated.indexOf('window.AustriaA1Days = ');
  const wordlistAt = generated.indexOf('window.AustriaA1Wordlist = ');
  const end = generated.lastIndexOf(';', wordlistAt === -1 ? generated.length : wordlistAt);
  if (start === -1 || end <= start) throw new Error('unexpected file format');
  const embedded = JSON.parse(generated.slice(start + 'window.AustriaA1Days = '.length, end));
  if (JSON.stringify(embedded) !== JSON.stringify(days)) {
    errors.push('js/days-data.js is out of date. Run: node scripts/build-data.js');
  }
} catch (error) {
  errors.push(`js/days-data.js could not be checked (${error.message}). Run: node scripts/build-data.js`);
}

if (errors.length > 0) {
  for (const error of errors) {
    console.error(`FAIL: ${error}`);
  }
  process.exit(1);
}

console.log('PASS: all 30 days match the titles and week groups in docs/DECISIONS.md.');
console.log('PASS: review flags match days 7, 14, 21, and 30.');
console.log('PASS: all required day and practice schema fields are present.');
console.log('PASS: every mcq has options and an in-range answer index; every typed item has an answer.');
console.log('PASS: article-match, sentence-builder, and speaking-prompt items are well formed.');
if (!customPath) console.log('PASS: js/days-data.js matches data/days.json.');
