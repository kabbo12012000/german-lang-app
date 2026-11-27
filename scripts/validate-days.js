const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const daysPath = path.join(root, 'data', 'days.json');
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
  }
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
try {
  const generated = fs.readFileSync(path.join(root, 'js', 'days-data.js'), 'utf8');
  const start = generated.indexOf('window.AustriaA1Days = ');
  const end = generated.lastIndexOf(';');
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
console.log('PASS: js/days-data.js matches data/days.json.');
