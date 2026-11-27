/*
 * Shared speech-synthesis layer. Every playback control in the app goes
 * through this module (window.AustriaA1Audio).
 *
 * - Waits for "voiceschanged" when getVoices() is still empty.
 * - Voice priority: de-AT, then de-DE, then de-CH (only if nothing else).
 * - speak(text, { rate }) with rate 1.0 or 0.75; cancels current speech first.
 * - speakSequence(texts, { rate, pauseMs, onDone }) for Full Dialogue; stop() ends it.
 * - Never throws when speechSynthesis is missing; isAvailable() is then false.
 */
(function (root) {
  'use strict';

  const RATES = [1, 0.75];
  const listeners = [];
  let voice = null;
  let rate = 1;
  let sequenceToken = 0;
  let pauseTimer = null;
  let sequenceActive = false;

  function synth() {
    try {
      const s = root.speechSynthesis;
      return s && typeof s.speak === 'function' && typeof root.SpeechSynthesisUtterance === 'function' ? s : null;
    } catch (error) {
      return null;
    }
  }

  function langOf(candidate) {
    return String(candidate && candidate.lang || '').replace('_', '-').toLowerCase();
  }

  function chooseVoice(voices) {
    const list = Array.isArray(voices) ? voices : [];
    return list.find(function (v) { return langOf(v) === 'de-at'; })
      || list.find(function (v) { return langOf(v) === 'de-de'; })
      || list.find(function (v) { return langOf(v) === 'de-ch'; })
      || null;
  }

  // 'austrian' | 'non-austrian' | 'none'
  function voiceKind() {
    if (!voice) return 'none';
    return langOf(voice) === 'de-at' ? 'austrian' : 'non-austrian';
  }

  function notify() {
    listeners.forEach(function (listener) {
      try { listener(voiceKind(), voice); } catch (error) { /* keep other listeners running */ }
    });
  }

  function refresh() {
    const s = synth();
    let voices = [];
    if (s && typeof s.getVoices === 'function') {
      try { voices = s.getVoices() || []; } catch (error) { voices = []; }
    }
    voice = chooseVoice(voices);
    notify();
  }

  function init() {
    refresh();
    const s = synth();
    if (!s) return;
    if (typeof s.addEventListener === 'function') s.addEventListener('voiceschanged', refresh);
    else s.onvoiceschanged = refresh;
  }

  function onVoiceChange(listener) {
    listeners.push(listener);
  }

  function setRate(value) {
    rate = RATES.includes(value) ? value : 1;
    notify();
  }

  function getRate() {
    return rate;
  }

  function isAvailable() {
    return Boolean(voice && synth());
  }

  function isSequenceActive() {
    return sequenceActive;
  }

  function makeUtterance(text, options) {
    const s = synth();
    if (!s || !voice) return null;
    const utterance = new root.SpeechSynthesisUtterance(text);
    utterance.voice = voice;
    utterance.lang = voice.lang;
    const requested = options && RATES.includes(options.rate) ? options.rate : rate;
    utterance.rate = requested;
    return utterance;
  }

  function stop() {
    sequenceToken += 1;
    if (pauseTimer !== null) {
      root.clearTimeout(pauseTimer);
      pauseTimer = null;
    }
    const wasActive = sequenceActive;
    sequenceActive = false;
    const s = synth();
    if (s && typeof s.cancel === 'function') {
      try { s.cancel(); } catch (error) { /* ignore */ }
    }
    if (wasActive) notify();
  }

  function speak(text, options) {
    stop();
    const utterance = makeUtterance(text, options);
    if (!utterance) return false;
    try {
      synth().speak(utterance);
      return true;
    } catch (error) {
      return false;
    }
  }

  function speakSequence(texts, options) {
    const opts = options || {};
    stop();
    if (!isAvailable() || !texts.length) return false;
    const token = sequenceToken;
    const pauseMs = typeof opts.pauseMs === 'number' ? opts.pauseMs : 350;
    sequenceActive = true;
    notify();

    function finish() {
      if (token !== sequenceToken) return;
      sequenceActive = false;
      sequenceToken += 1;
      notify();
      if (typeof opts.onDone === 'function') opts.onDone();
    }

    function playAt(index) {
      if (token !== sequenceToken) return;
      if (index >= texts.length) { finish(); return; }
      const utterance = makeUtterance(texts[index], opts);
      if (!utterance) { stop(); return; }
      utterance.onend = function () {
        if (token !== sequenceToken) return;
        if (index + 1 >= texts.length) { finish(); return; }
        pauseTimer = root.setTimeout(function () {
          pauseTimer = null;
          playAt(index + 1);
        }, pauseMs);
      };
      utterance.onerror = function () {
        if (token === sequenceToken) stop();
      };
      try {
        synth().speak(utterance);
      } catch (error) {
        stop();
      }
    }

    playAt(0);
    return true;
  }

  root.AustriaA1Audio = {
    init: init,
    refresh: refresh,
    onVoiceChange: onVoiceChange,
    chooseVoice: chooseVoice,
    voiceKind: voiceKind,
    getVoice: function () { return voice; },
    isAvailable: isAvailable,
    setRate: setRate,
    getRate: getRate,
    speak: speak,
    speakSequence: speakSequence,
    stop: stop,
    isSequenceActive: isSequenceActive
  };
}(typeof window !== 'undefined' ? window : this));
