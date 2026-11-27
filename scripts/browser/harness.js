// Minimal headless-Chrome harness over CDP (Node 22+, no dependencies).
// Used by scripts/browser-check.js. Set CHROME_PATH if Chrome is not at the default Windows path.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { spawn } = require('node:child_process');

const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function start(root) {
  const server = http.createServer((req, res) => {
    const rel = decodeURIComponent(req.url.split('?')[0].split('#')[0]);
    const p = path.join(root, rel === '/' ? 'index.html' : rel);
    fs.readFile(p, (err, data) => {
      if (err) { res.writeHead(404); res.end(); return; }
      res.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' });
      res.end(data);
    });
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const chromePath = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'a1-chrome-'));
  const chrome = spawn(chromePath, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--disable-gpu', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const wsUrl = await new Promise((resolve, reject) => {
    let buf = '';
    chrome.stderr.on('data', (d) => { buf += d; const m = buf.match(/DevTools listening on (ws:\/\/\S+)/); if (m) resolve(m[1]); });
    setTimeout(() => reject(new Error('chrome did not start')), 15000);
  });
  const targets = await (await fetch(`http://127.0.0.1:${new URL(wsUrl).port}/json/list`)).json();
  const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r));
  let id = 0;
  const pending = new Map();
  const consoleErrors = [];
  ws.addEventListener('message', (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
    if (msg.method === 'Runtime.exceptionThrown') consoleErrors.push(msg.params.exceptionDetails.exception?.description || msg.params.exceptionDetails.text);
    if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') consoleErrors.push(msg.params.args.map((a) => a.value || a.description).join(' '));
    if (msg.method === 'Log.entryAdded' && msg.params.entry.level === 'error' && !/favicon/.test(msg.params.entry.url || '')) consoleErrors.push(msg.params.entry.text + ' ' + (msg.params.entry.url || ''));
  });
  const send = (method, params = {}) => new Promise((resolve) => { id += 1; pending.set(id, resolve); ws.send(JSON.stringify({ id, method, params })); });
  await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable');

  let scriptId = null;
  let loadCount = 0;
  let failures = 0;
  const results = [];
  return {
    send,
    async pressTab(shift = false) {
      const modifiers = shift ? 8 : 0;
      await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9, modifiers });
      await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9, modifiers });
    },
    base: `http://127.0.0.1:${server.address().port}/index.html`,
    fileBase: 'file:///' + root.replace(/\\/g, '/') + '/index.html',
    consoleErrors,
    async load(url, stub, width = 1280, wait = 1000) {
      if (scriptId) await send('Page.removeScriptToEvaluateOnNewDocument', { identifier: scriptId });
      scriptId = stub ? (await send('Page.addScriptToEvaluateOnNewDocument', { source: stub })).result.identifier : null;
      await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 768 });
      consoleErrors.length = 0;
      loadCount += 1;
      const u = new URL(url); u.searchParams.set('run', String(loadCount));
      await send('Page.navigate', { url: u.toString() });
      await sleep(wait);
    },
    async reload(wait = 1000) {
      consoleErrors.length = 0;
      await send('Page.reload', {});
      await sleep(wait);
    },
    async evaluate(expression) {
      const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
      if (r.result.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description || 'eval error');
      return r.result.result.value;
    },
    check(label, ok, detail) {
      if (!ok) failures += 1;
      results.push({ label, ok });
      console.log(`${ok ? 'PASS' : 'FAIL'}: ${label}${detail !== undefined ? ' → ' + JSON.stringify(detail) : ''}`);
    },
    noErrors(label = 'no console errors') {
      this.check(label, consoleErrors.length === 0, consoleErrors.length ? consoleErrors : undefined);
    },
    get failures() { return failures; },
    results,
    close() { ws.close(); chrome.kill(); server.close(); }
  };
}

// Fake speechSynthesis. voices: array of {name, lang}. Voices load asynchronously
// (getVoices() is empty first, then "voiceschanged"), like Chrome.
function fakeSynthesis(voices, utteranceMs = 150) {
  return `(() => {
    window.__spoken = []; window.__cancels = 0;
    const listeners = [];
    const fake = {
      _voices: [], _current: null,
      getVoices() { return this._voices; },
      speak(u) {
        window.__spoken.push({ text: u.text, lang: u.lang, rate: u.rate, voice: u.voice && u.voice.name });
        this._current = u;
        setTimeout(() => { if (fake._current === u) { fake._current = null; u.onend && u.onend(); } }, ${utteranceMs});
      },
      cancel() { window.__cancels += 1; this._current = null; },
      addEventListener(type, fn) { if (type === 'voiceschanged') listeners.push(fn); }
    };
    Object.defineProperty(window, 'speechSynthesis', { value: fake, configurable: true });
    window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
    setTimeout(() => { fake._voices = ${JSON.stringify(voices)}; listeners.forEach((fn) => fn()); }, 60);
  })();`;
}

const noRecognition = 'Object.defineProperty(window, "SpeechRecognition", {value: undefined}); Object.defineProperty(window, "webkitSpeechRecognition", {value: undefined});';

module.exports = { start, fakeSynthesis, noRecognition, sleep };
