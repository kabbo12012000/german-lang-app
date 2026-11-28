(function () {
  'use strict';

  const STORAGE_KEY = 'austriaA1.completed';
  const SIDEBAR_STORAGE_KEY = 'austriaA1.sidebarCollapsed';
  const dayView = document.getElementById('day-view');
  const sidebar = document.getElementById('day-sidebar');
  const appLayout = document.getElementById('app-layout');
  const menuButton = document.getElementById('menu-button');
  const mobileScrim = document.getElementById('mobile-scrim');
  const progressLabel = document.getElementById('progress-label');
  const progressTrack = document.getElementById('progress-track');
  const progressFill = document.getElementById('progress-fill');
  const storageNotice = document.getElementById('storage-notice');
  const referenceButton = document.getElementById('reference-button');
  const referenceBackdrop = document.getElementById('reference-backdrop');
  const referenceDrawer = document.getElementById('reference-drawer');
  const referenceClose = document.getElementById('reference-close');
  // Curriculum data comes from js/days-data.js, generated from data/days.json by scripts/build-data.js.
  const days = Array.isArray(window.AustriaA1Days) && window.AustriaA1Days.length === 30 ? window.AustriaA1Days : null;
  let currentDay = 1;
  let completedDays = [];
  let sidebarCollapsed = false;
  let storageNoticeTimer;
  // All speech playback goes through js/audio.js.
  const audio = window.AustriaA1Audio;
  const voiceNotice = document.getElementById('voice-notice');
  const voiceNoticeClose = document.getElementById('voice-notice-close');
  const VOICE_NOTICE_KEY = 'austriaA1.voiceNoticeShown';
  let voiceNoticeShownInMemory = false;
  const translationVisibility = { en: false, bn: false };
  let activeBreakdown = null;

  function showStorageNotice() {
    storageNotice.hidden = false;
    window.clearTimeout(storageNoticeTimer);
    storageNoticeTimer = window.setTimeout(function () {
      storageNotice.hidden = true;
    }, 4500);
  }

  function readSidebarCollapsed() {
    try {
      return window.localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'true';
    } catch (error) {
      showStorageNotice();
      return false;
    }
  }

  function saveSidebarCollapsed() {
    try {
      window.localStorage.setItem(SIDEBAR_STORAGE_KEY, String(sidebarCollapsed));
    } catch (error) {
      showStorageNotice();
    }
  }

  function updateSidebarCollapseControl() {
    appLayout.classList.toggle('sidebar-collapsed', sidebarCollapsed);
    const control = document.getElementById('sidebar-collapse-toggle');
    if (!control) return;
    const label = sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar';
    control.setAttribute('aria-label', label);
    control.title = label;
    control.setAttribute('aria-expanded', String(!sidebarCollapsed));
    control.querySelector('.sidebar-collapse-icon').textContent = sidebarCollapsed ? '›' : '‹';
  }

  function readProgress() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === null) return [];
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) throw new TypeError('Saved progress must be an array.');
      return [...new Set(parsed.filter(function (day) {
        return Number.isInteger(day) && day >= 1 && day <= 30;
      }))].sort(function (a, b) { return a - b; });
    } catch (error) {
      showStorageNotice();
      return [];
    }
  }

  function saveProgress() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(completedDays));
    } catch (error) {
      showStorageNotice();
    }
  }

  function getDayFromHash() {
    const match = window.location.hash.match(/^#day-(\d+)$/);
    if (!match) return 1;
    const parsed = Number(match[1]);
    return parsed >= 1 && parsed <= 30 ? parsed : 1;
  }

  function setHash(dayNumber, replace) {
    const hash = '#day-' + dayNumber;
    if (window.location.hash === hash) return;
    if (replace) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search + hash);
    } else {
      window.location.hash = hash;
    }
  }

  function renderSidebar() {
    sidebar.replaceChildren();
    const header = document.createElement('div');
    header.className = 'sidebar-header';
    const sidebarTitle = document.createElement('h2');
    sidebarTitle.textContent = '30-day roadmap';
    const collapseButton = document.createElement('button');
    collapseButton.className = 'sidebar-collapse-toggle';
    collapseButton.id = 'sidebar-collapse-toggle';
    collapseButton.type = 'button';
    collapseButton.setAttribute('aria-controls', 'sidebar-content');
    const collapseIcon = document.createElement('span');
    collapseIcon.className = 'sidebar-collapse-icon';
    collapseIcon.setAttribute('aria-hidden', 'true');
    collapseButton.append(collapseIcon);
    collapseButton.addEventListener('click', function () {
      sidebarCollapsed = !sidebarCollapsed;
      updateSidebarCollapseControl();
      saveSidebarCollapsed();
    });
    header.append(sidebarTitle, collapseButton);

    const content = document.createElement('div');
    content.className = 'sidebar-content';
    content.id = 'sidebar-content';
    for (let weekNumber = 1; weekNumber <= 4; weekNumber += 1) {
      const week = document.createElement('details');
      week.className = 'week-group';
      week.dataset.week = String(weekNumber);
      week.open = days[currentDay - 1].week === weekNumber;
      const heading = document.createElement('summary');
      heading.className = 'week-heading';
      heading.textContent = 'Week ' + weekNumber;
      const list = document.createElement('div');
      list.className = 'day-list';

      days.filter(function (day) { return day.week === weekNumber; }).forEach(function (day) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'day-link';
        button.dataset.day = String(day.day);
        const number = document.createElement('span');
        number.className = 'day-number';
        number.textContent = String(day.day).padStart(2, '0');
        const title = document.createElement('span');
        title.className = 'day-title';
        const titleDe = document.createElement('span');
        titleDe.lang = 'de';
        titleDe.textContent = day.title;
        const titleBn = document.createElement('span');
        titleBn.className = 'day-title-bn';
        titleBn.lang = 'bn';
        titleBn.textContent = day.titleBn;
        title.append(titleDe, titleBn);
        const status = document.createElement('span');
        status.className = 'completion-state';
        status.hidden = !completedDays.includes(day.day);
        status.setAttribute('aria-label', 'Completed');
        const icon = document.createElement('span');
        icon.className = 'check-icon';
        icon.setAttribute('aria-hidden', 'true');
        icon.textContent = '✓';
        const statusText = document.createElement('span');
        statusText.textContent = 'Completed';
        status.append(icon, statusText);
        button.append(number, title, status);
        button.addEventListener('click', function () { selectDay(day.day); });
        list.append(button);
      });

      week.append(heading, list);
      content.append(week);
    }

    const wordsCard = document.createElement('section');
    wordsCard.className = 'words-learnt-card';
    wordsCard.setAttribute('aria-labelledby', 'words-learnt-title');
    const wordsTitle = document.createElement('h3');
    wordsTitle.id = 'words-learnt-title';
    wordsTitle.textContent = 'Words Learnt';
    const wordsCount = document.createElement('p');
    wordsCount.className = 'words-learnt-count';
    wordsCount.id = 'words-learnt-count';
    wordsCount.setAttribute('aria-live', 'polite');
    const wordsTrack = document.createElement('div');
    wordsTrack.className = 'words-progress-track';
    wordsTrack.id = 'words-progress-track';
    wordsTrack.setAttribute('role', 'progressbar');
    wordsTrack.setAttribute('aria-label', 'Words learnt');
    wordsTrack.setAttribute('aria-valuemin', '0');
    const wordsFill = document.createElement('div');
    wordsFill.className = 'words-progress-fill';
    wordsFill.id = 'words-progress-fill';
    wordsTrack.append(wordsFill);
    wordsCard.append(wordsTitle, wordsCount, wordsTrack);
    content.append(wordsCard);
    sidebar.append(header, content);
    updateSidebarCollapseControl();
  }

  function updateProgress() {
    const count = completedDays.length;
    progressLabel.textContent = count + ' of 30 days completed';
    progressTrack.setAttribute('aria-valuenow', String(count));
    progressTrack.setAttribute('aria-valuetext', count + ' of 30 days completed');
    progressFill.style.width = (count / 30 * 100) + '%';
    updateWordsLearnt();
  }

  function updateWordsLearnt() {
    const allWords = new Set();
    const learntWords = new Set();
    days.forEach(function (day) {
      day.vocabulary.forEach(function (word) {
        const key = (word.article || '') + '|' + word.de.normalize('NFC').trim().toLocaleLowerCase();
        allWords.add(key);
        if (completedDays.includes(day.day)) learntWords.add(key);
      });
    });

    const count = Array.from(learntWords).filter(function (word) { return allWords.has(word); }).length;
    const total = allWords.size;
    const label = count + ' of ' + total + ' words learnt';
    const countText = document.getElementById('words-learnt-count');
    const track = document.getElementById('words-progress-track');
    const fill = document.getElementById('words-progress-fill');
    if (!countText || !track || !fill) return;
    countText.textContent = label;
    track.setAttribute('aria-valuemax', String(total));
    track.setAttribute('aria-valuenow', String(count));
    track.setAttribute('aria-valuetext', label);
    fill.style.width = (total ? count / total * 100 : 0) + '%';
  }

  function createEmptyMessage() {
    const message = document.createElement('p');
    message.className = 'section-empty';
    message.textContent = 'No content yet for this day.';
    return message;
  }

  function renderVocabulary(day) {
    const section = document.createElement('section');
    section.className = 'lesson-section';
    const heading = document.createElement('h2');
    heading.textContent = 'Vocabulary';
    section.append(heading);

    if (!Array.isArray(day.vocabulary) || day.vocabulary.length === 0) {
      section.append(createEmptyMessage());
      return section;
    }

    const list = document.createElement('ul');
    list.className = 'vocabulary-grid';
    day.vocabulary.forEach(function (word) {
      const card = document.createElement('li');
      card.className = 'vocabulary-card';
      if (word.article === 'der') card.classList.add('gender-der-border');
      if (word.article === 'die') card.classList.add('gender-die-border');
      if (word.article === 'das') card.classList.add('gender-das-border');

      const german = document.createElement('h3');
      german.lang = 'de';
      if (word.article) {
        const article = document.createElement('span');
        article.className = 'gender-chip gender-' + word.article;
        article.textContent = word.article;
        german.append(article);
      }
      german.append(document.createTextNode(word.de));

      const english = document.createElement('p');
      english.textContent = word.en;
      const bengali = document.createElement('p');
      bengali.lang = 'bn';
      bengali.textContent = word.bnNote;
      const spoken = (word.article ? word.article + ' ' : '') + word.de;
      card.append(german, english, bengali, makeSpeakerButton(spoken, 'Play ' + spoken));

      if (word.article) {
        const plural = document.createElement('p');
        plural.className = 'vocabulary-plural';
        plural.textContent = 'Plural: ' + word.plural;
        card.append(plural);
      }
      if (word.austrianNote) {
        const variant = document.createElement('span');
        variant.className = 'variant-badge';
        variant.textContent = '🇦🇹 In Österreich';
        const note = document.createElement('p');
        note.textContent = word.austrianNote;
        card.append(variant, note);
      }
      if (word.needsReview) {
        const review = document.createElement('span');
        review.className = 'review-tag';
        review.textContent = 'Needs review';
        card.append(review);
      }
      list.append(card);
    });
    section.append(list);
    return section;
  }

  function stopPlayback() {
    audio.stop();
    updateAudioControls();
  }

  function speakText(text) {
    audio.speak(text);
    updateAudioControls();
  }

  function playFullDialogue() {
    const lines = days[currentDay - 1].dialogue;
    if (!lines.length) return;
    audio.speakSequence(lines.map(function (line) { return line.de; }), { onDone: updateAudioControls });
    updateAudioControls();
  }

  // One place that syncs every audio control with the audio module's state.
  function updateAudioControls() {
    const available = audio.isAvailable();
    dayView.querySelectorAll('[data-audio]').forEach(function (button) { button.hidden = !available; });
    dayView.querySelectorAll('.audio-unavailable').forEach(function (note) { note.hidden = available; });
    const playButton = dayView.querySelector('#play-full-dialogue');
    const stopButton = dayView.querySelector('#stop-dialogue');
    if (playButton) playButton.disabled = !available;
    if (stopButton) stopButton.disabled = !audio.isSequenceActive();
    dayView.querySelectorAll('[data-rate]').forEach(function (button) {
      button.setAttribute('aria-pressed', String(Number(button.dataset.rate) === audio.getRate()));
    });
  }

  function hasSeenVoiceNotice() {
    try {
      return window.sessionStorage.getItem(VOICE_NOTICE_KEY) === '1' || voiceNoticeShownInMemory;
    } catch (error) {
      return voiceNoticeShownInMemory;
    }
  }

  function rememberVoiceNotice() {
    voiceNoticeShownInMemory = true;
    try { window.sessionStorage.setItem(VOICE_NOTICE_KEY, '1'); } catch (error) { /* memory only */ }
  }

  // Shown once per session, only when the best voice is de-DE or de-CH.
  function maybeShowVoiceNotice() {
    if (!voiceNotice || audio.voiceKind() !== 'non-austrian' || hasSeenVoiceNotice()) return;
    rememberVoiceNotice();
    voiceNotice.hidden = false;
  }

  function makeSpeakerButton(text, label, visibleText) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'speaker-button';
    button.dataset.audio = 'true';
    button.setAttribute('aria-label', label);
    button.textContent = visibleText || '🔊 Play';
    button.hidden = !audio.isAvailable();
    button.addEventListener('click', function () { speakText(text); });
    return button;
  }

  function renderAudioBar() {
    const bar = document.createElement('section');
    bar.className = 'audio-bar';
    bar.setAttribute('aria-label', 'Audio settings');
    const speed = document.createElement('div');
    speed.className = 'speed-controls';
    speed.setAttribute('role', 'group');
    speed.setAttribute('aria-label', 'Playback speed for all audio');
    const label = document.createElement('span');
    label.textContent = 'Audio speed:';
    speed.append(label);
    [{ rate: 1, label: '1.0x' }, { rate: 0.75, label: '0.75x' }].forEach(function (option) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'button toggle-button';
      button.textContent = option.label;
      button.dataset.rate = String(option.rate);
      button.setAttribute('aria-label', 'Playback speed ' + option.label);
      button.setAttribute('aria-pressed', String(audio.getRate() === option.rate));
      button.addEventListener('click', function () {
        audio.setRate(option.rate);
        updateAudioControls();
      });
      speed.append(button);
    });
    const note = document.createElement('p');
    note.className = 'audio-note';
    note.textContent = 'Audio uses the German voices installed on your device, so availability and quality vary by browser.';
    const unavailable = document.createElement('p');
    unavailable.className = 'audio-note audio-unavailable';
    unavailable.textContent = 'No German voice is available in this browser, so the play buttons are hidden.';
    unavailable.hidden = audio.isAvailable();
    bar.append(speed, note, unavailable);
    return bar;
  }

  function updateTranslationVisibility() {
    dayView.querySelectorAll('.line-translation').forEach(function (translation) {
      translation.hidden = !translationVisibility[translation.dataset.translation];
    });
    dayView.querySelectorAll('[data-translation-toggle]').forEach(function (button) {
      const language = button.dataset.translationToggle;
      button.setAttribute('aria-pressed', String(translationVisibility[language]));
    });
  }

  function renderBreakdown(panel, trigger, word, breakdown) {
    if (activeBreakdown) activeBreakdown.close(false);
    panel.replaceChildren();
    const content = document.createElement('div');
    content.className = 'breakdown-content';

    if (!breakdown) {
      const empty = document.createElement('p');
      empty.textContent = 'No breakdown yet';
      content.append(empty);
    } else {
      const label = document.createElement('p');
      label.className = 'breakdown-word';
      label.textContent = (breakdown.article ? breakdown.article + ' ' : '') + word;
      const meaning = document.createElement('p');
      meaning.textContent = 'English: ' + breakdown.en;
      const grammar = document.createElement('p');
      grammar.textContent = 'Grammar: ' + breakdown.grammar;
      content.append(label, meaning, grammar);
    }

    const closeButton = document.createElement('button');
    closeButton.type = 'button';
    closeButton.className = 'button';
    closeButton.textContent = 'Close';
    const closePanel = function (restoreFocus) {
      panel.hidden = true;
      panel.replaceChildren();
      if (activeBreakdown && activeBreakdown.panel === panel) activeBreakdown = null;
      if (restoreFocus) trigger.focus();
    };
    closeButton.addEventListener('click', function () { closePanel(true); });
    panel.append(content, closeButton);
    panel.hidden = false;
    activeBreakdown = { panel: panel, close: closePanel };
    panel.focus();
  }

  function renderDialogue(day) {
    const section = document.createElement('section');
    section.className = 'lesson-section';
    const heading = document.createElement('h2');
    heading.textContent = 'Dialogue';
    section.append(heading);

    if (!Array.isArray(day.dialogue) || day.dialogue.length === 0) {
      section.append(createEmptyMessage());
      return section;
    }

    const toolbar = document.createElement('div');
    toolbar.className = 'dialogue-toolbar';
    const translationControls = document.createElement('div');
    translationControls.className = 'translation-controls';
    translationControls.setAttribute('role', 'group');
    translationControls.setAttribute('aria-label', 'Dialogue translations');
    [
      { key: 'en', label: 'English' },
      { key: 'bn', label: 'বাংলা' }
    ].forEach(function (language) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'button toggle-button';
      button.textContent = language.label;
      button.dataset.translationToggle = language.key;
      button.setAttribute('aria-pressed', String(translationVisibility[language.key]));
      button.addEventListener('click', function () {
        translationVisibility[language.key] = !translationVisibility[language.key];
        updateTranslationVisibility();
      });
      translationControls.append(button);
    });

    toolbar.append(translationControls);

    const actions = document.createElement('div');
    actions.className = 'dialogue-actions';
    const playAll = document.createElement('button');
    playAll.type = 'button';
    playAll.className = 'button button-primary';
    playAll.id = 'play-full-dialogue';
    playAll.textContent = 'Play Full Dialogue';
    playAll.addEventListener('click', playFullDialogue);
    const stop = document.createElement('button');
    stop.type = 'button';
    stop.className = 'button';
    stop.id = 'stop-dialogue';
    stop.textContent = 'Stop';
    stop.disabled = true;
    stop.addEventListener('click', stopPlayback);
    actions.append(playAll, stop);
    section.append(toolbar, actions);

    const list = document.createElement('ol');
    list.className = 'dialogue-list';
    day.dialogue.forEach(function (line, index) {
      const item = document.createElement('li');
      item.className = 'dialogue-line';
      const german = document.createElement('p');
      german.className = 'dialogue-german';
      german.lang = 'de';
      const speakerLabel = document.createElement('span');
      speakerLabel.className = 'speaker-label';
      speakerLabel.textContent = line.speaker + ':';
      german.append(speakerLabel, document.createTextNode(' '));
      const breakdowns = Array.isArray(line.breakdown) ? line.breakdown : [];
      // Same word pattern as scripts/validate-days.js: hyphenated words (E-Mail, U-Bahn) stay whole.
      const tokens = line.de.match(/[A-Za-zÄÖÜäöüß]+(?:-[A-Za-zÄÖÜäöüß]+)*|[^A-Za-zÄÖÜäöüß]+/g) || [];
      tokens.forEach(function (token) {
        if (/^[A-Za-zÄÖÜäöüß]+(?:-[A-Za-zÄÖÜäöüß]+)*$/.test(token)) {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'word-button';
          button.textContent = token;
          button.setAttribute('aria-label', 'Break down ' + token);
          // Exact case first, so "Sie" (you) and "sie" (she/it) in one line keep their own entries.
          const breakdown = breakdowns.find(function (entry) { return entry.word === token; })
            || breakdowns.find(function (entry) {
              return entry.word.toLocaleLowerCase() === token.toLocaleLowerCase();
            });
          button.addEventListener('click', function () {
            renderBreakdown(item.querySelector('.breakdown-panel'), button, token, breakdown);
          });
          german.append(button);
        } else {
          german.append(document.createTextNode(token));
        }
      });

      const speakerButton = makeSpeakerButton(line.de, 'Play line ' + (index + 1) + ', Speaker ' + line.speaker, '🔊 Play line ' + (index + 1));
      const english = document.createElement('p');
      english.className = 'line-translation';
      english.dataset.translation = 'en';
      english.textContent = line.en;
      english.hidden = !translationVisibility.en;
      const bengali = document.createElement('p');
      bengali.className = 'line-translation';
      bengali.lang = 'bn';
      bengali.dataset.translation = 'bn';
      bengali.textContent = line.bn;
      bengali.hidden = !translationVisibility.bn;

      const panel = document.createElement('div');
      panel.className = 'breakdown-panel';
      panel.setAttribute('role', 'region');
      panel.setAttribute('aria-label', 'Word breakdown');
      panel.setAttribute('aria-live', 'polite');
      panel.tabIndex = -1;
      panel.hidden = true;
      item.append(german, speakerButton, english, bengali);
      if (line.needsReview) {
        const review = document.createElement('span');
        review.className = 'review-tag';
        review.textContent = 'Needs review';
        item.append(document.createTextNode(' '), review);
      }
      item.append(panel);
      list.append(item);
    });
    section.append(list);
    updateAudioControls();
    return section;
  }

  function renderMicroGrammar(day) {
    const section = document.createElement('section');
    section.className = 'lesson-section';
    const heading = document.createElement('h2');
    heading.textContent = 'Micro-grammar';
    section.append(heading);
    if (!Array.isArray(day.microGrammar) || day.microGrammar.length === 0) {
      section.append(createEmptyMessage());
      return section;
    }

    const list = document.createElement('ul');
    list.className = 'microgrammar-list';
    day.microGrammar.forEach(function (point) {
      const item = document.createElement('li');
      item.className = 'microgrammar-card';
      const rule = document.createElement('p');
      rule.className = 'microgrammar-rule';
      rule.lang = 'de';
      rule.textContent = point.point;
      const english = document.createElement('p');
      english.className = 'microgrammar-english';
      english.textContent = point.en || '';
      const example = document.createElement('p');
      example.className = 'microgrammar-example';
      example.lang = 'de';
      example.textContent = 'Example: ' + point.example;
      const bengali = document.createElement('p');
      bengali.className = 'microgrammar-bn';
      bengali.lang = 'bn';
      bengali.textContent = point.bnExplanation;
      item.append(rule, english, example, bengali);
      list.append(item);
    });
    section.append(list);
    return section;
  }

  function renderSurvivalChunks(day) {
    const section = document.createElement('section');
    section.className = 'lesson-section';
    const heading = document.createElement('h2');
    heading.textContent = 'Survival Chunks';
    section.append(heading);

    if (!Array.isArray(day.survivalChunks) || day.survivalChunks.length === 0) {
      section.append(createEmptyMessage());
      return section;
    }

    const list = document.createElement('ul');
    list.className = 'chunk-list';
    day.survivalChunks.forEach(function (chunk) {
      const item = document.createElement('li');
      const card = document.createElement('div');
      card.className = 'chunk-card';
      const german = document.createElement('p');
      german.className = 'chunk-german';
      german.lang = 'de';
      const strong = document.createElement('strong');
      strong.textContent = chunk.de;
      german.append(strong);
      const english = document.createElement('p');
      english.textContent = chunk.en;
      const bengali = document.createElement('p');
      bengali.lang = 'bn';
      bengali.textContent = chunk.bn;
      const speaker = makeSpeakerButton(chunk.de, 'Play ' + chunk.de);
      card.append(german, english, bengali, speaker);
      item.append(card);
      list.append(item);
    });
    section.append(list);
    return section;
  }

  /* ---------- Practice modes ---------- */

  const practiceUtils = window.AustriaA1Practice;
  let practiceIdCounter = 0;
  let activeRecognition = null;
  let recognitionLang = 'de-AT';

  function practiceId(prefix) {
    practiceIdCounter += 1;
    return prefix + '-' + practiceIdCounter;
  }

  function makeFeedback() {
    const feedback = document.createElement('p');
    feedback.className = 'practice-feedback';
    feedback.setAttribute('aria-live', 'polite');
    feedback.hidden = true;
    return feedback;
  }

  function setFeedback(feedback, state, text) {
    feedback.hidden = false;
    feedback.dataset.state = state;
    const prefix = state === 'correct' ? '✓ ' : state === 'incorrect' ? '✗ ' : '';
    feedback.textContent = prefix + text;
  }

  function makeActivity(titleText, introText) {
    const activity = document.createElement('section');
    activity.className = 'practice-activity';
    const heading = document.createElement('h3');
    heading.textContent = titleText;
    activity.append(heading);
    if (introText) {
      const intro = document.createElement('p');
      intro.className = 'practice-intro';
      intro.textContent = introText;
      activity.append(intro);
    }
    return activity;
  }

  function makeReviewTag() {
    const tag = document.createElement('span');
    tag.className = 'review-tag';
    tag.textContent = 'Needs review';
    return tag;
  }

  // A single multiple-choice question rendered as a group of buttons.
  function renderChoiceQuestion(question, number) {
    const wrapper = document.createElement('div');
    wrapper.className = 'practice-item';
    const promptId = practiceId('mcq-prompt');
    const prompt = document.createElement('p');
    prompt.className = 'practice-prompt';
    prompt.id = promptId;
    prompt.textContent = (number ? number + '. ' : '') + question.question;
    const options = document.createElement('div');
    options.className = 'choice-options';
    options.setAttribute('role', 'group');
    options.setAttribute('aria-labelledby', promptId);
    const feedback = makeFeedback();

    question.options.forEach(function (optionText, optionIndex) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'button choice-button';
      button.lang = 'de';
      button.textContent = optionText;
      button.addEventListener('click', function () {
        const correct = optionIndex === question.answer;
        options.querySelectorAll('button').forEach(function (control, index) {
          control.disabled = true;
          if (index === question.answer) {
            control.dataset.result = 'correct';
            control.append(' (correct answer)');
          } else if (index === optionIndex) {
            control.dataset.result = 'incorrect';
            control.append(' (your answer)');
          }
        });
        setFeedback(feedback, correct ? 'correct' : 'incorrect',
          (correct ? 'Correct. ' : 'Not quite. ') + (question.explanation || ''));
      });
      options.append(button);
    });

    wrapper.append(prompt);
    if (question.needsReview) wrapper.append(makeReviewTag());
    wrapper.append(options, feedback);
    return wrapper;
  }

  // One noun with der / die / das buttons; feedback on every attempt.
  function renderArticleRow(item) {
    const row = document.createElement('li');
    row.className = 'article-row';
    const nounId = practiceId('article-noun');
    const noun = document.createElement('span');
    noun.className = 'article-noun';
    noun.id = nounId;
    noun.lang = 'de';
    noun.textContent = item.noun;
    const choices = document.createElement('div');
    choices.className = 'article-choices';
    choices.setAttribute('role', 'group');
    choices.setAttribute('aria-labelledby', nounId);
    const feedback = makeFeedback();

    ['der', 'die', 'das'].forEach(function (article) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'button article-button gender-option-' + article;
      button.lang = 'de';
      button.textContent = article;
      button.setAttribute('aria-label', article + ' ' + item.noun);
      button.addEventListener('click', function () {
        if (article === item.article) {
          choices.querySelectorAll('button').forEach(function (control) { control.disabled = true; });
          button.dataset.result = 'correct';
          setFeedback(feedback, 'correct', 'Correct: ' + item.article + ' ' + item.noun + '.');
        } else {
          button.dataset.result = 'incorrect';
          setFeedback(feedback, 'incorrect', 'Not „' + article + ' ' + item.noun + '“. Try again.');
        }
      });
      choices.append(button);
    });
    row.append(noun, choices, feedback);
    return row;
  }

  function renderArticleList(items) {
    const list = document.createElement('ul');
    list.className = 'article-list';
    items.forEach(function (item) { list.append(renderArticleRow(item)); });
    return list;
  }

  function renderWarmup(day) {
    const activity = makeActivity('Quick Warm-up', 'Spaced review of the previous day.');
    const fromDay = day.practice && day.practice.warmupFromDay;
    if (day.day === 1 || !fromDay) {
      const message = document.createElement('p');
      message.className = 'section-empty';
      message.textContent = 'Warm-up starts from Day 2.';
      activity.append(message);
      return activity;
    }
    const questions = practiceUtils.buildWarmup(days[fromDay - 1]);
    if (!questions.length) {
      const message = document.createElement('p');
      message.className = 'section-empty';
      message.textContent = 'No review items yet from Day ' + fromDay + '.';
      activity.append(message);
      return activity;
    }
    questions.forEach(function (question, index) {
      if (question.type === 'article') {
        const wrapper = document.createElement('div');
        wrapper.className = 'practice-item';
        const prompt = document.createElement('p');
        prompt.className = 'practice-prompt';
        prompt.textContent = (index + 1) + '. ' + question.prompt;
        wrapper.append(prompt, renderArticleList(question.items));
        activity.append(wrapper);
      } else {
        activity.append(renderChoiceQuestion({
          question: question.prompt,
          options: question.options,
          answer: question.answer,
          explanation: question.explanation
        }, index + 1));
      }
    });
    return activity;
  }

  function renderMcq(day) {
    const activity = makeActivity('Context Quiz', 'Choose the best answer for each situation.');
    const items = day.practice.mcq;
    if (!items.length) {
      activity.append(createEmptyMessage());
      return activity;
    }
    items.forEach(function (question, index) {
      activity.append(renderChoiceQuestion(question, index + 1));
    });
    return activity;
  }

  function renderArticleMatch(day) {
    const activity = makeActivity('Article Match', 'Choose der, die, or das for each noun.');
    const items = day.practice.articleMatch;
    if (!items.length) {
      activity.append(createEmptyMessage());
      return activity;
    }
    activity.append(renderArticleList(items));
    return activity;
  }

  function renderSentenceItem(item, index, dayNumber) {
    const wrapper = document.createElement('div');
    wrapper.className = 'practice-item sentence-item';
    const prompt = document.createElement('p');
    prompt.className = 'practice-prompt';
    prompt.textContent = (index + 1) + '. Tap the words in the correct order.';
    const built = document.createElement('div');
    built.className = 'sentence-built';
    built.setAttribute('role', 'group');
    built.setAttribute('aria-label', 'Your sentence. Tap a word to remove it.');
    built.lang = 'de';
    const bank = document.createElement('div');
    bank.className = 'sentence-bank';
    bank.setAttribute('role', 'group');
    bank.setAttribute('aria-label', 'Available words');
    bank.lang = 'de';
    const feedback = makeFeedback();
    const scrambled = practiceUtils.scramble(item.words, dayNumber * 31 + index);
    let placed = [];

    function draw() {
      built.replaceChildren();
      bank.replaceChildren();
      if (!placed.length) {
        const placeholder = document.createElement('span');
        placeholder.className = 'sentence-placeholder';
        placeholder.textContent = 'Your sentence appears here.';
        built.append(placeholder);
      }
      placed.forEach(function (slot, position) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'button word-chip word-chip-placed';
        button.textContent = scrambled[slot];
        button.setAttribute('aria-label', 'Remove ' + scrambled[slot]);
        button.addEventListener('click', function () {
          placed.splice(position, 1);
          draw();
          const first = bank.querySelector('button');
          if (first) first.focus();
        });
        built.append(button);
      });
      scrambled.forEach(function (word, slot) {
        if (placed.includes(slot)) return;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'button word-chip';
        button.textContent = word;
        button.setAttribute('aria-label', 'Add ' + word);
        button.addEventListener('click', function () {
          placed.push(slot);
          draw();
          const next = bank.querySelector('button') || check;
          next.focus();
        });
        bank.append(button);
      });
    }

    const actions = document.createElement('div');
    actions.className = 'practice-actions';
    const check = document.createElement('button');
    check.type = 'button';
    check.className = 'button button-primary';
    check.textContent = 'Check';
    check.addEventListener('click', function () {
      if (placed.length < scrambled.length) {
        setFeedback(feedback, 'info', 'Use all the words first.');
        return;
      }
      const words = placed.map(function (slot) { return scrambled[slot]; });
      if (practiceUtils.sentenceMatches(words, item)) {
        setFeedback(feedback, 'correct', 'Correct: „' + item.answer + '“');
      } else {
        setFeedback(feedback, 'incorrect', 'Not quite. Check the word order and try again (Reset starts over).');
      }
    });
    const reset = document.createElement('button');
    reset.type = 'button';
    reset.className = 'button';
    reset.textContent = 'Reset';
    reset.addEventListener('click', function () {
      placed = [];
      feedback.hidden = true;
      draw();
      const first = bank.querySelector('button');
      if (first) first.focus();
    });
    actions.append(check, reset);
    draw();
    wrapper.append(prompt, built, bank, actions, feedback);
    return wrapper;
  }

  function renderSentenceBuilder(day) {
    const activity = makeActivity('Sentence Builder', 'Build the sentence by tapping words in order.');
    const items = day.practice.sentenceBuilder;
    if (!items.length) {
      activity.append(createEmptyMessage());
      return activity;
    }
    items.forEach(function (item, index) { activity.append(renderSentenceItem(item, index, day.day)); });
    return activity;
  }

  function renderTypedProduction(day) {
    const activity = makeActivity('Typed Production', 'Type the German. You can write ae, oe, ue, ss for ä, ö, ü, ß.');
    const items = day.practice.typedProduction;
    if (!items.length) {
      activity.append(createEmptyMessage());
      return activity;
    }
    items.forEach(function (item, index) {
      const form = document.createElement('form');
      form.className = 'practice-item typed-item';
      form.noValidate = true;
      const inputId = practiceId('typed-input');
      const label = document.createElement('label');
      label.className = 'practice-prompt';
      label.htmlFor = inputId;
      label.textContent = (index + 1) + '. ' + item.prompt;
      form.append(label);
      if (item.promptBn) {
        const bengali = document.createElement('p');
        bengali.className = 'practice-prompt-bn';
        bengali.lang = 'bn';
        bengali.textContent = item.promptBn;
        form.append(bengali);
      }
      if (item.needsReview) form.append(makeReviewTag());
      const row = document.createElement('div');
      row.className = 'typed-row';
      const input = document.createElement('input');
      input.type = 'text';
      input.id = inputId;
      input.className = 'typed-input';
      input.lang = 'de';
      input.autocomplete = 'off';
      input.spellcheck = false;
      input.setAttribute('autocapitalize', 'off');
      input.setAttribute('autocorrect', 'off');
      const submit = document.createElement('button');
      submit.type = 'submit';
      submit.className = 'button button-primary';
      submit.textContent = 'Check';
      const feedback = makeFeedback();
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        const result = practiceUtils.checkTyped(input.value, item);
        if (result.kind === 'empty') {
          setFeedback(feedback, 'info', result.message);
        } else if (result.correct) {
          const shown = practiceUtils.normalizeAnswer(input.value) === practiceUtils.normalizeAnswer(item.answer)
            ? '' : ' Model answer: „' + item.answer + '“';
          setFeedback(feedback, 'correct', 'Correct!' + shown);
        } else {
          setFeedback(feedback, 'incorrect', result.message);
        }
      });
      row.append(input, submit);
      form.append(row, feedback);
      activity.append(form);
    });
    return activity;
  }

  function getRecognitionConstructor() {
    return window.SpeechRecognition || window.webkitSpeechRecognition || null;
  }

  function stopRecognition() {
    if (!activeRecognition) return;
    const recognition = activeRecognition;
    activeRecognition = null;
    try { recognition.abort(); } catch (error) { /* already stopped */ }
  }

  function startRecognition(target, button, feedback) {
    const Recognition = getRecognitionConstructor();
    if (!Recognition) return;
    stopRecognition();
    stopPlayback();
    let recognition;
    try {
      recognition = new Recognition();
    } catch (error) {
      setFeedback(feedback, 'info', 'Speech recognition could not start in this browser.');
      return;
    }
    let gotResult = false;
    let handedOff = false;
    recognition.lang = recognitionLang;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.continuous = false;
    activeRecognition = recognition;
    button.disabled = true;
    setFeedback(feedback, 'info', 'Listening… say the sentence now.');

    recognition.onresult = function (event) {
      gotResult = true;
      const result = event.results && event.results[0] && event.results[0][0];
      const transcript = result ? result.transcript : '';
      const comparison = practiceUtils.compareSpeech(transcript, target);
      const heard = 'Heard: „' + (transcript || '…') + '“. Target: „' + target + '“. ';
      if (comparison.missing.length) {
        setFeedback(feedback, 'info', heard + 'Unclear or not recognised: ' + comparison.missing.join(', ') + '.');
      } else {
        setFeedback(feedback, 'info', heard + 'Every target word was recognised.');
      }
    };
    recognition.onerror = function (event) {
      const code = event && event.error;
      if (code === 'language-not-supported' && recognitionLang === 'de-AT') {
        // Retry in de-DE. This recogniser's own "end" event still fires
        // afterwards and must not touch the button or feedback.
        handedOff = true;
        recognitionLang = 'de-DE';
        activeRecognition = null;
        startRecognition(target, button, feedback);
        return;
      }
      gotResult = true;
      if (code === 'not-allowed' || code === 'service-not-allowed') {
        setFeedback(feedback, 'info', 'Microphone access was not allowed. The rest of the lesson still works.');
      } else if (code === 'no-speech') {
        setFeedback(feedback, 'info', 'No speech was detected. Try again.');
      } else if (code === 'aborted') {
        feedback.hidden = true;
      } else {
        setFeedback(feedback, 'info', 'Speech recognition stopped. Try again later.');
      }
    };
    recognition.onend = function () {
      if (handedOff) return;
      if (activeRecognition === recognition) activeRecognition = null;
      button.disabled = false;
      if (!gotResult) setFeedback(feedback, 'info', 'Nothing was recognised. Try again.');
    };
    try {
      recognition.start();
    } catch (error) {
      activeRecognition = null;
      button.disabled = false;
      setFeedback(feedback, 'info', 'Speech recognition could not start in this browser.');
    }
  }

  function renderSpeakingCheck(day) {
    const activity = makeActivity('Speaking Check (optional)');
    activity.classList.add('speaking-check');
    if (!getRecognitionConstructor()) {
      const message = document.createElement('p');
      message.className = 'section-empty speaking-unsupported';
      message.textContent = 'Speaking check is not supported in this browser.';
      activity.append(message);
      return activity;
    }
    const items = day.practice.speakingPrompts;
    if (!items.length) {
      activity.append(createEmptyMessage());
      return activity;
    }
    const intro = document.createElement('p');
    intro.className = 'practice-intro';
    intro.textContent = 'Say each sentence aloud. This is not a score: it lists words that were unclear or not recognised. Your browser may send the audio to its own speech service.';
    activity.append(intro);
    items.forEach(function (target, index) {
      const wrapper = document.createElement('div');
      wrapper.className = 'practice-item';
      const sentence = document.createElement('p');
      sentence.className = 'practice-prompt';
      sentence.lang = 'de';
      sentence.textContent = (index + 1) + '. ' + target;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'button';
      button.textContent = '🎙 Speak';
      button.setAttribute('aria-label', 'Speak sentence ' + (index + 1) + ': ' + target);
      const feedback = makeFeedback();
      button.addEventListener('click', function () { startRecognition(target, button, feedback); });
      wrapper.append(sentence, button, feedback);
      activity.append(wrapper);
    });
    return activity;
  }

  function renderPractice(day) {
    const section = document.createElement('section');
    section.className = 'lesson-section practice-section';
    const heading = document.createElement('h2');
    heading.textContent = 'Practice';
    section.append(heading);
    if (!day.practice || typeof day.practice !== 'object') {
      section.append(createEmptyMessage());
      return section;
    }
    const practice = day.practice;
    ['mcq', 'articleMatch', 'sentenceBuilder', 'typedProduction', 'speakingPrompts'].forEach(function (key) {
      if (!Array.isArray(practice[key])) practice[key] = [];
    });
    [renderWarmup, renderMcq, renderArticleMatch, renderSentenceBuilder, renderTypedProduction, renderSpeakingCheck]
      .forEach(function (render) {
        try {
          section.append(render(day));
        } catch (error) {
          const message = document.createElement('p');
          message.className = 'section-empty';
          message.textContent = 'This activity could not be shown.';
          section.append(message);
        }
      });
    return section;
  }

  function renderDay() {
    if (activeBreakdown) activeBreakdown.close(false);
    stopPlayback();
    stopRecognition();
    const day = days[currentDay - 1];
    dayView.replaceChildren();

    const eyebrow = document.createElement('p');
    eyebrow.className = 'eyebrow';
    eyebrow.textContent = 'Week ' + day.week + ' · Day ' + day.day;
    const title = document.createElement('h1');
    title.className = 'lesson-title';
    title.textContent = day.title;
    const titleBn = document.createElement('p');
    titleBn.className = 'lesson-title-bn';
    titleBn.lang = 'bn';
    titleBn.textContent = day.titleBn;
    dayView.append(eyebrow, title, titleBn);

    if (day.review) {
      const badge = document.createElement('span');
      badge.className = 'review-badge';
      badge.textContent = 'Review day';
      dayView.append(badge);
    }

    const focusSection = document.createElement('section');
    focusSection.className = 'lesson-section';
    const focusHeading = document.createElement('h2');
    focusHeading.textContent = 'Grammar focus';
    const focusList = document.createElement('ul');
    focusList.className = 'focus-list';
    day.grammarFocus.forEach(function (focus) {
      const item = document.createElement('li');
      item.textContent = focus;
      focusList.append(item);
    });
    focusSection.append(focusHeading, focusList);

    const actions = document.createElement('div');
    actions.className = 'lesson-actions';
    const completed = completedDays.includes(day.day);
    const completeButton = document.createElement('button');
    completeButton.className = 'button button-primary';
    completeButton.type = 'button';
    completeButton.textContent = completed ? 'Unmark as Completed' : 'Mark as Completed';
    completeButton.setAttribute('aria-pressed', String(completed));
    // Update in place: re-rendering the day would wipe practice answers and drop focus.
    completeButton.addEventListener('click', function () {
      const nowCompleted = !completedDays.includes(day.day);
      if (nowCompleted) {
        completedDays = completedDays.concat(day.day).sort(function (a, b) { return a - b; });
      } else {
        completedDays = completedDays.filter(function (number) { return number !== day.day; });
      }
      saveProgress();
      completeButton.textContent = nowCompleted ? 'Unmark as Completed' : 'Mark as Completed';
      completeButton.setAttribute('aria-pressed', String(nowCompleted));
      const status = sidebar.querySelector('.day-link[data-day="' + day.day + '"] .completion-state');
      if (status) status.hidden = !nowCompleted;
      updateProgress();
    });

    const navigation = document.createElement('div');
    navigation.className = 'nav-actions';
    const previous = document.createElement('button');
    previous.className = 'button';
    previous.type = 'button';
    previous.textContent = '← Previous day';
    previous.disabled = day.day === 1;
    previous.addEventListener('click', function () { selectDay(day.day - 1); });
    const next = document.createElement('button');
    next.className = 'button';
    next.type = 'button';
    next.textContent = 'Next day →';
    next.disabled = day.day === 30;
    next.addEventListener('click', function () { selectDay(day.day + 1); });
    navigation.append(previous, next);
    actions.append(completeButton, navigation);
    dayView.append(focusSection, renderAudioBar(), renderVocabulary(day), renderSurvivalChunks(day), renderDialogue(day), renderMicroGrammar(day), renderPractice(day));
    dayView.append(actions);
    updateAudioControls();
    updateTranslationVisibility();
    markCurrentDay();
  }

  function markCurrentDay() {
    const activeWeek = sidebar.querySelector('.week-group[data-week="' + days[currentDay - 1].week + '"]');
    if (activeWeek) activeWeek.open = true;
    sidebar.querySelectorAll('.day-link').forEach(function (button) {
      const isCurrent = Number(button.dataset.day) === currentDay;
      if (isCurrent) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
  }

  // After navigation, move focus to the new lesson title so keyboard and
  // screen-reader users land on the new content instead of a removed button.
  function focusLessonTitle() {
    const title = dayView.querySelector('.lesson-title');
    if (!title) return;
    title.tabIndex = -1;
    title.focus();
  }

  function isMobile() {
    return window.matchMedia('(max-width: 767px)').matches;
  }

  function closeMenu(restoreFocus) {
    sidebar.classList.remove('is-open');
    mobileScrim.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    if (restoreFocus && isMobile()) menuButton.focus();
  }

  function selectDay(dayNumber) {
    currentDay = Math.max(1, Math.min(30, dayNumber));
    renderDay();
    setHash(currentDay, false);
    if (isMobile()) closeMenu(false);
    focusLessonTitle();
  }

  function openReference() {
    referenceBackdrop.hidden = false;
    referenceClose.focus();
  }

  function closeReference(restoreFocus) {
    referenceBackdrop.hidden = true;
    if (restoreFocus) referenceButton.focus();
  }

  function trapReferenceFocus(event) {
    if (referenceBackdrop.hidden) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeReference(true);
      return;
    }
    if (event.key !== 'Tab') return;

    const focusable = Array.from(referenceDrawer.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'))
      .filter(function (element) { return !element.disabled && element.getAttribute('aria-hidden') !== 'true'; });
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  menuButton.addEventListener('click', function () {
    const open = !sidebar.classList.contains('is-open');
    sidebar.classList.toggle('is-open', open);
    mobileScrim.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    if (open) {
      const firstDay = sidebar.querySelector('.day-link');
      if (firstDay) firstDay.focus();
    }
  });
  mobileScrim.addEventListener('click', function () { closeMenu(true); });
  referenceButton.addEventListener('click', openReference);
  referenceClose.addEventListener('click', function () { closeReference(true); });
  document.addEventListener('keydown', function (event) {
    if (!referenceBackdrop.hidden) {
      // While the modal drawer is open, keys belong to it only.
      trapReferenceFocus(event);
      return;
    }
    if (event.key === 'Escape' && activeBreakdown) {
      event.preventDefault();
      activeBreakdown.close(true);
      return;
    }
    if (event.key === 'Escape' && sidebar.classList.contains('is-open')) closeMenu(true);
  });
  window.addEventListener('hashchange', function () {
    if (!days) return;
    const requested = getDayFromHash();
    if (window.location.hash !== '#day-' + requested) setHash(requested, true);
    // selectDay already rendered this day; only render for back/forward or manual hash edits.
    if (requested === currentDay && dayView.querySelector('.lesson-title')) return;
    currentDay = requested;
    renderDay();
  });

  if (!days) {
    const message = document.createElement('p');
    message.className = 'section-empty';
    message.textContent = 'The lesson data could not be loaded. Check that js/days-data.js is present next to index.html.';
    dayView.replaceChildren(message);
    return;
  }

  // Quick Reference wordlist, generated from vocabulary items with a germanyTerm.
  function renderWordlist() {
    const container = document.getElementById('wordlist');
    if (!container) return;
    const entries = Array.isArray(window.AustriaA1Wordlist) ? window.AustriaA1Wordlist : [];
    if (!entries.length) {
      const empty = document.createElement('p');
      empty.textContent = 'No entries yet.';
      container.replaceChildren(empty);
      return;
    }
    const table = document.createElement('table');
    table.className = 'wordlist-table';
    const head = document.createElement('thead');
    head.innerHTML = '<tr><th scope="col">🇦🇹 Austria</th><th scope="col">Germany</th><th scope="col">English</th><th scope="col">Day</th></tr>';
    const body = document.createElement('tbody');
    entries.forEach(function (entry) {
      const row = document.createElement('tr');
      [[entry.austria, 'de'], [entry.germany, 'de'], [entry.en, 'en'], [String(entry.day), null]].forEach(function (cell) {
        const td = document.createElement('td');
        td.textContent = cell[0];
        if (cell[1]) td.lang = cell[1];
        row.append(td);
      });
      body.append(row);
    });
    table.append(head, body);
    container.replaceChildren(table);
  }

  completedDays = readProgress();
  sidebarCollapsed = readSidebarCollapsed();
  currentDay = getDayFromHash();
  renderWordlist();
  renderSidebar();
  updateProgress();
  if (window.location.hash !== '#day-' + currentDay) setHash(currentDay, true);
  renderDay();
  if (voiceNoticeClose) {
    voiceNoticeClose.addEventListener('click', function () { voiceNotice.hidden = true; });
  }
  audio.onVoiceChange(function () {
    updateAudioControls();
    maybeShowVoiceNotice();
  });
  audio.init();
}());
