// Whose voice is it? Compares pitch and tone colour, on the phone, with no server.
// A profile is a handful of averages, never a recording.
const Voice = (() => {
  const SR = 16000, N = 512, HOP = 320, MELS = 22, C = 13;
  const cos = [], sin = []; for (let i = 0; i < N / 2; i++) { cos[i] = Math.cos(2 * Math.PI * i / N); sin[i] = Math.sin(2 * Math.PI * i / N); }
  const win = Float32Array.from({ length: N }, (_, i) => .54 - .46 * Math.cos(2 * Math.PI * i / (N - 1)));
  const mel = f => 2595 * Math.log10(1 + f / 700), hz = m => 700 * (10 ** (m / 2595) - 1);
  const edge = Array.from({ length: MELS + 2 }, (_, i) => hz(mel(90) + (mel(6500) - mel(90)) * i / (MELS + 1)) * N / SR);
  function power(x, at) { // radix-2 FFT power spectrum
    const re = new Float64Array(N), im = new Float64Array(N);
    for (let i = 0, j = 0; i < N; i++) { re[j] = (x[at + i] - .95 * (x[at + i - 1] || 0)) * win[i]; let b = N >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; }
    for (let s = 2; s <= N; s <<= 1) for (let i = 0; i < N; i += s) for (let k = 0; k < s / 2; k++) { const t = k * N / s, a = i + k, b = a + s / 2, r = re[b] * cos[t] + im[b] * sin[t], m = im[b] * cos[t] - re[b] * sin[t]; re[b] = re[a] - r; im[b] = im[a] - m; re[a] += r; im[a] += m; }
    return Array.from({ length: N / 2 }, (_, i) => re[i] * re[i] + im[i] * im[i]);
  }
  function pitch(x, at) { // normalised autocorrelation, 65-380 Hz; 0 when there is no clear voice
    const W = 800; if (at + W + 250 > x.length) return 0; let best = 0, lag = 0; const r = [];
    for (let l = 42; l <= 246; l++) { let c = 0, a = 0, b = 0; for (let i = 0; i < W; i += 2) { const p = x[at + i], q = x[at + i + l]; c += p * q; a += p * p; b += q * q; } r[l] = c / (Math.sqrt(a * b) + 1e-9); if (r[l] > best) { best = r[l]; lag = l; } }
    if (best < .55) return 0; for (let l = 43; l < lag; l++) if (r[l] > best * .94 && r[l] >= r[l - 1] && r[l] >= (r[l + 1] || 0)) { lag = l; break; } return SR / lag;
  }
  const empty = () => ({ n: 0, pn: 0, p: 0, c: Array(C - 1).fill(0) });
  function add(st, x) { // x: Float32 samples at 16 kHz
    let peak = 0; const e = []; for (let at = 0; at + N < x.length; at += HOP) { let s = 0; for (let i = 0; i < N; i += 2) s += x[at + i] ** 2; e.push(s); if (s > peak) peak = s; }
    e.forEach((s, k) => { if (s < peak * .06 || s < 1e-4) return; const at = k * HOP, f = pitch(x, at); if (!f) return; st.p += Math.log(f); st.pn++;
      const P = power(x, at), m = []; for (let j = 0; j < MELS; j++) { let v = 1e-9; const [a, b, c] = [edge[j], edge[j + 1], edge[j + 2]]; for (let i = Math.ceil(a); i <= c && i < N / 2; i++) v += P[i] * (i < b ? (i - a) / (b - a) : (c - i) / (c - b)); m.push(Math.log(v)); }
      for (let q = 1; q < C; q++) { let v = 0; for (let j = 0; j < MELS; j++) v += m[j] * Math.cos(Math.PI * q * (j + .5) / MELS); st.c[q - 1] += v / MELS; } st.n++; });
    return st;
  }
  const mean = s => ({ p: s.p / Math.max(1, s.pn), c: s.c.map(v => v / Math.max(1, s.n)) });
  function dist(a, b) { if (a.n < 12 || b.n < 12) return null; const A = mean(a), B = mean(b); let d = 0; A.c.forEach((v, i) => d += (v - B.c[i]) ** 2); return Math.abs(A.p - B.p) / .16 + Math.sqrt(d) / .55; }
  const merge = (a, b, cap = 6000) => { const o = { n: a.n + b.n, pn: a.pn + b.pn, p: a.p + b.p, c: a.c.map((v, i) => v + b.c[i]) }; if (o.n > cap) { const k = cap / o.n; o.n *= k; o.pn *= k; o.p *= k; o.c = o.c.map(v => v * k); } return o; };

  // speakers: {id: {voice, en, ko}} (en/ko = letters spoken), fixed: {id: 'me'|'them'} from the user's own correction
  function whoIsMe(speakers, profile, fixed = {}) {
    const ids = Object.keys(speakers), out = {}; ids.forEach(i => out[i] = fixed[i] || 'them');
    const said = ids.filter(i => fixed[i] === 'me'); if (said.length) return out;
    const sc = ids.filter(i => !fixed[i]).map(i => { const s = speakers[i], tot = s.en + s.ko, d = profile ? dist(profile, s.voice) : null; let v = 0;
      if (tot) v += 1.6 * (s.en / tot) * Math.min(1, tot / 12); if (d !== null) v += Math.min(2.5, Math.max(-2.5, 3.8 - d)); return { i, v, d }; }).sort((a, b) => b.v - a.v);
    const own = sc.filter(x => speakers[x.i].en > 0); if (typeof isStock !== 'undefined' && !isStock && own.length === 1 && speakers[own[0].i].en >= 8 && sc.length > 1) { own[0].v += .5; sc.sort((a, b) => b.v - a.v); } // only one person used the learner's own language at all
    if (sc.length && sc[0].v > .7 && (sc.length < 2 || sc[0].v - sc[1].v > .25)) out[sc[0].i] = 'me';
    return out;
  }
  const tone = x => pitch(x, 0) || pitch(x, 500); // is somebody talking? A hum of a fan or a road has no pitch of its own
  return { empty, add, merge, dist, whoIsMe, tone };
})();
if (typeof module !== 'undefined') module.exports = Voice;
