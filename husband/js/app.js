/* Husband Quest engine: state, router, screens. Plain script (shares consts with content-*.js). */
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const dayNum = s => Math.round(new Date(s + 'T00:00:00').getTime() / 864e5);
const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };

/* ---------- state ---------- */
const KEY = 'hq-state-v1';
let S = Object.assign({
  name: '', wife: '', xp: 0, gems: 50, done: [], streak: 0, best: 0, last: '', freezes: 1, goal: 50, dayXp: {}, mute: false,
  deeds: {}, deedTotal: 0, deedCount: {}, calms: 0, cooked: 0, listened: 0, bestCombo: 0, badges: [], hat: 'none', hats: ['none'],
  mistakes: [], q: {}, lessonsSinceChest: 0, favs: [], bookPos: {}, journal: []
}, JSON.parse(localStorage.getItem(KEY) || '{}'));
const save = () => localStorage.setItem(KEY, JSON.stringify(S));

const level = xp => Math.floor(Math.sqrt(xp / 25));
const lvlXp = l => l * l * 25;
const rank = () => { const l = level(S.xp); let r = RANKS[0][1]; for (const [m, n] of RANKS) if (l >= m) r = n; return r; };
const worldDone = (St, id) => WORLDS.find(w => w.id === id).lessons.every(l => St.done.includes(l.id));
const allLessons = () => WORLDS.flatMap(w => w.lessons.map(l => Object.assign({ w }, l)));
const wifeName = () => S.wife || 'your wife';

function touchStreak() {
  const t = today();
  if (S.last === t) return;
  const gap = S.last ? dayNum(t) - dayNum(S.last) : 1;
  if (gap === 1) S.streak++;
  else if (gap === 2 && S.freezes > 0) { S.freezes--; S.streak++; setTimeout(() => toast('🧊 Streak freeze used. Your streak is safe!'), 800); }
  else S.streak = 1;
  S.last = t; S.best = Math.max(S.best, S.streak);
}
function addXp(n, x, y) {
  const before = level(S.xp);
  S.xp += n; const t = today(); S.dayXp[t] = (S.dayXp[t] || 0) + n; touchStreak(); save();
  flyText('+' + n + ' XP', x, y);
  if (level(S.xp) > before) setTimeout(() => { SFX.levelup(); confetti(180); toast('<b>⬆️ Level ' + level(S.xp) + '!</b><br>' + esc(rank())); }, 700);
  checkBadges();
}

/* ---------- daily quests ---------- */
const QUEST_POOL = [
  { id: 'lesson', t: 'Finish 2 lessons', n: 2 },
  { id: 'deed', t: 'Log 3 real deeds', n: 3 },
  { id: 'perfect', t: 'Finish a lesson with no mistakes', n: 1 },
  { id: 'calm', t: 'Do a 1-minute calm breath', n: 1 },
  { id: 'cookview', t: 'Open a recipe in the Cook tab', n: 1 },
  { id: 'listen', t: 'Play an audiobook chapter', n: 1 },
  { id: 'ask', t: 'Ask her today’s love question', n: 1 },
  { id: 'combo', t: 'Get a 5-answer combo', n: 1 }
];
function quests() {
  const t = today();
  if (!S.q || S.q.day !== t) {
    const h = hash(t); const pool = QUEST_POOL.slice(); const pick = [];
    for (let i = 0; i < 3; i++) pick.push(pool.splice((h >> (i * 5)) % pool.length, 1)[0].id);
    S.q = { day: t, pick, c: {}, claimed: [], allPaid: 0 }; save();
  }
  return S.q;
}
function quest(id, n = 1) {
  const q = quests(); if (!q.pick.includes(id)) return;
  q.c[id] = (q.c[id] || 0) + n;
  const def = QUEST_POOL.find(d => d.id === id);
  if (q.c[id] >= def.n && !q.claimed.includes(id)) {
    q.claimed.push(id); S.gems += 15; setTimeout(() => { SFX.coin(); toast('<b>✅ Quest done:</b> ' + esc(def.t) + '<br>+15 💎'); }, 400);
    if (q.claimed.length === q.pick.length && !q.allPaid) { q.allPaid = 1; S.gems += 30; setTimeout(() => { SFX.badge(); confetti(90); toast('<b>🏆 All daily quests done!</b><br>Bonus +30 💎'); }, 1400); }
  }
  save();
}

/* ---------- sound + fx ---------- */
let AC;
function tone(f, d = .12, type = 'sine', v = .08, when = 0) {
  if (S.mute) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + when;
    o.type = type; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d + .02);
  } catch (e) { }
}
const buzz = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) { } };
const SFX = {
  tap: () => tone(600, .05, 'triangle', .04),
  right: () => { tone(660, .1); tone(990, .16, 'sine', .08, .08); buzz(20); },
  wrong: () => { tone(200, .22, 'sawtooth', .05); buzz([40, 40, 40]); },
  coin: () => { tone(988, .08, 'square', .04); tone(1319, .2, 'square', .04, .07); },
  complete: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .18, 'triangle', .08, i * .1)),
  levelup: () => [392, 523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, .16, 'square', .05, i * .08)),
  badge: () => [784, 988, 1175].forEach((f, i) => tone(f, .2, 'triangle', .07, i * .12)),
  chest: () => [300, 400, 500, 700, 900].forEach((f, i) => tone(f, .1, 'square', .04, i * .06)),
  breathe: () => tone(432, .6, 'sine', .05)
};
function toast(html, ms = 2800) {
  let box = $('#toasts'); if (!box) { box = document.createElement('div'); box.id = 'toasts'; document.body.appendChild(box); }
  const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = html; box.appendChild(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 400); }, ms);
}
function flyText(txt, x, y) {
  const f = document.createElement('div'); f.className = 'fly'; f.textContent = txt;
  f.style.left = (x || innerWidth / 2) + 'px'; f.style.top = (y || innerHeight * .18) + 'px';
  document.body.appendChild(f); setTimeout(() => f.remove(), 1200);
}
function flash(ok) { const f = document.createElement('div'); f.className = 'edge ' + (ok ? 'ok' : 'bad'); document.body.appendChild(f); setTimeout(() => f.remove(), 500); }
function confetti(n = 120) {
  const c = document.createElement('canvas'); c.className = 'confetti'; document.body.appendChild(c);
  const x = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
  const cols = ['#f472b6', '#facc15', '#22c55e', '#60a5fa', '#f97316', '#a78bfa'];
  const P = Array.from({ length: n }, () => ({ x: Math.random() * c.width, y: -20 - Math.random() * c.height * .5, vx: (Math.random() - .5) * 4, vy: 2 + Math.random() * 4, r: 4 + Math.random() * 6, c: cols[Math.random() * 6 | 0], a: Math.random() * 6, heart: Math.random() < .3 }));
  let f = 0;
  (function loop() {
    x.clearRect(0, 0, c.width, c.height);
    P.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .05; p.a += .1; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c;
      if (p.heart) { x.font = (p.r * 2.4) + 'px sans-serif'; x.fillText('♥', -p.r, p.r); } else x.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * .6); x.restore(); });
    if (++f < 180) requestAnimationFrame(loop); else c.remove();
  })();
}

/* ---------- mascot (inline SVG "Noor") ---------- */
function mascot(mood = 'idle', size = 92) {
  const hat = (HATS.find(h => h.id === S.hat) || HATS[0]).e;
  const eyes = { idle: '<circle cx="38" cy="50" r="5"/><circle cx="62" cy="50" r="5"/>', happy: '<path d="M32 51q6-8 12 0M56 51q6-8 12 0" stroke="#1e1b4b" stroke-width="4" fill="none" stroke-linecap="round"/>', sad: '<circle cx="38" cy="52" r="4"/><circle cx="62" cy="52" r="4"/><path d="M30 42l12 4M70 42l-12 4" stroke="#1e1b4b" stroke-width="3"/>', wow: '<circle cx="38" cy="50" r="7"/><circle cx="62" cy="50" r="7"/>' }[mood];
  const mouth = { idle: '<path d="M42 66q8 6 16 0" stroke="#1e1b4b" stroke-width="4" fill="none" stroke-linecap="round"/>', happy: '<path d="M38 63q12 14 24 0z" fill="#be123c"/>', sad: '<path d="M42 70q8-7 16 0" stroke="#1e1b4b" stroke-width="4" fill="none" stroke-linecap="round"/>', wow: '<ellipse cx="50" cy="68" rx="6" ry="7" fill="#be123c"/>' }[mood];
  return `<div class="mascot ${mood}" style="width:${size}px;height:${size}px">${hat ? `<span class="hat">${hat}</span>` : ''}
  <svg viewBox="-4 -8 108 116" width="${size}" height="${size}"><path d="M50 98C18 76 2 58 2 36 2 18 16 4 32 4c8 0 14 4 18 10 4-6 10-10 18-10 16 0 30 14 30 32 0 22-16 40-48 62z" fill="#fb7185" stroke="#be123c" stroke-width="3"/>
  <ellipse cx="28" cy="26" rx="8" ry="5" fill="#fff" opacity=".45"/><g fill="#1e1b4b" class="eyes">${eyes}</g>${mouth}
  <circle cx="26" cy="62" r="6" fill="#f43f5e" opacity=".5"/><circle cx="74" cy="62" r="6" fill="#f43f5e" opacity=".5"/></svg></div>`;
}
const GREET = () => [
  `Assalamu alaykum, ${esc(S.name || 'champ')}! Ready to level up for ${esc(wifeName())}?`,
  'The strong man controls himself when angry. Let’s train. 💪',
  'Small deeds, big love. Did you thank her today?',
  '“The best of you are the best to their wives.” Let’s go!',
  'Unlimited hearts here. Mistakes just make you stronger.',
  'Ego down, love up. ⬆️'
][(Date.now() / 6e4 | 0) % 6];

/* ---------- router ---------- */
const routes = {};
function go(h) { location.hash = h; }
function reload() { history.replaceState(null, '', location.hash || '#home'); render(); }
function render() {
  const [r, arg] = (location.hash.slice(1) || 'home').split('/');
  const old = $('#app'); const app = document.createElement('div'); app.id = 'app'; old.replaceWith(app);
  if (!S.name && r !== 'welcome') return routes.welcome(app);
  (routes[r] || routes.home)(app, arg ? decodeURIComponent(arg) : '');
  window.scrollTo(0, 0);
}
addEventListener('hashchange', render);

function shell(app, active, body) {
  const l = level(S.xp), cur = lvlXp(l), nxt = lvlXp(l + 1), dx = S.dayXp[today()] || 0;
  app.innerHTML = `<header class="top"><a href="#profile" class="me">${mascot('idle', 38)}</a>
  <div class="stats"><span title="Streak">🔥 ${S.streak}</span><span title="Gems">💎 ${S.gems}</span><span title="Hearts: unlimited">❤️ ∞</span></div>
  <a href="#calm" class="sos">🧯 SOS</a></header>
  <div class="lvl"><b>Lv ${l}</b> <span>${esc(rank())}</span><div class="bar"><i style="width:${Math.min(100, (S.xp - cur) / (nxt - cur) * 100)}%"></i></div></div>
  <main>${body}</main><div class="navspace"></div>
  <nav class="tabs">${[['home', '🏠', 'Home'], ['learn', '🗺️', 'Quest'], ['deeds', '💝', 'Deeds'], ['cook', '🍳', 'Cook'], ['books', '🎧', 'Books']].map(([h, e, n]) => `<a href="#${h}" class="${active === h ? 'on' : ''}"><span>${e}</span>${n}</a>`).join('')}</nav>`;
  if (dx >= S.goal && !S['goal' + today()]) { S['goal' + today()] = 1; S.gems += 10; save(); setTimeout(() => { SFX.badge(); toast('<b>🎯 Daily goal hit!</b> +10 💎'); }, 500); }
}

/* ---------- welcome ---------- */
routes.welcome = app => {
  app.innerHTML = `<div class="welcome">${mascot('happy', 130)}<h1>Husband Quest</h1><p class="sub">Become the best husband in the world, the Sunnah way. Game on.</p>
  <label>Your name<input id="nm" maxlength="24" placeholder="e.g. Akmal" value="${esc(S.name)}"></label>
  <label>Your wife’s name (for personal reminders, stays on this phone)<input id="wf" maxlength="24" placeholder="optional"></label>
  <label>Daily XP goal<select id="gl"><option value="30">Chill · 30</option><option value="50" selected>Regular · 50</option><option value="100">Serious · 100</option><option value="200">Insane · 200</option></select></label>
  <button class="btn big" id="start">Start my quest ▶</button></div>`;
  $('#start', app).onclick = () => { S.name = $('#nm').value.trim() || 'Champ'; S.wife = $('#wf').value.trim(); S.goal = +$('#gl').value; save(); SFX.complete(); confetti(80); go('home'); render(); };
};

/* ---------- home ---------- */
routes.home = app => {
  const q = quests(), dx = S.dayXp[today()] || 0;
  const next = allLessons().find(l => !S.done.includes(l.id));
  const lq = LOVE_Q[dayNum(today()) % LOVE_Q.length];
  const bank = Object.keys(S.deeds).filter(d => d >= dayKey(-6)).reduce((a, d) => a + S.deeds[d].length, 0);
  shell(app, 'home', `
  <div class="hero">${mascot('happy')}<div class="bubble">${GREET()}</div></div>
  <div class="card goal"><div class="row"><b>🎯 Daily goal</b><span>${Math.min(dx, S.goal)}/${S.goal} XP</span></div><div class="bar big"><i style="width:${Math.min(100, dx / S.goal * 100)}%"></i></div></div>
  ${next ? `<a class="card cta" href="#lesson/${next.id}" style="--c:${next.w.color}"><span class="em">${next.w.emoji}</span><div><small>CONTINUE · ${esc(next.w.title)}</small><b>${esc(next.title)}</b></div><span class="play">▶</span></a>` : `<div class="card cta" style="--c:#22c55e"><span class="em">🏆</span><div><small>ALL WORLDS CLEARED</small><b>Replay any lesson for XP, and keep logging deeds!</b></div></div>`}
  <div class="card"><b>⚔️ Daily quests</b>${q.pick.map(id => { const d = QUEST_POOL.find(x => x.id === id), c = Math.min(q.c[id] || 0, d.n), ok = q.claimed.includes(id); return `<div class="quest ${ok ? 'ok' : ''}"><span>${ok ? '✅' : '⬜'} ${esc(d.t)}</span><small>${c}/${d.n} · 15💎</small></div>`; }).join('')}</div>
  <div class="card love"><b>💬 Today’s love question</b><p>“${esc(lq)}”</p><button class="btn sm" id="asked" ${q.c.ask ? 'disabled' : ''}>${q.c.ask ? 'Asked ✓' : 'I asked her (+15 XP)'}</button></div>
  <div class="grid2">
    <a class="tile" href="#deeds" style="--c:#ec4899"><span>💝</span><b>${bank}</b><small>deeds this week</small></a>
    <a class="tile" href="#calm" style="--c:#ef4444"><span>🧯</span><b>${S.calms}</b><small>calm sessions</small></a>
    <a class="tile" href="#cook" style="--c:#f97316"><span>🍳</span><b>${S.cooked}</b><small>dishes cooked</small></a>
    <a class="tile" href="#review" style="--c:#a855f7"><span>🔁</span><b>${S.mistakes.length}</b><small>to review</small></a>
  </div>
  <div class="card ref"><b>📊 Marriage investment</b><p>Lessons ${S.done.length}/${allLessons().length} · Deeds logged ${S.deedTotal} · Best streak ${S.best} days</p><a class="btn sm ghost" href="#profile">Badges & shop →</a></div>`);
  $('#asked', app).onclick = e => { if (q.c.ask) return; quest('ask'); q.c.ask = q.c.ask || 1; save(); SFX.right(); addXp(15, e.clientX, e.clientY); reload(); };
};

/* ---------- learn map ---------- */
routes.learn = app => {
  shell(app, 'learn', `<h2 class="h">🗺️ The Quest</h2><p class="muted">9 worlds. Each lesson = short cards, then a quiz. Boss levels unlock chests.</p>
  ${WORLDS.map((w, wi) => { const n = w.lessons.filter(l => S.done.includes(l.id)).length;
    return `<section class="world" style="--c:${w.color}"><div class="wh"><span class="em">${w.emoji}</span><div><small>WORLD ${wi + 1}</small><b>${esc(w.title)}</b><p>${esc(w.desc)}</p></div><span class="pill">${n}/${w.lessons.length}</span></div>
    <div class="path">${w.lessons.map((l, i) => { const d = S.done.includes(l.id), boss = /^Boss|^Final/.test(l.title);
      const isNext = !d && allLessons().find(x => !S.done.includes(x.id))?.id === l.id;
      return `<a class="node ${d ? 'done' : ''} ${boss ? 'boss' : ''} ${isNext ? 'next' : ''}" href="#lesson/${l.id}" style="margin-left:${[0, 22, 40, 22][i % 4]}%">${isNext ? '<i class="here">START</i>' : ''}<span>${d ? '⭐' : boss ? '💀' : i + 1}</span><em>${esc(l.title)}</em></a>`; }).join('')}</div></section>`; }).join('')}
  <div class="finish">🏆 Best Husband in the World</div>`);
};

/* ---------- lesson engine (unlimited hearts) ---------- */
let L = null;
routes.lesson = (app, id) => {
  const les = allLessons().find(l => l.id === id); if (!les) return go('learn');
  L = { les, phase: 'cards', ci: 0, queue: les.qs.map((q, i) => i), wrong: 0, right: 0, combo: 0, t0: Date.now(), firstTry: new Set(), xp: 0 };
  lessonScreen(app);
};
routes.review = app => {
  if (!S.mistakes.length) { shell(app, 'home', `<div class="empty">${mascot('happy')}<h3>No mistakes to review!</h3><p>Wrong answers from lessons land here.</p><a class="btn" href="#learn">Back to the quest</a></div>`); return; }
  const qs = S.mistakes.slice(0, 8).map(k => { const [lid, i] = k.split(':'); const l = allLessons().find(x => x.id === lid); return l && Object.assign({ key: k }, l.qs[+i]); }).filter(Boolean);
  L = { les: { id: '_review', title: 'Mistake review', w: { color: '#a855f7', emoji: '🔁', title: 'Review' }, cards: [], qs }, phase: 'q', ci: 0, queue: qs.map((q, i) => i), wrong: 0, right: 0, combo: 0, t0: Date.now(), firstTry: new Set(), xp: 0 };
  lessonScreen(app);
};
function lessonScreen(app) {
  const { les } = L;
  const total = les.cards.length + les.qs.length, doneN = (L.phase === 'cards' ? L.ci : les.cards.length + (les.qs.length - new Set(L.queue).size));
  app.innerHTML = `<div class="lesson" style="--c:${les.w.color}"><div class="lhead"><a href="#learn" class="x">✕</a><div class="bar big"><i style="width:${doneN / total * 100}%"></i></div><span class="hearts">❤️∞</span></div><div id="stage"></div></div>`;
  const st = $('#stage', app);
  if (L.phase === 'cards') {
    const c = les.cards[L.ci];
    st.innerHTML = `<div class="lcard pop"><small>${les.w.emoji} ${esc(les.w.title)} · card ${L.ci + 1}/${les.cards.length}</small><h2>${esc(c.t)}</h2><p>${esc(c.b)}</p><cite>📖 ${esc(c.src)}</cite></div>
    <div class="foot"><button class="btn big" id="nx">${L.ci + 1 < les.cards.length ? 'Next →' : 'Start quiz ⚔️'}</button></div>`;
    $('#nx').onclick = () => { SFX.tap(); L.ci++; if (L.ci >= les.cards.length) L.phase = 'q'; lessonScreen(app); };
    return;
  }
  if (!L.queue.length) return finishLesson(app);
  const qi = L.queue[0], q = les.qs[qi];
  if (q.type === 'order') {
    const shuffled = q.items.map((t, i) => ({ t, i })).sort(() => Math.random() - .5); let picked = [];
    st.innerHTML = `<div class="qrow">${mascot('idle', 64)}<div class="bubble q">${esc(q.q)}</div></div><div class="slots" id="slots"></div><div class="chips" id="chips">${shuffled.map(s => `<button class="chip" data-i="${s.i}">${esc(s.t)}</button>`).join('')}</div>
    <div class="foot"><button class="btn big" id="ck" disabled>Check</button></div>`;
    const draw = () => { $('#slots').innerHTML = picked.map((i, n) => `<button class="chip in" data-n="${n}">${n + 1}. ${esc(q.items[i])}</button>`).join('') || '<span class="muted">Tap the steps in the right order</span>';
      $$('#chips .chip').forEach(b => b.disabled = picked.includes(+b.dataset.i)); $('#ck').disabled = picked.length !== q.items.length;
      $$('#slots .chip').forEach(b => b.onclick = () => { picked.splice(+b.dataset.n, 1); SFX.tap(); draw(); }); };
    $$('#chips .chip').forEach(b => b.onclick = () => { picked.push(+b.dataset.i); SFX.tap(); draw(); }); draw();
    $('#ck').onclick = () => answer(app, picked.every((v, i) => v === i), q, qi, q.items.map((t, i) => (i + 1) + '. ' + t).join('<br>'));
  } else {
    const ord = q.o.map((_, i) => i).sort(() => Math.random() - .5);
    st.innerHTML = `<div class="qrow">${mascot('idle', 64)}<div class="bubble q">${esc(q.q)}</div></div><div class="opts">${ord.map((i, n) => `<button class="opt" data-i="${i}"><b>${'ABCD'[n]}</b>${esc(q.o[i])}</button>`).join('')}</div>
    <div class="foot"><button class="btn big" id="ck" disabled>Check</button></div>`;
    let sel = -1;
    $$('.opt').forEach(b => b.onclick = () => { sel = +b.dataset.i; $$('.opt').forEach(x => x.classList.toggle('sel', x === b)); $('#ck').disabled = false; SFX.tap(); });
    $('#ck').onclick = () => { $$('.opt').forEach(x => { const i = +x.dataset.i; x.disabled = true; if (i === q.a) x.classList.add('right'); else if (i === sel) x.classList.add('bad'); else x.classList.add('dim'); }); answer(app, sel === q.a, q, qi, esc(q.o[q.a])); };
  }
}
function answer(app, ok, q, qi, correctHtml) {
  const key = (q.key) || (L.les.id + ':' + qi);
  L.queue.shift();
  if (ok) {
    L.right++; L.combo++; S.bestCombo = Math.max(S.bestCombo, L.combo); SFX.right(); flash(true);
    const gain = 10 + Math.min(L.combo, 10); L.xp += gain; flyText('+' + gain + ' XP');
    if ([3, 5, 8, 12].includes(L.combo)) { toast(`<b>⚡ ${L.combo} COMBO!</b>`); tone(1200, .15, 'square', .05); }
    if (L.combo === 5) quest('combo');
    if (L.les.id === '_review') S.mistakes = S.mistakes.filter(k => k !== key);
  } else {
    if (L.combo >= 3) toast('💔 Combo lost. No hearts lost though!');
    L.wrong++; L.combo = 0; SFX.wrong(); flash(false); L.queue.push(qi); L.firstTry.add(qi);
    if (!S.mistakes.includes(key) && L.les.id !== '_review') S.mistakes.push(key);
  }
  save();
  const sheet = document.createElement('div'); sheet.className = 'sheet ' + (ok ? 'ok' : 'bad');
  sheet.innerHTML = `<div class="srow">${mascot(ok ? 'happy' : 'sad', 56)}<div><b>${ok ? ['Masha’Allah!', 'Spot on!', 'Barakallahu feek!', 'Husband goals!', 'Excellent!'][Math.random() * 5 | 0] : 'Not quite. It’ll come back later.'}</b>${ok ? '' : `<p class="ans">Answer: ${correctHtml}</p>`}<p>${esc(q.why || '')}</p></div></div><button class="btn big" id="cont">Continue</button>`;
  $('.lesson').appendChild(sheet); $('.foot').style.visibility = 'hidden';
  $('#cont').onclick = () => { SFX.tap(); lessonScreen(app); };
}
function finishLesson(app) {
  const secs = Math.round((Date.now() - L.t0) / 1000), acc = Math.round(L.right / (L.right + L.wrong) * 100) || 100;
  const first = L.les.id !== '_review' && !S.done.includes(L.les.id);
  let bonus = first ? 20 : 5; if (!L.wrong) bonus += 10;
  const total = L.xp + bonus, gems = first ? 5 + (L.wrong ? 0 : 5) : 2;
  if (first) { S.done.push(L.les.id); S.lessonsSinceChest++; }
  S.gems += gems; save();
  if (L.les.id !== '_review') { quest('lesson'); if (!L.wrong) quest('perfect'); }
  const chest = first && (S.lessonsSinceChest >= 3 || /^Boss|^Final/.test(L.les.title));
  if (chest) S.lessonsSinceChest = 0;
  app.innerHTML = `<div class="finishscr" style="--c:${L.les.w.color}"><div class="rays"></div>${mascot('happy', 140)}<h1>${L.les.id === '_review' ? 'Review done!' : 'Lesson complete!'}</h1>
  <div class="fstats"><div><small>XP</small><b id="cnt">0</b></div><div><small>Accuracy</small><b>${acc}%</b></div><div><small>Time</small><b>${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}</b></div></div>
  <p class="muted">+${gems} 💎 ${!L.wrong ? '· Flawless bonus +10 XP ✨' : ''}</p>
  <div class="foot"><button class="btn big" id="done">${chest ? 'Open chest 🎁' : 'Continue'}</button></div></div>`;
  SFX.complete(); confetti(); addXp(total);
  let c = 0; const step = Math.max(1, Math.ceil(total / 30)); const iv = setInterval(() => { c = Math.min(total, c + step); const el = $('#cnt'); if (el) el.textContent = c; if (c >= total) clearInterval(iv); }, 30);
  $('#done').onclick = () => { if (chest) openChest(); else go('learn'); };
}
function openChest() {
  const loot = [20, 30, 40, 50, 75][Math.random() * 5 | 0]; const frz = Math.random() < .3;
  S.gems += loot; if (frz) S.freezes++; save();
  const o = document.createElement('div'); o.className = 'modal';
  o.innerHTML = `<div class="mbox"><div class="chest-big">🎁</div><h2>Treasure!</h2><p>+${loot} 💎 ${frz ? '<br>+1 🧊 streak freeze' : ''}</p><button class="btn big">Awesome</button></div>`;
  document.body.appendChild(o); SFX.chest(); setTimeout(() => { $('.chest-big', o).textContent = '💰'; confetti(110); }, 600);
  $('button', o).onclick = () => { o.remove(); go('learn'); };
}

/* ---------- deeds / love bank ---------- */
function dayKey(off) { const d = new Date(); d.setDate(d.getDate() + off); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
routes.deeds = app => {
  const t = today(), mine = S.deeds[t] || [];
  const week = Array.from({ length: 7 }, (_, i) => dayKey(i - 6)).map(d => ({ d, n: (S.deeds[d] || []).length }));
  const cats = [...new Set(DEEDS.map(d => d.cat))];
  shell(app, 'deeds', `<h2 class="h">💝 Love Bank</h2><p class="muted">The real game. Tick what you actually did for ${esc(wifeName())} today. Gottman’s target is 5 positives for every negative.</p>
  <div class="card"><div class="row"><b>Today: ${mine.length} deposit${mine.length === 1 ? '' : 's'}</b><span>${mine.length >= 5 ? '✅ 5:1 hit' : (5 - mine.length) + ' more to hit 5'}</span></div>
  <div class="week">${week.map(w => `<div><i style="height:${Math.min(100, w.n * 12)}%"></i><small>${'SMTWTFS'[new Date(w.d + 'T00:00').getDay()]}</small></div>`).join('')}</div></div>
  ${cats.map(c => `<h3 class="cat">${c}</h3>` + DEEDS.filter(d => d.cat === c).map(d => `<button class="deed ${mine.includes(d.id) ? 'on' : ''}" data-id="${d.id}"><span class="e">${d.e}</span><span class="t">${esc(d.t)}</span><span class="x">${mine.includes(d.id) ? '✓' : '+' + d.xp}</span></button>`).join('')).join('')}
  <div class="card"><b>📝 Reflection journal</b><p class="muted">Private, on this phone only. What went well? Where did anger or ego show up?</p><textarea id="jr" rows="3" placeholder="Today I…"></textarea><button class="btn sm" id="js">Save (+10 XP)</button>
  ${S.journal.slice(-3).reverse().map(j => `<div class="jent"><small>${j.d}</small>${esc(j.t)}</div>`).join('')}</div>`);
  $$('.deed', app).forEach(b => b.onclick = e => {
    const id = b.dataset.id, d = DEEDS.find(x => x.id === id), arr = S.deeds[t] = S.deeds[t] || [];
    if (arr.includes(id)) { S.deeds[t] = arr.filter(x => x !== id); S.deedTotal--; S.deedCount[id]--; S.xp = Math.max(0, S.xp - d.xp); S.dayXp[t] = Math.max(0, (S.dayXp[t] || 0) - d.xp); save(); return reload(); }
    arr.push(id); S.deedTotal++; S.deedCount[id] = (S.deedCount[id] || 0) + 1; SFX.coin(); quest('deed');
    if (arr.length === 5) { setTimeout(() => { confetti(120); toast('<b>💯 5:1 ratio hit today!</b> +10 💎'); }, 300); S.gems += 10; }
    addXp(d.xp, e.clientX, e.clientY); reload();
  });
  $('#js', app).onclick = e => { const v = $('#jr').value.trim(); if (!v) return; S.journal.push({ d: t, t: v.slice(0, 1000) }); save(); addXp(10, e.clientX, e.clientY); reload(); };
};

/* ---------- calm / anger SOS ---------- */
let calmTimer = null;
routes.calm = app => {
  clearInterval(calmTimer);
  shell(app, '', `<h2 class="h">🧯 Anger SOS</h2><p class="muted">Feeling the heat? Follow the Sunnah protocol right now.</p>
  <div class="card steps"><div>1️⃣ Say: <b>A‘udhu billahi min ash-shaytan ir-rajim</b> <small>(Bukhari 6115)</small></div><div>2️⃣ If standing, <b>sit down</b>. Still angry? <b>Lie down</b>. <small>(Abu Dawud 4782)</small></div><div>3️⃣ <b>Go silent.</b> No words you can’t take back. <small>(Ahmad 2136)</small></div><div>4️⃣ Make <b>wudu</b>, or splash cold water on your face.</div><div>5️⃣ Tell her: “I need 20 minutes to calm down. I’ll come back so we can talk.”</div></div>
  <div class="card breathe"><b>🌬️ 1-minute breathing</b><p class="muted">In 4 · hold 4 · out 6. Slow breathing calms the fight-or-flight response.</p><div class="orb" id="orb"><span id="ob">Tap to start</span></div></div>
  <div class="card"><b>⏳ 20-minute cool-down</b><p class="muted">Research (Gottman) shows you need about 20 minutes for your body to stop being “flooded”. Do dhikr, walk, or read Qur’an. Don’t rehearse the argument.</p><div class="big-t" id="cd">20:00</div><button class="btn" id="cds">Start cool-down</button></div>
  <div class="card"><b>📿 Dhikr counter</b><p class="muted">SubhanAllah · Alhamdulillah · Allahu Akbar</p><button class="tap" id="dk">0</button></div>
  <div class="card warn"><b>Need more help?</b><p>If anger has ever become physical, threatening or frightening, please speak to a counsellor or a trusted imam. In Sri Lanka you can call the <b>CCCline 1333</b> (free, 24/7). Reaching out is strength.</p></div>`);
  let dk = 0; $('#dk', app).onclick = () => { dk++; $('#dk').textContent = dk; SFX.tap(); if (dk % 33 === 0) { SFX.badge(); toast('33 ✓ Masha’Allah'); } };
  $('#orb', app).onclick = () => {
    if (calmTimer) return; let s = 0; const orb = $('#orb'), ob = $('#ob');
    const ph = () => { const c = s % 14; if (c === 0) { ob.textContent = 'Breathe in…'; orb.className = 'orb in'; SFX.breathe(); } else if (c === 4) { ob.textContent = 'Hold…'; } else if (c === 8) { ob.textContent = 'Breathe out…'; orb.className = 'orb out'; } };
    ph(); calmTimer = setInterval(() => { s++; if (!$('#orb')) return clearInterval(calmTimer); if (s >= 56) { clearInterval(calmTimer); calmTimer = null; ob.textContent = 'Done 🤍'; orb.className = 'orb'; S.calms++; quest('calm'); addXp(15); return; } ph(); }, 1000);
  };
  $('#cds', app).onclick = e => {
    const btn = e.target; if (btn.dataset.on) return; btn.dataset.on = 1; btn.textContent = 'Running… stay calm';
    const end = Date.now() + 20 * 60e3; const iv = setInterval(() => { const el = $('#cd'); if (!el) return clearInterval(iv); const r = Math.max(0, end - Date.now()); el.textContent = Math.floor(r / 6e4) + ':' + String(Math.floor(r / 1e3) % 60).padStart(2, '0');
      if (!r) { clearInterval(iv); SFX.complete(); confetti(); S.calms++; addXp(30); toast('<b>You did it.</b> Now go back gently and listen first.'); btn.textContent = 'Done ✓'; } }, 1000);
  };
};

/* ---------- cook ---------- */
const MEALDB = 'https://www.themealdb.com/api/json/v1/1/';
function mealToRecipe(m) {
  const ing = []; for (let i = 1; i <= 20; i++) { const a = (m['strIngredient' + i] || '').trim(); if (a) ing.push(((m['strMeasure' + i] || '').trim() + ' ' + a).trim()); }
  const steps = (m.strInstructions || '').split(/\r?\n+|(?<=\.)\s+(?=[A-Z])/).map(s => s.replace(/^(step\s*)?\d+[.):]?\s*/i, '').trim()).filter(s => s.length > 3)
    .map(s => { const mm = s.match(/(\d+)\s*(?:-\s*\d+\s*)?(min|minute)/i), hh = s.match(/(\d+)\s*(hour|hr)/i); return [s, hh ? +hh[1] * 3600 : mm ? +mm[1] * 60 : 0]; });
  return { id: 'm' + m.idMeal, n: m.strMeal, e: '🌍', img: m.strMealThumb, area: m.strArea, ing, steps, yt: m.strYoutube };
}
let lastSearch = [];
routes.cook = app => {
  shell(app, 'cook', `<h2 class="h">🍳 Cook ANY dish</h2><p class="muted">Search thousands of free recipes from around the world, or start with the built-in classics. Cook mode guides you step by step with timers.</p>
  <form class="search" id="sf"><input id="sq" placeholder="Search: biryani, pasta, cake, curry…" autocomplete="off"><button class="btn">🔍</button></form>
  <div class="chips2">${['Chicken', 'Beef', 'Seafood', 'Vegetarian', 'Dessert', 'Breakfast', 'Pasta'].map(c => `<button class="chip" data-c="${c}">${c}</button>`).join('')}<button class="chip" id="rnd">🎲 Surprise me</button></div>
  <div id="res"></div>
  <h3 class="cat">Built-in classics (work offline)</h3>${RECIPES.map(r => `<a class="rrow" href="#recipe/${r.id}"><span class="e">${r.e}</span><span><b>${esc(r.n)}</b><small>${r.time} min · serves ${r.serves}</small></span><span>›</span></a>`).join('')}`);
  const res = $('#res', app);
  const show = list => { lastSearch = list || []; res.innerHTML = lastSearch.length ? `<div class="mgrid">${lastSearch.slice(0, 24).map(m => `<a class="meal" href="#recipe/m${m.idMeal}"><img loading="lazy" src="${esc(m.strMealThumb)}/preview" alt=""><b>${esc(m.strMeal)}</b></a>`).join('')}</div>` : '<p class="muted">No matches. Try another word (e.g. “chicken” instead of a local name).</p>'; };
  const get = u => { res.innerHTML = '<p class="muted">Searching…</p>'; return fetch(MEALDB + u).then(r => r.json()).catch(() => { res.innerHTML = '<p class="muted">Offline? Search needs internet. The built-in classics below still work.</p>'; return null; }); };
  $('#sf', app).onsubmit = e => { e.preventDefault(); const v = $('#sq').value.trim(); if (v) get('search.php?s=' + encodeURIComponent(v)).then(d => d && show(d.meals)); };
  $$('.chip[data-c]', app).forEach(b => b.onclick = () => get('filter.php?c=' + b.dataset.c).then(d => d && show(d.meals)));
  $('#rnd', app).onclick = () => get('random.php').then(d => d && d.meals && go('recipe/m' + d.meals[0].idMeal));
};
routes.recipe = (app, id) => {
  const draw = r => {
    quest('cookview');
    shell(app, 'cook', `<a class="back" href="#cook">‹ Recipes</a>${r.img ? `<img class="rimg" src="${esc(r.img)}" alt="">` : `<div class="rbig">${r.e}</div>`}<h2 class="h">${esc(r.n)}</h2>
    <p class="muted">${r.area ? esc(r.area) + ' · ' : ''}${r.steps.length} steps${r.time ? ' · ~' + r.time + ' min' : ''}</p>
    <div class="card"><b>🛒 Ingredients</b><ul class="ing">${r.ing.map((x, i) => `<li><label><input type="checkbox"> ${esc(x)}</label></li>`).join('')}</ul></div>
    <div class="card"><b>👣 Steps</b><ol class="stp">${r.steps.map(s => `<li>${esc(s[0])}${s[1] ? ` <small>⏱ ${Math.round(s[1] / 60)} min</small>` : ''}</li>`).join('')}</ol>${r.yt ? `<a class="btn sm ghost" target="_blank" rel="noopener" href="${esc(r.yt)}">▶ Watch video</a>` : ''}</div>
    <div class="foot fixed"><button class="btn big" id="cm">👨‍🍳 Start Cook Mode</button></div>`);
    $('#cm', app).onclick = () => cookMode(app, r);
  };
  const b = RECIPES.find(x => x.id === id); if (b) return draw(b);
  shell(app, 'cook', '<p class="muted">Loading recipe…</p>');
  fetch(MEALDB + 'lookup.php?i=' + id.slice(1)).then(r => r.json()).then(d => d.meals ? draw(mealToRecipe(d.meals[0])) : go('cook')).catch(() => { $('main').innerHTML = '<p class="muted">Couldn’t load (offline?). <a href="#cook">Back</a></p>'; });
};
function cookMode(app, r) {
  let i = 0, tv = null;
  const step = () => {
    clearInterval(tv); const [txt, secs] = r.steps[i];
    app.innerHTML = `<div class="lesson cookm" style="--c:#f97316"><div class="lhead"><a class="x" id="cx">✕</a><div class="bar big"><i style="width:${i / r.steps.length * 100}%"></i></div><span>${i + 1}/${r.steps.length}</span></div>
    <div class="lcard pop"><small>STEP ${i + 1}</small><h2 class="cookt">${esc(txt)}</h2>${secs ? `<div class="big-t" id="tm">${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}</div><button class="btn sm" id="ts">⏱ Start timer</button>` : ''}</div>
    <div class="foot"><button class="btn ghost" id="pv" ${i ? '' : 'disabled'}>‹ Back</button><button class="btn big" id="nx">${i + 1 < r.steps.length ? 'Next step →' : 'Done! 🎉'}</button></div></div>`;
    $('#cx').onclick = () => { clearInterval(tv); reload(); };
    $('#pv').onclick = () => { i--; SFX.tap(); step(); };
    $('#nx').onclick = () => { SFX.tap(); if (++i < r.steps.length) return step(); clearInterval(tv); S.cooked++; save(); SFX.complete(); confetti(150); addXp(50); toast(`<b>👨‍🍳 Chef ${esc(S.name)}!</b><br>Serve it to ${esc(wifeName())} with love. Don’t forget: the chef cleans up 😉`, 4500); go('cook'); };
    const ts = $('#ts'); if (ts) ts.onclick = () => { let left = secs; ts.disabled = true; tv = setInterval(() => { left--; const el = $('#tm'); if (!el) return clearInterval(tv); el.textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0'); if (left <= 0) { clearInterval(tv); [0, .4, .8].forEach(w => tone(880, .3, 'square', .08, w)); buzz([300, 100, 300]); el.textContent = 'Time! ✓'; } }, 1000); };
  };
  step();
}

/* ---------- audiobooks (LibriVox via archive.org) ---------- */
routes.books = app => {
  shell(app, 'books', `<h2 class="h">🎧 Free Audiobooks</h2><p class="muted">Public-domain audiobooks from LibriVox, streamed free and legally from archive.org. Listen while you commute or do chores.</p>
  ${BOOKS.map(b => `<a class="rrow" href="#book/${b.id}"><img class="cover" loading="lazy" src="https://archive.org/services/img/${b.id}" alt=""><span><b>${esc(b.t)}</b><small><i class="tag">${esc(b.tag)}</i> ${esc(b.why)}</small></span><span>›</span></a>`).join('')}
  <h3 class="cat">📚 Borrow free (copyrighted)</h3>${BORROW.map(b => `<a class="rrow" target="_blank" rel="noopener" href="${b.url}"><span class="e">📕</span><span><b>${esc(b.t)}</b><small>${esc(b.note)}</small></span><span>↗</span></a>`).join('')}`);
};
routes.book = (app, id) => {
  const b = BOOKS.find(x => x.id === id); if (!b) return go('books');
  shell(app, 'books', `<a class="back" href="#books">‹ Audiobooks</a><div class="bookh"><img class="cover big" src="https://archive.org/services/img/${id}" alt=""><div><h2 class="h">${esc(b.t)}</h2><p class="muted">${esc(b.why)}</p></div></div>
  <div class="card player"><b id="now">Pick a chapter</b><audio id="au" controls preload="none"></audio><div class="row"><button class="btn sm ghost" id="sp">Speed 1×</button><button class="btn sm ghost" id="nxch">Next chapter ›</button></div></div><div id="chs"><p class="muted">Loading chapters…</p></div>`);
  fetch('https://archive.org/metadata/' + id).then(r => r.json()).then(m => {
    const fs = m.files.filter(f => /\.mp3$/i.test(f.name) && f.format === '64Kbps MP3').sort((a, c) => a.name.localeCompare(c.name, undefined, { numeric: true }));
    const host = 'https://archive.org/download/' + id + '/'; const au = $('#au'); if (!au) return; let cur = -1;
    $('#chs').innerHTML = fs.map((f, i) => `<button class="rrow ch" data-i="${i}"><span class="e">▶</span><span><b>${esc(f.title || f.name)}</b><small>${esc(fmtLen(f.length))}</small></span></button>`).join('') || '<p class="muted">No chapters found.</p>';
    const play = i => { if (i < 0 || i >= fs.length) return; cur = i; au.src = host + encodeURIComponent(fs[i].name); au.play().catch(() => { }); $('#now').textContent = fs[i].title || fs[i].name; $$('.ch').forEach((c, j) => c.classList.toggle('on', j === i));
      S.bookPos[id] = i; if (!S['lb' + today()]) { S['lb' + today()] = 1; S.listened++; quest('listen'); addXp(10); } save(); };
    $$('.ch').forEach(c => c.onclick = () => play(+c.dataset.i));
    au.onended = () => { addXp(15); play(cur + 1); };
    $('#nxch').onclick = () => play(cur + 1);
    const sp = [1, 1.25, 1.5, 1.75, 2, .75]; let si = 0; $('#sp').onclick = e => { si = (si + 1) % sp.length; au.playbackRate = sp[si]; e.target.textContent = 'Speed ' + sp[si] + '×'; };
    if (S.bookPos[id] != null) $('#now').textContent = 'Continue: ' + (fs[S.bookPos[id]] ? fs[S.bookPos[id]].title : '');
  }).catch(() => { const c = $('#chs'); if (c) c.innerHTML = '<p class="muted">Couldn’t reach archive.org. Check your connection.</p>'; });
};
function fmtLen(l) { if (!l) return ''; if (String(l).includes(':')) return l; const s = Math.round(+l); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }

/* ---------- profile: badges, shop, settings ---------- */
function checkBadges() {
  BADGES.forEach(b => { if (!S.badges.includes(b.id) && b.f(S)) { S.badges.push(b.id); S.gems += 20; save(); setTimeout(() => { SFX.badge(); confetti(80); toast(`<b>${b.e} Badge: ${esc(b.n)}</b><br>${esc(b.d)} · +20 💎`, 3500); }, 900); } });
}
routes.profile = app => {
  shell(app, '', `<div class="hero">${mascot('happy', 110)}<div><h2 class="h">${esc(S.name)}</h2><p class="muted">Level ${level(S.xp)} · ${esc(rank())}<br>${S.xp} XP · 🔥 best ${S.best} · 🧊 ${S.freezes} freezes</p></div></div>
  <div class="card"><b>🏅 Badges ${S.badges.length}/${BADGES.length}</b><div class="badges">${BADGES.map(b => `<div class="badge ${S.badges.includes(b.id) ? 'got' : ''}" title="${esc(b.d)}"><span>${b.e}</span><small>${esc(b.n)}</small></div>`).join('')}</div></div>
  <div class="card"><b>🛍️ Shop</b> <span class="muted">You have ${S.gems} 💎</span><div class="shop">${HATS.map(h => { const own = S.hats.includes(h.id); return `<button class="hatb ${S.hat === h.id ? 'on' : ''}" data-h="${h.id}"><span>${h.e || '🚫'}</span><small>${esc(h.n)}</small><i>${own ? (S.hat === h.id ? 'Wearing' : 'Wear') : h.p + ' 💎'}</i></button>`; }).join('')}
  <button class="hatb" id="buyfrz"><span>🧊</span><small>Streak freeze</small><i>50 💎</i></button></div></div>
  <div class="card"><b>⚙️ Settings</b>
  <label class="set">Your name <input id="nm" value="${esc(S.name)}" maxlength="24"></label><label class="set">Wife’s name <input id="wf" value="${esc(S.wife)}" maxlength="24"></label>
  <label class="set">Daily goal <select id="gl">${[30, 50, 100, 200].map(g => `<option ${S.goal === g ? 'selected' : ''}>${g}</option>`).join('')}</select></label>
  <label class="set">Sound <button class="btn sm ghost" id="mu">${S.mute ? '🔇 Off' : '🔊 On'}</button></label><button class="btn sm" id="sv">Save</button></div>
  <div class="card"><b>💾 Backup / move to another phone</b><p class="muted">Progress lives on this device only. Copy this code to move it.</p><button class="btn sm ghost" id="bk">Copy backup code</button> <button class="btn sm ghost" id="rs">Restore from code</button></div>
  <div class="card ref"><b>About</b><p class="muted">Hadith references are given so you can check them with a scholar. Mars & Venus content is a summary of John Gray’s ideas, not the book itself. This app is self-improvement, not therapy. For serious anger or marital problems, see a qualified counsellor.</p></div>`);
  $$('.hatb[data-h]', app).forEach(b => b.onclick = () => { const h = HATS.find(x => x.id === b.dataset.h);
    if (S.hats.includes(h.id)) { S.hat = h.id; save(); SFX.tap(); return reload(); }
    if (S.gems < h.p) { SFX.wrong(); return toast('Not enough 💎. Finish lessons & quests!'); }
    S.gems -= h.p; S.hats.push(h.id); S.hat = h.id; save(); SFX.coin(); confetti(70); toast('New look unlocked! ' + h.e); reload(); });
  $('#buyfrz', app).onclick = () => { if (S.gems < 50) { SFX.wrong(); return toast('Need 50 💎'); } S.gems -= 50; S.freezes++; save(); SFX.coin(); toast('🧊 +1 streak freeze'); reload(); };
  $('#mu', app).onclick = () => { S.mute = !S.mute; save(); reload(); };
  $('#sv', app).onclick = () => { S.name = $('#nm').value.trim() || S.name; S.wife = $('#wf').value.trim(); S.goal = +$('#gl').value; save(); toast('Saved ✓'); reload(); };
  $('#bk', app).onclick = () => { const code = btoa(unescape(encodeURIComponent(JSON.stringify(S)))); (navigator.clipboard ? navigator.clipboard.writeText(code) : Promise.reject()).then(() => toast('Backup code copied ✓')).catch(() => prompt('Copy this code:', code)); };
  $('#rs', app).onclick = () => { const c = prompt('Paste your backup code:'); if (!c) return; try { const d = JSON.parse(decodeURIComponent(escape(atob(c.trim())))); if (!d || typeof d !== 'object' || !Array.isArray(d.done)) throw 0; localStorage.setItem(KEY, JSON.stringify(d)); location.reload(); } catch (e) { toast('That code didn’t work.'); } };
};

/* ---------- boot ---------- */
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('../sw.js').catch(() => { }));
render();
