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
      review: [7, 14, 21, 30].includes(index + 1)
    };
  });
  let currentDay = 1;
  let completedDays = [];
  let storageNoticeTimer;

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

  function renderDay() {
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

    const placeholderSection = document.createElement('section');
    placeholderSection.className = 'lesson-section';
    const placeholderHeading = document.createElement('h2');
    placeholderHeading.textContent = 'Lesson';
    const placeholder = document.createElement('p');
    placeholder.className = 'lesson-placeholder';
    placeholder.textContent = 'Lesson content will be added in a later build step. This step includes navigation and progress only.';
    placeholderSection.append(placeholderHeading, placeholder);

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
    dayView.append(focusSection, placeholderSection, actions);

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
    if (event.key === 'Escape' && sidebar.classList.contains('is-open')) closeMenu(true);
  });
  window.addEventListener('hashchange', function () {
    currentDay = getDayFromHash();
    if (window.location.hash !== '#day-' + currentDay) setHash(currentDay, true);
    renderDay();
  });

  completedDays = readProgress();
  renderSidebar();
  updateProgress();
  currentDay = getDayFromHash();
  if (window.location.hash !== '#day-' + currentDay) setHash(currentDay, true);
  renderDay();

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
