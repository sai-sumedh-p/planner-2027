/* =========================================================
   THE STAGE
   Runs inside the real planner, in place of its normal start-up, and can use everything the app has:
   heroHTML, habitsHTML, SHEETS.habit, SKY, lanterns, streak and the rest are the app's own code.

   seek(frame) draws one frame of the video from nothing but its number, so frames can be rendered
   in any order and always come out the same.
   ========================================================= */
const FULL = innerHeight, HERO = 318, SHEET = 112; /* heights in the app's own pixels */
const DAY = '2027-01-12';                         /* the day shown on Today */
const PEOPLE = [                                  /* made-up habits, for the video only */
  { id: 'v1', name: 'Wake up by 6:30', group: 'Morning', color: '#ffb65c', icon: 'sunrise', was: 0 },
  { id: 'v2', name: 'Read 20 pages', group: 'Morning', color: '#4fd6cf', icon: 'book', was: 0 },
  { id: 'v3', name: 'Workout', group: 'Afternoon', color: '#ff8a80', icon: 'dumbbell', was: 7 },
  { id: 'v4', name: 'Practise guitar', group: 'Evening', color: '#8fa8ff', icon: 'music', was: 4 },
  { id: 'v5', name: 'No phone in bed', group: 'Evening', color: '#c39bff', icon: 'moon', was: 9 }
];
const STAR = 'v2';                                /* the habit whose streak we follow to 100 */

/* ---------- time helpers ---------- */
const E = { out: x => 1 - (1 - x) ** 3, io: x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2, expo: x => x >= 1 ? 1 : 1 - 2 ** (-10 * x), back: x => 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2, line: x => x };
/* speeds up, holds one speed, slows down. The counter also moves every second frame: easier to read, and no flicker. */
const steady = (x, r = .2) => x < r ? x * x / (2 * r * (1 - r)) : x > 1 - r ? 1 - (1 - x) ** 2 / (2 * r * (1 - r)) : (x - r / 2) / (1 - r);
const at = (t, a, b, e = E.line) => e(clamp((t - a) / (b - a), 0, 1));
const mix = (a, b, p) => a + (b - a) * p;
/* a smooth curve through points that never overshoots them */
function curve(P) {
  const n = P.length, d = [], m = []; for (let i = 0; i < n - 1; i++) d.push((P[i + 1][1] - P[i][1]) / (P[i + 1][0] - P[i][0]));
  m[0] = d[0]; m[n - 1] = d[n - 2]; for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 / (1 / d[i - 1] + 1 / d[i]);
  return t => { if (t <= P[0][0]) return P[0][1]; if (t >= P[n - 1][0]) return P[n - 1][1]; let i = 0; while (t > P[i + 1][0]) i++; const h = P[i + 1][0] - P[i][0], u = (t - P[i][0]) / h, a = P[i][1], b = P[i + 1][1]; return (2 * u ** 3 - 3 * u * u + 1) * a + (u ** 3 - 2 * u * u + u) * h * m[i] + (3 * u * u - 2 * u ** 3) * b + (u ** 3 - u * u) * h * m[i + 1]; };
}
const [k1, k2, k3, k4, k5] = TL.ticks, [c0, c1] = TL.climb.at, [x0, x1] = TL.close;
/* the hour in the sky: first light, one whole day while the habits are ticked, one more while the streak climbs, then a new dawn */
const skyHour = curve([[0, 4.75], [2.6, 5.95], [k1, 7.3], [k2, 10.4], [k3, 14.4], [k4, 18.2], [k5, 20.4], [TL.open, 21.9], [c0, 22.4], [(c0 + c1) / 2, 34.6], [c1, 46.2], [x1, 52.6], [12.4, 53.9], [15, 54.7]]);

/* ---------- made-up history ---------- */
const kd = n => key(addDays(new Date(2027, 0, 1), n - 1)), rnd = (i, j) => { const x = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453; return x - Math.floor(x); };
const HIST = {};                                  /* before New Year: an honest, patchy start */
for (let i = -46; i <= 0; i++) { const h = {}; PEOPLE.forEach((p, j) => { if (i < 0 && rnd(i, j + 3) < .52) h[p.id] = true; }); HIST[kd(i)] = { habits: h }; }
function setDays(day, ticked) {                   /* what the planner knows on day number `day` of the year */
  const D = {}; for (const k in HIST) D[k] = { ...blankDay(), habits: { ...HIST[k].habits } };
  for (let i = 1; i <= day; i++) { const h = {}; PEOPLE.forEach((p, j) => { if (i > p.was && (i < day || ticked > j)) h[p.id] = true; }); D[kd(i)] = { ...blankDay(), habits: h }; }
  state.days = D; MEMO.clear();
}
state = normalize({ settings: { theme: 'daybreak', look2: true, wake: '06:00', bed: '22:30', cards: Object.fromEntries(CARDS.map(c => [c[0], ['header', 'habits'].includes(c[0])])) }, habits: PEOPLE.map(({ was, ...h }) => ({ ...h, days: Array(7).fill(true), created: kd(-46) })), days: {}, todos: [], events: [], goals: [], quits: [], notes: [], pushups: [], study: {}, money: {}, health: { meals: [], meds: [], templates: [] } });
applyTheme();

/* ---------- the set ---------- */
render = renderTopbar = () => {};                 /* nothing redraws the page but seek() */
document.body.dataset.tab = 'today'; ui.tab = 'today';
document.head.insertAdjacentHTML('beforeend', `<style>
  .side,.bnav,.fab,#stage,#toasts,#tip,.tmpill,.topbar .status,.topbar .icb,.addb{display:none!important}
  html,body{height:${FULL}px;overflow:hidden!important;background:var(--bg)}body{padding:0!important}#page{height:${FULL}px;overflow:hidden}
  .topbar{position:absolute!important;left:0;right:0;top:0;background:none!important;backdrop-filter:none!important;box-shadow:none!important;border:0!important}
  #view{padding:var(--top-h) var(--pad) 0!important;margin:0!important;max-width:none!important}.h-main,.hero::before,.hs-now{display:none!important}
  #film{position:absolute;left:14px;right:14px;top:0;z-index:3}#film .pan{margin:0;padding-bottom:10px}#film .hb{min-height:58px}
  dialog.sheet{position:fixed!important;inset:${SHEET}px 0 0 0!important;margin:0!important;height:auto!important;max-height:none!important;overflow:hidden!important;z-index:20;box-shadow:0 -30px 80px rgba(2,5,16,.55)}.topbar{z-index:25!important}*:focus{outline:none!important}
  /* the streak is the star of this shot, so its number is larger here than in the app, and the charts below it are left out */
  dialog .hs-2,dialog .sh-b>h3,dialog .b12,dialog .sh-a{display:none!important}dialog .hs-s{grid-template-columns:1.75fr 1fr 1fr!important;align-items:end;margin:2px 0 16px!important}dialog .hs-s div:first-child b{font-size:92px;line-height:.86;margin-bottom:6px}dialog .sh-h::after{display:none!important}dialog .hs-s{position:relative;z-index:4}dialog .hs-s div:first-child span{font-size:16px!important}dialog .mc{height:48px!important;aspect-ratio:auto!important;border-radius:14px!important;font-size:16px!important}
  #shade{position:fixed;inset:0;background:#030712;z-index:19;pointer-events:none}
  .touch{position:fixed;left:0;top:0;width:38px;height:38px;margin:-11px 0 0 -11px;border-radius:50%;z-index:1200;pointer-events:none;background:rgba(255,255,255,.34);box-shadow:inset 0 0 0 2px rgba(255,255,255,.92),0 8px 26px rgba(2,6,18,.5)}
  .ring{position:fixed;width:50px;height:50px;margin:-25px 0 0 -25px;border-radius:50%;z-index:1190;pointer-events:none;border:2.5px solid #fff}
  .h-now{z-index:2}.spark,.bloom{z-index:1100}
</style>`);
document.body.insertAdjacentHTML('beforeend', '<div id="shade"></div><div id="fx"></div><div class="touch"></div>');
const film = document.createElement('div'); film.id = 'film'; $('#page').appendChild(film);
const fx = $('#fx'), touch = $('.touch'), shade = $('#shade'), dl = $('#sheet'), page = $('#view');

/* where the horizon and the sun's path sit: wide for the words, up out of the way for the app, wide again at the end */
const WIDE = { hz: 63, up: 30, dn: 6, l: 6, r: 6 }, APP = { hz: 58, up: 38, dn: 8, l: 7, r: 7 }, LAST = { hz: 64, up: 45, dn: 5, l: 8, r: 8 };
let shape = WIDE; PATH = () => shape;
const blend = (a, b, p) => Object.fromEntries(Object.keys(a).map(k => [k, mix(a[k], b[k], p)]));
let hour = 5, last = 0, aur = 0, moon = 0, rise = -.05;
const lake = SKY.attach($('#sky'), {
  keep: true, still: true, hour: () => ((hour % 24) + 24) % 24, look: () => ({}), hz: () => 1 - shape.hz / 100, vx: () => mix(0, .075, last), mx: () => .16, moon: () => moon * (1 - last),
  sun: h => { const s = [pathX(h * 60) / 100, 1 - pathY(h * 60) / 100]; return last ? [mix(s[0], .775, last), mix(s[1], 1 - shape.hz / 100 + rise, last)] : s; },
  sunr: () => mix(1, 2.2, last), aurora: () => aur, lit: () => [1, .74, .38], bg: () => hexRgb('#0b111f').map(v => v / 255)
});

/* ---------- pieces ---------- */
const mid = e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
/* the app's own tick, halfway through if need be */
function tickAt(b, p, press) {
  const c = getComputedStyle(b).getPropertyValue('--h').trim(), hi = b.querySelector('.hi'), ck = b.querySelector('.ck');
  b.style.background = `color-mix(in srgb, ${c} ${mix(17, 100, E.out(p)).toFixed(1)}%, var(--panel))`; b.style.transform = `scale(${press.toFixed(4)})`;
  if (hi) { hi.style.opacity = 1 - at(p, 0, .55); hi.style.transform = `scale(${mix(1, .5, p)})`; } if (ck) { const q = ck.querySelector('path'); ck.style.opacity = at(p, .15, .4); q.setAttribute('pathLength', '1'); q.style.strokeDasharray = '1'; q.style.strokeDashoffset = 1 - at(p, .15, 1, E.out); }
}
/* the app's own spark: same arc, any moment of it */
function sparkAt(a, b, c, p) {
  if (p <= 0 || p >= 1) return ''; const dx = b[0] - a[0], dy = b[1] - a[1], bow = Math.min(120, Math.hypot(dx, dy) * .28); let h = '';
  for (let i = 5; i >= 0; i--) { const q = p - i * .035; if (q <= 0) continue; const u = q * q * (3 - 2 * q), s = (.55 + Math.sin(Math.PI * q) * .85) * (1 - i * .13); h += `<i class="spark" style="--c:${c};opacity:${(1 - i * .17).toFixed(2)};transform:translate(${(a[0] + dx * u).toFixed(2)}px,${(a[1] + dy * u - Math.sin(Math.PI * u) * bow).toFixed(2)}px) scale(${s.toFixed(3)})"></i>`; }
  return h;
}
const bloomAt = (p, c, x, big) => p <= 0 || p >= 1 ? '' : `<i class="bloom" style="--c:${c};left:${x[0]}px;top:${x[1]}px;opacity:${(.9 * (1 - E.out(p))).toFixed(3)};transform:translate(-50%,-50%) scale(${mix(.3, big ? 6 : 2, E.out(p)).toFixed(3)})"></i>`;
const ringAt = (p, x) => p <= 0 || p >= 1 ? '' : `<i class="ring" style="left:${x[0]}px;top:${x[1]}px;opacity:${(1 - p).toFixed(3)};transform:scale(${mix(.7, 1.9, E.out(p)).toFixed(3)})"></i>`;
const burst = (p, c, x) => { let h = ''; if (p <= 0 || p >= 1) return h; for (let i = 0; i < 26; i++) { const a = Math.PI * 2 * i / 26 + rnd(i, 1) * .4, r = (70 + rnd(i, 2) * 150) * E.out(p); h += `<i class="spark sm" style="--c:${c};opacity:${(1 - p).toFixed(3)};transform:translate(${(x[0] + Math.cos(a) * r).toFixed(1)}px,${(x[1] + Math.sin(a) * r + 46 * p * p).toFixed(1)}px) scale(${mix(1.5, .3, p).toFixed(3)})"></i>`; } return h; };

/* ---------- one frame ---------- */
function seek(frame) {
  const t = frame / TL.fps, D0 = parseKey(DAY); __setTime(t * 1000 + 5000); lake.t0 = 0; hour = skyHour(t);
  const show = at(t, TL.ui[0], TL.ui[1], E.out), away = at(t, x0, x1, E.io), ui0 = show * (1 - away), up = at(t, TL.sheet[0], TL.sheet[1], E.expo) * (1 - at(t, x0, x0 + .34, x => x ** 2.4));
  const h = mix(mix(FULL, HERO, at(t, TL.ui[0], TL.ui[1], E.io)), FULL, away); document.documentElement.style.setProperty('--hero-h', h.toFixed(2) + 'px');
  shape = blend(blend(WIDE, APP, at(t, TL.ui[0], TL.ui[1], E.io)), LAST, away); last = away; rise = mix(-.045, .078, at(t, x1 - .1, 15.4, E.out)); moon = at(t, k4, k5); aur = at(t, k5 + .2, k5 + 1, E.io) * (1 - at(t, c1, x1));
  /* Today: the clock runs with the sun, and each habit is ticked when the finger lands on it */
  const n = TL.ticks.filter(x => t >= x).length, clockH = away ? 23.98 : clamp(skyHour(Math.min(t, TL.open)), 0, 23.98), D = new Date(D0); D.setHours(0, clockH * 60, 0, 0); __setClock(D); setDays(12, n);
  const items = dayItems(DAY, day(DAY)), landed = TL.ticks.map(x => at(t, x + TL.flight, x + TL.flight + .3)), won = landed.filter(x => x > 0).length;
  let label = fmtMD(D0); $('.topbar').style.opacity = ui0; page.innerHTML = show > 0 ? heroHTML(DAY, day(DAY), items) : '';
  film.innerHTML = show > 0 && away < 1 ? `<div class="b-habits">${pan('habit', 'habits', 'Habits', `<b class="num">${n}</b> of 5`, habitsHTML(DAY, habitsToday(DAY), []), 'habits')}</div>` : '';
  film.style.top = (HERO - 6) + 'px'; film.style.transform = `translateY(${(mix(410, 0, at(t, TL.ui[0] + .08, TL.ui[1] + .05, E.expo)) + away * 460).toFixed(2)}px)`;
  const btn = [...film.querySelectorAll('.hbi')], lans = PEOPLE.map(p => page.querySelector(`.lan[data-id="hb@${p.id}"]`));
  const hero = page.querySelector('.hero'); if (hero) {
    hero.querySelector('.h-path>svg').style.clipPath = `inset(-20% ${(100 - at(t, TL.ui[0] + .15, TL.ui[1] + .3, E.io) * 108).toFixed(1)}% -20% -4%)`;
    hero.querySelector('.h-path>svg').style.opacity = 1 - at(t, x0, x0 + .4);
    const pc = hero.querySelector('.h-score'), rise = landed.reduce((a, x) => a + E.out(x), 0); pc.querySelector('[data-roll]').textContent = Math.round(rise * 20); pc.querySelector('span.num:last-child').textContent = `${won} of 5 done`; pc.style.opacity = ui0; hero.classList.toggle('full', won === 5);
    const w = hero.querySelector('.h-now'); if (w) w.style.opacity = at(t, TL.ui[1], TL.ui[1] + .25) * (1 - at(t, TL.sheet[0], TL.sheet[0] + .2)) * (1 - away);
    lans.forEach((l, i) => { if (!l) return;
      if (away) { const q = at(t, x0 + i * .05, x1 + .3 + i * .05, E.io); l.style.left = mix(parseFloat(l.style.left), 14 + i * 18, q) + '%'; l.style.top = mix(parseFloat(l.style.top), shape.hz - .25, q) - Math.sin(Math.PI * q) * 3 + '%'; } /* the lights float down to the waterline */
      const x = +l.style.left.replace('%', '') / 100, seen = at(t, TL.ui[0] + .2 + x * .62, TL.ui[0] + .5 + x * .62, E.back), p = landed[i]; l.classList.remove('cur', 'late'); l.classList.toggle('on', p > 0); l.style.transform = `scale(${(seen * (p > 0 ? mix(2.1, away ? 1 + away * .5 : 1, E.out(p)) : 1) * (p >= 1 ? 1 + away * .55 : 1)).toFixed(3)})`; });
  }
  lake.lamps = lans.map((l, i) => l && landed[i] > 0 ? [+l.style.left.replace('%', '') / 100, mix(2.2, 1.15, E.out(landed[i])) * mix(1, 1.25, away)] : null).filter(Boolean); lake.dirty = true;
  /* the finger */
  let f = ''; const press = i => { const x = TL.ticks[i]; return t < x ? mix(1, .84, at(t, x - .09, x)) : t < x + .34 ? mix(.84, 1, E.back(at(t, x, x + .34))) : 1; };
  btn.forEach((b, i) => tickAt(b, at(t, TL.ticks[i], TL.ticks[i] + .3), press(i)));
  const spots = btn.map(mid), row = film.querySelectorAll('.hb-t')[1], stops = spots.length ? [[TL.ui[1] - .15, [330, FULL + 60]], ...TL.ticks.map((x, i) => [x, spots[i]]), [k5 + .12, spots[4]], [TL.open, row ? [mid(row)[0] - 20, mid(row)[1]] : spots[1]], [TL.open + .5, [300, FULL + 80]]] : [];
  if (stops.length && t > stops[0][0] && t < stops[stops.length - 1][0]) { let i = 0; while (i < stops.length - 2 && t > stops[i + 1][0]) i++; const p = at(t, stops[i][0], stops[i + 1][0], E.io), a = stops[i][1], b = stops[i + 1][1], hit = Math.max(...[...TL.ticks, TL.open].map(x => 1 - Math.min(1, Math.abs(t - x - .02) / .11))); touch.style.cssText = `opacity:${1 - at(t, TL.open + .06, TL.open + .2)};transform:translate(${mix(a[0], b[0], p).toFixed(2)}px,${mix(a[1], b[1], p).toFixed(2)}px) scale(${mix(1, .74, hit).toFixed(3)})`; } else touch.style.cssText = 'opacity:0';
  TL.ticks.forEach((x, i) => { if (!lans[i] || !spots[i]) return; const c = PEOPLE[i].color, to = mid(lans[i]); f += ringAt(at(t, x, x + .42), spots[i]) + sparkAt(spots[i], to, '#ffb65c', at(t, x + .05, x + TL.flight)) + bloomAt(at(t, x + TL.flight, x + TL.flight + .5), '#ffb65c', to); }); if (row) f += ringAt(at(t, TL.open, TL.open + .4), [mid(row)[0] - 20, mid(row)[1]]);
  /* one habit, followed for eighty-eight more days: the real sheet, on a later and later date */
  if (up > 0) {
    const g = at(Math.floor(frame / 2) * 2 / TL.fps, c0, c1, steady), dayF = mix(TL.climb.from, TL.climb.to, g), dayN = Math.floor(dayF + 1e-6), T = addDays(new Date(2027, 0, 1), dayN - 1); T.setHours(21, 0, 0, 0); __setClock(T); setDays(dayN, 5);
    label = fmtMD(T); const o = SHEETS.habit({ t: 'habit', id: STAR }); dl.className = 'sheet ' + o.cls; dl.style.setProperty('--h', o.h);
    dl.innerHTML = `<div class="sh-g" aria-hidden="true"></div><header class="sh-h">${o.head}<button class="x sh-x" aria-label="Close">${svgI('close')}</button></header><div class="sh-b">${o.body}</div>`; if (!dl.open) dl.show();
    dl.style.transform = `translateY(${((1 - up) * 105).toFixed(3)}%)`;
    dl.querySelectorAll('.mc.on').forEach(m => { const i = +m.textContent, k = dayOfYearOf(T, i), p = clamp((dayF - k) / 3.2 + at(t, c1 - .12, c1 + .2) * 1.2, 0, 1); if (p < 1 && k > TL.climb.from) { m.style.transform = `scale(${mix(.35, 1, E.back(p)).toFixed(3)})`; m.style.opacity = at(p, 0, .5); } });
    const num0 = dl.querySelector('.hs-s b'), pop = at(t, c1 - .02, c1 + .36), grow = 1 + .04 * Math.sin(Math.PI * clamp(g, 0, 1)) + .15 * Math.sin(Math.PI * pop); num0.style.transformOrigin = '0 80%'; num0.style.transform = `scale(${grow.toFixed(3)})`; num0.style.color = `color-mix(in srgb, ${o.h} ${(100 * Math.min(1, g * 1.4)).toFixed(0)}%, var(--text))`;
    const q = mid(num0); f += bloomAt(at(t, c1, c1 + .55), o.h, q, true) + burst(at(t, c1 + .02, c1 + .8), '#ffd08a', q);
  } else if (dl.open) dl.close();
  $('#topDay').innerHTML = `<span>${label}</span>`; shade.style.opacity = up * .28; fx.innerHTML = f; lake.paint();
}
const dayOfYearOf = (T, d) => Math.round((new Date(T.getFullYear(), T.getMonth(), d, 12) - new Date(2027, 0, 1, 12)) / 864e5) + 1;
window.promo = { seek, ready: document.fonts.load('700 20px "Mona Sans"').then(() => document.fonts.ready).then(() => { seek(0); return true; }) };
