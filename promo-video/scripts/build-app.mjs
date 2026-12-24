/**
 * Makes public/app/index.html: the real planner (../index.html, untouched), opened up so a video can drive it.
 *
 *  - the app keeps its own HTML, CSS, components and lake shader
 *  - its clock, timers and CSS transitions are switched off, because a video needs every frame to be
 *    worked out from the frame number, not from real time
 *  - instead of starting up normally it runs stage/stage.js, which has access to the app's own functions
 *
 * Nothing here talks to the network or to an account.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');
const app = path.join(root, '..');
const out = path.join(root, 'public', 'app');

let html = fs.readFileSync(path.join(app, 'index.html'), 'utf8');

/** Replace text that must be there exactly once, so a change in the app shows up here as a clear message. */
const swap = (from, to, what) => {
  const n = html.split(from).length - 1;
  if (n !== 1) throw new Error(`build-app: expected to find ${what} once in ../index.html, found it ${n} times. The app has changed; update scripts/build-app.mjs.`);
  html = html.replace(from, () => to);
};

const clock = `<script>
/* the video's clock: the app sees whatever time the stage sets */
(() => {
  const Real = Date;
  let now = new Real(2027, 0, 12, 6, 0).getTime(), ms = 0;
  class Clock extends Real { constructor(...a) { if (a.length) super(...a); else super(now); } static now() { return now; } }
  window.Date = Clock;
  performance.now = () => ms;
  window.requestAnimationFrame = () => 0;
  window.setInterval = () => 0;
  /* the app normally refreshes itself when the window changes; here only the stage may draw */
  const listen = EventTarget.prototype.addEventListener, off = new Set(['resize', 'visibilitychange', 'focus', 'blur', 'storage', 'online', 'offline', 'pageshow', 'beforeunload', 'scroll']);
  EventTarget.prototype.addEventListener = function (type, ...a) { if (!off.has(type)) listen.call(this, type, ...a); };
  window.__setClock = d => { now = d.getTime(); };
  window.__setTime = t => { ms = t; };
  window.__dpr = 1080 / 390;
  try { localStorage.clear(); } catch {}
})();
</script>
<style>*,*::before,*::after{transition:none!important;animation:none!important;caret-color:transparent!important}html{scrollbar-width:none!important}html::-webkit-scrollbar{display:none}</style>`;

swap('<script src="config.js"></script>', '', 'the config script');
swap('<link rel="manifest" href="manifest.webmanifest">', '', 'the manifest link');
swap('</head>', `${clock}\n</head>`, 'the end of <head>');
swap('const PATH = () =>', 'let PATH = () =>', "the sun's path");
swap('dpr = Math.min(devicePixelRatio || 1, r.width < 700 ? 1.75 : 1.25)', 'dpr = window.__dpr || 1', "the lake's resolution");

const boot = html.indexOf('applyTheme(); applyMotion(); skyInit();');
const end = html.lastIndexOf('})();');
if (boot < 0 || end < boot) throw new Error('build-app: could not find where the app starts up. Update scripts/build-app.mjs.');
const timeline = fs.readFileSync(path.join(root, 'stage', 'timeline.json'), 'utf8').trim();
const stage = fs.readFileSync(path.join(root, 'stage', 'stage.js'), 'utf8');
html = `${html.slice(0, boot)}applyTheme();\n{\nconst TL = ${timeline};\n${stage}\n}\n${html.slice(end)}`;

fs.mkdirSync(path.join(out, 'fonts'), { recursive: true });
fs.writeFileSync(path.join(out, 'index.html'), html);
fs.copyFileSync(path.join(app, 'fonts', 'mona-sans.woff2'), path.join(out, 'fonts', 'mona-sans.woff2'));
fs.copyFileSync(path.join(app, 'icons', 'icon-512.png'), path.join(out, 'icon.png'));
console.log(`The real app is ready to film (${Math.round(html.length / 1024)} KB).`);
