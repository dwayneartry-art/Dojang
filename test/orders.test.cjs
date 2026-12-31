// The spoken orders: what counts, what does not, and that every order shown in the app really works.
const S = require('../src/orders.js'), A = require('assert'), fs = require('fs');
for (const [t, go, rest = ''] of [['똑이, stop', 'stop'], ['Ttogi, stop.', 'stop'], ['맛있다. 똑이 그만!', 'stop', '맛있다.'], ['Togi pause', 'pause'], ['똑이, 잠깐만', 'pause'], ['Hey Ttogi, stop recording please.', 'stop'], ['토끼야, 그만.', 'stop'], ['똑이 일시정지', 'pause'], ['똑이, pause. 그래서 내가', 'pause', '그래서 내가']]) { const r = S(t); A.equal(r.go, go, t); A.equal(r.rest, rest, t); }
for (const t of ['stop', '그만 먹어', 'Ttogi stopped it', 'I told Ttogi to stop', '토끼 그림 끝', '나는 토끼 그만 봤어', '똑이 너무 귀여워', 'Ttogi, wait for me', '똑이 끝까지 갔어', 'doggy, stop', 'stop it Ttogi']) A(!S(t).go, t);
for (const f of fs.readdirSync(__dirname + '/../src').filter(f => /^ui(-\w+)?\.js$/.test(f))) { const said = [...fs.readFileSync(__dirname + '/../src/' + f, 'utf8').matchAll(/[“「„«]\s*((?:똑이|Ttogi)[^”」“»|]*?)\s*[”」“»]/g)].map(m => S(m[1]).go); A.deepEqual(said, ['stop', 'pause'], f + ' ' + said); }
console.log('ok');
