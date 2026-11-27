/*
 * Pure helpers for the practice modes. No DOM access, so they can be
 * tested in Node (scripts/test-practice.js) and used in the browser
 * (exposed as window.AustriaA1Practice).
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.AustriaA1Practice = api;
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const ARTICLE_WORDS = new Set([
    'der', 'die', 'das', 'den', 'dem', 'des',
    'ein', 'eine', 'einen', 'einem', 'einer', 'eines'
  ]);

  // Lower-case, ignore punctuation (trailing and inner, e.g. commas), collapse spaces.
  function basicForm(text) {
    return String(text == null ? '' : text)
      .normalize('NFC')
      .toLocaleLowerCase('de')
      .replace(/[„“”"']/g, '')
      .replace(/[.!?,;:…]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Accepted spelling: ä/ö/ü/ß may be typed as ae/oe/ue/ss.
  function normalizeAnswer(text) {
    return basicForm(text)
      .replace(/ä/g, 'ae')
      .replace(/ö/g, 'oe')
      .replace(/ü/g, 'ue')
      .replace(/ß/g, 'ss');
  }

  // Only used to detect a missing umlaut for feedback; not an accepted spelling.
  function bareForm(text) {
    return basicForm(text)
      .replace(/ä/g, 'a')
      .replace(/ö/g, 'o')
      .replace(/ü/g, 'u')
      .replace(/ß/g, 'ss')
      .replace(/ae/g, 'a')
      .replace(/oe/g, 'o')
      .replace(/ue/g, 'u');
  }

  function tokens(text) {
    return normalizeAnswer(text)
      .replace(/[.!?,;:…]/g, ' ')
      .split(' ')
      .filter(Boolean);
  }

  function targetsFor(item) {
    const list = [item.answer].concat(Array.isArray(item.acceptable) ? item.acceptable : []);
    return list.filter(function (entry) { return typeof entry === 'string' && entry.trim() !== ''; });
  }

  function isAccepted(input, item) {
    const given = normalizeAnswer(input);
    if (!given) return false;
    return targetsFor(item).some(function (target) { return normalizeAnswer(target) === given; });
  }

  function originalTokens(text) {
    return String(text).replace(/[.!?,;:…„“”"]/g, ' ').split(/\s+/).filter(Boolean);
  }

  /*
   * Returns { correct, kind, message, expected }.
   * kind: 'correct' | 'empty' | 'article' | 'umlaut' | 'ending' | 'wrong'
   */
  function checkTyped(input, item) {
    const expected = item.answer;
    if (!basicForm(input)) {
      return { correct: false, kind: 'empty', message: 'Type an answer first.', expected: expected };
    }
    if (isAccepted(input, item)) {
      return { correct: true, kind: 'correct', message: 'Correct!', expected: expected };
    }

    const targets = targetsFor(item);
    const givenTokens = tokens(input);
    const givenOriginal = originalTokens(input);

    for (const target of targets) {
      const targetTokens = tokens(target);
      const targetOriginal = originalTokens(target);
      if (targetTokens.length !== givenTokens.length) continue;
      const diffs = [];
      targetTokens.forEach(function (token, index) {
        if (token !== givenTokens[index]) diffs.push(index);
      });
      if (diffs.length !== 1) continue;
      const index = diffs[0];
      const want = targetTokens[index];
      const got = givenTokens[index];
      const wantShown = targetOriginal[index] || want;
      const gotShown = givenOriginal[index] || got;
      if (ARTICLE_WORDS.has(want) && ARTICLE_WORDS.has(got)) {
        return {
          correct: false,
          kind: 'article',
          message: 'Check the article: you wrote “' + gotShown + '”, but this noun needs “' + wantShown + '”.',
          expected: target
        };
      }
    }

    const givenBare = bareForm(input);
    for (const target of targets) {
      if (bareForm(target) === givenBare) {
        return {
          correct: false,
          kind: 'umlaut',
          message: 'Almost: an umlaut or ß is missing. Use ä/ö/ü/ß, or type ae/oe/ue/ss. Expected: “' + target + '”.',
          expected: target
        };
      }
    }

    for (const target of targets) {
      const targetTokens = tokens(target);
      const targetOriginal = originalTokens(target);
      if (targetTokens.length !== givenTokens.length) continue;
      const diffs = [];
      targetTokens.forEach(function (token, index) {
        if (token !== givenTokens[index]) diffs.push(index);
      });
      if (diffs.length !== 1) continue;
      const want = targetTokens[diffs[0]];
      const got = givenTokens[diffs[0]];
      if (ARTICLE_WORDS.has(want) || ARTICLE_WORDS.has(got)) continue;
      let shared = 0;
      while (shared < want.length && shared < got.length && want[shared] === got[shared]) shared += 1;
      if (shared >= 3 && want.length - shared <= 3 && got.length - shared <= 3) {
        return {
          correct: false,
          kind: 'ending',
          message: 'Check the ending: you wrote “' + (givenOriginal[diffs[0]] || got) + '”, but the expected form is “' + (targetOriginal[diffs[0]] || want) + '”.',
          expected: target
        };
      }
    }

    return {
      correct: false,
      kind: 'wrong',
      message: 'Not quite. Expected answer: “' + expected + '”.',
      expected: expected
    };
  }

  function sentenceMatches(builtWords, item) {
    return normalizeAnswer(builtWords.join(' ')) === normalizeAnswer(item.answer);
  }

  // Deterministic scramble that is never identical to the original order (when possible).
  function scramble(words, seed) {
    const list = words.slice();
    if (list.length < 2) return list;
    let state = (seed * 9301 + 49297) % 233280 || 1;
    for (let i = list.length - 1; i > 0; i -= 1) {
      state = (state * 9301 + 49297) % 233280;
      const j = state % (i + 1);
      const tmp = list[i];
      list[i] = list[j];
      list[j] = tmp;
    }
    if (list.every(function (word, index) { return word === words[index]; })) {
      list.push(list.shift());
    }
    return list;
  }

  /*
   * Compare a recognised transcript to the target sentence.
   * Returns the target words that were not heard (case, punctuation and
   * umlaut spelling insensitive). This is feedback, not a score.
   */
  function compareSpeech(transcript, target) {
    const heard = new Set(tokens(transcript));
    const targetWords = originalTokens(target);
    const missing = targetWords.filter(function (word) {
      return !heard.has(normalizeAnswer(word));
    });
    return { missing: missing, targetWords: targetWords };
  }

  /*
   * Build 1–2 warm-up questions from the previous day's vocabulary,
   * covering 3–5 items where the data allows.
   */
  function buildWarmup(previousDay) {
    if (!previousDay || !Array.isArray(previousDay.vocabulary)) return [];
    const vocab = previousDay.vocabulary.filter(function (word) {
      return word && typeof word.de === 'string' && typeof word.en === 'string';
    });
    const nouns = vocab.filter(function (word) { return ['der', 'die', 'das'].includes(word.article); });
    const questions = [];

    const articleItems = nouns.slice(0, 3);
    if (articleItems.length) {
      questions.push({
        type: 'article',
        prompt: 'Choose the article for each noun from Day ' + previousDay.day + '.',
        items: articleItems.map(function (word) { return { noun: word.de, article: word.article }; })
      });
    }

    const used = new Set(articleItems.map(function (word) { return word.de; }));
    const meaningCandidates = vocab.filter(function (word) { return !used.has(word.de); });
    const target = meaningCandidates[0];
    if (target) {
      const distractors = vocab.filter(function (word) { return word !== target && word.en !== target.en; }).slice(0, 2);
      if (distractors.length) {
        const options = [target].concat(distractors).map(function (word) { return word.en; });
        const order = scramble(options.map(function (_, index) { return index; }), previousDay.day + 7);
        const shuffled = order.map(function (index) { return options[index]; });
        questions.push({
          type: 'meaning',
          prompt: 'What does “' + (target.article ? target.article + ' ' : '') + target.de + '” mean?',
          options: shuffled,
          answer: shuffled.indexOf(target.en),
          explanation: '“' + (target.article ? target.article + ' ' : '') + target.de + '” means “' + target.en + '”.'
        });
      }
    }
    return questions;
  }

  return {
    normalizeAnswer: normalizeAnswer,
    isAccepted: isAccepted,
    checkTyped: checkTyped,
    sentenceMatches: sentenceMatches,
    scramble: scramble,
    compareSpeech: compareSpeech,
    buildWarmup: buildWarmup
  };
}));
