// The app runs inside one function, so choosing another language can put a fresh one in its place without reloading the page. build.mjs fills in the two halves.
const PACKS = window.PACKS = {}, UI = window.UI = {};
const make = function* (life) {
  const hook = (el, t, f, o) => el.addEventListener(t, f, { ...(typeof o === 'object' ? o : { capture: !!o }), signal: life.off.signal }), addEventListener = (t, f, o) => hook(window, t, f, o);
  const setTimeout = (f, ms, ...a) => window.setTimeout(() => life.dead || f(...a), ms), setInterval = (f, ms) => { const i = window.setInterval(f, ms); life.off.signal.addEventListener('abort', () => clearInterval(i)); return i; };
  const MutationObserver = class extends window.MutationObserver { constructor(f) { super(f); life.off.signal.addEventListener('abort', () => this.disconnect()); } };
  /*CORE*/
  yield [...new Set([LCODE, OCODE, 'en'])].filter(c => c !== 'ko').map(c => `pack-${c}.js`).concat(OCODE === 'en' ? [] : `ui-${OCODE}.js`); // only the two languages in use; the others wait in the phone's cache, so switching works offline
  /*APP*/
};
let life = null; const have = new Map(), load = f => have.get(f) || have.set(f, new Promise((ok, no) => { const s = document.createElement('script'); s.src = f; s.async = false; s.onload = ok; s.onerror = () => { have.delete(f); no(f); }; document.head.append(s); })).get(f);
async function restart() { const next = { dead: false, off: new AbortController() }, app = make(next); await Promise.all(app.next().value.map(load)); if (life) { life.dead = true; life.off.abort(); } life = next; app.next(); }
window.restart = restart; restart().catch(e => { console.error(e); setTimeout(() => { throw e; }); });
