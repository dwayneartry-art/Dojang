// Ears: makes faint and distant voices loud enough to be heard, without noise removal (that eats quiet speech).
// 1. uses whichever microphone channel is alive, 2. removes rumble, 3. lifts quiet speech and tames loud speech.
class Ears {
  constructor(rate = 16000, o = {}) { this.rate = rate; this.max = o.max || 40; this.target = o.target || .1; this.up = o.up || .04; this.down = o.down || .06; this.rel = o.rel || .01; this.att = o.att || .15; this.gain = 4; this.floor = .0004; this.lvl = 0; this.peak = 0; const w = 2 * Math.PI * 85 / rate, a = Math.sin(w) / 1.414, c = Math.cos(w), n = 1 + a; this.b0 = (1 + c) / 2 / n; this.b1 = -(1 + c) / n; this.a1 = -2 * c / n; this.a2 = (1 - a) / n; this.z = [0, 0, 0, 0]; this.mins = []; this.min = 1; this.k = 0; }
  static mix(chs) { // iPhones can deliver sound on one channel only, or on both
    if (chs.length < 2) return chs[0]; const e = chs.slice(0, 2).map(c => { let s = 0; for (let i = 0; i < c.length; i += 4) s += c[i] * c[i]; return s; }); if (e[1] < e[0] * .05) return chs[0]; if (e[0] < e[1] * .05) return chs[1]; const y = new Float32Array(chs[0].length); for (let i = 0; i < y.length; i++) y[i] = (chs[0][i] + chs[1][i]) / 2; return y; }
  run(x) { const y = new Float32Array(x.length), H = this.rate / 100; let [x1, x2, y1, y2] = this.z;
    for (let i = 0; i < x.length; i++) { const v = this.b0 * x[i] + this.b1 * x1 + this.b0 * x2 - this.a1 * y1 - this.a2 * y2; x2 = x1; x1 = x[i]; y2 = y1; y1 = v; y[i] = v; } this.z = [x1, x2, y1, y2];
    for (let s = 0; s < y.length; s += H) { const e = Math.min(y.length, s + H); let q = 0; for (let i = s; i < e; i++) q += y[i] * y[i]; const r = Math.sqrt(q / (e - s)); // 10 ms steps
      this.min = Math.min(this.min, r); if (++this.k >= 50) { this.mins.push(this.min); if (this.mins.length > 12) this.mins.shift(); this.floor = Math.max(1e-5, Math.min(...this.mins) * 1.4); this.min = 1; this.k = 0; } // quietest moments of the last 6 s = the room itself
      this.lvl = r > this.lvl ? this.lvl + (r - this.lvl) * this.att : this.lvl + (r - this.lvl) * this.rel; const speech = this.lvl > this.floor * 1.8, was = this.gain;
      if (speech) { const want = Math.min(this.max, Math.max(.5, this.target / this.lvl)); this.gain += (want - this.gain) * (want < this.gain ? this.down : this.up); }
      for (let i = s; i < e; i++) { const g = was + (this.gain - was) * (i - s) / (e - s), v = y[i] * g; y[i] = v > .7 ? .7 + .3 * Math.tanh((v - .7) / .3) : v < -.7 ? -.7 + .3 * Math.tanh((v + .7) / .3) : v; } }
    return y; }
}
if (typeof module !== 'undefined') module.exports = { Ears };
