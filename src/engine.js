// Listening engine: microphone -> Soniox (Korean + English + speakers + translation in one stream) -> tidy turns.
const RATE = 16000, LIVE = 'wss://stt-rt.soniox.com/transcribe-websocket';
const PAIR = typeof LANG === 'undefined' ? ['ko', 'en'] : [sxOf(LANG.code), sxOf(OWN.code)];
const KIN = { id: ['ms'], es: ['gl', 'ca'], pt: ['gl'], de: ['nl', 'af'] }, isLang = (l, c) => l === c || !!KIN[c]?.includes(l); // close relatives that get mixed up in short phrases
const tongue = u => { const l = u.lang || '', t = u.text || '', han = (t.match(/[가-힣]/g) || []).length * 2, abc = (t.match(/[a-z]/gi) || []).length;
  if (PAIR.includes('ko')) { if (han && han >= abc) return PAIR[0] === 'ko' ? 'ko' : 'en'; if (PAIR[0] === 'ko' && PAIR[1] === 'en' && abc && /^(ko|en)?$/.test(l)) return 'en'; }
  return !l ? '' : l === PAIR[0] ? 'ko' : l === PAIR[1] ? 'en' : isLang(l, PAIR[0]) ? 'ko' : isLang(l, PAIR[1]) ? 'en' : 'x-' + l; }; // 'ko' and 'en' here mean "being learned" and "already spoken", whichever languages those are, so any other one gets a mark of its own
const HEARS = () => [...new Set([...PAIR, ...(typeof navigator === 'undefined' ? [] : navigator.languages || []).map(x => x.slice(0, 2).toLowerCase()).filter(x => /^(ko|ja|zh|vi|th|id|en|es|fr|it|de|pt)$/.test(x))])].slice(0, 4); // the phone's own languages too, so a third one is heard as itself
const dial = (key, old) => old ? new WebSocket(LIVE) : new WebSocket(LIVE, ['soniox-api-key', key]); // the key goes with the connection. The old way (inside the first message) stops working on 15 January 2027
class Turns { // turns the token stream into lines: a new line for a new speaker, a pause, or a new sentence in the other language
  constructor() { this.list = []; this.live = null; this.sess = 0; this.shift = 0; }
  spk(t) { return t.speaker ? this.sess + ':' + t.speaker : null; }
  feed(tokens) { const changed = new Set(); let tail = [];
    for (const t of tokens) { if (!t.text || t.text === '<end>' || t.text === '<fin>') continue; if (!t.is_final) { tail.push(t); continue; }
      const u = t.translation_status === 'translation' ? this.tr(t) : this.orig(t); if (u) changed.add(u); }
    this.live = tail.length ? { text: tail.filter(t => t.translation_status !== 'translation').map(t => t.text).join('').trim(), tr: tail.filter(t => t.translation_status === 'translation').map(t => t.text).join('').trim(), spk: this.spk(tail[0]) } : null;
    return [...changed]; }
  orig(t) { const s = this.spk(t), at = (t.start_ms || 0) + this.shift, end = (t.end_ms || t.start_ms || 0) + this.shift, last = this.list.at(-1); let u = last;
    const over = last && /[.?!。？！]\s*$/.test(last.text), word = /\p{L}/u.test(t.text), starts = /^\s/.test(t.text) || over;
    if (!u || (s && u.spk && s !== u.spk) || at - u.end > 1500 || (at - u.end > 500 && word && t.language && u.lang && t.language !== u.lang) || (over && word && t.language && u.lang && t.language !== u.lang) || (over && starts && u.text.length > 90)) { if (!word) { if (u) { u.text += t.text; return u; } return null; }
      u = { cf: 0, cn: 0, id: 't' + Date.now().toString(36) + this.list.length, spk: s, lang: t.language || '', text: '', tr: '', start: at, end }; this.list.push(u); }
    if (word && t.confidence >= 0) { u.cf += t.confidence; u.cn++; } u.text += t.text; u.end = Math.max(u.end, end); if (!u.lang && t.language) u.lang = t.language; return u; }
  tr(t) { const s = this.spk(t), near = this.list.slice(-4).reverse(); // translations follow their speech, sometimes after the next person has started
    const u = near.find(u => (!s || u.spk === s) && (!t.source_language || u.lang === t.source_language)) || near.find(u => !s || u.spk === s) || near[0]; if (u) u.tr += t.text; return u; }
}
class Engine {
  constructor(o) { this.o = o; this.turns = new Turns(); this.turns.sess = o.sess || 0; this.pcm = []; this.total = 0; this.queue = []; this.speakers = {}; this.on = false; this.level = 0; this.floor = .001; this.voice = 0; this.seen = {}; this.ears = new Ears(RATE); this.gone = 0; }
  async start() { // the audio context must be made inside the tap, before the permission question
    const AC = window.AudioContext || window.webkitAudioContext; this.ctx = new AC(); this.ctx.resume?.(); this.dead = false; const tap = this.ctx.audioWorklet.addModule('worklet.js'); tap.catch(() => {}); // fetched while the microphone wakes up
    try { this.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }); }
    catch (e) { this.ctx.close(); throw { code: e.name === 'NotFoundError' ? 'audio-capture' : 'not-allowed' }; }
    this.mic = this.stream.getAudioTracks()[0]?.label || ''; await this.ctx.resume(); await tap;
    this.node = new AudioWorkletNode(this.ctx, 'tap'); this.src = this.ctx.createMediaStreamSource(this.stream); this.src.connect(this.node);
    const mute = this.ctx.createGain(); mute.gain.value = 0; this.node.connect(mute).connect(this.ctx.destination);
    this.node.port.onmessage = e => this.audio(e.data); this.on = true; Promise.race([this.o.wait, new Promise(r => setTimeout(r, this.o.wait ? 1500 : 0))]).catch(() => {}).then(() => this.on && this.connect()); // sound is kept while it finds out where you are
    this.beat = setInterval(() => { if (this.ws?.readyState === 1 && this.paused) this.ws.send('{"type":"keepalive"}'); }, 5000);
  }
  audio(chs) { if (!this.on || this.paused) return; const raw = this.resample(Ears.mix(chs), this.ctx.sampleRate); let s = 0; for (const v of raw) s += v * v; const r = Math.sqrt(s / (raw.length || 1)); // how loud the room really is
    this.floor = r < this.floor ? r * .3 + this.floor * .7 : this.floor * 1.004; if (r > this.floor * 2.5) this.voice = this.voice ? this.voice * .93 + r * .07 : r;
    const y = this.ears.run(raw), out = new Int16Array(y.length); s = 0; for (let i = 0; i < y.length; i++) { s += y[i] * y[i]; out[i] = Math.max(-1, Math.min(1, y[i])) * 32767; }
    this.pcm.push(out); this.o.onPcm?.(out); this.total += out.length; while (this.total - this.gone > RATE * 2400) this.gone += this.pcm.shift().length; // keeps the last 40 minutes of sound; the words are all kept
    this.queue.push(out); this.flush(); this.o.onLevel?.(Math.sqrt(s / (y.length || 1))); }
  resample(x, from) { if (from === RATE) return x; const k = from / RATE, h = Math.ceil(k * 1.5), old = this.tail || new Float32Array(0), z = new Float32Array(old.length + x.length); z.set(old); z.set(x, old.length); let c = this.at ?? h; const y = []; // carries over between pieces, so there are no clicks at the joins
    for (; c + h < z.length; c += k) { let s = 0, w = 0; for (let j = Math.ceil(c - h); j <= c + h; j++) { if (j < 0) continue; const g = 1 + Math.cos(Math.PI * (j - c) / (h + .01)); s += z[j] * g; w += g; } y.push(s / w); }
    const cut = Math.max(0, Math.floor(c) - h - 1); this.tail = z.slice(cut); this.at = c - cut; return Float32Array.from(y); }
  about() { const c = this.o.context; return typeof c === 'function' ? c() : c; }
  connect() { let ws; const old = this.old; try { ws = dial(this.o.key, old); } catch { return this.fail({ error_code: 401 }); } this.ws = ws; let open = false; this.ready = false; this.turns.sess++; const base = this.total - this.queue.reduce((a, b) => a + b.length, 0); this.turns.shift = base / RATE * 1000;
    ws.binaryType = 'arraybuffer';
    ws.onopen = () => { open = true; ws.send(JSON.stringify({ ...(old ? { api_key: this.o.key } : {}), model: 'stt-rt-v6', audio_format: 'pcm_s16le', sample_rate: RATE, num_channels: 1, language_hints: HEARS(), enable_language_identification: true, enable_speaker_diarization: true, translation: { type: 'two_way', language_a: PAIR[0], language_b: PAIR[1] }, context: this.about() })); this.ready = true; this.flush(); };
    ws.onmessage = e => { const r = JSON.parse(e.data); if (r.error_code) return this.fail(r); this.tries = 0; const ch = this.turns.feed(r.tokens || []); if (ch.length) this.touch(ch); this.o.onLive?.(this.turns.live); if (r.finished) this.done?.(); };
    ws.onclose = () => { this.ready = false; if (!open) this.old = !old; if (this.ending) return this.done?.(); if (!this.on || this.dead) return; this.tries = (this.tries || 0) + 1; if (this.tries > 6) return this.fail({ error_code: 0 }); this.o.onState?.('reconnecting'); setTimeout(() => this.on && this.connect(), Math.min(4000, 300 * 2 ** this.tries)); }; }
  flush() { if (!this.ready || this.ws.readyState !== 1) { let n = this.queue.reduce((a, b) => a + b.length, 0); while (n > RATE * 60) n -= this.queue.shift().length; return; } while (this.queue.length) this.ws.send(this.queue.shift().buffer); }
  fail(r) { this.dead = true; const c = r.error_code; this.o.onError?.(c === 401 || c === 403 ? 'key' : c === 402 || c === 429 ? 'credit' : c ? 'service' : 'offline', r.error_message); }
  slice(a, b) { a = Math.max(0, Math.floor(a / 1000 * RATE)); b = Math.min(this.total, Math.ceil(b / 1000 * RATE)); a = Math.max(a, this.gone); const out = new Int16Array(Math.max(0, b - a)); let at = this.gone; for (const c of this.pcm) { if (at + c.length > a && at < b) { const s = Math.max(0, a - at), e = Math.min(c.length, b - at); out.set(c.subarray(s, e), at + s - a); } at += c.length; if (at >= b) break; } return out; }
  touch(ch) { this.o.onTurns?.(ch); ch.forEach(u => { clearTimeout(u.timer); u.timer = setTimeout(() => this.settle(u), 900); }); const l = this.turns.list; l.slice(-3, -1).forEach(u => { if (!u.set && u.timer) { clearTimeout(u.timer); u.timer = setTimeout(() => this.settle(u), 350); } }); }
  settle(u) { u.set = true; this.study(u); this.o.onSettled?.(u); }
  study(u) { if (!u.spk) return; const s = this.speakers[u.spk] ||= { voice: Voice.empty(), en: 0, ko: 0 }; const from = this.seen[u.id] || u.start, x = Float32Array.from(this.slice(from, u.end), v => v / 32768); if (x.length > RATE * .3) { Voice.add(s.voice, x); this.seen[u.id] = u.end; }
    const old = u.cnt || [0, 0], all = (u.text.match(/\p{L}/gu) || []).length + (u.text.match(/[가-힣\u3040-\u30ff\u3400-\u9fff]/g) || []).length, g = tongue(u), en = g && g !== 'ko' ? all : 0, ko = g === 'ko' ? all : 0; s.en += en - old[0]; s.ko += ko - old[1]; u.cnt = [en, ko]; }
  pause(p) { this.paused = p; if (p && this.ws?.readyState === 1) this.ws.send('{"type":"finalize"}'); }
  hint() { if (!this.on || this.total < RATE * 4) return ''; if (this.total > RATE * 8 && this.voice < .0009) return 'Very quiet here. Check nothing is covering the bottom of the phone.'; if (this.voice && this.voice < this.floor * 4 && this.floor > .012) return 'Loud room. Lay the phone in the middle of the table.'; if (/airpod|bluetooth|headset|buds/i.test(this.mic)) return 'Using your earphone microphone. The phone itself hears both of you better.'; return ''; }
  async stop() { this.on = false; clearInterval(this.beat); this.stream?.getTracks().forEach(t => t.stop()); try { this.src?.disconnect(); this.ctx?.close(); } catch {}
    if (this.ws?.readyState === 1 && this.ready) { this.ending = true; await new Promise(r => { this.done = r; setTimeout(r, 3500); this.ws.send(''); }); } this.ending = true; try { this.ws?.close(); } catch {} this.turns.list.forEach(u => { clearTimeout(u.timer); if (!u.set) this.settle(u); }); }
  // Second, slower listen over the whole recording. It hears everything at once, so words and speakers come out better.
  async recheck() { if (this.gone) throw 'long'; const H = { Authorization: 'Bearer ' + this.o.key }, U = 'https://api.soniox.com/v1/', j = async (p, o = {}) => { const r = await fetch(U + p, { ...o, headers: { ...H, ...o.headers } }); if (!r.ok) throw r.status; return r.status === 204 ? null : r.json(); }; let f, t;
    try { const fd = new FormData(); fd.append('file', new Blob([Engine.wav(this.slice(0, 9e9))], { type: 'audio/wav' }), 'chat.wav'); f = await j('files', { method: 'POST', body: fd });
      t = await j('transcriptions', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: 'stt-async-v6', file_id: f.id, language_hints: HEARS(), enable_language_identification: true, enable_speaker_diarization: true, translation: { type: 'two_way', language_a: PAIR[0], language_b: PAIR[1] }, context: this.about() }) });
      for (let i = 0; i < 60; i++) { await new Promise(r => setTimeout(r, i < 5 ? 700 : 1500)); const s = await j('transcriptions/' + t.id); if (s.status === 'error') throw 'bad'; if (s.status === 'completed') { const r = await j(`transcriptions/${t.id}/transcript`), n = new Turns(); n.sess = 'full'; n.feed(r.tokens.map(x => ({ ...x, is_final: true }))); this.turns = n; this.speakers = {}; this.seen = {}; n.list.forEach(u => this.study(u)); return n.list; } } throw 'slow';
    } finally { if (t) j('transcriptions/' + t.id, { method: 'DELETE' }).catch(() => {}); if (f) j('files/' + f.id, { method: 'DELETE' }).catch(() => {}); } }
  static wav(p) { const b = new ArrayBuffer(44 + p.length * 2), v = new DataView(b), s = (o, t) => [...t].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0))); s(0, 'RIFF'); v.setUint32(4, 36 + p.length * 2, true); s(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, RATE, true); v.setUint32(28, RATE * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); s(36, 'data'); v.setUint32(40, p.length * 2, true); new Int16Array(b, 44).set(p); return b; }
}
if (typeof module !== 'undefined') module.exports = { Turns, Engine, dial, tongue };
