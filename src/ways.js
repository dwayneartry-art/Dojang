// Other ways to say it, and marking by one question: would a Korean understand you?
// Tags: c with close friends, p polite, f extra polite, s slang, a just as common. The course teaches the everyday form first.
const TAG = { c: 'With friends', p: 'Polite', f: 'Extra polite', s: 'Slang', a: 'Also common' };
const WAYS = Object.fromEntries(`
이거 주세요 = c 이거 줘 | a 이걸로 주세요 | a 이거 하나 주세요 : one of these
저거 주세요 = c 저거 줘 | a 저걸로 주세요
물 좀 주세요 = a 물 주세요 | c 물 좀 줘
이거 두 개 주세요 = c 이거 두 개 줘 | a 이걸로 두 개 주세요
이거 말고 저거 주세요 = c 이거 말고 저거 줘 | a 이거 말고 저걸로 주세요
집에 가고 싶어요 = c 집에 가고 싶어 | a 집에 갈래요 | s 집 가고 싶다 : said to yourself or friends all the time
이거 사고 싶어요 = c 이거 사고 싶어 | a 이거 살래요
커피 마시고 싶어요 = c 커피 마시고 싶어 | s 커피 땡겨 : I'm craving coffee
좀 쉬고 싶어요 = c 좀 쉬고 싶어 | a 좀 쉴래요
뭐 먹고 싶어요? = c 뭐 먹고 싶어? | f 뭐 드시고 싶으세요? : to someone older
집에 가요 = c 집에 가 | a 집에 가는 중이에요 : on the way right now
지금 카페에 가요 = c 지금 카페 가 | a 지금 카페 가는 중이에요 : on the way right now
어디 가요? = c 어디 가? | f 어디 가세요?
내일 부산에 가요 = c 내일 부산 가 | a 내일 부산 갈 거예요
같이 가요 = c 같이 가자 | a 같이 갈래요? : asking them
지금 일해요 = a 지금 일하고 있어요 | a 지금 일하는 중이에요 | c 지금 일해
매일 운동해요 = c 매일 운동해
한국어 공부해요 = a 한국어 공부하고 있어요 | c 한국어 공부해
지금 뭐 해요? = a 지금 뭐 하고 있어요? | c 지금 뭐 해? | f 지금 뭐 하세요?
집에서 요리해요 = a 집에서 해 먹어요 : I make my own food at home | c 집에서 요리해
저는 커피 좋아해요 = a 커피 좋아해요 : the 저는 is often dropped | c 나 커피 좋아해
저는 한국어 배워요 = a 저 한국어 배우고 있어요 | c 나 한국어 배워
저는 매일 커피 마셔요 = a 커피 매일 마셔요 | c 나 매일 커피 마셔
저는 음악 들어요 = a 저 음악 듣고 있어요 : right now | c 나 음악 들어
저는 여기 살아요 = a 여기 살아요 | c 나 여기 살아
영어 메뉴 있어요? = a 영어 메뉴판 있어요? | a 영어 메뉴 있나요? : a little softer
자리 있어요? = a 자리 있나요? : a little softer | c 자리 있어?
시간 있어요? = c 시간 있어? | a 시간 돼요? | f 시간 되세요?
시간 없어요 = c 시간 없어 | a 시간이 안 돼요 : I can't make it
현금 없어요 = c 현금 없어 | a 지금 현금이 없어요
이거 얼마예요? = a 얼마예요? | a 이거 얼마인가요? : a little softer | c 이거 얼마야?
화장실 어디예요? = a 화장실 어디 있어요? | c 화장실 어디야?
이거 뭐예요? = a 이게 뭐예요? | c 이거 뭐야?
지금 몇 시예요? = a 몇 시예요? | c 지금 몇 시야?
왜요? = c 왜?
제 친구예요 = c 내 친구야
제 거예요 = c 내 거야
처음이에요 = c 처음이야 | a 처음 와 봤어요 : first time here
저는 학생이에요 = a 학생이에요 | c 나 학생이야 | f 저는 학생입니다
오늘 생일이에요 = a 오늘 제 생일이에요 | c 오늘 내 생일이야
밥 먹었어요 = a 저 먹었어요 | c 밥 먹었어
어제 친구 만났어요 = c 어제 친구 만났어
이거 어디서 샀어요? = c 이거 어디서 샀어? | f 이거 어디서 사셨어요?
벌써 했어요 = a 이미 했어요 | a 다 했어요 : I'm all done | c 벌써 했어
재미있었어요 = a 재밌었어요 : how it is usually said | c 재밌었어 | s 꿀잼이었어 : it was so much fun
안 매워요? = a 이거 안 매워요? | a 맵지 않아요? | c 안 매워?
저는 안 갈래요 = a 저는 안 가고 싶어요 | a 안 갈래요 | c 나 안 갈래
매운 거 못 먹어요 = a 매운 거 잘 못 먹어요 : I'm not good with it | a 매운 음식 못 먹어요 | c 매운 거 못 먹어
잘 못 들었어요 = a 못 들었어요 | a 뭐라고요? : what was that? | c 잘 못 들었어
아직 안 했어요 = a 아직 못 했어요 : I haven't managed to yet | c 아직 안 했어
좀 도와주세요 = a 도와주세요 | c 좀 도와줘 | f 좀 도와주시겠어요?
천천히 말해 주세요 = a 좀 천천히 말해 주세요 | c 천천히 말해 줘 | f 천천히 말씀해 주세요 : best with someone older
한 번 더 말해 주세요 = a 다시 말해 주세요 | c 다시 말해 줘 | f 다시 한번 말씀해 주세요
저것 좀 보여 주세요 = a 저거 보여 주세요 | c 저거 보여 줘
여기서 세워 주세요 = a 여기 세워 주세요 | a 여기서 내릴게요 : I'll get out here
카드로 할게요 = a 카드로 계산할게요 | a 카드로 결제할게요 | a 카드요 : quick, at a busy till
이거 먹을게요 = a 이걸로 할게요 | a 저는 이거요 : quick, when ordering | c 이거 먹을게
먼저 갈게요 = c 먼저 갈게 | a 먼저 가 볼게요 | f 먼저 가 보겠습니다 : leaving work
제가 살게요 = c 내가 살게 | s 내가 쏠게 : it's on me, with friends
조금 이따가 할게요 = a 이따가 할게요 | c 좀 이따 할게
지금 뭐 해? = c 뭐 하고 있어? | p 지금 뭐 해요? | s 뭐함? : in texts
나 진짜 배고파 = c 배고파 죽겠어 : I'm starving | c 나 너무 배고파 | p 저 진짜 배고파요
같이 가자 = c 같이 갈래? : asking them | p 같이 가요
이거 먹을래? = p 이거 먹을래요? | f 이거 드실래요?
나 집에 갈래 = c 나 집에 갈게 : I'm off now | c 나 이제 갈게 | p 저 집에 갈래요
이걸로 할게요 = a 이거 할게요 | a 이거 주세요 | c 이걸로 할게
그냥 구경하고 있어요 = a 그냥 보는 거예요 | a 좀 둘러볼게요 : I'll have a look around
다른 색 있어요? = a 다른 색깔 있어요? | a 다른 색 있나요? : a little softer
여기서 먹고 갈게요 = a 먹고 갈게요 | a 매장에서 먹을게요
포장해 주세요 = a 포장이요 : quick | a 가져갈게요
시럽 빼 주세요 = a 시럽은 빼 주세요 | a 시럽 넣지 말아 주세요
와이파이 비밀번호 뭐예요? = a 와이파이 비번 뭐예요? : 비번 is the short form everyone uses
두 명이에요 = a 두 명이요 : quick
한 명이에요 = a 한 명이요 : quick | a 혼자예요
저기요 = a 여기요 | a 사장님 : to the owner of a small place
이거 매워요? = a 이거 많이 매워요? : is it very spicy? | c 이거 매워?
계산할게요 = a 계산해 주세요 | a 계산이요 : quick
잘 먹었습니다 = a 잘 먹었어요 : a little softer
얼마나 걸려요? = a 시간 얼마나 걸려요? | a 오래 걸려요? : does it take long? | c 얼마나 걸려?
저기서 우회전해 주세요 = a 저기서 오른쪽으로 가 주세요
저기서 좌회전해 주세요 = a 저기서 왼쪽으로 가 주세요
감기 걸렸어요 = a 감기인 것 같아요 : I think it's a cold | c 나 감기 걸렸어
약 있어요? = a 약 좀 주세요 | a 약 있나요? : a little softer
하루에 몇 번 먹어요? = a 하루에 몇 번 먹으면 돼요?
알레르기 있어요 = a 저 알레르기 있어요
처방전 있어요 = a 처방전 가져왔어요 | a 처방전 여기 있어요
머리가 아파요 = a 머리 아파요 | c 머리 아파
네, 감사합니다 = a 네, 고마워요 : warm, to someone you know a little | c 응, 고마워
아니요, 괜찮아요 = a 괜찮아요 | c 아니, 괜찮아
안녕하세요 = c 안녕
안녕히 계세요 = a 수고하세요 : to staff | c 잘 있어
영국에서 왔어요 = a 저는 영국 사람이에요
`.trim().split('\n').map(l => { const i = l.indexOf(' = '); return [l.slice(0, i), l.slice(i + 3).split(' | ').map(x => { const t = x[0], [ko, note] = x.slice(2).split(' : '); return { t, ko: ko.trim(), note: note || '' }; })]; }));
const MARK = K => {
  // The same words said politely or casually come out the same, so politeness never costs marks
  const flat = t => K.norm(t).replace(/(주시겠어요|주실래요|주십시오|주실수있어요|주세요|줄래요|줄래|줘요|줘)/g, '줘').replace(/말씀해/g, '말해').replace(/(하고있어|하는중이에|하는중이야)/g, '해').replace(/(입니까|입니다|이에요|이예요|예요|에요|이야)/g, '야').replace(/(합니까|합니다|하세요|하십니까)/g, '해').replace(/(있나요|있으세요|있습니까|있습니다)/g, '있어').replace(/습니[다까]/g, '어').replace(/(가세요|갑니다)/g, '가').replace(/재미있/g, '재밌').replace(/요/g, '').replace(/^(저는|나는|제가|내가|난|전)(?=.{2})/, '').replace(/제거야|내거야/g, '내거야');
  const NEG = /(^|[^가-힣])(안|못)\s?[가-힣]|없|말고|지\s?(않|마|말)/, isNeg = t => NEG.test(t), EXTRA = /^(좀|저는|나는|제가|내가|나|저|난|전|네|아|그냥)$/;
  const casual = t => !/(요|다|까)[.?!~\s]*$/.test(t);
  const split = (ko, w) => { const c = (w || []).map(x => x[0]).filter(Boolean); return (c.length > 1 && K.norm(c.join('')) === K.norm(ko) ? c : ko.replace(/[.,?!]/g, '').trim().split(/\s+/)).reduce((a, x) => { if (x === '말고' && a.length) a[a.length - 1] += ' ' + x; else a.push(x); return a; }, []); };
  function line(heard, ko, w) { // where each chunk of the sentence turned up in what was heard
    const h = [...flat(heard)], used = new Set(), cs = split(ko, w).map((raw, i) => ({ raw, i, f: flat(raw) || K.norm(raw), extra: EXTRA.test(raw), pos: -1, sim: 0 }));
    [...cs].sort((a, b) => b.f.length - a.f.length).forEach(c => { const n = c.f.length; for (let len = Math.max(1, n - 1); len <= n + 1; len++) for (let p = 0; p + len <= h.length; p++) { if ([...Array(len).keys()].some(k => used.has(p + k))) continue; const s = K.match(h.slice(p, p + len).join(''), c.f); if (s > c.sim) Object.assign(c, { sim: s, pos: p, len }); } if (c.sim >= (n === 1 ? .99 : .82)) for (let k = 0; k < c.len; k++) used.add(c.pos + k); else c.pos = -1; });
    const need = cs.filter(c => !c.extra || cs.length === 1), got = need.filter(c => c.pos >= 0), size = a => a.reduce((n, c) => n + c.f.length, 0); const left = h.map((x, i) => used.has(i) ? ' ' : x).join('').split(/\s+/).filter(x => x && !EXTRA.test(x) && !/^(진짜|그럼|저기|음|어|은|는|이|가|을|를|도|에|시)$/.test(x)).join('').length; return { need, got, miss: need.filter(c => c.pos < 0), cover: size(got) / (size(need) || 1), left, much: left > size(need) * .4 };
  }
  function order(need) { // Korean lets the front of a sentence move around, as long as the action stays whole and last
    let k = need.length - 1; if (k < 1) return null; if (/^(줘|싶어)/.test(need[k].f) && k) k--; while (k && /^(안|못)$/.test(need[k - 1].f)) k--; const tail = need.slice(k), front = need.slice(0, k), up = tail.every((c, i) => !i || (c.pos > tail[i - 1].pos && c.pos - tail[i - 1].pos - tail[i - 1].len <= 1)), last = front.every(c => c.pos < tail[0].pos); if (up && last) return null;
    const bad = need.find((c, i) => need.slice(i + 1).some(d => d.pos < c.pos)); return bad ? { first: bad.raw, then: need.slice(need.indexOf(bad) + 1).map(c => c.raw).join(' '), start: bad === need[0] } : null;
  }
  return function mark(heard, want, ways = []) { // { v: 'ok' | 'und' | 'near', way, order, miss, sound }
    if (!/[가-힣]/.test(heard)) return { v: 'near', english: true, miss: [] };
    const all = [{ ko: want.ko, words: want.words }, ...ways], f = flat(heard), hit = all.map(w => ({ w, s: Math.max(K.match(heard, w.ko), K.match(f, flat(w.ko))) })).filter(x => isNeg(heard) === isNeg(x.w.ko)).sort((a, b) => b.s - a.s)[0];
    const near = all.find(w => K.norm(w.ko) === K.norm(heard)); if (near || hit?.s >= .93) { const w = near || hit.w; return { v: 'ok', way: w === all[0] ? null : w, casual: casual(heard) && !casual(want.ko), miss: [] }; }
    const tries = all.map(w => ({ w, ...line(heard, w.ko, w.words) })).sort((a, b) => b.cover - a.cover || a.left - b.left), t = tries[0], same = isNeg(heard) === isNeg(t.w.ko);
    if (!t.miss.length && same && !t.much) { const o = order(t.need), rough = t.need.filter(c => c.sim < .85).sort((a, b) => a.sim - b.sim)[0]; if (o) return { v: 'und', all: true, order: o, miss: [] }; if (rough) return { v: 'und', all: true, sound: rough.raw, miss: [] }; return { v: 'ok', way: t.w === all[0] ? null : t.w, casual: casual(heard) && !casual(want.ko), extra: t.left > 1, miss: [] }; }
    const me = tries.find(x => x.w === all[0]); return { v: 'near', miss: me.miss.map(c => c.raw), got: me.got.length, flip: !me.miss.length && isNeg(heard) !== isNeg(want.ko), much: !me.miss.length && me.much };
  };
};
if (typeof module !== 'undefined') module.exports = { WAYS, TAG, MARK };
