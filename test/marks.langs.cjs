// Would a native speaker understand? Each line: language | asked for | said | expected
const fs = require('fs'), vm = require('vm'), S = __dirname + '/../src/', files = ['ko', 'phrases', 'basics', 'ways', 'mascot', 'hints', 'lang', 'pack-id', 'pack-ja', 'pack-es', 'pack-pt', 'pack-fr', 'pack-it', 'pack-de', 'pack-vi', 'pack-th', 'pack-yue', 'pack-en'];
const T = `
es | Quiero ir a casa | quiero ir a casa | ok
es | Quiero ir a casa | Me quiero ir a casa | ok
es | Quiero ir a casa | a casa quiero ir | und
es | Quiero ir a casa | quiero ir casa | und
es | Quiero ir a casa | no quiero ir a casa | near
es | Quiero ir a casa | quiero ir al baño | near
es | A la derecha, por favor | a la izquierda por favor | near
es | ¿Cuánto cuesta esto? | cuanto cuesta esto | ok
es | ¿Cuánto cuesta esto? | ¿Cuánto es? | ok
es | No entiendo | entiendo | near
pt | Não entendo | nao entendo | ok
pt | Não entendo | não entendi | ok
pt | Vou pra casa | vou para casa | und
pt | Vire à direita, por favor | vire à esquerda por favor | near
pt | Um café, por favor | dois cafés por favor | near
id | Saya mau pulang | mau pulang | und
id | Saya mau pulang | Aku mau pulang | ok
id | Saya mau pulang | saya nggak mau pulang | near
id | Belok kanan ya | belok kiri ya | near
id | Ini berapa? | berapa harganya | ok
ja | 家に帰りたいです | いえにかえりたいです | ok
ja | 家に帰りたいです | 帰りたい | ok
ja | これください | これをください | ok
ja | 分かりません | わかりません | ok
ja | 分かりません | 分かります | near
ja | 家に帰りたいです | I want to go home | near
fr | Je ne comprends pas | je comprends pas | ok
fr | Je ne comprends pas | je comprends | near
fr | À droite, s'il vous plaît | à gauche s'il vous plaît | near
fr | Un café, s'il vous plaît | je voudrais un café | ok
fr | L'addition, s'il vous plaît | l'addition | und
it | Voglio andare a casa | voglio andare casa | ok
it | Voglio andare a casa | non voglio andare a casa | near
it | A destra, per favore | a sinistra per favore | near
it | Un caffè, per favore | prendo un caffè | ok
de | Ich will nach Hause gehen | ich möchte nach hause | ok
de | Ich will nach Hause gehen | ich will gehen nach hause | und
de | Hier rechts, bitte | hier links bitte | near
de | Das hier, bitte | ich hätte gern das hier | ok
vi | Tôi muốn về nhà | muốn về nhà | und
vi | Tôi muốn về nhà | tôi không muốn về nhà | near
vi | Rẽ phải nhé | rẽ trái nhé | near
th | อยากกลับบ้านครับ | อยากกลับบ้าน | ok
th | อยากกลับบ้านครับ | อยากกลับบ้านค่ะ | ok
th | อยากกลับบ้านครับ | ไม่อยากกลับบ้านครับ | near
th | เลี้ยวขวาครับ | เลี้ยวซ้ายครับ | near
yue | 我想返屋企 | 我想返屋企 | ok
yue | 我想買呢個 | 我想买呢个 | ok
yue | 我想返屋企 | 我唔想返屋企 | near
yue | 轉右，唔該 | 轉左唔該 | near
en | I want to go home | I want go home | und
en | I want to go home | I don't want to go home | near
en | How much is this? | how much this | und
en | Turn right, please | turn left please | near
`.trim().split('\n').map(l => l.split(' | '));
let bad = 0; for (const [l, want, said, exp] of T) { const c = { console, Intl, localStorage: { getItem: k => k === 'dj.set' ? JSON.stringify({ lang: l, own: 'es' }) : null } }; c.window = c; vm.createContext(c); vm.runInContext(files.map(f => fs.readFileSync(S + f + '.js', 'utf8')).join('\n;\n') + '\n;applyLang();globalThis.R={WAYS,LANG,B:[...BASICS.flatMap(u=>u.say),...Object.values(PLACES).flatMap(p=>p.say)]}', c); const p = c.R.B.find(x => x[0] === want); if (!p) { console.log('no phrase', want); bad++; continue; } const r = c.R.LANG.mark(said, { ko: p[0], en: p[1], words: p[2] || [] }, c.R.WAYS[want] || []); if (r.v !== exp) { bad++; console.log('WRONG', l, want, '|', said, '->', r.v, 'not', exp, JSON.stringify(r).slice(0, 160)); } }
console.log(T.length - bad, 'of', T.length, 'as a native speaker would'); process.exit(bad ? 1 : 0);
