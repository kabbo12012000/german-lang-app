// Browser acceptance checks (headless Chrome over CDP; Node 22+, no dependencies).
//   node scripts/browser-check.js
// Set CHROME_PATH if Chrome is not at C:/Program Files/Google/Chrome/Application/chrome.exe.
// Covers the Step 9 browser items plus regression checks for Steps 3–7.
const path = require('node:path');
const { start, fakeSynthesis, noRecognition, sleep } = require('./browser/harness');

const root = path.resolve(__dirname, '..');
const deVoice = fakeSynthesis([{ name: 'DE', lang: 'de-DE' }]);

(async () => {
  const h = await start(root);
  const section = (title) => console.log(`\n== ${title}`);

  section('Opens from disk; all 30 days in four weeks; every day renders');
  await h.load(h.fileBase + '#day-1', noRecognition + deVoice);
  const weeks = await h.evaluate(`[...document.querySelectorAll('.week-group')].map(w => w.querySelectorAll('.day-link').length)`);
  h.check('sidebar groups 7/7/7/9 days', JSON.stringify(weeks) === '[7,7,7,9]', weeks);
  const dropdowns = await h.evaluate(`(() => {
    const groups = [...document.querySelectorAll('.week-group')];
    const initial = groups.map(group => group.open);
    const second = groups[1];
    second.querySelector('summary').click();
    const opened = second.open && [...second.querySelectorAll('.day-link')].every(link => link.offsetParent !== null);
    second.querySelector('summary').click();
    return { initial, opened, closed: !second.open };
  })()`);
  h.check('week dropdowns start with the active week open and expand/collapse', JSON.stringify(dropdowns.initial) === '[true,false,false,false]' && dropdowns.opened && dropdowns.closed, dropdowns);
  const perDay = await h.evaluate(`(async () => {
    const out = [];
    for (let d = 1; d <= 30; d += 1) {
      location.hash = '#day-' + d;
      await new Promise(r => setTimeout(r, 60));
      out.push({
        d,
        title: document.querySelector('.lesson-title').textContent,
        vocab: document.querySelectorAll('.vocabulary-card').length,
        chunks: document.querySelectorAll('.chunk-card').length,
        lines: document.querySelectorAll('.dialogue-line').length,
        micro: document.querySelectorAll('.microgrammar-card').length,
        activities: document.querySelectorAll('.practice-activity').length,
        empty: [...document.querySelectorAll('.section-empty')].filter(e => /No content yet|No review items/.test(e.textContent)).length
      });
    }
    return out;
  })()`);
  const incomplete = perDay.filter((d) => !(d.vocab >= 8 && d.chunks >= 2 && d.lines >= 4 && d.micro >= 2 && d.activities === 6));
  h.check('every day shows vocabulary, chunks, dialogue, micro-grammar and six practice activities', incomplete.length === 0, incomplete.length ? incomplete : undefined);
  const placeholders = perDay.filter((d) => d.empty > 0);
  h.check('no "No content yet" or "No review items" placeholders on any day', placeholders.length === 0, placeholders.length ? placeholders.map((d) => d.d) : undefined);
  h.noErrors('no console errors from file:// across all 30 days');

  section('Gender colours and article text');
  await h.load(h.base + '#day-8', noRecognition + deVoice);
  const genders = await h.evaluate(`(() => {
    const colours = { der: 'rgb(29, 78, 216)', die: 'rgb(190, 18, 60)', das: 'rgb(21, 128, 61)' };
    const bad = [];
    for (const card of document.querySelectorAll('.vocabulary-card')) {
      const chip = card.querySelector('.gender-chip');
      if (!chip) continue;
      const article = chip.textContent.trim();
      if (!colours[article]) bad.push('unknown article ' + article);
      else if (getComputedStyle(card).borderLeftColor !== colours[article]) bad.push(article + ' card border ' + getComputedStyle(card).borderLeftColor);
      if (!card.querySelector('.vocabulary-plural')) bad.push('no plural shown for ' + card.textContent.slice(0, 30));
    }
    return { nouns: document.querySelectorAll('.vocabulary-card .gender-chip').length, bad };
  })()`);
  h.check('der = blue, die = rose, das = green; article text and plural shown', genders.nouns > 0 && genders.bad.length === 0, genders);

  section('Translation toggles');
  await h.load(h.base + '#day-1', noRecognition + deVoice);
  const toggles = await h.evaluate(`(() => {
    const visible = (k) => [...document.querySelectorAll('.line-translation[data-translation="' + k + '"]')].filter(e => !e.hidden).length;
    const en = document.querySelector('[data-translation-toggle="en"]');
    const bn = document.querySelector('[data-translation-toggle="bn"]');
    const out = { start: [visible('en'), visible('bn'), en.getAttribute('aria-pressed'), bn.getAttribute('aria-pressed')] };
    en.click(); out.afterEn = [visible('en'), visible('bn')];
    bn.click(); en.click(); out.onlyBn = [visible('en'), visible('bn')];
    return out;
  })()`);
  h.check('German only by default', toggles.start[0] === 0 && toggles.start[1] === 0 && toggles.start[2] === 'false' && toggles.start[3] === 'false', toggles.start);
  h.check('English and Bengali toggle independently', toggles.afterEn[0] > 0 && toggles.afterEn[1] === 0 && toggles.onlyBn[0] === 0 && toggles.onlyBn[1] > 0, toggles);

  section('Progress persistence');
  await h.load(h.base + '#day-3', noRecognition + deVoice);
  await h.evaluate('localStorage.clear()');
  await h.reload();
  await h.evaluate(`[...document.querySelectorAll('.lesson-actions button')].find(b => /Mark as Completed/.test(b.textContent)).click()`);
  await h.reload();
  let progress = await h.evaluate(`({ label: document.getElementById('progress-label').textContent, check: !document.querySelector('.day-link[data-day="3"] .completion-state').hidden })`);
  h.check('progress persists after reload', progress.label === '1 of 30 days completed' && progress.check, progress);
  await h.evaluate('localStorage.clear()');
  await h.reload();
  progress = await h.evaluate(`document.getElementById('progress-label').textContent`);
  h.check('clearing localStorage resets progress', progress === '0 of 30 days completed', progress);
  h.noErrors();

  section('Words learnt tracker and sidebar collapse persistence');
  await h.load(h.base + '#day-1', noRecognition + deVoice, 1280);
  await h.evaluate('localStorage.clear()');
  await h.reload();
  const initialWords = await h.evaluate(`(() => {
    const key = v => (v.article || '') + '|' + v.de.normalize('NFC').trim().toLocaleLowerCase();
    const total = new Set(window.AustriaA1Days.flatMap(d => d.vocabulary.map(key))).size;
    const dayOne = new Set(window.AustriaA1Days[0].vocabulary.map(key)).size;
    return { label: document.getElementById('words-learnt-count').textContent, total, dayOne };
  })()`);
  h.check('words tracker starts at zero and counts distinct vocabulary', initialWords.label === `0 of ${initialWords.total} words learnt` && initialWords.total > 0, initialWords);
  await h.evaluate(`[...document.querySelectorAll('.lesson-actions button')].find(b => /Mark as Completed/.test(b.textContent)).click()`);
  const learntAfterComplete = await h.evaluate(`document.getElementById('words-learnt-count').textContent`);
  h.check('completing a day adds its words to the tracker', learntAfterComplete === initialWords.dayOne + ' of ' + initialWords.total + ' words learnt', learntAfterComplete);
  await h.reload();
  const learntAfterReload = await h.evaluate(`document.getElementById('words-learnt-count').textContent`);
  h.check('words learnt count persists with completed-day progress', learntAfterReload === learntAfterComplete, learntAfterReload);

  await h.evaluate(`document.getElementById('sidebar-collapse-toggle').click()`);
  let sidebarState = await h.evaluate(`(() => {
    const button = document.getElementById('sidebar-collapse-toggle');
    return {
      collapsed: document.getElementById('app-layout').classList.contains('sidebar-collapsed'),
      label: button.getAttribute('aria-label'),
      title: button.title,
      expanded: button.getAttribute('aria-expanded'),
      stored: localStorage.getItem('austriaA1.sidebarCollapsed')
    };
  })()`);
  h.check('sidebar collapse updates accessible state and is saved', sidebarState.collapsed && sidebarState.label === 'Expand sidebar' && sidebarState.title === sidebarState.label && sidebarState.expanded === 'false' && sidebarState.stored === 'true', sidebarState);
  await h.reload();
  sidebarState = await h.evaluate(`(() => ({
    collapsed: document.getElementById('app-layout').classList.contains('sidebar-collapsed'),
    label: document.getElementById('sidebar-collapse-toggle').getAttribute('aria-label')
  }))()`);
  h.check('collapsed sidebar state restores after reload', sidebarState.collapsed && sidebarState.label === 'Expand sidebar', sidebarState);
  await h.evaluate(`document.getElementById('sidebar-collapse-toggle').click()`);
  sidebarState = await h.evaluate(`(() => ({
    expanded: !document.getElementById('app-layout').classList.contains('sidebar-collapsed'),
    label: document.getElementById('sidebar-collapse-toggle').getAttribute('aria-label'),
    stored: localStorage.getItem('austriaA1.sidebarCollapsed')
  }))()`);
  h.check('sidebar expands again and persists the expanded preference', sidebarState.expanded && sidebarState.label === 'Collapse sidebar' && sidebarState.stored === 'false', sidebarState);
  await h.evaluate('localStorage.clear()');
  h.noErrors();

  section('Missing browser features');
  const blocked = {
    'speech synthesis': 'Object.defineProperty(window, "speechSynthesis", {value: undefined}); window.SpeechSynthesisUtterance = undefined;',
    'speech recognition': noRecognition,
    localStorage: 'Object.defineProperty(window, "localStorage", { get() { throw new Error("blocked"); } });'
  };
  blocked.all = Object.values(blocked).join(' ');
  for (const [name, stub] of Object.entries(blocked)) {
    await h.load(h.base + '#day-15', stub + (name === 'speech recognition' ? deVoice : ''));
    const ok = await h.evaluate(`document.querySelectorAll('.practice-activity').length === 6 && document.querySelectorAll('.vocabulary-card').length > 0`);
    h.check(`${name} unavailable: lesson renders`, ok);
    h.noErrors(`${name} unavailable: no console errors`);
  }
  await h.load(h.base + '#day-1', blocked.localStorage + noRecognition);
  const storage = await h.evaluate(`(() => { const n = !document.getElementById('storage-notice').hidden; [...document.querySelectorAll('.lesson-actions button')].find(b => /Completed/.test(b.textContent)).click(); return { n, label: document.getElementById('progress-label').textContent }; })()`);
  h.check('storage blocked: notice shown, progress works in memory', storage.n && storage.label === '1 of 30 days completed', storage);

  section('Layout at 360px and 1280px (all days)');
  for (const width of [360, 1280]) {
    await h.load(h.base + '#day-1', noRecognition + deVoice, width);
    const overflow = await h.evaluate(`(async () => {
      const bad = [];
      for (let d = 1; d <= 30; d += 1) {
        location.hash = '#day-' + d;
        await new Promise(r => setTimeout(r, 50));
        if (document.documentElement.scrollWidth > ${width}) bad.push(d + ': scrollWidth ' + document.documentElement.scrollWidth);
      }
      return bad;
    })()`);
    h.check(`no horizontal overflow at ${width}px on any day`, overflow.length === 0, overflow.length ? overflow : undefined);
  }

  section('Keyboard reach and visible focus (Day 1, desktop)');
  await h.load(h.base + '#day-1', noRecognition + deVoice, 1280);
  await h.evaluate(`document.activeElement && document.activeElement.blur(); window.scrollTo(0, 0);`);
  const total = await h.evaluate(`[...document.querySelectorAll('button, input, [href]')].filter(e => !e.disabled && e.offsetParent !== null && !e.closest('[hidden]') && !e.closest('details:not([open])') && !e.closest('#reference-backdrop') && !e.closest('#voice-notice')).length`);
  const reached = new Set();
  let unfocusedOutline = 0;
  for (let i = 0; i < total + 20; i += 1) {
    await h.pressTab();
    const info = await h.evaluate(`(() => {
      const e = document.activeElement;
      if (!e || e === document.body) return null;
      if (!e.dataset.kbId) e.dataset.kbId = String(Math.random());
      const s = getComputedStyle(e);
      return { id: e.dataset.kbId, outline: s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0 };
    })()`);
    if (!info) continue;
    reached.add(info.id);
    if (!info.outline) unfocusedOutline += 1;
  }
  const notReached = await h.evaluate(`[...document.querySelectorAll('button, input, [href]')].filter(e => !e.disabled && e.offsetParent !== null && !e.closest('[hidden]') && !e.closest('details:not([open])') && !e.closest('#reference-backdrop') && !e.closest('#voice-notice') && !e.dataset.kbId).map(e => e.className + ':' + e.textContent.slice(0, 20))`);
  h.check(`Tab reaches every visible control (${total})`, notReached.length === 0, notReached.length ? notReached.slice(0, 8) : undefined);
  h.check('every focused control shows a focus outline', unfocusedOutline === 0, unfocusedOutline);

  section('No offline-audio or certification claims in the UI');
  await h.load(h.base + '#day-30', noRecognition + deVoice);
  const claims = await h.evaluate(`(() => {
    const text = document.body.innerText + ' ' + document.getElementById('reference-drawer').textContent;
    return (text.match(/(certif\\w*|zertifik\\w*|ÖSD|Goethe|fully offline|works offline|offline audio)/gi) || []);
  })()`);
  h.check('UI text has no certification or offline-audio claim', claims.length === 0, claims.length ? claims : undefined);

  section('Practice regression (Day 1)');
  await h.load(h.base + '#day-1', noRecognition + deVoice);
  const practice = await h.evaluate(`(() => {
    const p = document.querySelector('.practice-section');
    const forms = p.querySelectorAll('.typed-item');
    const type = (form, v) => { form.querySelector('input').value = v; form.requestSubmit(); return form.querySelector('.practice-feedback').textContent; };
    return {
      headings: [...p.querySelectorAll('.practice-activity h3')].map(x => x.textContent),
      warmup: p.querySelector('.practice-activity').textContent.includes('Warm-up starts from Day 2'),
      speaking: p.querySelector('.speaking-check').textContent.includes('not supported'),
      gruss: type(forms[0], 'Grüss Gott'), bare: type(forms[0], 'gruss gott'), hallo: type(forms[0], 'Hallo'), article: type(forms[3], 'der Stadt')
    };
  })()`);
  h.check('six activities in order', practice.headings.join('|') === 'Quick Warm-up|Context Quiz|Article Match|Sentence Builder|Typed Production|Speaking Check (optional)', practice.headings);
  h.check('Day 1 warm-up note; speaking check hidden when unsupported', practice.warmup && practice.speaking);
  h.check('typed normalisation and feedback in the UI', practice.gruss.startsWith('✓') && /umlaut/.test(practice.bare) && /Expected answer/.test(practice.hallo) && /article/.test(practice.article), practice);

  section('Audio regression');
  const probe = `({ notice: !document.getElementById('voice-notice').hidden, visible: [...document.querySelectorAll('[data-audio]')].filter(b => !b.hidden).length, total: document.querySelectorAll('[data-audio]').length })`;
  await h.load(h.base + '#day-1', 'sessionStorage.clear();' + noRecognition + fakeSynthesis([]));
  let a = await h.evaluate(probe);
  h.check('no voices: play buttons hidden, no notice', a.visible === 0 && !a.notice, a);
  await h.load(h.base + '#day-1', 'sessionStorage.clear();' + noRecognition + deVoice);
  a = await h.evaluate(probe);
  h.check('de-DE only: buttons visible, Bengali notice shown once', a.visible === a.total && a.total > 0 && a.notice, a);
  await h.load(h.base + '#day-1', 'sessionStorage.clear();' + noRecognition + fakeSynthesis([{ name: 'DE', lang: 'de-DE' }, { name: 'AT', lang: 'de-AT' }]));
  const atVoice = await h.evaluate(`(async () => { document.querySelector('.chunk-card [data-audio]').click(); return { voice: window.__spoken[0].voice, notice: !document.getElementById('voice-notice').hidden }; })()`);
  h.check('de-AT preferred, no notice', atVoice.voice === 'AT' && !atVoice.notice, atVoice);
  await h.load(h.base + '#day-1', noRecognition + fakeSynthesis([{ name: 'DE', lang: 'de-DE' }], 200));
  const stop = await h.evaluate(`(async () => {
    document.getElementById('play-full-dialogue').click();
    await new Promise(r => setTimeout(r, 700));
    const before = window.__spoken.length;
    document.getElementById('stop-dialogue').click();
    await new Promise(r => setTimeout(r, 1200));
    return { before, after: window.__spoken.length };
  })()`);
  h.check('Full Dialogue can be stopped mid-way', stop.before >= 1 && stop.after === stop.before && stop.before < 6, stop);
  h.noErrors();

  section('Quick Reference drawer');
  await h.load(h.base + '#day-1', noRecognition + deVoice);
  const drawer = await h.evaluate(`(() => {
    document.getElementById('reference-button').click();
    const out = { open: !document.getElementById('reference-backdrop').hidden, focusInside: document.getElementById('reference-drawer').contains(document.activeElement),
      rules: document.querySelectorAll('#reference-drawer .rule-list li').length, wordlist: document.querySelectorAll('.wordlist-table tbody tr').length };
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    out.closed = document.getElementById('reference-backdrop').hidden;
    out.focusBack = document.activeElement === document.getElementById('reference-button');
    return out;
  })()`);
  h.check('drawer opens with focus inside, has rules and wordlist, Escape closes and returns focus', drawer.open && drawer.focusInside && drawer.rules >= 10 && drawer.wordlist >= 4 && drawer.closed && drawer.focusBack, drawer);

  h.close();
  const passed = h.results.filter((r) => r.ok).length;
  console.log(`\n${passed}/${h.results.length} browser checks passed.`);
  process.exit(h.failures ? 1 : 0);
})().catch((error) => { console.error(error); process.exit(1); });
