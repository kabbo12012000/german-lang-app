(function () {
  'use strict';

  const STORAGE_KEY = 'austriaA1.completed';
  const fallbackDays = [
    ['Begrüßung & Vorstellung', 'অভিবাদন ও পরিচয়', 'Greetings and introductions|Formal and informal address'],
    ['Herkunft & Wohnort', 'উৎপত্তি ও বাসস্থান', 'Origin and residence|Country articles|Present-tense verbs'],
    ['Zahlen, Uhrzeit & Termine', 'সংখ্যা, সময় ও সাক্ষাৎ', 'Numbers and clock time|Appointments|Half-hour and quarter-hour expressions'],
    ['Fragen & Antworten', 'প্রশ্ন ও উত্তর', 'Question forms|Verb-second word order|Ability and polite requests'],
    ['Familie & Possessive', 'পরিবার ও অধিকারসূচক শব্দ', 'Family relationships|Possessive words|Negation'],
    ['Tagesablauf: Trennbare Verben, Reflexiv & Perfekt', 'দৈনন্দিন রুটিন: বিভাজ্য ক্রিয়া, আত্মবাচক ক্রিয়া ও অতীত কাল', 'Daily routines|Separable and reflexive verbs|Conversational past tense'],
    ['Week 1 Review & Roleplay', 'সপ্তাহ ১ পুনরালোচনা ও ভূমিকাভিনয়', 'Review of Week 1|Greeting and introduction roleplay'],
    ['Im Supermarkt (Billa, Spar, Hofer)', 'সুপারমার্কেটে (Billa, Spar, Hofer)', 'Groceries and Austrian food words|Accusative objects'],
    ['Mengen, Preise & Bezahlen', 'পরিমাণ, দাম ও অর্থ পরিশোধ', 'Weights and quantities|Prices and payment'],
    ['Bäckerei & Greißler', 'বেকারি ও পাড়ার মুদি দোকান', 'Bakery and neighborhood shop vocabulary|Polite requests'],
    ['Kaffeehaus & Beisl', 'কফিহাউস ও ছোট পানশালা', 'Café and restaurant vocabulary|Ordering and paying'],
    ['Vorlieben & Abneigungen', 'পছন্দ ও অপছন্দ', 'Likes and dislikes|Preferences and polite wishes'],
    ['Kleidung & Einkaufen', 'পোশাক ও কেনাকাটা', 'Clothing, sizes, and colors|Polite commands for trying items on'],
    ['Week 2 Review & Shopping Simulation', 'সপ্তাহ ২ পুনরালোচনা ও কেনাকাটার অনুশীলন', 'Review of Week 2|Shopping simulation'],
    ['In der Stadt & Dativ-Einführung', 'শহরে ও Dativ-এর পরিচিতি', 'City services and places|Dative case and prepositions'],
    ['Nach dem Weg fragen', 'পথ জিজ্ঞাসা করা', 'Directions and route questions|Polite commands'],
    ['Am Bahnhof (ÖBB) & Fahrkarten', 'রেলস্টেশনে (ÖBB) ও টিকিট', 'Railway and ticket vocabulary|Departure information'],
    ['Bim, U-Bahn & Bus', 'ট্রাম, ইউ-বান ও বাস', 'Public transport vocabulary|Getting on, off, and changing'],
    ['Wetter & Jahreszeiten', 'আবহাওয়া ও ঋতু', 'Weather and seasons|Small talk'],
    ['Freizeit & Verabredungen', 'অবসর ও দেখা করার পরিকল্পনা', 'Free-time activities and plans|Intention and necessity'],
    ['Week 3 Review & Travel Simulation', 'সপ্তাহ ৩ পুনরালোচনা ও ভ্রমণ অনুশীলন', 'Review of Week 3|Travel simulation'],
    ['Meine Wohnung & Miete', 'আমার বাসা ও ভাড়া', 'Housing and furnishings|Rent and housing costs'],
    ['Probleme in der Wohnung', 'বাসার সমস্যা', 'Describing household problems|Contacting a landlord'],
    ['Körper & Gesundheit', 'শরীর ও স্বাস্থ্য', 'Body parts and symptoms|Describing pain'],
    ['Beim Arzt & Apotheke', 'ডাক্তার ও ফার্মেসিতে', 'Medical appointments and pharmacy|Expressing necessity'],
    ['Arbeit, Studium & Behörden', 'কাজ, পড়াশোনা ও সরকারি দপ্তর', 'Work, study, and official forms|Academic titles|Professions without articles'],
    ['Telefonieren & E-Mails', 'ফোন করা ও ইমেইল', 'Phone calls|Formal and informal email conventions'],
    ['Gefühle, Entschuldigungen & Höflichkeit', 'অনুভূতি, ক্ষমা চাওয়া ও ভদ্রতা', 'Feelings and apologies|Polite expressions and context'],
    ['Notfälle & Hilfe', 'জরুরি অবস্থা ও সাহায্য', 'Emergency services|Asking for urgent help'],
    ['Grand Finale', 'চূড়ান্ত সমন্বিত অনুশীলন', 'Review of the full roadmap|Mixed survival challenge']
  ];
  const fallbackDayOne = {
    vocabulary: [
      { de: 'Name', article: 'der', plural: 'die Namen', en: 'name', bnNote: 'নাম', austrianNote: null },
      { de: 'Vorname', article: 'der', plural: 'die Vornamen', en: 'first name', bnNote: 'নামের প্রথম অংশ', austrianNote: null },
      { de: 'Familienname', article: 'der', plural: 'die Familiennamen', en: 'family name', bnNote: 'পারিবারিক নাম', austrianNote: null },
      { de: 'Sprache', article: 'die', plural: 'die Sprachen', en: 'language', bnNote: 'ভাষা', austrianNote: null },
      { de: 'Land', article: 'das', plural: 'die Länder', en: 'country', bnNote: 'দেশ', austrianNote: null },
      { de: 'Stadt', article: 'die', plural: 'die Städte', en: 'city', bnNote: 'শহর', austrianNote: null },
      { de: 'Herr', article: 'der', plural: 'die Herren', en: 'Mr.; gentleman', bnNote: 'জনাব; ভদ্রলোক', austrianNote: null },
      { de: 'Frau', article: 'die', plural: 'die Frauen', en: 'Ms.; woman', bnNote: 'মিসেস; নারী', austrianNote: null },
      { de: 'Servus', article: null, plural: null, en: 'hello; goodbye (informal)', bnNote: 'হ্যালো; বিদায় (অনানুষ্ঠানিক)', austrianNote: 'An informal greeting or farewell commonly heard in Austria.', needsReview: true }
    ],
    survivalChunks: [
      { de: 'Grüß Gott!', en: 'Hello! (polite)', bn: 'নমস্কার! (ভদ্রভাবে)' },
      { de: 'Servus!', en: 'Hi! / Bye! (informal)', bn: 'হ্যালো! / বিদায়! (অনানুষ্ঠানিক)' },
      { de: 'Guten Tag!', en: 'Good day!', bn: 'নমস্কার!' }
    ],
    dialogue: [
      {
        speaker: 'A', de: 'Grüß Gott! Wie heißen Sie?', en: 'Hello! What is your name? (formal)',
        bn: 'নমস্কার! আপনার নাম কী?', breakdown: [
          { word: 'Grüß', en: 'greet', grammar: 'greeting expression' },
          { word: 'Gott', article: 'der', en: 'God', grammar: 'masculine noun; used in this greeting' },
          { word: 'Wie', en: 'how; what', grammar: 'question word' },
          { word: 'heißen', en: 'are called', grammar: 'verb, formal form' },
          { word: 'Sie', en: 'you', grammar: 'formal pronoun' }
        ]
      },
      {
        speaker: 'B', de: 'Guten Tag! Ich heiße Anna. Und Sie?', en: 'Good day! My name is Anna. And yours? (formal)',
        bn: 'শুভদিন! আমার নাম আন্না। আর আপনার?', breakdown: [
          { word: 'Guten', en: 'good', grammar: 'adjective, accusative masculine form' },
          { word: 'Tag', article: 'der', en: 'day', grammar: 'masculine noun' },
          { word: 'Ich', en: 'I', grammar: 'personal pronoun' },
          { word: 'heiße', en: 'am called; my name is', grammar: 'verb, ich form' },
          { word: 'Anna', en: 'Anna', grammar: 'first name' },
          { word: 'Und', en: 'and', grammar: 'conjunction' },
          { word: 'Sie', en: 'you', grammar: 'formal pronoun' }
        ]
      },
      {
        speaker: 'A', de: 'Ich heiße Paul. Sagen wir du?', en: 'My name is Paul. Shall we use du (the informal form of address)?',
        bn: 'আমার নাম পল। আমরা কি du বলে সম্বোধন করব?', needsReview: true, breakdown: [
          { word: 'Ich', en: 'I', grammar: 'personal pronoun' },
          { word: 'heiße', en: 'am called; my name is', grammar: 'verb, ich form' },
          { word: 'Paul', en: 'Paul', grammar: 'first name' },
          { word: 'Sagen', en: 'say', grammar: 'verb, here used to suggest a form of address' },
          { word: 'wir', en: 'we', grammar: 'personal pronoun' },
          { word: 'du', en: 'you', grammar: 'informal pronoun' }
        ]
      },
      {
        speaker: 'B', de: 'Ja, gern. Ich heiße Anna. Und du?', en: 'Yes, gladly. My name is Anna. And you? (informal)',
        bn: 'হ্যাঁ, অবশ্যই। আমার নাম আন্না। আর তুমি?', breakdown: [
          { word: 'Ja', en: 'yes', grammar: 'affirmative response' },
          { word: 'gern', en: 'gladly', grammar: 'adverb' },
          { word: 'Ich', en: 'I', grammar: 'personal pronoun' },
          { word: 'heiße', en: 'am called; my name is', grammar: 'verb, ich form' },
          { word: 'Anna', en: 'Anna', grammar: 'first name' },
          { word: 'Und', en: 'and', grammar: 'conjunction' },
          { word: 'du', en: 'you', grammar: 'informal pronoun' }
        ]
      },
      {
        speaker: 'A', de: 'Ich heiße Paul. Servus, Anna!', en: 'My name is Paul. Bye, Anna! (informal)',
        bn: 'আমার নাম পল। বিদায়, আন্না! (অনানুষ্ঠানিক)', breakdown: [
          { word: 'Ich', en: 'I', grammar: 'personal pronoun' },
          { word: 'heiße', en: 'am called; my name is', grammar: 'verb, ich form' },
          { word: 'Paul', en: 'Paul', grammar: 'first name' },
          { word: 'Servus', en: 'hi; bye', grammar: 'informal greeting or farewell' },
          { word: 'Anna', en: 'Anna', grammar: 'first name' }
        ]
      },
      {
        speaker: 'B', de: 'Servus, Paul!', en: 'Bye, Paul! (informal)',
        bn: 'বিদায়, পল! (অনানুষ্ঠানিক)', breakdown: [
          { word: 'Servus', en: 'hi; bye', grammar: 'informal greeting or farewell' },
          { word: 'Paul', en: 'Paul', grammar: 'first name' }
        ]
      }
    ],
    microGrammar: [
      {
        point: '„Grüß Gott!“ – höfliche Begrüßung',
        en: '“Grüß Gott!” is a polite greeting used in Austria.',
        example: 'Grüß Gott, Frau Huber!',
        bnExplanation: 'অস্ট্রিয়ায় এটি ভদ্রভাবে অভিবাদন জানানোর একটি প্রচলিত উপায়।'
      },
      {
        point: 'Sie = formell; du = informell',
        en: 'Use Sie for formal address and du for informal address.',
        example: 'Wie heißen Sie? / Wie heißt du?',
        bnExplanation: 'আনুষ্ঠানিকভাবে Sie, আর পরিচিত বা অনানুষ্ঠানিক কথায় du ব্যবহার হয়।'
      }
    ],
    practice: {
      warmupFromDay: 0,
      mcq: [
        { question: 'You walk into a small shop in Vienna and greet the shopkeeper, whom you do not know. What do you say?', options: ['Grüß Gott!', 'Servus, Paul!', 'Und du?'], answer: 0, explanation: '„Grüß Gott!“ is a polite greeting in Austria. „Servus“ is informal, and „Und du?“ uses the informal du.' },
        { question: 'You want to ask a stranger\'s name politely (formal). Which question fits?', options: ['Wie heißt du?', 'Wie heißen Sie?', 'Und du?'], answer: 1, explanation: 'With Sie (formal) the verb is „heißen“: „Wie heißen Sie?“. „Wie heißt du?“ is informal.' },
        { question: 'Complete the sentence: Ich ___ Anna.', options: ['heißen', 'heißt', 'heiße'], answer: 2, explanation: 'With ich the verb ends in -e: „Ich heiße Anna.“' },
        { question: 'Anna and Paul have agreed to use du. Paul says goodbye informally. What fits?', options: ['Servus, Anna!', 'Grüß Gott, Frau Huber!', 'Wie heißen Sie?'], answer: 0, explanation: '„Servus“ can be an informal goodbye between people who use du.', needsReview: true },
        { question: 'Which German word means “family name”?', options: ['der Vorname', 'die Sprache', 'der Familienname'], answer: 2, explanation: '„der Familienname“ is the family name; „der Vorname“ is the first name.' },
        { question: 'What is the plural of „die Stadt“?', options: ['die Städte', 'die Stadten', 'die Stadts'], answer: 0, explanation: '„die Stadt“ → „die Städte“: the plural adds an umlaut and -e.' }
      ],
      articleMatch: [
        { noun: 'Name', article: 'der' },
        { noun: 'Sprache', article: 'die' },
        { noun: 'Land', article: 'das' },
        { noun: 'Stadt', article: 'die' }
      ],
      sentenceBuilder: [
        { words: ['Ich', 'heiße', 'Anna'], answer: 'Ich heiße Anna.' },
        { words: ['Wie', 'heißen', 'Sie'], answer: 'Wie heißen Sie?' }
      ],
      typedProduction: [
        { prompt: 'Translate: Hello! (the polite Austrian greeting)', promptBn: 'অনুবাদ করুন: নমস্কার! (অস্ট্রিয়ার ভদ্র অভিবাদন)', answer: 'Grüß Gott!', acceptable: ['Grüß Gott'] },
        { prompt: 'Fill in the blank (formal): Wie ___ Sie?', promptBn: 'শূন্যস্থান পূরণ করুন (আনুষ্ঠানিক): Wie ___ Sie?', answer: 'heißen', acceptable: [] },
        { prompt: 'Translate: My name is Anna.', promptBn: 'অনুবাদ করুন: আমার নাম আন্না।', answer: 'Ich heiße Anna.', acceptable: ['Mein Name ist Anna.'] },
        { prompt: 'Write the noun with its article: city', promptBn: 'আর্টিকেলসহ বিশেষ্যটি লিখুন: শহর', answer: 'die Stadt', acceptable: [] }
      ],
      speakingPrompts: ['Grüß Gott! Wie heißen Sie?', 'Ich heiße Anna. Und Sie?']
    }
  };

  const dayView = document.getElementById('day-view');
  const sidebar = document.getElementById('day-sidebar');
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
  let days = fallbackDays.map(function (entry, index) {
    return {
      day: index + 1,
      week: index < 7 ? 1 : index < 14 ? 2 : index < 21 ? 3 : 4,
      title: entry[0],
      titleBn: entry[1],
      grammarFocus: entry[2].split('|'),
      vocabulary: index === 0 ? fallbackDayOne.vocabulary : [],
      survivalChunks: index === 0 ? fallbackDayOne.survivalChunks : [],
      dialogue: index === 0 ? fallbackDayOne.dialogue : [],
      microGrammar: index === 0 ? fallbackDayOne.microGrammar : [],
      practice: index === 0 ? fallbackDayOne.practice : {
        warmupFromDay: index,
        mcq: [],
        articleMatch: [],
        sentenceBuilder: [],
        typedProduction: [],
        speakingPrompts: []
      },
      review: [7, 14, 21, 30].includes(index + 1)
    };
  });
  let currentDay = 1;
  let completedDays = [];
  let storageNoticeTimer;
  let selectedVoice = null;
  let selectedPlaybackRate = 1;
  const translationVisibility = { en: false, bn: false };
  const voiceFallbackNotice = 'এই ভয়েসটি Deutschland-Deutsch; অস্ট্রিয়ান উচ্চারণ (বিশেষ করে ei/ai ও vowel-length-এর পার্থক্য) আলাদা হতে পারে।';
  let dialogueSequenceToken = 0;
  let dialoguePauseTimer = null;
  let dialogueSequenceActive = false;
  let activeBreakdown = null;

  function showStorageNotice() {
    storageNotice.hidden = false;
    window.clearTimeout(storageNoticeTimer);
    storageNoticeTimer = window.setTimeout(function () {
      storageNotice.hidden = true;
    }, 4500);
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
    sidebar.innerHTML = '<h2>30-day roadmap</h2>';
    for (let weekNumber = 1; weekNumber <= 4; weekNumber += 1) {
      const week = document.createElement('section');
      week.className = 'week-group';
      const heading = document.createElement('h3');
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
        title.textContent = day.title;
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
      sidebar.append(week);
    }
  }

  function updateProgress() {
    const count = completedDays.length;
    progressLabel.textContent = count + ' of 30 days completed';
    progressTrack.setAttribute('aria-valuenow', String(count));
    progressTrack.setAttribute('aria-valuetext', count + ' of 30 days completed');
    progressFill.style.width = (count / 30 * 100) + '%';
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
      card.append(german, english, bengali);

      if (word.article) {
        const plural = document.createElement('p');
        plural.className = 'vocabulary-plural';
        plural.textContent = 'Plural: ' + word.plural;
        card.append(plural);
      }
      if (word.austrianNote) {
        const variant = document.createElement('span');
        variant.className = 'variant-badge';
        variant.textContent = '🇦🇹 Austrian variant';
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

  function makeUtterance(text) {
    if (!selectedVoice || !window.speechSynthesis || !window.SpeechSynthesisUtterance) return null;
    const utterance = new window.SpeechSynthesisUtterance(text);
    utterance.voice = selectedVoice;
    utterance.lang = selectedVoice.lang;
    utterance.rate = selectedPlaybackRate;
    return utterance;
  }

  function updateDialoguePlaybackControls() {
    const playButton = dayView.querySelector('#play-full-dialogue');
    const stopButton = dayView.querySelector('#stop-dialogue');
    if (playButton) playButton.disabled = !selectedVoice;
    if (stopButton) stopButton.disabled = !dialogueSequenceActive;
  }

  function stopPlayback() {
    dialogueSequenceToken += 1;
    if (dialoguePauseTimer !== null) {
      window.clearTimeout(dialoguePauseTimer);
      dialoguePauseTimer = null;
    }
    dialogueSequenceActive = false;
    if (window.speechSynthesis && typeof window.speechSynthesis.cancel === 'function') {
      window.speechSynthesis.cancel();
    }
    updateDialoguePlaybackControls();
  }

  function speakText(text) {
    stopPlayback();
    const utterance = makeUtterance(text);
    if (utterance) window.speechSynthesis.speak(utterance);
  }

  function playFullDialogue() {
    const lines = days[currentDay - 1].dialogue;
    if (!selectedVoice || !lines.length) return;
    stopPlayback();
    const sequenceToken = dialogueSequenceToken;
    dialogueSequenceActive = true;
    updateDialoguePlaybackControls();

    function playLine(index) {
      if (sequenceToken !== dialogueSequenceToken || !dialogueSequenceActive) return;
      if (index >= lines.length) {
        dialogueSequenceActive = false;
        dialogueSequenceToken += 1;
        updateDialoguePlaybackControls();
        return;
      }
      const utterance = makeUtterance(lines[index].de);
      if (!utterance) {
        stopPlayback();
        return;
      }
      utterance.onend = function () {
        if (sequenceToken !== dialogueSequenceToken || !dialogueSequenceActive) return;
        if (index + 1 === lines.length) {
          dialogueSequenceActive = false;
          dialogueSequenceToken += 1;
          updateDialoguePlaybackControls();
          return;
        }
        dialoguePauseTimer = window.setTimeout(function () {
          dialoguePauseTimer = null;
          playLine(index + 1);
        }, 350);
      };
      utterance.onerror = function () {
        if (sequenceToken === dialogueSequenceToken) stopPlayback();
      };
      window.speechSynthesis.speak(utterance);
    }

    playLine(0);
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

    const voiceNotice = document.createElement('p');
    voiceNotice.className = 'audio-note voice-fallback-notice';
    voiceNotice.setAttribute('role', 'status');
    voiceNotice.setAttribute('aria-live', 'polite');
    voiceNotice.textContent = voiceFallbackNotice;
    voiceNotice.hidden = true;
    section.append(voiceNotice);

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

    const speedControls = document.createElement('div');
    speedControls.className = 'speed-controls';
    speedControls.setAttribute('role', 'group');
    speedControls.setAttribute('aria-label', 'Playback speed');
    const speedLabel = document.createElement('span');
    speedLabel.textContent = 'Speed:';
    speedControls.append(speedLabel);
    [
      { rate: 1, label: '1.0x' },
      { rate: 0.75, label: '0.75x' }
    ].forEach(function (speed) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'button toggle-button';
      button.textContent = speed.label;
      button.setAttribute('aria-label', 'Playback speed ' + speed.label);
      button.setAttribute('aria-pressed', String(selectedPlaybackRate === speed.rate));
      button.addEventListener('click', function () {
        selectedPlaybackRate = speed.rate;
        speedControls.querySelectorAll('button').forEach(function (control) {
          control.setAttribute('aria-pressed', String(Number(control.textContent.replace('x', '')) === selectedPlaybackRate));
        });
      });
      speedControls.append(button);
    });
    toolbar.append(translationControls, speedControls);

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
      const tokens = line.de.match(/[A-Za-zÄÖÜäöüß]+|[^A-Za-zÄÖÜäöüß]+/g) || [];
      tokens.forEach(function (token) {
        if (/^[A-Za-zÄÖÜäöüß]+$/.test(token)) {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'word-button';
          button.textContent = token;
          button.setAttribute('aria-label', 'Break down ' + token);
          const breakdown = breakdowns.find(function (entry) {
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

      const speakerButton = document.createElement('button');
      speakerButton.type = 'button';
      speakerButton.className = 'speaker-button';
      speakerButton.setAttribute('aria-label', 'Play line ' + (index + 1) + ', Speaker ' + line.speaker);
      speakerButton.textContent = '🔊 Play line ' + (index + 1);
      speakerButton.addEventListener('click', function () { speakText(line.de); });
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
      item.append(german, speakerButton, english, bengali, panel);
      list.append(item);
    });
    section.append(list);
    updateDialoguePlaybackControls();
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
      const strong = document.createElement('strong');
      strong.textContent = chunk.de;
      german.append(strong);
      const english = document.createElement('p');
      english.textContent = chunk.en;
      const bengali = document.createElement('p');
      bengali.lang = 'bn';
      bengali.textContent = chunk.bn;
      const speaker = document.createElement('button');
      speaker.className = 'speaker-button';
      speaker.type = 'button';
      speaker.setAttribute('aria-label', 'Play German audio: ' + chunk.de);
      speaker.textContent = '🔊 Play';
      speaker.hidden = !selectedVoice;
      speaker.addEventListener('click', function () {
        speakText(chunk.de);
      });
      const audioNote = document.createElement('p');
      audioNote.className = 'audio-note';
      audioNote.textContent = 'Speaker playback is unavailable: no German voice is installed.';
      audioNote.hidden = Boolean(selectedVoice);
      card.append(german, english, bengali, speaker, audioNote);
      item.append(card);
      list.append(item);
    });
    section.append(list);
    return section;
  }

  function updateChunkAudioAvailability() {
    const voice = selectedVoice;
    dayView.querySelectorAll('.chunk-card .speaker-button').forEach(function (button) {
      button.hidden = !voice;
      const note = button.parentElement.querySelector('.audio-note');
      if (note) note.hidden = Boolean(voice);
    });
  }

  function updateDialogueAudioAvailability() {
    dayView.querySelectorAll('.dialogue-line .speaker-button').forEach(function (button) {
      button.hidden = !selectedVoice;
    });
    dayView.querySelectorAll('.voice-fallback-notice').forEach(function (notice) {
      notice.hidden = !selectedVoice || /^de-AT$/i.test(selectedVoice.lang);
    });
    updateDialoguePlaybackControls();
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
        recognitionLang = 'de-DE';
        activeRecognition = null;
        button.disabled = false;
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
    completeButton.addEventListener('click', function () {
      if (completedDays.includes(day.day)) {
        completedDays = completedDays.filter(function (number) { return number !== day.day; });
      } else {
        completedDays = completedDays.concat(day.day).sort(function (a, b) { return a - b; });
      }
      saveProgress();
      renderSidebar();
      updateProgress();
      renderDay();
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
    dayView.append(focusSection, renderVocabulary(day), renderSurvivalChunks(day), renderDialogue(day), renderMicroGrammar(day), renderPractice(day));
    dayView.append(actions);
    updateChunkAudioAvailability();
    updateDialogueAudioAvailability();
    updateTranslationVisibility();

    sidebar.querySelectorAll('.day-link').forEach(function (button) {
      const isCurrent = Number(button.dataset.day) === currentDay;
      if (isCurrent) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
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
    stopPlayback();
    currentDay = Math.max(1, Math.min(30, dayNumber));
    renderDay();
    setHash(currentDay, false);
    if (isMobile()) closeMenu(false);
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
    trapReferenceFocus(event);
    if (event.key === 'Escape' && activeBreakdown) {
      event.preventDefault();
      activeBreakdown.close(true);
      return;
    }
    if (event.key === 'Escape' && sidebar.classList.contains('is-open')) closeMenu(true);
  });
  window.addEventListener('hashchange', function () {
    currentDay = getDayFromHash();
    if (window.location.hash !== '#day-' + currentDay) setHash(currentDay, true);
    renderDay();
  });

  function refreshVoice() {
    if (!window.speechSynthesis || typeof window.speechSynthesis.getVoices !== 'function') {
      selectedVoice = null;
      updateChunkAudioAvailability();
      updateDialogueAudioAvailability();
      return;
    }
    const voices = window.speechSynthesis.getVoices();
    selectedVoice = voices.find(function (voice) { return /^de-AT$/i.test(voice.lang); })
      || voices.find(function (voice) { return /^de-DE$/i.test(voice.lang); })
      || voices.find(function (voice) { return /^de-CH$/i.test(voice.lang); })
      || null;
    updateChunkAudioAvailability();
    updateDialogueAudioAvailability();
  }

  completedDays = readProgress();
  renderSidebar();
  updateProgress();
  currentDay = getDayFromHash();
  if (window.location.hash !== '#day-' + currentDay) setHash(currentDay, true);
  renderDay();
  refreshVoice();
  if (window.speechSynthesis && typeof window.speechSynthesis.addEventListener === 'function') {
    window.speechSynthesis.addEventListener('voiceschanged', refreshVoice);
  } else if (window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = refreshVoice;
  }

  fetch('data/days.json')
    .then(function (response) {
      if (!response.ok) throw new Error('Curriculum data is unavailable.');
      return response.json();
    })
    .then(function (loadedDays) {
      if (!Array.isArray(loadedDays) || loadedDays.length !== 30) return;
      days = loadedDays;
      renderSidebar();
      renderDay();
    })
    .catch(function () {
      // The compact curriculum fallback supports direct file:// use when fetch is restricted.
    });
}());
