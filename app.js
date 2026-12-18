(() => {
'use strict';

// ---------- setup ----------
const DAY = 86400000;
const $ = (id) => document.getElementById(id);
const DECKS = window.PHRASE_DECKS || [];
const LANG_KEY = 'phrasecoach.lang';
const deck = DECKS.find((d) => d.code === localStorage.getItem(LANG_KEY)) || DECKS[0];
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const norm = deck.normalize;
const bars = (s) => s.replace(/\|/g, '');
const segs = (s) => s.split('|');

const DEFAULTS = {
  newPerSession: 8, strictness: 0.8, jaVoice: '', enVoice: '',
  rate: 1, slowRate: 0.6, listenSecs: 8, romaji: true, echo: true,
};
const KEY = `phrasecoach.${deck.code}`;
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
let settings = Object.assign({}, DEFAULTS, load('phrasecoach.settings', {}));
// The target-language voice is chosen per language (older versions only had a Japanese one).
if (settings.jaVoice && settings.voice_ja === undefined) settings.voice_ja = settings.jaVoice;
const targetVoice = () => settings[`voice_${deck.code}`] || '';
let progress = load(KEY + '.progress', {});
let disabledCats = load(KEY + '.disabledCats', []);
const saveSettings = () => localStorage.setItem('phrasecoach.settings', JSON.stringify(settings));
const saveProgress = () => localStorage.setItem(KEY + '.progress', JSON.stringify(progress));
const saveCats = () => localStorage.setItem(KEY + '.disabledCats', JSON.stringify(disabledCats));

const byId = Object.fromEntries(deck.phrases.map((p) => [p.id, p]));
const cats = [...new Set(deck.phrases.map((p) => p.cat))];
const enabledPhrases = () => deck.phrases.filter((p) => !disabledCats.includes(p.cat));

// Sets: each category is cut into sets of about 10, in deck order (easiest first).
const SET_SIZE = 10;
const sets = [];
for (const c of cats) {
  const ps = deck.phrases.filter((p) => p.cat === c);
  const n = Math.max(1, Math.round(ps.length / SET_SIZE));
  for (let i = 0; i < n; i++) {
    const part = ps.slice(Math.floor(i * ps.length / n), Math.floor((i + 1) * ps.length / n));
    sets.push({ id: `s${sets.length + 1}`, num: sets.length + 1, cat: c, label: n > 1 ? `${c} ${i + 1}` : c, ids: part.map((p) => p.id) });
  }
}
const setById = Object.fromEntries(sets.map((x) => [x.id, x]));
let focus = load(KEY + '.focus', '');
if (!setById[focus]) focus = '';
const saveFocus = () => localStorage.setItem(KEY + '.focus', JSON.stringify(focus));

function prog(id) {
  return progress[id] || (progress[id] = { reps: 0, ef: 2.5, interval: 0, due: 0, seen: 0, lapses: 0, alts: [] });
}
function statusOf(id) {
  const p = progress[id];
  if (!p || !p.seen) return 'new';
  if (p.interval >= 21) return 'mastered';
  if (p.reps >= 3) return 'known';
  return 'learning';
}
const startOfToday = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); };

// ---------- spaced repetition (SM-2) ----------
// q: 5 = first try, 4 = second try, 3 = after the first-word hint, 1 = needed the answer
function applyGrade(id, q) {
  const p = prog(id);
  p.seen++;
  if (q < 3) {
    p.reps = 0; p.interval = 1; p.lapses++;
  } else {
    p.reps++;
    p.interval = p.reps === 1 ? 1 : p.reps === 2 ? 3 : Math.round(p.interval * p.ef);
  }
  p.ef = Math.max(1.3, p.ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
  p.due = startOfToday() + p.interval * DAY;
  p.last = Date.now();
  saveProgress();
}

// ---------- answer matching ----------
function lev(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}
function targetsOf(ph) {
  const t = [bars(ph.ja), bars(ph.kana), ...ph.alts, ...(progress[ph.id]?.alts || [])];
  return [...new Set(t.map(norm).filter(Boolean))];
}
function matchScore(heardList, ph) {
  const targets = targetsOf(ph);
  let best = 0;
  for (const raw of heardList) {
    const h = norm(raw);
    if (!h) continue;
    for (const t of targets) {
      if (deck.match) { best = Math.max(best, deck.match(h, t)); continue; } // the deck's own grading
      let s = h === t ? 1 : 1 - lev(h, t) / Math.max(h.length, t.length);
      if (h.length > t.length && h.includes(t)) s = Math.max(s, 0.95); // said a bit extra, e.g. "えっと…"
      best = Math.max(best, s);
    }
  }
  return best;
}
const CMDS = Object.fromEntries(Object.entries(deck.commands).map(([k, v]) => [k, v.map(norm)]));
function commandOf(heardList) {
  for (const raw of heardList) {
    const h = norm(raw);
    for (const [k, list] of Object.entries(CMDS)) if (list.includes(h)) return k;
  }
  return null;
}

// ---------- audio: speech, listening, chimes ----------
let voices = [];
function loadVoices() { voices = speechSynthesis.getVoices(); renderVoiceSelects(); }
function pickVoice(lang) {
  const want = lang === 'en' ? settings.enVoice : targetVoice();
  const prefix = lang === 'en' ? 'en' : deck.speechLang.slice(0, 2);
  return voices.find((v) => v.name === want)
    || voices.find((v) => v.lang.replace('_', '-').startsWith(lang === 'en' ? 'en-US' : deck.speechLang) && v.localService)
    || voices.find((v) => v.lang.startsWith(prefix));
}
const keepAlive = [];
function speak(text, lang, rate = settings.rate) {
  return new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'en' ? 'en-US' : deck.speechLang;
    u.rate = rate;
    const v = pickVoice(lang); if (v) u.voice = v;
    let done = false;
    const fin = () => { if (done) return; done = true; clearTimeout(timer); keepAlive.splice(keepAlive.indexOf(u), 1); resolve(); };
    const timer = setTimeout(fin, 2500 + (text.length * 220) / rate); // onend sometimes never fires
    u.onend = fin; u.onerror = fin;
    keepAlive.push(u); // Chrome can garbage-collect utterances mid-speech
    speechSynthesis.speak(u);
  });
}

let activeRec = null;
function listen(secs = settings.listenSecs) {
  return new Promise((resolve) => {
    if (!SR) return resolve({ alts: [], error: 'unsupported' });
    const rec = new SR();
    rec.lang = deck.speechLang;
    rec.interimResults = true;
    rec.maxAlternatives = 5;
    rec.continuous = false;
    let finalAlts = null, interim = '', error = null;
    rec.onresult = (e) => {
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) finalAlts = Array.from(r, (a) => a.transcript);
        else interim = r[0].transcript;
      }
      showHeard(finalAlts ? finalAlts[0] : interim, true);
    };
    rec.onerror = (e) => { error = e.error; };
    rec.onend = () => {
      clearTimeout(timer);
      if (activeRec === rec) activeRec = null;
      resolve({ alts: finalAlts || (interim ? [interim] : []), error });
    };
    const timer = setTimeout(() => { try { rec.stop(); } catch {} }, secs * 1000);
    activeRec = rec;
    try { rec.start(); } catch (err) { clearTimeout(timer); resolve({ alts: [], error: 'start-failed' }); }
  });
}

let actx = null;
function tone(freqs, dur = 0.12, type = 'sine', vol = 0.12) {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    let t = actx.currentTime;
    for (const f of freqs) {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(actx.destination);
      o.start(t); o.stop(t + dur);
      t += dur * 0.8;
    }
  } catch {}
}
const ding = () => tone([880, 1320], 0.16);
const buzz = () => tone([220, 175], 0.16, 'triangle', 0.15);
const blip = () => tone([700], 0.07, 'sine', 0.08);

let wakeLock = null;
async function requestWake() { try { wakeLock = await navigator.wakeLock?.request('screen'); } catch {} }
function releaseWake() { try { wakeLock?.release(); } catch {} wakeLock = null; }
document.addEventListener('visibilitychange', () => { if (running && document.visibilityState === 'visible') requestWake(); });

// ---------- session state ----------
let queue = [];        // [{id, graded}]
let cur = null;        // {item, ph, attempt, lastHeard}
let running = false;
let token = 0;
let session = { reviewed: 0, firstTry: 0 };
class Cancelled extends Error {}
const check = (my) => { if (my !== token) throw new Cancelled(); };
const wait = (my, ms) => new Promise((r) => setTimeout(r, ms)).then(() => check(my));
async function say(my, text, lang, rate) { check(my); await speak(text, lang, rate); check(my); await wait(my, 180); }

function buildSession(extra = false) {
  const now = Date.now();
  if (focus) {
    // A chosen set: practice every phrase in it, the ones that need it most first.
    const rank = (id) => { const p = progress[id]; return !p?.seen ? 1 : p.due <= now ? 0 : 2; };
    const ids = setById[focus].ids.slice().sort((a, b) => rank(a) - rank(b) || (progress[a]?.due || 0) - (progress[b]?.due || 0));
    queue = ids.map((id) => ({ id, graded: false }));
    session = { reviewed: 0, firstTry: 0 };
    return;
  }
  const pool = enabledPhrases();
  const due = pool.filter((p) => progress[p.id]?.seen && progress[p.id].due <= now)
    .sort((a, b) => progress[a.id].due - progress[b.id].due);
  const fresh = pool.filter((p) => !progress[p.id]?.seen).slice(0, settings.newPerSession);
  let list = due.slice();
  // spread new phrases between reviews
  const gap = Math.max(1, Math.floor((due.length + fresh.length) / Math.max(1, fresh.length)));
  fresh.forEach((p, i) => list.splice(Math.min(list.length, i * gap + i), 0, p));
  if (!list.length && extra) {
    list = pool.filter((p) => progress[p.id]?.seen)
      .sort((a, b) => progress[a.id].due - progress[b.id].due).slice(0, 10);
  }
  queue = list.map((p) => ({ id: p.id, graded: false }));
  session = { reviewed: 0, firstTry: 0 };
}

function finishCard(item, res) {
  scheduleSync();
  if (queue[0] === item) queue.shift();
  else queue = queue.filter((x) => x !== item);
  if (!res || res.skip) { renderStats(); return; }
  if (!item.graded) {
    applyGrade(item.id, res.q);
    session.reviewed++;
    if (res.q === 5) session.firstTry++;
  }
  // see a shaky phrase again a few cards later (at most twice per session)
  const again = (item.again || 0) + 1;
  if (res.q <= 3 && again <= 2) queue.splice(Math.min(3, queue.length), 0, { id: item.id, graded: true, again });
  renderStats();
}

// ---------- the hands-free loop ----------
async function hear(my, ph) {
  setMic(true); blip();
  await wait(my, 120);
  const res = await listen();
  check(my);
  setMic(false);
  if (res.error === 'not-allowed' || res.error === 'service-not-allowed') {
    stopActivity();
    setStatus('Microphone blocked. Allow mic access for this page, then press Start.');
    throw new Cancelled();
  }
  if (res.error === 'network') setStatus('Speech service unreachable (check your connection)');
  const alts = res.alts.map((s) => s.trim()).filter(Boolean);
  cur.lastHeard = alts;
  showHeard(alts[0] || '(nothing heard)');
  if (!alts.length) return { kind: 'silence' };
  if (matchScore(alts, ph) >= settings.strictness) return { kind: 'correct' };
  return { kind: commandOf(alts) || 'wrong' };
}

// Someone asks in Japanese (if the phrase has a context question), then the English you should say.
async function prompt(my, ph) {
  if (ph.ctx) {
    await say(my, ph.ctx.ja, 'ja');
    await wait(my, 250);
  }
  await say(my, ph.en, 'en');
}

function hintText(ph) {
  const s = segs(ph.ja);
  if (s.length > 1) return s[0];
  const k = bars(ph.kana);
  return k.slice(0, Math.ceil(k.length / 2));
}

async function runCard(item, my) {
  const ph = byId[item.id];
  cur = { item, ph, attempt: 0, lastHeard: null };
  showCard(ph);
  setStatus('Listen…');
  await prompt(my, ph);
  let repeats = 0;
  for (;;) {
    setStatus(cur.attempt ? 'Your turn — try again' : `Your turn — say it in ${deck.name}`);
    const r = await hear(my, ph);
    if (r.kind === 'correct') return onCorrect(my, ph, cur.attempt);
    if (r.kind === 'repeat' && repeats < 3) { repeats++; setStatus('Again…'); await prompt(my, ph); continue; }
    if (r.kind === 'skip') { setStatus('Skipped'); return { skip: true }; }
    if (r.kind === 'stop') { pause(); throw new Cancelled(); }
    if (r.kind === 'giveup') return revealPath(my, ph);
    cur.attempt++;
    flash('bad'); buzz();
    if (cur.attempt === 1) {
      setStatus(r.kind === 'silence' ? "Didn't catch that" : 'Not quite');
      await say(my, r.kind === 'silence' ? "I didn't catch that. Try again." : 'Try again.', 'en');
    } else if (cur.attempt === 2) {
      setStatus('Hint: first word');
      showHint(ph);
      await say(my, 'Hint.', 'en');
      await say(my, hintText(ph), 'ja', settings.slowRate);
    } else {
      return revealPath(my, ph);
    }
  }
}

async function revealPath(my, ph) {
  cur.attempt = 3;
  showAnswer(ph);
  setStatus('Here it is');
  await say(my, 'It goes like this.', 'en');
  await say(my, bars(ph.ja), 'ja', Math.min(settings.rate, settings.slowRate + 0.15));
  await say(my, 'Your turn.', 'en');
  setStatus('Repeat after me');
  const r = await hear(my, ph);
  if (r.kind === 'correct') { flash('good'); ding(); setStatus("Good. We'll come back to this one."); await wait(my, 700); }
  else { buzz(); setStatus("We'll come back to this one."); await say(my, bars(ph.ja), 'ja'); }
  return { q: 1 };
}

async function onCorrect(my, ph, attempt) {
  flash('good'); ding();
  showAnswer(ph);
  setStatus(['Correct!', 'Got it on the second try', 'Got it with the hint'][attempt]);
  if (settings.echo) await say(my, bars(ph.ja), 'ja'); else await wait(my, 700);
  return { q: [5, 4, 3][attempt] };
}

async function loop(opts = {}) {
  const my = ++token;
  running = true;
  setRunningUI();
  requestWake();
  try {
    while (queue.length) {
      const item = queue[0];
      let res;
      if (opts.revealFirst) {
        opts.revealFirst = false;
        cur = { item, ph: byId[item.id], attempt: 3, lastHeard: null };
        showCard(cur.ph);
        res = await revealPath(my, cur.ph);
      } else {
        res = await runCard(item, my);
      }
      check(my);
      finishCard(item, res);
      await wait(my, 600);
    }
    await sessionDone(my);
  } catch (e) {
    if (!(e instanceof Cancelled)) { console.error(e); stopActivity(); setStatus('Error: ' + e.message); }
  }
}

async function sessionDone(my) {
  cur = null;
  running = false;
  releaseWake();
  setRunningUI();
  clearCard();
  const { reviewed, firstTry } = session;
  $('en').textContent = reviewed ? 'Session complete!' : 'Nothing left to practice.';
  $('note').textContent = reviewed ? `${reviewed} phrases practiced · ${firstTry} right on the first try` : '';
  setStatus(focus ? 'Press Start to go through this set again, or pick the next set above' : 'Press Start for another round');
  renderFocus();
  syncNow();
  if (reviewed) await say(my, `Session complete. ${firstTry} out of ${reviewed} on the first try. Nice work.`, 'en');
}

function stopActivity() {
  token++;
  running = false;
  speechSynthesis.cancel();
  if (activeRec) { try { activeRec.abort(); } catch {} activeRec = null; }
  setMic(false);
  releaseWake();
  setRunningUI();
}
function pause() { stopActivity(); setStatus('Paused'); }

// ---------- buttons ----------
function onStart() {
  if (running) return pause();
  if (!SR) { setStatus('Speech recognition is not available in this browser. Use Chrome.'); return; }
  if (!queue.length) {
    buildSession(false);
    if (!queue.length) buildSession(true);
    if (!queue.length) { setStatus('No phrases selected. Turn on a category under Phrases.'); return; }
  }
  speechSynthesis.cancel();
  loop();
}
function onSkip() {
  if (!cur) return;
  const wasRunning = running;
  stopActivity();
  finishCard(cur.item, { skip: true });
  cur = null;
  if (wasRunning) loop(); else showNextPreview();
}
function onRight() {
  if (!cur) return;
  const { item, ph, attempt, lastHeard } = cur;
  if (lastHeard && lastHeard[0]) {
    const h = norm(lastHeard[0]);
    const p = prog(ph.id);
    if (h && !p.alts.includes(h)) { p.alts.push(h); saveProgress(); }
  }
  const wasRunning = running;
  stopActivity();
  flash('good'); ding();
  showAnswer(ph);
  setStatus('Marked correct');
  finishCard(item, { q: [5, 4, 3, 1][Math.min(attempt, 3)] });
  cur = null;
  if (wasRunning) setTimeout(() => { if (!running) loop(); }, 900); else setTimeout(showNextPreview, 900);
}
function onReveal() {
  if (!cur) return;
  if (running) { stopActivity(); loop({ revealFirst: true }); }
  else { cur.attempt = 3; showAnswer(cur.ph); speak(bars(cur.ph.ja), 'ja'); }
}
function showNextPreview() {
  if (!queue.length) { clearCard(); setStatus('Press Start'); return; }
  const ph = byId[queue[0].id];
  cur = { item: queue[0], ph, attempt: 0, lastHeard: null };
  showCard(ph);
  setStatus('Paused — press Resume');
  setRunningUI();
}

$('btnStart').onclick = onStart;
$('btnSkip').onclick = onSkip;
$('btnRight').onclick = onRight;
$('btnReveal').onclick = onReveal;
document.addEventListener('keydown', (e) => {
  if (e.target.matches('input, select, textarea') || !$('tab-practice').classList.contains('active')) return;
  if (e.code === 'Space') { e.preventDefault(); onStart(); }
  else if (e.key === 'Enter') { e.preventDefault(); onRight(); }
  else if (e.key === 'ArrowRight') onSkip();
  else if (e.key.toLowerCase() === 'r') onReveal();
});

// ---------- rendering ----------
function setStatus(t) { $('status').textContent = t; }
function setMic(on) { $('mic').classList.toggle('on', on); }
function showHeard(t, live) { $('heard').textContent = t ? `Heard: ${t}` : ''; $('heard').style.opacity = live ? 0.7 : 1; }
function flash(kind) {
  const c = $('card');
  c.classList.remove('good', 'bad');
  void c.offsetWidth;
  c.classList.add(kind);
  setTimeout(() => c.classList.remove(kind), 1200);
}
function clearCard() {
  $('cat').classList.add('hidden');
  $('ctx').classList.add('hidden');
  $('note').textContent = '';
  $('hint').classList.add('hidden');
  $('answer').classList.add('hidden');
  $('heard').textContent = '';
  $('left').textContent = '';
}
function showCard(ph) {
  clearCard();
  $('cat').textContent = ph.cat;
  $('cat').classList.remove('hidden');
  $('ctx').innerHTML = ph.ctx ? `They ask: <span class="ctxja">${esc(ph.ctx.ja)}</span> <span class="muted">(${esc(ph.ctx.en)})</span>` : '';
  $('ctx').classList.toggle('hidden', !ph.ctx);
  $('en').textContent = ph.en;
  $('note').textContent = ph.note || '';
  $('left').textContent = `${queue.length} left`;
}
function showHint(ph) {
  const k = segs(ph.kana), r = segs(ph.romaji);
  const hk = k.length > 1 ? k[0] : hintText(ph);
  const hr = r.length > 1 ? r[0] : '';
  $('hint').textContent = `${hk}…` + (settings.romaji && hr ? `  (${hr}…)` : '');
  $('hint').classList.remove('hidden');
}
function showAnswer(ph) {
  $('hint').classList.add('hidden');
  $('ja').textContent = bars(ph.ja);
  const kana = bars(ph.kana);
  $('kana').textContent = kana !== bars(ph.ja) ? kana : '';
  $('romaji').textContent = settings.romaji ? segs(ph.romaji).join(' ') : '';
  $('answer').classList.remove('hidden');
}
function setRunningUI() {
  $('btnStart').textContent = running ? 'Pause' : queue.length ? 'Resume' : 'Start';
  const active = !!cur;
  $('btnSkip').disabled = !active;
  $('btnRight').disabled = !active;
  $('btnReveal').disabled = !active;
}
function renderStats() {
  const now = Date.now();
  const pool = enabledPhrases();
  let due = 0, fresh = 0, learning = 0, mastered = 0;
  for (const p of pool) {
    const s = statusOf(p.id);
    if (s === 'new') fresh++;
    else {
      if (progress[p.id].due <= now) due++;
      if (s === 'learning') learning++;
      if (s === 'mastered') mastered++;
    }
  }
  $('stDue').textContent = due;
  $('stNew').textContent = fresh;
  $('stLearning').textContent = learning;
  $('stMastered').textContent = mastered;
  if (cur) $('left').textContent = `${queue.length} left`;
  setRunningUI();
}

function setCounts(x) {
  const c = { new: 0, learning: 0, known: 0, mastered: 0 };
  x.ids.forEach((id) => c[statusOf(id)]++);
  return c;
}
// "I know these": mark the set as known so new phrases come from later sets.
// They still come back for a quick review in a week.
function skipSet(x) {
  const now = Date.now();
  for (const id of x.ids) {
    if (progress[id]?.seen) continue;
    Object.assign(prog(id), { reps: 3, interval: 7, due: now + 7 * DAY, seen: 1, last: now });
  }
  afterSetChange();
}
function resetSet(x) {
  if (!confirm(`Clear progress for "${x.label}"? Its phrases become new again (on every synced device).`)) return;
  x.ids.forEach((id) => delete progress[id]);
  afterSetChange(true);
}
function afterSetChange(overwrite = false) {
  saveProgress();
  if (!running) queue = [];
  renderStats(); renderPhrases(); renderFocus();
  if (overwrite) syncNow({ overwrite: true }); else scheduleSync();
}
function setFocus(id) {
  focus = setById[id] ? id : '';
  saveFocus();
  if (running) stopActivity();
  queue = []; cur = null; clearCard();
  setStatus(focus ? `Practicing ${setById[focus].label}. Press Start.` : 'Smart mix. Press Start.');
  renderFocus(); renderStats();
}
function renderFocus() {
  const sel = $('focusSel');
  sel.innerHTML = '';
  const add = (v, t) => { const o = document.createElement('option'); o.value = v; o.textContent = t; o.selected = v === focus; sel.append(o); };
  add('', 'Smart mix (reviews + new)');
  for (const x of sets) {
    const c = setCounts(x);
    const done = c.known + c.mastered;
    add(x.id, `Set ${x.num}: ${x.label} (${done}/${x.ids.length} known)`);
  }
}

function renderPhrases() {
  $('catToggles').innerHTML = '';
  for (const c of cats) {
    const l = document.createElement('label');
    const cb = document.createElement('input');
    cb.type = 'checkbox'; cb.checked = !disabledCats.includes(c);
    cb.onchange = () => {
      disabledCats = cb.checked ? disabledCats.filter((x) => x !== c) : [...disabledCats, c];
      saveCats(); renderStats();
    };
    l.append(cb, ' ', c);
    $('catToggles').append(l);
  }
  const list = $('phraseList');
  list.innerHTML = '';
  for (const x of sets) {
    const g = document.createElement('div');
    g.className = 'group';
    const head = document.createElement('div');
    head.className = 'sethead';
    const c = setCounts(x);
    const h = document.createElement('h3');
    h.textContent = `Set ${x.num}: ${x.label}`;
    const sub = document.createElement('span');
    sub.className = 'muted';
    sub.textContent = `${c.known + c.mastered}/${x.ids.length} known · ${c.new} new`;
    const acts = document.createElement('div');
    acts.className = 'setacts';
    const mk = (t, fn, cls) => { const b = document.createElement('button'); b.textContent = t; b.onclick = fn; if (cls) b.className = cls; acts.append(b); return b; };
    mk(focus === x.id ? 'Practicing' : 'Practice', () => { setFocus(x.id); showTab('practice'); }, focus === x.id ? 'primary' : '');
    if (c.new) mk('I know these', () => skipSet(x));
    else mk('Reset', () => resetSet(x), 'danger');
    head.append(h, sub, acts);
    g.append(head);
    for (const p of x.ids.map((id) => byId[id])) {
      const row = document.createElement('div');
      row.className = 'prow';
      const s = statusOf(p.id);
      const btn = document.createElement('button');
      btn.className = 'play'; btn.textContent = '▶'; btn.title = 'Play';
      btn.onclick = () => { speechSynthesis.cancel(); speak(bars(p.ja), 'ja'); };
      const mid = document.createElement('div');
      mid.innerHTML = `${p.ctx ? `<div class="muted">They ask: ${esc(p.ctx.ja)} (${esc(p.ctx.en)})</div>` : ''}<div>${esc(p.en)}${p.note ? ` <span class="muted">(${esc(p.note)})</span>` : ''}</div>
        <div class="pj">${esc(bars(p.ja))}</div>
        <div class="pr">${esc(segs(p.romaji).join(' '))}</div>`;
      const chip = document.createElement('span');
      chip.className = `status-chip ${s}`; chip.textContent = s;
      row.append(btn, mid, chip);
      g.append(row);
    }
    list.append(g);
  }
}
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function renderVoiceSelects() {
  const fill = (sel, prefix, current) => {
    sel.innerHTML = '<option value="">Automatic</option>';
    voices.filter((v) => v.lang.startsWith(prefix)).forEach((v) => {
      const o = document.createElement('option');
      o.value = v.name; o.textContent = `${v.name} (${v.lang})`;
      if (v.name === current) o.selected = true;
      sel.append(o);
    });
  };
  fill($('sJaVoice'), deck.speechLang.slice(0, 2), targetVoice());
  fill($('sEnVoice'), 'en', settings.enVoice);
}

function renderSettings() {
  $('sNew').value = settings.newPerSession;
  $('sStrict').value = String(settings.strictness);
  $('sRate').value = settings.rate; $('sRateVal').textContent = `${settings.rate}×`;
  $('sListen').value = settings.listenSecs; $('sListenVal').textContent = `${settings.listenSecs}s`;
  $('sRomaji').checked = settings.romaji;
  $('sEcho').checked = settings.echo;
}
function bindSettings() {
  const set = (k, v) => { settings[k] = v; saveSettings(); renderSettings(); };
  $('sNew').onchange = (e) => set('newPerSession', Math.max(0, Math.min(50, parseInt(e.target.value, 10) || 0)));
  $('sStrict').onchange = (e) => set('strictness', parseFloat(e.target.value));
  $('sJaVoice').onchange = (e) => set(`voice_${deck.code}`, e.target.value);
  $('sEnVoice').onchange = (e) => set('enVoice', e.target.value);
  $('sRate').oninput = (e) => set('rate', parseFloat(e.target.value));
  $('sListen').oninput = (e) => set('listenSecs', parseInt(e.target.value, 10));
  $('sRomaji').onchange = (e) => set('romaji', e.target.checked);
  $('sEcho').onchange = (e) => set('echo', e.target.checked);
  $('btnTestVoice').onclick = async () => {
    speechSynthesis.cancel();
    await speak('How do you say hello?', 'en');
    await speak(deck.testPhrase, 'ja');
  };
  $('btnTestMic').onclick = async () => {
    if (running) pause();
    $('micTest').textContent = 'Listening… say こんにちは';
    const r = await listen(6);
    $('micTest').textContent = r.alts.length
      ? `Heard: ${r.alts.join(' / ')}`
      : `Heard nothing${r.error ? ` (${r.error})` : ''}.`;
  };
  $('btnExport').onclick = () => {
    const blob = new Blob([JSON.stringify({ deck: deck.code, progress, disabledCats }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `phrase-coach-${deck.code}-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
  };
  $('fileImport').onchange = async (e) => {
    const f = e.target.files[0]; if (!f) return;
    try {
      const data = JSON.parse(await f.text());
      if (data.deck !== deck.code || typeof data.progress !== 'object') throw new Error('Not a progress file for this language');
      progress = data.progress; disabledCats = data.disabledCats || [];
      progress = cleanProgress(progress);
      saveProgress(); saveCats(); queue = []; renderAll();
      if (syncCfg.token) syncNow({ overwrite: true });
      alert('Progress imported.');
    } catch (err) { alert('Import failed: ' + err.message); }
    e.target.value = '';
  };
  $('btnReset').onclick = () => {
    if (!confirm(syncCfg.token ? 'Erase all progress for this language on every synced device? This cannot be undone.' : 'Erase all progress for this language? This cannot be undone.')) return;
    stopActivity(); progress = {}; queue = []; cur = null; saveProgress(); clearCard();
    if (syncCfg.token) syncNow({ overwrite: true });
    $('en').textContent = `Press Start, then answer out loud in ${deck.name}.`;
    renderAll();
  };
}

function showTab(name) {
  document.querySelectorAll('.tab').forEach((x) => x.classList.toggle('active', x.dataset.tab === name));
  document.querySelectorAll('.panel').forEach((p) => p.classList.toggle('active', p.id === `tab-${name}`));
  if (name === 'phrases') renderPhrases();
  if (name === 'practice') renderFocus();
  window.scrollTo(0, 0);
}
document.querySelectorAll('.tab').forEach((b) => { b.onclick = () => showTab(b.dataset.tab); });
$('focusSel').onchange = (e) => setFocus(e.target.value);

function renderAll() { renderStats(); renderPhrases(); renderSettings(); renderFocus(); }


// ---------- sync between devices (secret GitHub Gist) ----------
// The token lives only in this browser's localStorage and is only ever sent to api.github.com.
// It needs nothing but the "gist" scope. Remote data is validated before use.
const SYNC_KEY = 'phrasecoach.sync';
const GIST_FILE = 'phrase-coach-progress.json';
const GIST_DESC = 'Phrase Coach progress (synced)';
let syncCfg = load(SYNC_KEY, { token: '', gistId: '', lastSync: 0 });
const saveSync = () => localStorage.setItem(SYNC_KEY, JSON.stringify(syncCfg));
let syncing = false, syncTimer = null, syncMsg = '';

async function ghApi(path, opts = {}) {
  const r = await fetch('https://api.github.com' + path, {
    method: opts.method || 'GET',
    headers: {
      Authorization: 'Bearer ' + syncCfg.token,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      ...(opts.body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: opts.body ? JSON.stringify(opts.body) : undefined,
    cache: 'no-store',
    referrerPolicy: 'no-referrer',
  });
  if (r.status === 401) throw new Error('token rejected (expired or revoked?)');
  if (r.status === 403 || r.status === 404) throw new Error('token lacks gist access');
  if (!r.ok) throw new Error('GitHub error ' + r.status);
  return r.json();
}

// Only keep well-formed records: known numeric fields, short string alternatives, known phrase ids.
function cleanRecord(x) {
  if (!x || typeof x !== 'object') return null;
  const num = (v, lo, hi, d) => (typeof v === 'number' && isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d);
  return {
    reps: num(x.reps, 0, 1000, 0), ef: num(x.ef, 1.3, 5, 2.5), interval: num(x.interval, 0, 36500, 0),
    due: num(x.due, 0, 1e13, 0), seen: num(x.seen, 0, 1e6, 0), lapses: num(x.lapses, 0, 1e6, 0),
    last: num(x.last, 0, 1e13, 0),
    alts: Array.isArray(x.alts) ? x.alts.filter((a) => typeof a === 'string' && a.length <= 60 && !/[<>&"'`\\]/.test(a)).slice(0, 10) : [],
  };
}
function cleanProgress(obj) {
  const out = {};
  if (!obj || typeof obj !== 'object') return out;
  for (const [id, rec] of Object.entries(obj)) {
    if (!Object.prototype.hasOwnProperty.call(byId, id)) continue;
    const c = cleanRecord(rec);
    if (c) out[id] = c;
  }
  return out;
}
// Per phrase, the most recently practiced copy wins; learned alternatives are combined.
function mergeProgress(local, remote) {
  const out = {};
  for (const id of new Set([...Object.keys(local), ...Object.keys(remote)])) {
    const a = local[id], b = remote[id];
    if (!a || !b) { out[id] = a || b; continue; }
    const win = (b.last || 0) > (a.last || 0) ? b : a;
    out[id] = { ...win, alts: [...new Set([...(a.alts || []), ...(b.alts || [])])].slice(0, 10) };
  }
  return out;
}

async function findOrCreateGist() {
  if (syncCfg.gistId) return syncCfg.gistId;
  for (let page = 1; page <= 5; page++) {
    const list = await ghApi(`/gists?per_page=100&page=${page}`);
    const g = list.find((x) => x.files && x.files[GIST_FILE]);
    if (g) return g.id;
    if (list.length < 100) break;
  }
  const g = await ghApi('/gists', {
    method: 'POST',
    body: { description: GIST_DESC, public: false, files: { [GIST_FILE]: { content: JSON.stringify({ version: 1, decks: {} }) } } },
  });
  return g.id;
}

async function syncNow({ overwrite = false } = {}) {
  if (!syncCfg.token || syncing) return;
  syncing = true;
  setSyncMsg('Syncing…');
  try {
    let id;
    try { id = await findOrCreateGist(); syncCfg.gistId = id; }
    catch (e) { throw e; }
    let gist;
    try { gist = await ghApi('/gists/' + encodeURIComponent(id)); }
    catch (e) { syncCfg.gistId = ''; saveSync(); throw e; } // gist deleted? look again next time
    let remote = { version: 1, decks: {} };
    const f = gist.files && gist.files[GIST_FILE];
    if (f && typeof f.content === 'string' && f.content.length < 2e6) {
      try { const parsed = JSON.parse(f.content); if (parsed && typeof parsed === 'object') remote = parsed; } catch {}
    }
    if (!remote.decks || typeof remote.decks !== 'object') remote.decks = {};
    const remoteProg = cleanProgress(remote.decks[deck.code]?.progress);
    const merged = overwrite ? cleanProgress(progress) : mergeProgress(cleanProgress(progress), remoteProg);
    progress = merged;
    saveProgress();
    const out = JSON.stringify({ ...remote, version: 1, updated: Date.now(), decks: { ...remote.decks, [deck.code]: { progress: merged } } });
    if (overwrite || JSON.stringify(merged) !== JSON.stringify(remoteProg)) {
      await ghApi('/gists/' + encodeURIComponent(id), { method: 'PATCH', body: { files: { [GIST_FILE]: { content: out } } } });
    }
    syncCfg.lastSync = Date.now();
    saveSync();
    setSyncMsg('');
    renderStats();
  } catch (e) {
    setSyncMsg('Sync failed: ' + e.message);
  } finally {
    syncing = false;
    renderSync();
  }
}
function scheduleSync(ms = 5000) {
  if (!syncCfg.token) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => syncNow(), ms);
}
function setSyncMsg(t) { syncMsg = t; renderSync(); }
function renderSync() {
  const on = !!syncCfg.token;
  $('syncOff').classList.toggle('hidden', on);
  $('syncOn').classList.toggle('hidden', !on);
  const when = syncCfg.lastSync ? new Date(syncCfg.lastSync).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' }) : 'not yet';
  $('syncState').textContent = syncMsg || `Connected · last synced ${when}`;
  $('syncLine').textContent = on ? (syncMsg || `Synced ${when}`) : '';
}
function bindSync() {
  $('btnSyncConnect').onclick = async () => {
    const t = $('syncToken').value.trim();
    $('syncToken').value = '';
    if (!/^(ghp_|github_pat_)[A-Za-z0-9_]{20,}$/.test(t)) { setSyncMsg(''); $('syncHelp').textContent = "That doesn't look like a GitHub token."; return; }
    syncCfg = { token: t, gistId: '', lastSync: 0 };
    saveSync();
    $('syncHelp').textContent = '';
    await syncNow();
    if (!syncCfg.lastSync) { syncCfg = { token: '', gistId: '', lastSync: 0 }; saveSync(); $('syncHelp').textContent = syncMsg; syncMsg = ''; renderSync(); }
  };
  $('btnSyncNow').onclick = () => syncNow();
  $('btnSyncOff').onclick = () => {
    if (!confirm('Disconnect sync on this device? Your progress stays here and in the Gist.')) return;
    syncCfg = { token: '', gistId: '', lastSync: 0 }; saveSync(); syncMsg = ''; renderSync();
  };
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && !running) syncNow();
    if (document.visibilityState === 'hidden') { clearTimeout(syncTimer); syncNow(); }
  });
}

// ---------- init ----------
// language picker: each language keeps its own progress; switching reloads the page
for (const d of DECKS) {
  const o = document.createElement('option');
  o.value = d.code; o.textContent = d.name; o.selected = d === deck;
  $('langSel').append(o);
}
$('langSel').onchange = (e) => {
  stopActivity();
  localStorage.setItem(LANG_KEY, e.target.value);
  location.reload();
};
document.documentElement.lang = deck.code;
$('en').textContent = `Press Start, then answer out loud in ${deck.name}.`;
$('voiceLabel').firstChild.textContent = `${deck.name} voice `;
$('romajiRow').classList.toggle('hidden', !deck.romanized);
$('romajiRow').lastChild.textContent = ` Show ${deck.romanLabel || 'romaji'}`;
for (const [k, [say, sub]] of Object.entries(deck.commandHelp)) {
  $(`cmd_${k}`).textContent = say;
  $(`cmd_${k}_sub`).textContent = sub ? `(${sub})` : '';
}
const problems = [];
if (!SR) problems.push('This browser has no speech recognition. Use Chrome (desktop or Android) or Safari.');
if (!('speechSynthesis' in window)) problems.push('This browser cannot speak. Use Chrome or Safari.');
if (location.protocol === 'file:') problems.push('Open this through a local server (see README) so the microphone permission sticks.');
if (problems.length) { $('support').innerHTML = problems.map(esc).join('<br>'); $('support').classList.remove('hidden'); }
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
bindSettings();
bindSync();
renderAll();
renderSync();
if (syncCfg.token) syncNow();

// exposed for debugging in the console
window.phraseCoach = { matchScore: (text, id) => matchScore([text], byId[id]), deck, progress: () => progress };
})();
