// Keeps and plays whole conversations. Sound is packed 4 to 1 (about half a megabyte a minute), saved every ten seconds, and stays on the phone.
const Pack = (() => {
  const S = [7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,20350,22385,24623,27086,29794,32767], I = [-1, -1, -1, -1, 2, 4, 6, 8];
  const step = (c, st) => { const s = S[st.i]; let d = s >> 3; if (c & 4) d += s; if (c & 2) d += s >> 1; if (c & 1) d += s >> 2; st.p = Math.max(-32768, Math.min(32767, st.p + (c & 8 ? -d : d))); st.i = Math.max(0, Math.min(88, st.i + I[c & 7])); return st.p; };
  function pack(x, st) { const head = { p: st.p, i: st.i, n: x.length }, d = new Uint8Array(Math.ceil(x.length / 2)); for (let k = 0; k < x.length; k++) { let e = x[k] - st.p, c = 0, s = S[st.i]; if (e < 0) { c = 8; e = -e; } if (e >= s) { c |= 4; e -= s; } s >>= 1; if (e >= s) { c |= 2; e -= s; } s >>= 1; if (e >= s) c |= 1; step(c, st); d[k >> 1] |= k & 1 ? c << 4 : c; } return { ...head, d }; }
  function unpack(o) { const st = { p: o.p, i: o.i }, y = new Int16Array(o.n); for (let k = 0; k < o.n; k++) y[k] = step(k & 1 ? o.d[k >> 1] >> 4 : o.d[k >> 1] & 15, st); return y; }
  return { pack, unpack };
})();
class Tape { // one conversation's sound
  static PART = 160000; // ten seconds
  constructor(id, store) { this.id = id; this.store = store; this.st = { p: 0, i: 0 }; this.buf = new Int16Array(Tape.PART); this.n = 0; this.parts = 0; this.ms = 0; this.jobs = []; }
  add(x) { this.ms += x.length / 16; for (let i = 0; i < x.length;) { const k = Math.min(x.length - i, Tape.PART - this.n); this.buf.set(x.subarray(i, i + k), this.n); this.n += k; i += k; if (this.n === Tape.PART) this.flush(); } }
  flush() { if (!this.n) return; this.jobs.push(this.store.put(`r:${this.id}:${this.parts++}`, Pack.pack(this.buf.slice(0, this.n), this.st))); this.n = 0; }
  async end() { this.flush(); await Promise.all(this.jobs); return this.parts ? { parts: this.parts, ms: Math.round(this.ms) } : null; }
  static async find(id, store) { let parts = 0, n = 0, o; while ((o = await store.get(`r:${id}:${parts}`))) { parts++; n += o.n; } return parts ? { parts, ms: Math.round(n / 16) } : null; } // after a crash
  static async cut(id, store, from, to) { from = Math.max(0, Math.floor(from * 16)); to = Math.floor(to * 16); const out = []; for (let k = Math.floor(from / Tape.PART); k * Tape.PART < to; k++) { const o = await store.get(`r:${id}:${k}`); if (!o) break; const y = Pack.unpack(o), at = k * Tape.PART; out.push(y.subarray(Math.max(0, from - at), Math.max(0, Math.min(y.length, to - at)))); } const n = out.reduce((a, b) => a + b.length, 0), z = new Int16Array(n); let p = 0; out.forEach(o => { z.set(o, p); p += o.length; }); return z; }
  static async wipe(rec, id, store) { for (let k = 0; k < (rec?.parts || 0); k++) await store.del(`r:${id}:${k}`); }
}
class Player { // plays a tape in one-minute reels through a single <audio>, so it works with the silent switch on and from the lock screen
  static REEL = 60000;
  constructor(store) { this.store = store; this.a = new Audio(); this.a.preload = 'auto'; this.rate = 1; this.at = 0; this.a.onended = () => this.turnOver(); this.a.ontimeupdate = () => this.tick(); this.a.onerror = () => { if (this.on && this.a.src !== this.hush) this.stop(); }; this.hush = Player.url(new Int16Array(800)); }
  static url(x) { return URL.createObjectURL(new Blob([Engine.wav(x)], { type: 'audio/wav' })); }
  unlock() { if (this.open) return; this.open = true; this.a.src = this.hush; this.a.play().catch(() => { this.open = false; }); } // must happen inside a tap
  load(id, ms) { if (this.id === id) { this.ms = ms; return; } this.id = id; this.ms = ms; this.at = 0; this.on = false; this.job = null; this.a.pause(); this.mode = 'tape'; }
  async play(at = this.at) { this.unlock(); this.mode = 'tape'; this.on = true; const job = this.job = {}; if (at >= this.ms - 300) at = 0; this.at = at; this.start = at; this.busy = true; this.change?.(); const x = await Tape.cut(this.id, this.store, at, at + Player.REEL); if (this.job !== job) return; if (!x.length) return this.stop(); this.next = null; this.put(x); this.ahead(job); }
  put(x) { if (this.src) URL.revokeObjectURL(this.src); this.src = Player.url(x); this.len = x.length / 16; this.a.src = this.src; this.a.playbackRate = this.a.defaultPlaybackRate = this.rate; this.busy = false; this.a.play().catch(() => this.pause()); this.change?.(); }
  async ahead(job) { const from = this.start + this.len; if (from >= this.ms - 50) return; const x = await Tape.cut(this.id, this.store, from, from + Player.REEL); if (this.job === job) this.next = x; }
  async turnOver() { if (this.mode === 'one') return this.oneDone?.(); if (!this.on || this.busy) return; const from = this.start + this.len, job = this.job; if (from >= this.ms - 100) { this.at = this.ms; this.time?.(this.at); return this.stop(); } const x = this.next || await Tape.cut(this.id, this.store, from, from + Player.REEL); if (this.job !== job) return; if (!x.length) return this.stop(); this.start = from; this.next = null; this.put(x); this.ahead(job); }
  tick() { if (this.mode !== 'tape' || !this.on || this.busy) return; this.at = Math.min(this.ms, this.start + this.a.currentTime * 1000); this.time?.(this.at); }
  pause() { if (this.mode === 'tape') this.tick(); this.on = false; this.job = null; this.busy = false; this.a.pause(); this.change?.(); }
  stop() { this.on = false; this.job = null; this.busy = false; this.a.pause(); if (this.at >= this.ms - 300) this.at = 0; this.change?.(); }
  seek(ms) { this.at = Math.max(0, Math.min(this.ms, ms)); this.time?.(this.at); if (this.on) this.play(this.at); }
  speed(r) { this.rate = r; this.a.playbackRate = this.a.defaultPlaybackRate = r; }
  async one(get) { this.unlock(); if (this.on) this.pause(); this.mode = 'one'; const job = this.job = {}; const x = await get(); if (this.job !== job) return true; if (!x?.length) return false; if (this.src) URL.revokeObjectURL(this.src); this.src = Player.url(x); this.a.src = this.src; this.a.playbackRate = this.a.defaultPlaybackRate = 1; try { await this.a.play(); return true; } catch { return false; } }
}
if (typeof module !== 'undefined') module.exports = { Pack, Tape };
