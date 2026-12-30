// Hangul -> romanisation + English-friendly phonetics, and Korean text matching.
const KO = (() => {
  const Ls = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ', Vs = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ';
  const Ts = ['', ...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'];
  const rL = { ㄱ:'g',ㄲ:'kk',ㄴ:'n',ㄷ:'d',ㄸ:'tt',ㄹ:'r',ㅁ:'m',ㅂ:'b',ㅃ:'pp',ㅅ:'s',ㅆ:'ss',ㅇ:'',ㅈ:'j',ㅉ:'jj',ㅊ:'ch',ㅋ:'k',ㅌ:'t',ㅍ:'p',ㅎ:'h' };
  const rV = ['a','ae','ya','yae','eo','e','yeo','ye','o','wa','wae','oe','yo','u','wo','we','wi','yu','eu','ui','i'];
  const pV = ['ah','eh','yah','yeh','uh','eh','yuh','yeh','oh','wah','weh','weh','yoh','oo','wuh','weh','wee','yoo','eu','eui','ee'];
  const rT = { ㄱ:'k',ㄴ:'n',ㄷ:'t',ㄹ:'l',ㅁ:'m',ㅂ:'p',ㅇ:'ng','':'' };
  const split = { ㄳ:['ㄱ','ㅅ'],ㄵ:['ㄴ','ㅈ'],ㄶ:['ㄴ',''],ㄺ:['ㄹ','ㄱ'],ㄻ:['ㄹ','ㅁ'],ㄼ:['ㄹ','ㅂ'],ㄽ:['ㄹ','ㅅ'],ㄾ:['ㄹ','ㅌ'],ㄿ:['ㄹ','ㅍ'],ㅀ:['ㄹ',''],ㅄ:['ㅂ','ㅅ'] };
  const coda = { ㄱ:'ㄱ',ㄲ:'ㄱ',ㄳ:'ㄱ',ㄺ:'ㄱ',ㅋ:'ㄱ',ㄴ:'ㄴ',ㄵ:'ㄴ',ㄶ:'ㄴ',ㄷ:'ㄷ',ㅅ:'ㄷ',ㅆ:'ㄷ',ㅈ:'ㄷ',ㅊ:'ㄷ',ㅌ:'ㄷ',ㅎ:'ㄷ',ㄹ:'ㄹ',ㄼ:'ㄹ',ㄽ:'ㄹ',ㄾ:'ㄹ',ㅀ:'ㄹ',ㅁ:'ㅁ',ㄻ:'ㅁ',ㅂ:'ㅂ',ㅄ:'ㅂ',ㅍ:'ㅂ',ㄿ:'ㅂ',ㅇ:'ㅇ','':'' };
  const dec = c => { const n = c.charCodeAt(0) - 0xac00; return n < 0 || n > 11171 ? null : { l: Ls[n / 588 | 0], v: (n % 588) / 28 | 0, t: Ts[n % 28] }; };

  function sound(word) { // applies the main pronunciation rules inside one word
    const s = [...word].map(dec);
    for (let i = 0; i < s.length; i++) {
      const a = s[i], b = s[i + 1];
      if (!a) continue;
      if (!b) { a.t = coda[a.t]; continue; }
      const asp = { ㄱ:'ㅋ', ㄷ:'ㅌ', ㅈ:'ㅊ', ㅂ:'ㅍ' };
      if (/[ㅎㄶㅀ]/.test(a.t) && a.t) {
        const rest = a.t === 'ㄶ' ? 'ㄴ' : a.t === 'ㅀ' ? 'ㄹ' : '';
        if (asp[b.l]) { b.l = asp[b.l]; a.t = rest; }
        else if (b.l === 'ㅅ') { b.l = 'ㅆ'; a.t = rest; }
        else if (b.l === 'ㅇ') a.t = rest;
        else if (b.l === 'ㄴ') a.t = rest || 'ㄴ';
      }
      if (b.l === 'ㅇ' && a.t && a.t !== 'ㅇ') {
        let [keep, mv] = split[a.t] || ['', a.t];
        if (b.v === 20 && mv === 'ㄷ') mv = 'ㅈ';
        if (b.v === 20 && mv === 'ㅌ') mv = 'ㅊ';
        a.t = keep; if (mv) b.l = mv;
      } else if (b.l === 'ㅎ' && a.t) {
        const [keep, mv] = split[a.t] || ['', a.t];
        const h = { ㄱ:'ㅋ',ㄲ:'ㅋ',ㄷ:'ㅌ',ㅅ:'ㅌ',ㅆ:'ㅌ',ㅈ:'ㅊ',ㅊ:'ㅊ',ㅌ:'ㅌ',ㅂ:'ㅍ',ㅍ:'ㅍ' }[mv];
        if (h) { a.t = keep; b.l = h; }
      }
      a.t = coda[a.t];
      const nas = { ㄱ:'ㅇ', ㄷ:'ㄴ', ㅂ:'ㅁ' };
      if (nas[a.t] && /[ㄴㅁ]/.test(b.l)) a.t = nas[a.t];
      else if (nas[a.t] && b.l === 'ㄹ') { a.t = nas[a.t]; b.l = 'ㄴ'; }
      else if (/[ㅁㅇ]/.test(a.t) && a.t && b.l === 'ㄹ') b.l = 'ㄴ';
      else if ((a.t === 'ㄴ' && b.l === 'ㄹ') || (a.t === 'ㄹ' && b.l === 'ㄴ')) { a.t = 'ㄹ'; b.l = 'ㄹ'; }
    }
    return s;
  }
  const num = n => { // Sino-Korean, for prices
    if (!n) return '영'; let out = ''; const D = '일이삼사오육칠팔구', U = ['', '십', '백', '천'];
    [['억', 1e8], ['만', 1e4], ['', 1]].forEach(([w, b]) => {
      const q = Math.floor(n / b) % 1e4; if (!q) return; let p = '';
      for (let k = 3; k >= 0; k--) { const d = Math.floor(q / 10 ** k) % 10; if (d) p += (d === 1 && k ? '' : D[d - 1]) + U[k]; }
      out += (b === 1e4 && q === 1 && !out ? '' : p) + w;
    }); return out;
  };
  const spell = t => String(t).replace(/([\d,]+)\s*원/g, (_, d) => num(+d.replace(/,/g, '')) + '원');
  const each = (t, f) => spell(t).replace(/[가-힣]+/g, f);
  const rr = t => each(t, w => { const s = sound(w); return s.map((x, i) => (x.l === 'ㄹ' && i && s[i - 1].t === 'ㄹ' ? 'l' : rL[x.l]) + rV[x.v] + rT[x.t]).join(''); });
  const say = t => each(t, w => { const s = sound(w); return s.map((x, i) => {
    let l = x.l === 'ㄹ' && i && s[i - 1].t === 'ㄹ' ? 'l' : rL[x.l];
    if (/[ㅅㅆ]/.test(x.l) && [2, 3, 6, 7, 12, 16, 17, 20].includes(x.v)) l = 'sh';
    let v = pV[x.v]; if (x.v === 19 && (x.l !== 'ㅇ' || i)) v = 'ee';
    return l + v + rT[x.t]; }).join('-'); });
  const norm = t => spell(t).replace(/[^가-힣a-z0-9]/gi, '').toLowerCase();
  const jamo = t => [...norm(t)].map(c => { const d = dec(c); return d ? d.l + Vs[d.v] + d.t : c; }).join('');
  function match(a, b) { // 0..1 text similarity, NOT a pronunciation score
    a = jamo(a); b = jamo(b); if (!a || !b) return 0;
    let p = [...Array(b.length + 1).keys()];
    for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(q[j - 1] + 1, p[j] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = q; }
    return 1 - p[b.length] / Math.max(a.length, b.length);
  }
  return { rr, say, norm, match, spell };
})();
if (typeof module !== 'undefined') module.exports = KO;
