// Ttogi's kitchen. A look is { s: shape, c: [main colour, second, third, ...] }, so any dish can be drawn: the ones here by hand, the rest from what Claude says they look like.
// Every drawing knows how much is left: n = 0 untouched to 3 nothing left. Food in a bowl goes down, a drink goes down in its glass, and things you hold get bites taken out.
const KITCHEN = (() => {
  const bowl = (c = '#3f6fb5') => `<path d="M8 32h48q0 26-24 26T8 32z" fill="${c}"/><ellipse cx="32" cy="32" rx="24" ry="7" fill="#fff"/>`, pot = '<path d="M9 31h46q1 27-23 27T9 31z" fill="#33383e"/><rect x="2" y="30" width="60" height="6" rx="3" fill="#4b525a"/><ellipse cx="32" cy="31" rx="23" ry="7" fill="#22262a"/>', plate = '<ellipse cx="32" cy="46" rx="29" ry="10" fill="#fff" stroke="#d9d0ba" stroke-width="2"/><ellipse cx="32" cy="45" rx="20" ry="6" fill="#f3efe4"/>';
  const SPOT = [[22, 0], [41, -1], [31, 3], [27, -3], [37, 3], [47, 1], [17, 2]], bits = (cs, y, r = 3.4) => SPOT.map(([x, d], i) => { const c = cs[i % cs.length]; return c ? i % 2 ? `<rect x="${x - r}" y="${y + d - r * .6}" width="${r * 2}" height="${r * 1.3}" rx="1.4" fill="${c}" transform="rotate(${i * 37 % 60 - 30} ${x} ${y + d})"/>` : `<circle cx="${x}" cy="${y + d}" r="${r}" fill="${c}"/>` : ''; }).join('');
  const steam = '<g class="steam" fill="none" stroke="#b9c2bb" stroke-width="2.6" stroke-linecap="round"><path d="M23 18q-4-4 0-8t0-8"/><path d="M34 16q-4-4 0-8t0-8"/><path d="M45 18q-4-4 0-8t0-8"/></g>', edge = 'stroke="#17211b" stroke-opacity=".16" stroke-width="1.5"';
  const S = { // how it goes: 'in' shrinks inside its dish, 'sip' goes down, 'bite' gets bitten. [how, the dish it is in, the food, what is on top of both]
    soup: (a, b) => ['in', bowl(), `<ellipse cx="32" cy="32" rx="22" ry="6" fill="${a}"/>${bits(b, 31)}`, steam],
    stew: (a, b) => ['in', pot, `<ellipse cx="32" cy="31" rx="21" ry="5.8" fill="${a}"/>${bits(b, 30, 3.8)}`, steam],
    rice: (a, b) => ['in', bowl('#e5484d'), `<path d="M12 32q2-15 11-13 8-7 17 0 11-1 12 13 -20 7-40 0z" fill="${a}" ${edge}/>${b.length ? bits(b, 26) : ''}`],
    noodles: (a, b) => ['in', bowl(), `<ellipse cx="32" cy="32" rx="22" ry="6" fill="${b[0] || '#f0a23c'}"/><path d="M13 31q4.500-10 9 0t9.500 0 9.500 0 9 0M17 27q4-8 8 0t8 0 8 0 7 0" fill="none" stroke="${a}" stroke-width="4" stroke-linecap="round"/>${bits(b.slice(1), 29, 3)}`, '<path d="M42 27L58 4M48 28L63 8" stroke="#8a5a2e" stroke-width="3" stroke-linecap="round"/>'],
    plate: (a, b) => ['in', plate, `<path d="M12 44q1-17 11-18 9-7 18 0 11 1 11 18-20 7-40 0z" fill="${a}" ${edge}/>${bits(b, 35, 3.8)}`],
    meat: (a, b) => ['in', plate, [0, 1, 2].map(i => `<g transform="translate(${i * 11 - 11} ${i % 2 * -3})"><path d="M17 42q-3-17 8-19 14-1 13 11-1 11-10 12-8 1-11-4z" fill="${a}" ${edge}/><path d="M21 39q0-11 8-12M28 41q5-3 6-10" fill="none" stroke="${b[0] || '#fbe3d0'}" stroke-width="2.6" stroke-linecap="round"/></g>`).join('')],
    fish: (a, b) => ['in', plate, `<path d="M9 38Q22 22 42 34L55 25Q53 38 55 48L42 41Q22 53 9 38z" fill="${a}" ${edge}/><circle cx="18" cy="36" r="2.200" fill="#17211b"/><path d="M26 31q4 7 0 14M33 31q4 6 0 12" fill="none" stroke="${b[0] || '#fff'}" stroke-width="2.200" stroke-linecap="round" opacity=".8"/>`],
    salad: (a, b) => ['in', bowl('#e9b56b'), `<g fill="${a}"><circle cx="19" cy="26" r="9"/><circle cx="32" cy="21" r="11"/><circle cx="45" cy="26" r="9"/><ellipse cx="32" cy="31" rx="21" ry="6"/></g>${bits(b, 24, 4)}`],
    dumplings: (a, b) => ['in', plate, [[20, 40], [44, 40], [32, 31]].map(([x, y]) => `<path d="M${x - 12} ${y + 5}Q${x} ${y - 20} ${x + 12} ${y + 5}Q${x} ${y + 11} ${x - 12} ${y + 5}z" fill="${a}" ${edge}/><path d="M${x - 6} ${y - 2}l2 4M${x} ${y - 5}v5M${x + 6} ${y - 2}l-2 4" stroke="${b[0] || '#d9b98a'}" stroke-width="1.800" stroke-linecap="round"/>`).join('')],
    roll: (a, b) => ['in', plate, [[18, 40], [46, 40], [32, 31]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="${a}"/><circle cx="${x}" cy="${y}" r="8.600" fill="#fffaf0"/><circle cx="${x - 2.5}" cy="${y - 1.5}" r="2.600" fill="${b[0] || '#ffb52e'}"/><circle cx="${x + 2.6}" cy="${y - .8}" r="2.600" fill="${b[1] || '#6cc04f'}"/><circle cx="${x}" cy="${y + 3}" r="2.600" fill="${b[2] || b[0] || '#e5484d'}"/>`).join('')],
    sushi: (a, b) => ['in', plate, [[19, 40], [45, 40]].map(([x, y], i) => `<rect x="${x - 12}" y="${y - 4}" width="24" height="11" rx="5" fill="#fffaf0" ${edge}/><path d="M${x - 14} ${y - 2}q3-12 14-12t14 12q-14 5-28 0z" fill="${i ? b[0] || a : a}"/><path d="M${x - 6} ${y - 5}l3-6M${x + 2} ${y - 4}l3-7" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>`).join('')],
    pizza: (a, b) => ['bite', '', `<path d="M6 16Q32 2 58 16L33 60Q32 62 31 60z" fill="${a}"/><path d="M4 17Q32 1 60 17L56 23Q32 9 8 23z" fill="#d9924a"/>${[[24, 26], [40, 25], [32, 38], [33, 20]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="4.200" fill="${b[i % b.length] || '#e5484d'}"/>`).join('')}`],
    burger: (a, b) => ['bite', '', `<path d="M8 27Q9 9 32 9T56 27z" fill="${a}"/><path d="M20 17l3-2M31 15h3M42 18l3 1" stroke="#fff3d6" stroke-width="2.400" stroke-linecap="round"/><path d="M6 30q5-5 9 0t9 0 9 0 9 0 9 0 7-1v5H6z" fill="${b[1] || '#6cc04f'}"/><rect x="7" y="33" width="50" height="9" rx="4.500" fill="${b[0] || '#7a4a2a'}"/><path d="M8 43h48q0 11-10 11H18Q8 54 8 43z" fill="${a}"/>`],
    sandwich: (a, b) => ['bite', '', `<path d="M6 46L32 12 58 46z" fill="${a}"/><path d="M12 46L32 20 52 46z" fill="#fff6df"/><rect x="6" y="45" width="52" height="4" rx="2" fill="${b[0] || '#6cc04f'}"/><rect x="7" y="48" width="50" height="4" rx="2" fill="${b[1] || '#ff8a7a'}"/><rect x="6" y="51" width="52" height="6" rx="3" fill="${a}"/>`],
    chicken: (a, b) => ['bite', '', `<path d="M38 38l13 13" stroke="#ead9b4" stroke-width="7" stroke-linecap="round"/><circle cx="54" cy="49" r="5" fill="#ead9b4"/><circle cx="50" cy="54" r="5" fill="#ead9b4"/><path d="M12 14Q28 2 40 18 48 32 38 41 27 47 15 38 3 26 12 14z" fill="${a}" ${edge}/><g fill="${b[0] || '#f7d08a'}"><circle cx="18" cy="20" r="2.500"/><circle cx="28" cy="16" r="2"/><circle cx="31" cy="30" r="2.500"/><circle cx="20" cy="31" r="2"/></g>`],
    fries: (a, b) => ['bite', '', `<g fill="${a}" ${edge}>${[15, 22, 29, 36, 43].map((x, i) => `<rect x="${x}" y="${[14, 7, 11, 5, 13][i]}" width="6.500" height="36" rx="2" transform="rotate(${(i - 2) * 5} ${x} 44)"/>`).join('')}</g><path d="M11 30q21 9 42 0l-5 28H16z" fill="${b[0] || '#e5484d'}"/>`],
    skewer: (a, b) => ['bite', '', `<path d="M8 58L56 8" stroke="#d9b98a" stroke-width="3.500" stroke-linecap="round"/>${[[20, 45], [31, 34], [42, 23]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="9" fill="${[a, b[0] || a, b[1] || a][i]}" ${edge}/>`).join('')}`],
    cake: (a, b) => ['bite', '', `<path d="M7 28L50 16Q58 20 57 28z" fill="${b[0] || '#fff'}" ${edge}/><path d="M7 28H57V54H7z" fill="${a}"/><path d="M7 38H57v5H7zM7 28H57v4H7z" fill="${b[0] || '#fff'}"/><circle cx="42" cy="15" r="6" fill="${b[1] || '#e5484d'}"/>`],
    cookie: (a, b) => ['bite', '', `<circle cx="32" cy="32" r="25" fill="${a}" ${edge}/>${[[22, 22], [41, 21], [32, 33], [20, 40], [43, 42]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${b[0] || '#5b3420'}"/>`).join('')}`],
    cone: (a, b) => ['bite', '', `<path d="M19 30L32 62 45 30z" fill="#e0a45a"/><path d="M24 31l12 19M40 31L28 50" stroke="#c4843c" stroke-width="2"/><circle cx="32" cy="20" r="16" fill="${a}"/><path d="M15 25q5 9 10 3 5 7 10 0 7 6 14-3z" fill="${a}"/><path d="M22 16q3-7 10-7" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>${b.length ? `<circle cx="32" cy="5" r="4.500" fill="${b[0]}"/>` : ''}`],
    bread: (a, b) => ['bite', '', `<path d="M10 30Q8 14 24 14Q32 8 40 14Q56 14 54 30L51 52H13z" fill="${a}"/><path d="M16 30Q15 20 26 20Q32 15 38 20Q49 20 48 30L46 46H18z" fill="${b[0] || '#fbe3b5'}"/>`],
    bun: (a, b) => ['bite', '', `<path d="M6 42Q6 14 32 14T58 42Q58 52 46 52H18Q6 52 6 42z" fill="${a}" ${edge}/><path d="M20 24q5-5 12-5" stroke="#fff" stroke-width="3.500" stroke-linecap="round" fill="none" opacity=".6"/>${b.length ? `<ellipse cx="33" cy="40" rx="12" ry="5" fill="${b[0]}"/>` : ''}`],
    fruit: (a, b) => ['bite', '', `<circle cx="32" cy="35" r="23" fill="${a}"/><path d="M32 13q0-5 3-8" stroke="#8a5a2e" stroke-width="3.500" stroke-linecap="round" fill="none"/><path d="M35 11Q42 2 52 8 46 17 35 11z" fill="${b[0] || '#6cc04f'}"/><ellipse cx="21" cy="28" rx="3.500" ry="6" fill="#fff" opacity=".5" transform="rotate(25 21 28)"/>`],
    berry: (a, b) => ['bite', '', `<path d="M10 22Q12 12 32 14T54 22Q54 44 32 59 10 44 10 22z" fill="${a}"/><path d="M32 17l-14 1 5-6-4-5 9 2 4-6 4 6 9-2-4 5 5 6z" fill="#6cc04f"/><g fill="${b[0] || '#ffe08a'}">${[[21, 27], [32, 29], [43, 27], [26, 38], [38, 38], [32, 47]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.500" ry="2.300"/>`).join('')}</g>`],
    melon: (a, b) => ['bite', '', `<path d="M4 20H60Q56 52 32 52T4 20z" fill="${b[0] || '#3c9a4a'}"/><path d="M9 20H55Q51 46 32 46T9 20z" fill="#eaf7d8"/><path d="M12 20H52Q48 42 32 42T12 20z" fill="${a}"/><g fill="#26332c">${[[22, 27], [32, 29], [42, 27], [27, 35], [37, 35]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.700" ry="2.600"/>`).join('')}</g>`],
    grapes: (a, b) => ['bite', '', `<path d="M32 15V5" stroke="#8a5a2e" stroke-width="3.500" stroke-linecap="round"/><path d="M33 11Q42 2 52 9 45 18 33 11z" fill="${b[0] || '#6cc04f'}"/>${[[18, 23], [32, 21], [46, 23], [25, 34], [39, 34], [32, 46]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8.400" fill="${a}" ${edge}/><circle cx="${x - 2.500}" cy="${y - 2.800}" r="2" fill="#fff" opacity=".6"/>`).join('')}`],
    long: (a, b) => ['bite', '', `<path d="M12 50Q8 44 14 39L39 13Q46 7 52 12T51 26L25 52Q17 57 12 50z" fill="${a}" ${edge}/>${b.length ? `<path d="M17 46q5 1 5-4t6-5 5-6 6-5 5-6 5-4" fill="none" stroke="${b[0]}" stroke-width="3.500" stroke-linecap="round"/>` : ''}`],
    block: (a, b) => ['bite', '', `<path d="M8 24L32 13 56 24 32 35z" fill="${a}"/><path d="M8 24V43L32 55V35z" fill="${a}"/><path d="M56 24V43L32 55V35z" fill="${a}"/><path d="M8 24V43L32 55V35z" fill="#000" opacity=".08"/><path d="M56 24V43L32 55V35z" fill="#000" opacity=".16"/>${b.length ? `<g fill="${b[0]}"><circle cx="18" cy="38" r="3"/><circle cx="26" cy="45" r="2.300"/><circle cx="44" cy="38" r="3.300"/></g>` : ''}`],
    cheese: (a) => ['bite', '', `<path d="M5 34L44 12Q58 18 59 34z" fill="${a}"/><path d="M5 34H59V52H5z" fill="${a}"/><path d="M5 34H59V52H5z" fill="#e08a00" opacity=".25"/><g fill="#b96a00" opacity=".45"><circle cx="19" cy="44" r="4"/><circle cx="36" cy="41" r="3"/><circle cx="48" cy="46" r="3.500"/><ellipse cx="40" cy="25" rx="5" ry="3"/></g>`],
    bar: (a) => ['bite', '', `<rect x="13" y="5" width="38" height="54" rx="5" fill="${a}"/><g fill="#fff" opacity=".18">${[10, 23, 36, 49].slice(0, 4).map(y => [17, 34].map(x => `<rect x="${x}" y="${y}" width="13" height="9" rx="2"/>`).join('')).join('')}</g>`],
    cup: (a, b, n) => ['sip', '<path d="M46 27h5q9 0 9 9t-11 9h-4" fill="none" stroke="#e9e4d8" stroke-width="5"/><path d="M8 20h40v22q0 15-15 15H23Q8 57 8 42z" fill="#fff" stroke="#d9d0ba" stroke-width="2"/>', `<clipPath id="k${++N}"><path d="M11 23h34v19q0 12-12 12H23q-12 0-12-12z"/></clipPath><rect clip-path="url(#k${N})" x="8" y="${25 + n * 10}" width="40" height="${Math.max(0, 32 - n * 10)}" fill="${n > 2 ? 'none' : a}"/>`, n ? '' : '<g transform="translate(-4 -1) scale(.95)">' + steam + '</g>'],
    glass: (a, b, n) => ['sip', `<path d="M40 30L50 2" stroke="${b[0] || '#e5484d'}" stroke-width="3.500" stroke-linecap="round"/>`, `<clipPath id="k${++N}"><path d="M14 15h36l-5 43H19z"/></clipPath><g clip-path="url(#k${N})"><rect x="10" y="${21 + n * 13}" width="44" height="${Math.max(0, 40 - n * 13)}" fill="${n > 2 ? 'none' : a}"/>${n < 2 ? `<g fill="#fff" opacity=".55"><rect x="20" y="${25 + n * 13}" width="9" height="9" rx="2" transform="rotate(12 24 30)"/><rect x="33" y="${30 + n * 11}" width="8" height="8" rx="2" transform="rotate(-14 37 34)"/></g>` : ''}</g>`, '<path d="M12 12h40l-6 47H18z" fill="#bfe0f2" fill-opacity=".22" stroke="#9fb9c6" stroke-width="2.500" stroke-linejoin="round"/>'],
  }; let N = 0;
  const BITES = [[18, 10, 13], [47, 14, 14], [32, 30, 19]]; // from the top, where his mouth is
  const wrap = ([how, under, food, over = ''], n) => { if (n > 2) return under + (how === 'sip' ? over : ''); if (how === 'sip') return under + food + over; if (how === 'in') { const k = [1, .78, .52][n]; return under + `<g transform="translate(${32 - 32 * k} ${34 - 34 * k}) scale(${k})">${food}</g>` + (n ? '' : over); } if (!n) return food; const id = 'k' + ++N; return `<mask id="${id}"><rect width="64" height="64" fill="#fff"/>${BITES.slice(0, n).map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/><circle cx="${x - r * .7}" cy="${y + r * .6}" r="${r * .45}"/><circle cx="${x + r * .6}" cy="${y + r * .7}" r="${r * .45}"/>`).join('')}</mask><g mask="url(#${id})">${food}</g>`; };
  const HEX = /^#[0-9a-f]{6}$/i, clean = l => { const c = (Array.isArray(l?.c) ? l.c : []).filter(x => HEX.test(x)).slice(0, 5); return { s: Object.hasOwn(S, l?.s) ? l.s : 'plate', c: c.length ? c : ['#d9a05f', '#6cc04f'] }; };
  const pic = (look, n = 0, cls = '') => `<svg class="fd ${cls}" viewBox="0 0 64 64" aria-hidden="true">${look.art ? wrap(['bite', '', look.art], n) : wrap(S[look.s](look.c[0], look.c.slice(1), n), n)}</svg>`;
  return { pic, clean, shapes: Object.keys(S), colours: l => l.c, drink: l => /^(cup|glass)$/.test(l.s) };
})();
// What is on the menu: key | shape | colours | the word in ko en ja yue vi th id es fr it de pt ("word^how it is read"). Two words only: a Korean dish, for Korean and English.
const MENU = `soup|soup|f7f3e6 ffffff 6cc04f ffffff|떡국|rice cake soup|お餅のスープ^omochi no suupu|年糕湯^nin gou tong|canh bánh gạo|ซุปต๊อก^sup tok|sup kue beras|sopa de pastel de arroz|soupe de gâteaux de riz|zuppa di gnocchi di riso|Reiskuchensuppe|sopa de bolo de arroz
rice|rice|fffaf0|밥|rice|ごはん^gohan|飯^faan|cơm|ข้าว^khao|nasi|arroz|riz|riso|Reis|arroz
noodles|noodles|ffd76a e8622c 6cc04f fff3c4 e5484d|라면|noodles|ラーメン^raamen|麵^min|mì|ก๋วยเตี๋ยว^kuaitiao|mi|fideos|nouilles|pasta|Nudeln|macarrão
bread|bread|e9b56b fbe3b5|빵|bread|パン^pan|麵包^min baau|bánh mì|ขนมปัง^khanom pang|roti|pan|pain|pane|Brot|pão
apple|fruit|e5484d 6cc04f|사과|apple|りんご^ringo|蘋果^ping gwo|táo|แอปเปิ้ล^aeppoen|apel|manzana|pomme|mela|Apfel|maçã
egg|egg||계란|egg|たまご^tamago|雞蛋^gai daan|trứng|ไข่^khai|telur|huevo|œuf|uovo|Ei|ovo
banana|banana||바나나|banana|バナナ^banana|香蕉^hoeng ziu|chuối|กล้วย^kluai|pisang|plátano|banane|banana|Banane|banana
pizza|pizza|ffcf5c e5484d 6cc04f|피자|pizza|ピザ^piza|薄餅^bok beng|pizza|พิซซ่า^phitsa|pizza|pizza|pizza|pizza|Pizza|pizza
burger|burger|e0a04e 7a4a2a 6cc04f|햄버거|burger|ハンバーガー^hanbaagaa|漢堡包^hon bou baau|bánh burger|เบอร์เกอร์^boekoe|burger|hamburguesa|hamburger|hamburger|Burger|hambúrguer
chicken|chicken|d98a35 f7d08a|치킨|fried chicken|フライドチキン^furaido chikin|炸雞^zaa gai|gà rán|ไก่ทอด^kai thot|ayam goreng|pollo frito|poulet frit|pollo fritto|Brathähnchen|frango frito
fish|fish|7fb2d6 ffffff|생선|fish|魚^sakana|魚^jyu|cá|ปลา^pla|ikan|pescado|poisson|pesce|Fisch|peixe
meat|meat|b5563c f4c6a8|고기|meat|肉^niku|肉^juk|thịt|เนื้อ^nuea|daging|carne|viande|carne|Fleisch|carne
salad|salad|8fce6a e5484d fff3c4|샐러드|salad|サラダ^sarada|沙律^saa leot|salad|สลัด^salat|salad|ensalada|salade|insalata|Salat|salada
cheese|cheese|ffc83d|치즈|cheese|チーズ^chiizu|芝士^zi si|phô mai|ชีส^chit|keju|queso|fromage|formaggio|Käse|queijo
chocolate|bar|6b3d22|초콜릿|chocolate|チョコレート^chokoreeto|朱古力^zyu gu lik|sô cô la|ช็อกโกแลต^chokkolaet|cokelat|chocolate|chocolat|cioccolato|Schokolade|chocolate
cake|cake|f6cf8d ffffff e5484d|케이크|cake|ケーキ^keeki|蛋糕^daan gou|bánh kem|เค้ก^khek|kue|pastel|gâteau|torta|Kuchen|bolo
icecream|cone|ffc2d4 e5484d|아이스크림|ice cream|アイス^aisu|雪糕^syut gou|kem|ไอศกรีม^aisakrim|es krim|helado|glace|gelato|Eis|sorvete
cookie|cookie|d9a05f 5b3420|쿠키|cookie|クッキー^kukkii|曲奇^kuk kei|bánh quy|คุกกี้^khukki|biskuit|galleta|biscuit|biscotto|Keks|biscoito
strawberry|berry|e5343f ffe08a|딸기|strawberry|いちご^ichigo|士多啤梨^si do be lei|dâu tây|สตรอว์เบอร์รี^satroboeri|stroberi|fresa|fraise|fragola|Erdbeere|morango
watermelon|melon|f2555f 3c9a4a|수박|watermelon|スイカ^suika|西瓜^sai gwaa|dưa hấu|แตงโม^taengmo|semangka|sandía|pastèque|anguria|Wassermelone|melancia
grapes|grapes|7d52a8 6cc04f|포도|grapes|ぶどう^budou|提子^tai zi|nho|องุ่น^a-ngun|anggur|uvas|raisin|uva|Trauben|uva
orange|fruit|ff9a2e 6cc04f|오렌지|orange|オレンジ^orenji|橙^caang|cam|ส้ม^som|jeruk|naranja|orange|arancia|Orange|laranja
coffee|cup|6b3d22|커피|coffee|コーヒー^koohii|咖啡^gaa fe|cà phê|กาแฟ^kafae|kopi|café|café|caffè|Kaffee|café
milk|glass|f9f1dd 9ed8f7|우유|milk|牛乳^gyuunyuu|牛奶^ngau naai|sữa|นม^nom|susu|leche|lait|latte|Milch|leite
water|glass|a9dcf5 3f6fb5|물|water|水^mizu|水^seoi|nước|น้ำ^nam|air|agua|eau|acqua|Wasser|água
juice|glass|ffae3b e5484d|주스|juice|ジュース^juusu|果汁^gwo zap|nước ép|น้ำผลไม้^nam phonlamai|jus|zumo|jus|succo|Saft|suco
sandwich|sandwich|e9b56b 6cc04f ff8a7a|샌드위치|sandwich|サンドイッチ^sandoitchi|三文治^saam man zi|bánh mì kẹp|แซนด์วิช^saenwit|roti lapis|sándwich|sandwich|panino|Sandwich|sanduíche
fries|fries|ffd257 e5484d|감자튀김|fries|ポテト^poteto|薯條^syu tiu|khoai tây chiên|เฟรนช์ฟราย^frenfrai|kentang goreng|patatas fritas|frites|patatine fritte|Pommes|batata frita
sushi|sushi|ff8a66 e5484d|초밥|sushi|寿司^sushi|壽司^sau si|sushi|ซูชิ^suchi|sushi|sushi|sushi|sushi|Sushi|sushi
dumplings|dumplings|fbeed2 d9b98a|만두|dumplings|餃子^gyouza|餃子^gaau zi|sủi cảo|เกี๊ยว^kiao|pangsit|empanadillas|raviolis chinois|ravioli|Teigtaschen|guioza
curry|rice|d9952b f0783c fff3c4 6cc04f|카레|curry|カレー^karee|咖喱^gaa lei|cà ri|แกงกะหรี่^kaeng kari|kari|curry|curry|curry|Curry|curry
gimbap|roll|26332c ffc83d 6cc04f ff8a66|김밥|seaweed rice roll
bibimbap|rice|fffaf0 6cc04f ff8a3c ffd257 8a4a2a e5484d|비빔밥|rice with vegetables
tteokbokki|plate|e5401f ff7a4a fff3c4 6cc04f|떡볶이|spicy rice cakes
kimchijjigae|stew|d9431f fffaf0 f08a5a 6cc04f|김치찌개|kimchi stew
doenjang|stew|b98a4a fffaf0 6cc04f e0b060|된장찌개|soybean paste stew
sundubu|stew|e0431f ffffff ffffff ffc83d 6cc04f|순두부찌개|soft tofu stew
samgyeopsal|meat|e59a86 fbeee4|삼겹살|grilled pork belly
bulgogi|plate|8a4a2a a8623a 6cc04f fff3c4|불고기|marinated beef
naengmyeon|noodles|8a6a50 dff0f2 fff3c4 8fce6a e5484d|냉면|cold noodles
jajang|noodles|e9c27a 3a2418 8fce6a 5b3420|짜장면|black bean noodles
kimchi|plate|e0502f ffb08a fbe6c8 6cc04f|김치|kimchi
tteok|dumplings|ffd0dc ffffff|떡|rice cake
samgyetang|stew|f6ecd2 fffaf0 6cc04f e5484d|삼계탕|ginseng chicken soup
japchae|plate|a8713a 6cc04f ff8a3c 5b3420|잡채|glass noodles with vegetables
donkatsu|meat|d9923f f7d08a|돈까스|pork cutlet
bokkeumbap|rice|f0b85a e5484d 6cc04f ffd257|볶음밥|fried rice
hotteok|cookie|e0a04e 8a4a1e|호떡|sweet filled pancake
makgeolli|glass|f7f3e6 6cc04f|막걸리|rice wine
beer|glass|ffc23d ffffff|맥주|beer
soju|glass|e3f3ea 3c9a4a|소주|soju`.split('\n').map(r => { const [k, s, c, ...w] = r.split('|'); return { k, look: FOODS[k] && /^(egg|banana|apple|bread)$/.test(k) ? { art: FOODS[k][0], c: { egg: ['#ffffff', '#ffb52e'], banana: ['#ffd12e', '#fff3c4'], apple: ['#e5484d', '#fff6df'], bread: ['#e9b56b', '#fbe3b5'] }[k] } : { s, c: c.split(' ').map(x => '#' + x) }, in: Object.fromEntries(['ko', 'en', 'ja', 'yue', 'vi', 'th', 'id', 'es', 'fr', 'it', 'de', 'pt'].map((l, i) => [l, w[i]]).filter(x => x[1])) }; });
if (typeof module !== 'undefined') module.exports = { KITCHEN, MENU };
