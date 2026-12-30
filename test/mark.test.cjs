// Answers a real learner gives, and the mark a Korean listener would give them.
const K = require('../src/ko.js'), { WAYS, MARK } = require('../src/ways.js'), { BASICS, PLACES } = require('../src/basics.js'), { LIB } = require('../src/phrases.js'), mark = MARK(K);
const W = Object.fromEntries(BASICS.flatMap(u => u.say.map(s => [s[0], s[2]]))), T = `
천천히 말해 주세요|말해, 천천히 주세요.|und
천천히 말해 주세요|천천히 말해 주세요.|ok
천천히 말해 주세요|천천히 말해 줘|ok
천천히 말해 주세요|천천히 말씀해 주세요|ok
천천히 말해 주세요|천천히 주세요|near
천천히 말해 주세요|빨리 말해 주세요|near
이거 말고 저거 주세요|저거 주세요, 이거 말고.|und
이거 말고 저거 주세요|이거 말고 저거 줘|ok
이거 말고 저거 주세요|저거 말고 이거 주세요|near
이거 말고 저거 주세요|이거 주세요|near
집에 가고 싶어요|집에 가고 싶어|ok
집에 가고 싶어요|집에 가고 싶습니다|ok
집에 가고 싶어요|저는 집에 가고 싶어요|ok
집에 가고 싶어요|가고 싶어요 집에|und
집에 가고 싶어요|집에 가요|near
저는 매일 커피 마셔요|커피 매일 마셔요|ok
저는 매일 커피 마셔요|매일 마셔요 커피|und
저는 커피 좋아해요|저는 좋아해요 커피|und
저는 커피 좋아해요|나는 커피 좋아해|ok
매운 거 못 먹어요|매운 거 먹어요|near
시간 없어요|시간 있어요|near
시간 있어요?|시간 없어요|near
안 매워요?|매워요?|near
이거 얼마예요?|얼마예요|ok
이거 얼마예요?|이거 얼마입니까|ok
이거 두 개 주세요|이거 세 개 주세요|near
이거 두 개 주세요|두 개 이거 주세요|und
이거 주세요|저거 주세요|near
지금 뭐 해요?|뭐 해요 지금|und
지금 뭐 해요?|지금 뭐 하고 있어요|ok
한 번 더 말해 주세요|다시 말해 주세요|ok
화장실 어디예요?|화장실 어디 있어요|ok
화장실 어디예요?|Where is the toilet?|near
카드로 할게요|카드로 계산할게요|ok
제가 살게요|내가 살게|ok
아직 안 했어요|아직 했어요|near
좀 도와주세요|도와주세요|ok
이거 어디서 샀어요?|어디서 이거 샀어요|ok
오늘 생일이에요|오늘 제 생일이에요|ok
네, 감사합니다|네, 고마워요|ok`.trim().split('\n').map(l => l.split('|'));
let bad = 0; T.forEach(([ko, h, v]) => { const r = mark(h, { ko, words: W[ko] }, WAYS[ko]); if (r.v !== v) { bad++; console.log('FAIL', ko, '<-', h, 'wanted', v, 'got', JSON.stringify(r)); } });
const all = [...Object.keys(W), ...Object.values(PLACES).flatMap(p => p.say.map(s => s[0]))]; all.forEach(k => { if (!WAYS[k]) console.log('no other ways:', k); });
const known = new Set([...all, ...LIB.flatMap(l => l.r.map(r => r[0])), '머리가 아파요', '네, 감사합니다']); Object.keys(WAYS).forEach(k => { if (!known.has(k)) { bad++; console.log('FAIL not a phrase in the app:', k); } });
let mixed = 0; all.forEach(a => all.forEach(b => { if (K.norm(a) === K.norm(b)) return; const r = mark(b, { ko: a, words: W[a] }, WAYS[a]); if (r.v !== 'near') { mixed++; console.log(' ', r.v, ':', a, '<-', b); } }));
console.log(JSON.stringify(mark('말해, 천천히 주세요.', { ko: '천천히 말해 주세요', words: W['천천히 말해 주세요'] }, WAYS['천천히 말해 주세요']))); console.log(T.length - bad, 'of', T.length, 'right;', mixed, 'phrase pairs treated as the same'); if (bad) process.exitCode = 1;
