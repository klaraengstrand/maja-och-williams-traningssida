{
const D = window.TRAINING, E = window.Engine, X = D.exercises;
const app = document.getElementById('app'), dock = document.getElementById('dock'), sheet = document.getElementById('sheet');
const KEY = 'bandtraning.v1';

/* ---------------- lagring ---------------- */
const blank = () => ({ names: [], goal: 2, sound: true, hist: [], lvl: [0, 0], safetySeen: false, mins: 20, who: 'both' });
let S = blank();
try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(blank(), JSON.parse(raw)); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

/* ---------------- hjälpare ---------------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseYmd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const weekKey = d => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - (x.getDay() + 6) % 7); return ymd(x); };
const prevWeek = k => { const d = parseYmd(k); d.setDate(d.getDate() - 7); return ymd(d); };
const fmt = s => `${Math.floor(s / 60)}:${pad(s % 60)}`;
const months = ['jan', 'feb', 'mars', 'apr', 'maj', 'juni', 'juli', 'aug', 'sep', 'okt', 'nov', 'dec'];
const nice = t => { const d = new Date(t); return `${d.getDate()} ${months[d.getMonth()]}`; };
const W = id => D.workouts.find(w => w.id === id);
const people = () => S.names.filter(Boolean);
const both = () => people().length > 1;
const namesTxt = () => people().length ? people().map(esc).join(' och ') : 'ni';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pick = a => a[Math.floor(Math.random() * a.length)];

const bandIdx = (x, p) => clamp(x.band + (S.lvl[p] || 0), 0, D.bands.length - 1);
const miniFor = (x, p) => { const l = S.lvl[p] || 0; if (x.mini === 'light' && l >= 2) return 'heavy'; if (x.mini === 'heavy' && l <= -2) return 'light'; return x.mini; };
const swatch = i => { const b = D.bands[i]; return `<i class="sw${b.plus ? ' plus' : ''}" style="background:${b.hex};${b.plus ? '--p:' + b.plus : ''}"></i>`; };
function setupPills(x, p) {
  const out = [];
  if (x.kind === 'rep') out.push(`<span class="pill">${swatch(bandIdx(x, p))}${D.bands[bandIdx(x, p)].name} band</span>`);
  if (x.kind === 'mini') out.push(`<span class="pill">Miniband ${miniFor(x, p)}</span>`);
  if (x.anchor) out.push(`<span class="pill">Dörrankare: ${x.anchor}</span>`);
  if (x.kind === 'rep' && !x.anchor) out.push('<span class="pill">Stå på bandet</span>');
  if (x.kind === 'rep') out.push(`<span class="pill">${esc(x.equip)}</span>`);
  if (x.kind === 'kropp') out.push(`<span class="pill">${esc(x.equip)}</span>`);
  return out.join('');
}
const ytUrl = x => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(x.yt);
const focusTag = f => `<span class="tag"><i style="background:${D.focus[f].color}"></i>${D.focus[f].name}</span>`;

const ic = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>',
  list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
  band: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 20c0-9 4-15 8-15s8 6 8 15"/><path d="M8 20c0-6 2-10 4-10s4 4 4 10"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M15 6l-6 6 6 6"/></svg>',
  prev: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h2v14H6zM20 5v14L9 12z"/></svg>',
  next: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 5h2v14h-2zM4 5v14l11-7z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4v16l13-8z"/></svg>'
};
const ico = {
  dumbbell: '<g fill="currentColor"><rect x="4" y="18" width="8" height="28" rx="3"/><rect x="13" y="23" width="6" height="18" rx="2"/><rect x="18" y="29" width="28" height="6" rx="2"/><rect x="45" y="23" width="6" height="18" rx="2"/><rect x="52" y="18" width="8" height="28" rx="3"/></g>',
  kettle: '<g fill="currentColor"><path d="M18 30V20a14 14 0 0 1 28 0v10h-7v-10a7 7 0 0 0-14 0v10z"/><path d="M12 30h40c2 0 4 2 4 6 0 13-10 22-24 22S8 49 8 36c0-4 2-6 4-6z"/></g>',
  watch: '<g fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"><circle cx="32" cy="36" r="20"/><path d="M32 36V24M26 8h12M48 18l4-4"/></g>',
  bolt: '<path fill="currentColor" d="M36 4 12 36h16l-4 24 26-34H34z"/>',
  heart: '<path fill="currentColor" d="M32 56S8 41 8 24a12 12 0 0 1 24-4 12 12 0 0 1 24 4c0 17-24 32-24 32z"/>',
  shoe: '<path fill="currentColor" d="M6 40c0-10 4-22 8-22 3 0 4 6 10 6s8-4 11-4c2 8 10 12 18 14 5 1 7 4 7 8v4H6z"/>'
};
const deco = (items) => `<div class="deco" aria-hidden="true">${items.map(([k, x, y, s, r, c]) => `<svg viewBox="0 0 64 64" style="left:${x}%;top:${y}%;width:${s}px;transform:rotate(${r}deg);color:${c}">${ico[k]}</svg>`).join('')}</div>`;
const heroDeco = deco([['dumbbell', 68, 5, 78, -20, '#FFC72C'], ['kettle', 80, 20, 46, 10, '#FF6F59'], ['bolt', 56, 4, 34, 10, '#7FC4F5'], ['heart', 90, 4, 30, 14, '#FF6F59']]);
const onboardDeco = deco([['dumbbell', 64, 4, 80, -20, '#FFC72C'], ['heart', 89, 3, 30, 14, '#FF6F59'], ['kettle', 44, 6, 46, -10, '#FF6F59'], ['watch', 84, 10, 44, 8, '#ffffff'], ['bolt', 8, 4, 38, 12, '#7FC4F5']]);
const headDeco = deco([['shoe', 66, 10, 70, -12, '#FFC72C'], ['dumbbell', 80, 52, 64, 24, '#7FC4F5'], ['heart', 88, 6, 34, 10, '#FF6F59']]);

/* ---------------- statistik ---------------- */
function stats() {
  const h = S.hist, byWeek = {};
  h.forEach(e => { const k = weekKey(new Date(e.t)); byWeek[k] = (byWeek[k] || 0) + 1; });
  const cur = weekKey(new Date());
  const thisWeek = byWeek[cur] || 0;
  let k = thisWeek >= S.goal ? cur : prevWeek(cur), streak = 0;
  while ((byWeek[k] || 0) >= S.goal) { streak++; k = prevWeek(k); }
  let best = 0, run = 0;
  const keys = Object.keys(byWeek).sort();
  if (keys.length) { let w = keys[0]; const end = cur; for (;;) { if ((byWeek[w] || 0) >= S.goal) { run++; best = Math.max(best, run); } else run = 0; if (w >= end) break; const d = parseYmd(w); d.setDate(d.getDate() + 7); w = ymd(d); } }
  const mins = Math.round(h.reduce((s, e) => s + e.secs, 0) / 60);
  const weeksMet = Object.values(byWeek).filter(n => n >= S.goal).length;
  const foci = new Set(h.map(e => e.focus));
  return { n: h.length, thisWeek, streak, best: Math.max(best, streak), mins, weeksMet, foci, long: h.some(e => e.min >= 45 && e.full), duo: h.some(e => e.who && e.who.length > 1) };
}
const MILESTONES = [
  ['first', 'Första passet', 'Ni är igång!', s => s.n >= 1],
  ['n5', '5 pass', 'Det börjar bli en vana.', s => s.n >= 5],
  ['n10', '10 pass', 'Tvåsiffrigt!', s => s.n >= 10],
  ['n25', '25 pass', 'Starkt jobbat.', s => s.n >= 25],
  ['n50', '50 pass', 'Halvvägs till hundra.', s => s.n >= 50],
  ['n100', '100 pass', 'Legendariskt.', s => s.n >= 100],
  ['m60', 'En timme', 'Totalt 60 minuter.', s => s.mins >= 60],
  ['m300', 'Fem timmar', 'Totalt 300 minuter.', s => s.mins >= 300],
  ['m600', 'Tio timmar', 'Totalt 600 minuter.', s => s.mins >= 600],
  ['goal1', 'Veckomål klart', 'Första gången.', s => s.weeksMet >= 1],
  ['s2', '2 veckor i rad', 'Sviten växer.', s => s.best >= 2],
  ['s4', '4 veckor i rad', 'En hel månad!', s => s.best >= 4],
  ['s8', '8 veckor i rad', 'Riktigt stabilt.', s => s.best >= 8],
  ['s12', '12 veckor i rad', 'Ett kvartal!', s => s.best >= 12],
  ['all4', 'Alla fokus', 'Helkropp, överkropp, ben och bål.', s => s.foci.size >= 4],
  ['long', 'Långpasset', 'Ett 45-minuterspass klart.', s => s.long],
  ['duo', 'Tillsammans', 'Ett pass ihop.', s => s.duo]
];
const unlocked = st => MILESTONES.filter(m => m[3](st)).map(m => m[0]);

function recommend(mins) {
  const c = D.workouts.filter(w => w.min === mins);
  const lastW = id => Math.max(0, ...S.hist.filter(e => e.wid === id).map(e => e.t));
  const lastF = f => Math.max(0, ...S.hist.filter(e => e.focus === f).map(e => e.t));
  return c.slice().sort((a, b) => (lastF(a.focus) - lastF(b.focus)) || (lastW(a.id) - lastW(b.id)))[0];
}

/* ---------------- routing ---------------- */
let player = null;
function route() {
  if (player) return;
  closeSheet();
  const h = location.hash.slice(1);
  if (!people().length && h !== 'installningar') return viewOnboard();
  document.body.classList.remove('playing');
  if (h.startsWith('pass-') && W(h.slice(5))) viewWorkout(W(h.slice(5)));
  else if (h === 'pass') viewList();
  else if (h === 'ovningar') viewLib();
  else if (h === 'framsteg') viewProgress();
  else if (h === 'installningar') viewSettings();
  else viewHome();
  renderDock(h.startsWith('pass-') ? 'pass' : (h || 'hem'));
  window.scrollTo(0, 0);
}
const go = h => { if (location.hash === '#' + h) route(); else location.hash = h; };
window.addEventListener('hashchange', () => {
  if (player) { player.pause(); player.askQuit(); return; }
  route();
});

function renderDock(cur) {
  if (!people().length) { dock.innerHTML = ''; return; }
  const t = [['hem', 'Hem', ic.home], ['pass', 'Alla pass', ic.list], ['ovningar', 'Övningar', ic.band], ['framsteg', 'Framsteg', ic.star]];
  dock.innerHTML = `<button class="lazy" data-lazy>Ingen ork? Kör 10 minuter</button>
  <nav class="tabs">${t.map(([h, n, i]) => `<a href="#${h}" ${cur === h ? 'aria-current="page"' : ''}>${i}${n}</a>`).join('')}</nav>`;
}

/* ---------------- vyer ---------------- */
function viewOnboard() {
  dock.innerHTML = '';
  const W = D.welcome || {}, wn = W.names || [];
  app.innerHTML = `<div class="onboard">${onboardDeco}
  <div class="wrap" style="position:relative">
    ${W.text ? `<div class="hello"><b>Från ${esc(W.from || '')}:</b> ${esc(W.text)}</div>` : ''}
    <h1 style="max-width:12ch;margin-top:22px">${wn[0] ? `Hej ${esc(wn.join(' och '))}!` : 'Hej! Vilka ska träna?'}</h1>
    <p style="margin-top:14px;font-size:18px;max-width:32ch">${wn[0] ? 'Stämmer namnen? Tryck på Kom igång.' : 'Skriv era namn, så hejar sidan på er.'} Allt sparas bara i den här telefonen.</p>
    <form id="nf">
      <label class="field"><span>Ditt namn</span><input id="n1" autocomplete="given-name" required maxlength="20" value="${esc(wn[0] || '')}"></label>
      <label class="field"><span>Den andras namn (kan lämnas tomt)</span><input id="n2" maxlength="20" value="${esc(wn[1] || '')}"></label>
      <button class="btn" type="submit">Kom igång</button>
    </form>
  </div></div>`;
  app.querySelector('#nf').addEventListener('submit', e => {
    e.preventDefault();
    const a = app.querySelector('#n1').value.trim(), b = app.querySelector('#n2').value.trim();
    if (!a) return;
    S.names = b ? [a, b] : [a]; S.who = b ? 'both' : '0'; save();
    location.hash = ''; route();
  });
}

function weekCard(st) {
  const dots = Array.from({ length: S.goal }, (_, i) => `<i class="dot${i < st.thisWeek ? ' on' : ''}" style="${i < st.thisWeek ? 'background:' + ['#FFD000', '#14A38B', '#E5322B', '#2050D8', '#1B1B1B'][i % 5] : ''}"></i>`).join('');
  const left = S.goal - st.thisWeek;
  const msg = left <= 0 ? (st.thisWeek > S.goal ? 'Bonuspass! Veckomålet är redan klart.' : 'Veckomålet är klart. Snyggt!') :
    st.thisWeek === 0 ? `En ny vecka, ${S.goal} pass att se fram emot.` : `${left} pass kvar till veckomålet.`;
  return `<div class="week"><div><b>Veckans mål: ${Math.min(st.thisWeek, 99)} av ${S.goal}</b><div class="dots">${dots}</div><p class="small muted" style="margin-top:8px">${msg}</p></div>
  <div class="streak"><b>${st.streak}</b><span>${st.streak === 1 ? 'vecka' : 'veckor'} i rad</span></div></div>`;
}

function viewHome() {
  const st = stats();
  const w = recommend(S.mins);
  const last = S.hist[S.hist.length - 1];
  const day = new Date().getDate();
  const greet = st.n === 0 ? 'Första passet väntar' : ['Dags att röra på er?', 'Redo för ett pass?', 'Ett pass gör dagen bättre'][day % 3];
  app.innerHTML = `
  <div class="top"><b>Hej ${namesTxt()}!</b><a class="iconbtn" href="#installningar" aria-label="Inställningar">${ic.gear}</a></div>
  <div class="hero">${heroDeco}<div class="wrap">
    <h1>${greet}</h1>
    <p class="lbl" id="tl">Hur mycket tid har ni?</p>
    <div class="chips" role="group" aria-labelledby="tl">${[10, 20, 30, 45].map(m => `<button class="chip" data-min="${m}" aria-pressed="${S.mins === m}">${m} min</button>`).join('')}</div>
    <button class="today" data-open="${w.id}"><small>Dagens pass</small><strong>${esc(w.name)}</strong><span>${D.focus[w.focus].name} · ${w.min} minuter · ${esc(w.intro)}</span><span class="go">Kör</span></button>
  </div></div>
  <div class="wrap">
    <section>${weekCard(st)}</section>
    ${last ? `<section><h2>Senast</h2><p>${nice(last.t)}: <b>${esc(last.name)}</b>, ${Math.round(last.secs / 60)} min. ${['Kroppen tackar er.', 'Bra jobbat!', 'Det räknas!'][day % 3]}</p></section>` : `<section><h2>Så funkar det</h2><div class="stack"><p>1. Välj tid. Dagens pass väljs åt er, och fokus roteras.</p><p>2. Plocka fram det som står på listan.</p><p>3. Tryck Start. Timern visar vad ni ska göra, med stor text och pip.</p></div></section>`}
    <section><h2>Snabbval</h2><div class="cards">${['hel', 'over', 'ben', 'bal'].map(f => { const x = D.workouts.find(v => v.focus === f && v.min === S.mins) || D.workouts.find(v => v.focus === f); return `<a class="card" href="#pass-${x.id}">${focusTag(f)}<h3>${esc(x.name)}</h3><div class="min">${x.min}<small> min</small></div></a>`; }).join('')}</div></section>
  </div>`;
}

function viewList() {
  const f = viewList.f || 0;
  const ws = D.workouts.filter(w => !f || w.min === f);
  const lastW = id => { const e = S.hist.filter(x => x.wid === id).pop(); return e ? 'Senast ' + nice(e.t) : 'Inte kört än'; };
  app.innerHTML = `<div class="wrap"><section><h1>Alla pass</h1>
  <div class="seg" style="margin-top:16px" role="group" aria-label="Filtrera på tid">${[0, 10, 20, 30, 45].map(m => `<button data-f="${m}" aria-pressed="${f === m}">${m ? m + ' min' : 'Alla'}</button>`).join('')}</div></section>
  ${Object.keys(D.focus).map(k => { const g = ws.filter(w => w.focus === k); return g.length ? `<section><h2>${D.focus[k].name}</h2><div class="cards">${g.map(w => `<a class="card" href="#pass-${w.id}"><div class="min">${Math.round(E.totalSec(w) / 60)}<small> min</small></div><h3>${esc(w.name)}</h3><p class="small muted">${esc(w.intro)}</p><p class="small" style="margin-top:6px;font-weight:700">${lastW(w.id)}</p></a>`).join('')}</div></section>` : ''; }).join('')}
  </div>`;
}

function gatherList(w, who) {
  const base = E.exerciseIds(w).map(id => X[id]);
  const ids = who === 'both' ? [...new Set([...base, ...base.filter(x => x.kind === 'rep').map(x => X[x.alt])])] : base;
  const ps = who === 'both' ? [0, 1] : [Number(who)];
  const out = [];
  const reps = ids.filter(x => x.kind === 'rep');
  if (reps.length) {
    const cols = new Set(); reps.forEach(x => ps.forEach(p => { const b = D.bands[bandIdx(x, p)]; cols.add(bandIdx(x, p) > 4 ? 4 : bandIdx(x, p)); if (b.plus) cols.add(D.bands.findIndex(z => z.hex === b.plus && !z.plus)); }));
    const c = [...cols].sort((a, b) => a - b);
    out.push(`<span class="row" style="gap:4px">${c.map(swatch).join('')}</span> Gummirep: ${c.map(i => D.bands[i].name.toLowerCase()).join(', ')}`);
  }
  if (reps.some(x => /handtag/.test(x.equip))) out.push('2 handtag');
  if (reps.some(x => /ankelrem/.test(x.equip))) out.push('1 ankelrem');
  if (reps.some(x => x.anchor)) out.push('Dörrankaret och en dörr som går att stänga');
  const minis = new Set(); ids.filter(x => x.kind === 'mini').forEach(x => ps.forEach(p => minis.add(miniFor(x, p))));
  if (who === 'both' && ids.some(x => x.kind === 'mini')) { minis.add('light'); minis.add('heavy'); }
  if (minis.size) out.push('Miniband: ' + [...minis].sort().reverse().join(' och '));
  if (ids.some(x => /vägg/.test(x.equip))) out.push('En fri bit vägg');
  if (ids.some(x => x.floor)) out.push('Matta eller mjukt underlag');
  out.push('Golvyta, ungefär 2 × 2 meter');
  out.push('Vatten');
  return out;
}
const hasDoor = w => E.exerciseIds(w).some(id => X[id].anchor);

function viewWorkout(w) {
  const who = both() ? (S.who || 'both') : '0';
  const exRow = (id, showAlt) => { const x = X[id]; const p = who === 'both' ? 0 : Number(who);
    const lead = x.kind === 'rep' ? swatch(bandIdx(x, p)) : `<i class="sw" style="background:var(--card)"></i>`;
    const sub = x.kind === 'rep' ? `${D.bands[bandIdx(x, p)].name}${x.anchor ? ' · ankare ' + x.anchor : ' · stå på bandet'}` : x.kind === 'mini' ? 'Miniband ' + miniFor(x, p) : 'Kroppsvikt';
    const alt = showAlt && who === 'both' && x.kind === 'rep' ? ` · den andra kör ${esc(X[x.alt].name.toLowerCase())}` : '';
    return `<li><button data-ex="${id}">${lead}<span class="t"><b>${esc(x.name)}</b><span>${sub}${alt}</span></span>›</button></li>`; };
  const tot = E.totalSec(w);
  app.innerHTML = `
  <div class="dhead">${headDeco}<div class="wrap">
    <a class="iconbtn" href="#pass" aria-label="Tillbaka" style="background:rgb(255 255 255/.25)">${ic.back}</a>
    <p class="ftag">${focusTag(w.focus)}</p>
    <h1>${esc(w.name)}</h1>
    <div class="big">${Math.round(tot / 60)} min</div>
    <p>${esc(w.intro)}</p>
  </div></div>
  <div class="wrap">
    ${both() ? `<section><h2>Vem tränar?</h2><div class="seg" role="group" aria-label="Vem tränar">${people().map((n, i) => `<button data-who="${i}" aria-pressed="${who === String(i)}">${esc(n)}</button>`).join('')}<button data-who="both" aria-pressed="${who === 'both'}">Tillsammans</button></div>
    ${who === 'both' ? `<p class="small" style="margin-top:10px">Ni turas om med kitet. Den ena kör gummirep eller dörrankare medan den andra kör miniband eller kroppsvikt. Nästa varv byter ni.</p>` : ''}</section>` : ''}
    <section><h2>Plocka fram</h2><ul class="list gather">${gatherList(w, who).map((g, i) => `<li><label><input type="checkbox" id="g${i}">${g}</label></li>`).join('')}</ul></section>
    <section class="blk"><h2>Upplägg</h2>
      <h3>Uppvärmning</h3><p class="meta">${w.warm.length} × ${w.warmSec} sekunder</p><ul class="list">${w.warm.map(id => exRow(id)).join('')}</ul>
      ${w.parts.map((p, i) => `<h3>${w.parts.length > 1 ? 'Del ' + (i + 1) : 'Huvuddel'}</h3><p class="meta">${p.rounds} varv · ${p.work} s arbete, ${p.rest} s vila${p.roundRest ? ` · ${p.roundRest} s extra vila mellan varven` : ''}</p><ul class="list">${p.ex.map(id => exRow(id, true)).join('')}</ul>`).join('')}
      <h3>Nedvarvning</h3><p class="meta">${w.cool.length} × ${w.coolSec} sekunder</p><ul class="list">${w.cool.map(id => exRow(id)).join('')}</ul>
    </section>
    <div class="startbar"><button class="btn" data-start="${w.id}">Starta passet · ${fmt(tot)}</button></div>
  </div>`;
}

function viewLib() {
  const used = k => new Set(D.workouts.flatMap(w => w[k]));
  const wc = new Set([...used('warm'), ...used('cool')]);
  const groups = [
    ['Gummirep och dörrankare', id => X[id].kind === 'rep'],
    ['Miniband', id => X[id].kind === 'mini'],
    ['Kroppsvikt', id => X[id].kind === 'kropp' && !wc.has(id)],
    ['Uppvärmning och stretch', id => X[id].kind === 'kropp' && wc.has(id)]
  ];
  app.innerHTML = `<div class="wrap"><section><h1>Övningar</h1><p class="muted" style="margin-top:8px">Tryck på en övning för steg, vanliga misstag, varianter och video. Färgen visar ${esc(S.names[0] || 'er')}s nuvarande band.</p></section>
  ${groups.map(([n, f]) => `<section><h2>${n}</h2><ul class="list">${Object.keys(X).filter(f).map(id => { const x = X[id];
    return `<li><button data-ex="${id}">${x.kind === 'rep' ? swatch(bandIdx(x, 0)) : '<i class="sw" style="background:var(--card)"></i>'}<span class="t"><b>${esc(x.name)}</b><span>${esc(x.equip)}${x.anchor ? ' · ankare ' + x.anchor : ''}</span></span>›</button></li>`; }).join('')}</ul></section>`).join('')}
  </div>`;
}

function viewProgress() {
  const st = stats(), un = new Set(unlocked(st));
  const h = S.hist.slice().reverse();
  app.innerHTML = `<div class="wrap"><section><h1>Framsteg</h1></section>
  <section>${weekCard(st)}</section>
  <section><div class="statrow" style="margin-top:0">${[[st.n, 'pass'], [st.mins, 'minuter'], [st.best, 'bästa svit']].map(([b, s]) => `<div style="background:var(--card)"><b>${b}</b><span>${s}</span></div>`).join('')}</div></section>
  <section><h2>Milstolpar</h2><div class="ms">${MILESTONES.map(m => `<div class="${un.has(m[0]) ? 'on' : ''}"><b>${m[1]}</b><span>${m[2]}</span></div>`).join('')}</div></section>
  <section><h2>Historik</h2>${h.length ? `<ul class="list">${h.map(e => `<li><div class="li"><i class="sw" style="background:${D.focus[e.focus]?.color || '#999'}"></i><span class="t"><b>${esc(e.name)}</b><span>${nice(e.t)} · ${Math.round(e.secs / 60)} min${e.who ? ' · ' + e.who.map(p => esc(S.names[p] || '')).join(' och ') : ''}${e.feel ? ' · ' + Object.values(e.feel).join(', ') : ''}</span></span></div></li>`).join('')}</ul>` : '<p class="muted">Här hamnar era pass. Det första är bara en knapptryckning bort.</p>'}</section>
  </div>`;
}

function viewSettings() {
  const ps = people();
  app.innerHTML = `<div class="wrap"><section><a class="iconbtn" href="#hem" aria-label="Tillbaka">${ic.back}</a><h1 style="margin-top:12px">Inställningar</h1></section>
  <form id="sf">
    <label class="field"><span>Namn 1</span><input id="s1" value="${esc(S.names[0] || '')}" maxlength="20" required></label>
    <label class="field"><span>Namn 2 (kan lämnas tomt)</span><input id="s2" value="${esc(S.names[1] || '')}" maxlength="20"></label>
    <button class="btn" style="margin-top:14px" type="submit">Spara namn</button>
  </form>
  <section><h2>Veckomål</h2><div class="stepper"><button class="iconbtn" data-goal="-1" aria-label="Färre pass" style="font-size:26px;font-weight:900">−</button><b>${S.goal}</b><button class="iconbtn" data-goal="1" aria-label="Fler pass" style="font-size:26px;font-weight:900">+</button><span>pass i veckan, tillsammans</span></div></section>
  <section><h2>Ljud</h2><div class="seg" style="max-width:300px"><button data-sound="1" aria-pressed="${S.sound}">Pip på</button><button data-sound="0" aria-pressed="${!S.sound}">Tyst</button></div></section>
  <section><h2>Bandnivå</h2><p class="small muted">Ändras automatiskt när ni svarar "lätt" eller "tufft" efter passen. 0 är startnivån.</p>
  ${ps.map((n, i) => `<div class="row" style="margin-top:10px"><b style="flex:1">${esc(n)}</b><button class="iconbtn" data-lvl="${i}" data-d="-1" aria-label="Lättare">−</button><b style="min-width:40px;text-align:center">${(S.lvl[i] || 0) > 0 ? '+' : ''}${S.lvl[i] || 0}</b><button class="iconbtn" data-lvl="${i}" data-d="1" aria-label="Tyngre">+</button></div>`).join('')}</section>
  <section><h2>Säkerhet</h2><button class="btn soft" data-safety>Visa säkerhetskortet</button></section>
  <section><h2>Rensa</h2><button class="btn ghost" data-wipe>Radera historik</button><div id="wipe"></div></section>
  <section><p class="small muted">Allt sparas bara i den här webbläsaren. Inga konton, ingen server.</p></section>
  </div>`;
  app.querySelector('#sf').addEventListener('submit', e => {
    e.preventDefault();
    const a = app.querySelector('#s1').value.trim(), b = app.querySelector('#s2').value.trim();
    if (!a) return; S.names = b ? [a, b] : [a]; if (!b && S.who === 'both') S.who = '0'; save(); toast('Sparat'); renderDock('installningar');
  });
}

/* ---------------- övningsblad & säkerhet ---------------- */
function openSheet(html) { sheet.innerHTML = `<div class="in" role="dialog" aria-modal="true">${html}</div>`; sheet.hidden = false; sheet.querySelector('button,a')?.focus(); }
function closeSheet() { sheet.hidden = true; sheet.innerHTML = ''; }
sheet.addEventListener('click', e => { if (e.target === sheet || e.target.closest('[data-close]')) { closeSheet(); sheet.dispatchEvent(new Event('closed')); } });

function exSheet(id) {
  const x = X[id], p = S.who === '1' ? 1 : 0;
  openSheet(`<button class="iconbtn x" data-close aria-label="Stäng">${ic.x}</button>
  <h2>${esc(x.name)}</h2>
  <div class="setup">${setupPills(x, p)}</div>
  <p><b>Uppställning:</b> ${esc(x.setup)}</p>
  ${x.anchor ? '<p class="small" style="margin-top:8px"><b>Dörren:</b> stå på den sida där dörren öppnas bort från dig och se till att ingen öppnar den.</p>' : ''}
  <ol class="steps">${x.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
  <div class="miss"><b>Vanligaste misstaget:</b> ${esc(x.miss)}</div>
  <div class="vars"><div><b>Lättare</b>${esc(x.easier)}</div><div><b>Tyngre</b>${esc(x.harder)}</div></div>
  ${x.kind === 'rep' ? `<p class="small" style="margin-top:12px"><b>I tillsammansläget</b> kör den andra: ${esc(X[x.alt].name)}.</p>` : ''}
  <a class="btn" style="margin-top:16px;background:#E5322B;color:#fff" href="${ytUrl(x)}" target="_blank" rel="noopener">Se video</a>
  <p class="small muted" style="margin-top:6px">Öppnar en sökning på YouTube.</p>`);
}

const doorSvg = `<svg viewBox="0 0 300 150" aria-hidden="true"><rect x="0" y="120" width="300" height="6" fill="#111"/><rect x="120" y="10" width="10" height="112" fill="#111"/><path d="M130 112 L130 12" stroke="#111" stroke-width="3"/><path d="M130 112 A88 88 0 0 0 216 40" fill="none" stroke="#111" stroke-width="3" stroke-dasharray="6 6"/><rect x="130" y="108" width="90" height="8" fill="#111" transform="rotate(-50 130 112)"/><circle cx="60" cy="40" r="12" fill="#111"/><path d="M60 52 V95 M60 95 L45 120 M60 95 L75 120 M60 66 L125 70" stroke="#111" stroke-width="7" stroke-linecap="round"/><path d="M132 70 h0" stroke="#E5322B" stroke-width="10" stroke-linecap="round"/><text x="160" y="140" font-size="14" font-weight="800" fill="#111" font-family="Archivo,sans-serif">Dörren öppnas bort</text><text x="8" y="140" font-size="14" font-weight="800" fill="#111" font-family="Archivo,sans-serif">Ni står här</text></svg>`;
function safetySheet(onOk) {
  openSheet(`<div class="safety"><h2>Säkert med band</h2>
  ${doorSvg}
  <ol>
    <li><b>Dörren:</b> Stå på den sida där dörren öppnas <b>bort</b> från er, så att draget pressar den mot karmen. Lås dörren eller säg till att ingen öppnar.</li>
    <li><b>Kolla utrustningen:</b> Titta efter sprickor i banden och att karbinhakarna sitter fast, före varje pass.</li>
    <li><b>Sluta vid smärta.</b> Det får kännas jobbigt, men inte göra ont.</li>
  </ol>
  <button class="btn" data-ok style="background:#111;color:#fff">Uppfattat${onOk ? ', kör!' : ''}</button></div>`);
  sheet.querySelector('[data-ok]').addEventListener('click', () => { S.safetySeen = true; save(); closeSheet(); onOk && onOk(); });
}

function toast(t) { const d = document.createElement('div'); d.textContent = t; d.style.cssText = 'position:fixed;left:50%;top:20px;transform:translateX(-50%);background:#111;color:#fff;padding:10px 18px;border-radius:999px;font-weight:800;z-index:90'; document.body.appendChild(d); setTimeout(() => d.remove(), 1600); }

/* ---------------- ljud & skärm ---------------- */
let ac = null;
function audioInit() { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) { ac = null; } }
function beep(f = 880, d = 0.15, delay = 0, vol = 0.35) {
  if (!S.sound || !ac) return;
  try { const t = ac.currentTime + delay, o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + 0.02); } catch (e) {}
}
let wake = null;
async function wakeOn() { try { if ('wakeLock' in navigator) { wake = await navigator.wakeLock.request('screen'); } } catch (e) { wake = null; } }
function wakeOff() { try { wake && wake.release(); } catch (e) {} wake = null; }
document.addEventListener('visibilitychange', () => { if (player && document.visibilityState === 'visible') wakeOn(); });

/* ---------------- passläge ---------------- */
function startWorkout(w) {
  const who = both() ? (S.who || 'both') : '0';
  const go2 = () => { audioInit(); beep(660, 0.01, 0, 0.001); runPlayer(w, who); };
  if (!S.safetySeen || hasDoor(w)) safetySheet(go2); else go2();
}

function runPlayer(w, who) {
  const segs = E.buildTimeline(w, X), total = segs.reduce((s, x) => s + x.dur, 0);
  const ps = who === 'both' ? [0, 1] : [Number(who)];
  const nWork = segs.filter(s => s.type === 'work').length;
  let i = 0, endAt = 0, left = segs[0].dur * 1000, paused = false, lastSec = -1, halfDone = false, done = 0, tick = null;
  const doneSecs = new Array(segs.length).fill(0);
  document.body.classList.add('playing');
  wakeOn();

  const workNo = k => segs.slice(0, k + 1).filter(s => s.type === 'work').length;
  const phaseName = s => ({ warm: 'Uppvärmning', work: 'Kör!', rest: s.newRound && s.round > 0 ? `Vila · varv ${s.round + 1} av ${w.parts[s.part].rounds}` : s.newRound && s.part > 0 && s.round === 0 ? `Del ${s.part + 1} · gör i ordning` : 'Vila · gör i ordning', cool: 'Nedvarvning' }[s.type]);

  function duoHtml(s) {
    if (who !== 'both') return '';
    const x = X[s.ex];
    if (s.type !== 'work' && s.type !== 'rest') return '';
    if (x.kind !== 'rep') return x.kind === 'mini' ? `<div class="duo"><div>Båda kör. En tar <b>light</b>, en tar <b>heavy</b>.</div></div>` : `<div class="duo"><div>Båda kör samtidigt.</div></div>`;
    const kitP = s.swap, oth = 1 - kitP, a = X[x.alt];
    const kitTxt = `${swatch(bandIdx(x, kitP))} <b>${esc(S.names[kitP])}:</b> ${esc(x.name)} (${D.bands[bandIdx(x, kitP)].name.toLowerCase()})`;
    const othTxt = `<b>${esc(S.names[oth])}:</b> ${esc(a.name)}${a.kind === 'mini' ? ' (miniband ' + miniFor(a, oth) + ')' : ''}`;
    return `<div class="duo"><div>${kitTxt}</div><div>${othTxt}</div></div>`;
  }

  function render() {
    const s = segs[i], x = X[s.ex], p = ps[0];
    const nextIdx = segs.findIndex((z, k) => k > i && z.type !== 'rest');
    const nx = nextIdx > -1 ? segs[nextIdx] : null;
    const showDoor = x.anchor && s.type === 'rest';
    app.innerHTML = `<div class="player ${s.type}${paused ? ' paused' : ''}" id="pl">
      <div class="ptop"><button class="iconbtn" data-quit aria-label="Avsluta">${ic.x}</button><div class="prog"><i id="pg"></i></div><div class="pinfo" id="pi"></div></div>
      <div class="pbody">
        <div class="phase">${paused ? 'Pausat' : phaseName(s)}</div>
        <div class="pname">${s.type === 'rest' ? 'Nästa: ' : ''}${esc(x.name)}</div>
        <div class="timer" id="tm" role="timer" aria-live="off">0:00</div>
        <div id="fl"></div>
        ${who !== 'both' || x.kind === 'kropp' || s.type === 'warm' || s.type === 'cool' ? `<div class="psetup">${s.type === 'warm' || s.type === 'cool' ? '' : setupPills(x, p)}</div>` : ''}
        ${duoHtml(s)}
        ${showDoor ? '<p class="psteps"><b>Dörren:</b> stå där den öppnas bort från er. Lås eller säg till.</p>' : ''}
        <p class="psteps">${s.type === 'rest' ? esc(x.setup) : x.steps.map(esc).join(' · ')}</p>
        ${s.type !== 'rest' && nx ? `<p class="pnext">Sedan: ${esc(X[nx.ex].name)}</p>` : ''}
        <button class="howbtn" data-how="${s.ex}">Så gör du</button>
      </div>
      <div class="pctl"><button data-prev aria-label="Tillbaka">${ic.prev}Tillbaka</button><button class="main" data-pp>${paused ? ic.play + 'Fortsätt' : ic.pause + 'Pausa'}</button><button data-skip aria-label="Hoppa över">${ic.next}Hoppa över</button></div>
    </div>`;
    lastSec = -1; update(true);
  }

  function update(force) {
    const now = Date.now();
    const ms = paused ? left : Math.max(0, endAt - now);
    const sec = Math.ceil(ms / 1000), s = segs[i];
    doneSecs[i] = Math.min(s.dur, s.dur - ms / 1000);
    if (sec !== lastSec || force) {
      const tm = document.getElementById('tm'); if (tm) tm.textContent = fmt(sec);
      const elapsed = doneSecs.reduce((a, b) => a + b, 0);
      const pg = document.getElementById('pg'); if (pg) pg.style.width = (100 * elapsed / total) + '%';
      const pi = document.getElementById('pi'); if (pi) pi.textContent = s.type === 'work' ? `${workNo(i)}/${nWork}` : fmt(Math.max(0, Math.round(total - elapsed))) ;
      if (!paused && !force && sec <= 3 && sec >= 1) beep(660, 0.12);
      if (!paused && s.sides && !halfDone && ms <= s.dur * 500 && s.dur >= 20) {
        halfDone = true; beep(990, 0.12); beep(990, 0.12, 0.2);
        const fl = document.getElementById('fl'); if (fl) { fl.innerHTML = '<div class="flash">Byt sida!</div>'; setTimeout(() => { if (fl) fl.innerHTML = ''; }, 2500); }
      }
      lastSec = sec;
    }
    if (!paused && ms <= 0) advance(1, true);
  }

  function enter(k, base) {
    i = k; halfDone = false;
    const s = segs[i];
    left = s.dur * 1000; endAt = (base || Date.now()) + left;
    if (endAt > Date.now()) { if (s.type === 'work') beep(880, 0.35); else if (s.type === 'rest') beep(520, 0.3); else beep(700, 0.2); }
    render();
  }
  function advance(dir, auto) {
    if (dir > 0) {
      if (i >= segs.length - 1) return finish(true);
      const from = segs[i], to = segs[i + 1];
      const blk = s => s.type === 'warm' ? 'w' : s.type === 'cool' ? 'c' : 'p' + s.part;
      enter(i + 1, auto ? endAt : 0);
      if (blk(from) !== blk(to) && from.type !== 'cool') celebrate(from.type === 'warm' ? 'Uppvärmningen klar!' : w.parts.length > 1 ? `Del ${from.part + 1} klar!` : 'Huvuddelen klar!');
    } else {
      const s = segs[i], spent = s.dur - (paused ? left : endAt - Date.now()) / 1000;
      if (spent > 3 || i === 0) { doneSecs[i] = 0; enter(i); } else { doneSecs[i] = 0; doneSecs[i - 1] = 0; enter(i - 1); }
    }
    if (paused) { left = segs[i].dur * 1000; }
  }
  function pause() { if (paused) return; left = Math.max(0, endAt - Date.now()); paused = true; render(); }
  function resume() { if (!paused) return; paused = false; endAt = Date.now() + left; audioInit(); render(); }
  function stop() { hideCele(); clearInterval(tick); wakeOff(); player = null; document.body.classList.remove('playing'); app.removeEventListener('click', onClick); }
  function finish(full) {
    const secs = Math.round(doneSecs.reduce((a, b) => a + b, 0));
    stop();
    if (full) { beep(660, 0.15); beep(880, 0.15, 0.15); beep(1100, 0.4, 0.3); }
    showDone(w, who, secs, full);
  }
  function askQuit() {
    const secs = Math.round(doneSecs.reduce((a, b) => a + b, 0));
    const ov = document.createElement('div'); ov.className = 'overlay';
    ov.innerHTML = `<div class="box" role="dialog" aria-modal="true"><h2>Avsluta passet?</h2><p>Ni har kört ${fmt(secs)}. ${secs >= 180 ? 'Det räknas absolut!' : 'Varje minut räknas, men korta stunder sparas inte.'}</p>
      <button class="btn" data-a="cont">Fortsätt träna</button>${secs >= 180 ? '<button class="btn soft" data-a="save">Avsluta och spara</button>' : ''}<button class="btn ghost" data-a="drop">Avsluta utan att spara</button></div>`;
    document.body.appendChild(ov);
    ov.addEventListener('click', e => { const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return; ov.remove();
      if (a === 'cont') { if (location.hash !== '#kor') history.replaceState(null, '', '#kor'); resume(); }
      else if (a === 'save') finish(false);
      else { stop(); location.hash = 'hem'; route(); } });
  }
  function onClick(e) {
    const t = e.target.closest('button'); if (!t) return;
    if (t.matches('[data-pp]')) { audioInit(); paused ? resume() : pause(); }
    else if (t.matches('[data-skip]')) advance(1);
    else if (t.matches('[data-prev]')) advance(-1);
    else if (t.matches('[data-quit]')) { pause(); askQuit(); }
    else if (t.matches('[data-how]')) { const was = paused; pause(); exSheet(t.dataset.how); sheet.addEventListener('closed', () => { if (!was) resume(); }, { once: true }); }
  }
  app.addEventListener('click', onClick);
  player = { pause, askQuit };
  history.replaceState(null, '', '#kor');
  enter(0);
  tick = setInterval(update, 200);
}

/* ---------------- bilder & firande ---------------- */
let photoBag = [];
function nextPhoto() {
  const all = D.photos || []; if (!all.length) return null;
  if (!photoBag.length) photoBag = all.slice().sort(() => Math.random() - 0.5);
  return photoBag.pop();
}
let celeTimer = 0;
function hideCele() { clearTimeout(celeTimer); document.querySelectorAll('.cele').forEach(e => e.remove()); }
function celebrate(label) {
  hideCele();
  const src = nextPhoto();
  const d = document.createElement('div'); d.className = 'cele'; d.setAttribute('role', 'status');
  d.innerHTML = `<div class="cin">${src ? `<img src="${esc(src)}" alt="">` : ''}<p>${esc(label)}</p><span>${pick(['Snyggt!', 'Heja!', 'Grymt jobbat!', 'Starkt!', 'Bra kämpat!'])}</span></div>`;
  d.addEventListener('click', hideCele);
  document.body.appendChild(d);
  beep(784, 0.12); beep(1047, 0.25, 0.14);
  celeTimer = setTimeout(hideCele, 4000);
}

/* ---------------- klart ---------------- */
let confettiRaf = 0;
function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.getElementById('confetti'), x = c.getContext('2d'), dpr = devicePixelRatio || 1;
  c.width = innerWidth * dpr; c.height = innerHeight * dpr; x.scale(dpr, dpr);
  const cols = ['#FFD000', '#14A38B', '#E5322B', '#2050D8', '#1B1B1B'];
  const P = Array.from({ length: 140 }, () => ({ x: innerWidth / 2, y: innerHeight * 0.35, vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 14 - 4, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.3, w: 8 + Math.random() * 8, c: pick(cols) }));
  const t0 = performance.now();
  cancelAnimationFrame(confettiRaf);
  const step = t => { x.clearRect(0, 0, innerWidth, innerHeight); P.forEach(p => { p.vy += 0.35; p.x += p.vx; p.y += p.vy; p.r += p.vr; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.w / 2, -3, p.w, 6); x.restore(); }); if (t - t0 < 3500) confettiRaf = requestAnimationFrame(step); else x.clearRect(0, 0, innerWidth, innerHeight); };
  confettiRaf = requestAnimationFrame(step);
}

function suggestion(w, p, feel) {
  const rep = E.exerciseIds(w).map(id => X[id]).find(x => x.kind === 'rep');
  const mini = E.exerciseIds(w).map(id => X[id]).find(x => x.kind === 'mini');
  const lvl = S.lvl[p] || 0;
  const nm = who => esc(S.names[who]);
  if (feel === 'lagom') return `${nm(p)}: perfekt nivå. Kör samma färger nästa gång.`;
  if (!rep) return feel === 'lätt' ? `${nm(p)}: testa de tyngre varianterna${mini ? ' och minibandet heavy' : ''} nästa gång.` : `${nm(p)}: kör de lättare varianterna${mini ? ' och minibandet light' : ''} nästa gång. Bra kämpat!`;
  const before = clamp(rep.band + lvl - (feel === 'lätt' ? 1 : -1), 0, D.bands.length - 1), after = bandIdx(rep, p);
  if (before === after) return feel === 'lätt' ? `${nm(p)}: ni kör redan tungt. Kliv längre från dörren eller fäst ett band till i handtaget.` : `${nm(p)}: ni är på lättaste bandet. Stå närmare dörren och ta de lättare varianterna.`;
  return feel === 'lätt'
    ? `${nm(p)}: dags att gå upp ett steg! Till exempel ${esc(rep.name.toLowerCase())} med <b>${D.bands[after].name.toLowerCase()}</b> i stället för ${D.bands[before].name.toLowerCase()}.`
    : `${nm(p)}: bra kämpat! Nästa gång ett steg lättare, till exempel ${esc(rep.name.toLowerCase())} med <b>${D.bands[after].name.toLowerCase()}</b> i stället för ${D.bands[before].name.toLowerCase()}.`;
}

function showDone(w, who, secs, full) {
  const before = new Set(unlocked(stats()));
  const ps = who === 'both' ? [0, 1] : [Number(who)];
  const entry = { t: Date.now(), wid: w.id, name: w.name, focus: w.focus, min: w.min, secs, full, who: ps, feel: {} };
  S.hist.push(entry); save();
  const st = stats();
  const fresh = MILESTONES.filter(m => m[3](st) && !before.has(m[0]));
  const left = S.goal - st.thisWeek;
  const cheer = pick(['Snyggt jobbat', 'Grymt', 'Så ska det se ut', 'Starkt', 'Heja er']);
  const ns = ps.map(p => esc(S.names[p])).join(' och ');
  history.replaceState(null, '', '#klart');
  document.body.classList.remove('playing');
  renderDock('hem');
  const pic = nextPhoto();
  app.innerHTML = `<div class="done"><div class="wrap">
    ${pic ? `<img class="donepic" src="${esc(pic)}" alt="">` : ''}
    <p style="font-weight:800">${full ? 'Pass klart!' : 'Sparat!'}</p>
    <div class="big">${cheer}, ${ns}!</div>
    <p style="margin-top:12px;font-size:18px">${left > 0 ? `${left} pass kvar till veckomålet.` : left === 0 ? 'Veckomålet är klart!' : 'Bonuspass den här veckan!'}</p>
    <div class="statrow"><div><b>${Math.round(secs / 60)}</b><span>minuter</span></div><div><b>${st.thisWeek}/${S.goal}</b><span>veckans pass</span></div><div><b>${st.streak}</b><span>${st.streak === 1 ? 'vecka' : 'veckor'} i rad</span></div></div>
    ${fresh.map(m => `<div class="newms">Ny milstolpe: ${m[1]}. ${m[2]}</div>`).join('')}
  </div></div>
  <div class="wrap"><section><h2>Hur kändes det?</h2>
    ${ps.map(p => `<div class="feel" data-p="${p}"><b>${esc(S.names[p])}</b><div class="seg" role="group" aria-label="Hur kändes det för ${esc(S.names[p])}">${['lätt', 'lagom', 'tufft'].map(f => `<button data-feel="${f}" aria-pressed="false">${f[0].toUpperCase() + f.slice(1)}</button>`).join('')}</div><p class="tip"></p></div>`).join('')}
  </section>
  <section><a class="btn" href="#hem">Till startsidan</a></section></div>`;
  const base = S.lvl.slice();
  app.querySelectorAll('.feel').forEach(box => box.addEventListener('click', e => {
    const b = e.target.closest('[data-feel]'); if (!b) return;
    const p = Number(box.dataset.p), f = b.dataset.feel;
    box.querySelectorAll('[data-feel]').forEach(x => x.setAttribute('aria-pressed', x === b));
    S.lvl[p] = clamp((base[p] || 0) + (f === 'lätt' ? 1 : f === 'tufft' ? -1 : 0), -4, 7);
    entry.feel[S.names[p]] = f; save();
    box.querySelector('.tip').innerHTML = suggestion(w, p, f);
  }));
  if (full) confetti();
  window.scrollTo(0, 0);
}

/* ---------------- klick ---------------- */
document.addEventListener('click', e => {
  if (player) return;
  const t = e.target.closest('[data-min],[data-open],[data-f],[data-ex],[data-who],[data-start],[data-lazy],[data-goal],[data-sound],[data-lvl],[data-safety],[data-wipe],[data-wipeok]');
  if (!t || sheet.contains(t) && !t.matches('[data-ex]')) return;
  const d = t.dataset;
  if (d.min) { S.mins = Number(d.min); save(); viewHome(); }
  else if (d.open) go('pass-' + d.open);
  else if (d.f !== undefined) { viewList.f = Number(d.f); viewList(); }
  else if (d.ex) exSheet(d.ex);
  else if (d.who) { S.who = d.who; save(); const y = scrollY; route(); scrollTo(0, y); }
  else if (d.start) startWorkout(W(d.start));
  else if (t.matches('[data-lazy]')) go('pass-' + recommend(10).id);
  else if (d.goal) { S.goal = clamp(S.goal + Number(d.goal), 1, 7); save(); viewSettings(); }
  else if (d.sound) { S.sound = d.sound === '1'; save(); viewSettings(); if (S.sound) { audioInit(); beep(880, 0.15); } }
  else if (d.lvl) { const p = Number(d.lvl); S.lvl[p] = clamp((S.lvl[p] || 0) + Number(d.d), -4, 7); save(); viewSettings(); }
  else if (t.matches('[data-safety]')) safetySheet();
  else if (t.matches('[data-wipe]')) document.getElementById('wipe').innerHTML = '<p style="margin:12px 0">All historik och alla milstolpar försvinner. Säkert?</p><button class="btn" data-wipeok style="background:#E5322B;color:#fff">Ja, radera</button>';
  else if (t.matches('[data-wipeok]')) { S.hist = []; save(); toast('Historiken är raderad'); viewSettings(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !sheet.hidden) { closeSheet(); sheet.dispatchEvent(new Event('closed')); } });

/* ---------------- offline ---------------- */
if ('serviceWorker' in navigator && window.isSecureContext && window.self === window.top) {
  try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {}
}

route();
}
