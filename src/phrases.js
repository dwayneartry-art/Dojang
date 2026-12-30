// Built-in phrases: recognised instantly, with no wait for Claude. Also the starter lessons.
// r = what you could answer, best first. w = word-by-word.
const LIB = [
 { id:'greeting', s:'store', re:/어서\s*오세요/, ko:'어서 오세요', en:'Welcome, come in', label:'Welcoming you in', w:[['어서','quickly, please do'],['오세요','come']], r:[['안녕하세요','Hello',[['안녕하세요','hello']]]] },
 { id:'bag', s:'store', re:/(봉투|봉지|비닐).*(필요|드릴|담아|드려|하세요|하시|있으)/, ko:'봉투 필요하세요?', en:'Do you need a bag?', label:'Do you want a bag?', w:[['봉투','bag'],['필요하세요?','do you need?']], r:[['아니요, 괜찮아요',"No, I'm fine",[['아니요','no'],['괜찮아요',"it's fine"]]],['네, 하나 주세요','Yes, one please',[['네','yes'],['하나','one'],['주세요','please give me']]]] },
 { id:'total', s:'store', re:/[\d천만백십]\s*원\s*(입니다|이에요|이요|나왔|되겠|이십|입니)/, ko:'만 이천 원입니다', en:"That's 12,000 won", label:'Telling you the total', w:[['만 이천','12,000'],['원','won'],['입니다','it is']], r:[['카드로 할게요',"I'll pay by card",[['카드로','by card'],['할게요',"I'll do"]]],['현금으로 할게요',"I'll pay cash",[['현금으로','in cash'],['할게요',"I'll do"]]]] },
 { id:'pay-how', s:'store', re:/(계산|결제).*(어떻게|뭘로|무엇|도와)|카드.*현금|현금.*카드/, ko:'결제는 어떻게 하시겠어요?', en:'How would you like to pay?', label:'Cash or card?', w:[['결제는','payment'],['어떻게','how'],['하시겠어요?','would you like to do?']], r:[['카드로 할게요',"I'll pay by card",[['카드로','by card'],['할게요',"I'll do"]]],['현금으로 할게요',"I'll pay cash",[['현금으로','in cash'],['할게요',"I'll do"]]]] },
 { id:'receipt', s:'store', re:/영수증/, ko:'영수증 드릴까요?', en:'Would you like the receipt?', label:'Do you want a receipt?', w:[['영수증','receipt'],['드릴까요?','shall I give you?']], r:[['아니요, 괜찮아요',"No, I'm fine",[['아니요','no'],['괜찮아요',"it's fine"]]],['네, 주세요','Yes, please',[['네','yes'],['주세요','please give me']]]] },
 { id:'points', s:'store', re:/(포인트|적립|멤버십|회원)/, ko:'포인트 적립하세요?', en:'Do you collect points?', label:'Points or membership?', w:[['포인트','points'],['적립하세요?','do you save up?']], r:[['아니요, 없어요',"No, I don't have it",[['아니요','no'],['없어요',"don't have"]]]] },
 { id:'insert-card', s:'store', re:/카드.*(꽂아|넣어|대\s*주|대주)/, ko:'카드 여기에 꽂아 주세요', en:'Please insert your card here', label:'Insert your card', w:[['카드','card'],['여기에','here'],['꽂아 주세요','please insert']], r:[['네','Yes / OK',[['네','yes']]]] },
 { id:'heat-up', s:'store', re:/(데워|데우|전자레인지)/, ko:'데워 드릴까요?', en:'Shall I heat it up for you?', label:'Heat it up?', w:[['데워','heat'],['드릴까요?','shall I, for you?']], r:[['네, 데워 주세요','Yes, please heat it up',[['네','yes'],['데워 주세요','please heat']]],['아니요, 괜찮아요',"No, I'm fine",[['아니요','no'],['괜찮아요',"it's fine"]]]] },
 { id:'need-else', s:'store', re:/(더|다른).*(필요|주문|없으|있으|하시)/, ko:'더 필요한 거 있으세요?', en:'Do you need anything else?', label:'Anything else?', w:[['더','more'],['필요한 거','thing you need'],['있으세요?','is there?']], r:[['아니요, 이게 다예요',"No, that's everything",[['아니요','no'],['이게','this'],['다예요','is all']]]] },
 { id:'looking-for', s:'shop', re:/(뭐|무엇|어떤).*(찾으|찾아|도와)|찾으시는/, ko:'찾으시는 거 있으세요?', en:'Are you looking for something?', label:'Looking for something?', w:[['찾으시는','that you are looking for'],['거','thing'],['있으세요?','is there?']], r:[['그냥 구경하고 있어요',"I'm just looking",[['그냥','just'],['구경하고 있어요',"I'm browsing"]]],['과자 어디 있어요?','Where are the snacks?',[['과자','snacks'],['어디','where'],['있어요?','is it?']]]] },
 { id:'here-or-go', s:'cafe', re:/(드시고|먹고|포장|테이크아웃|매장)/, ko:'드시고 가세요?', en:'Is it for here?', label:'For here or to go?', w:[['드시고','eat and'],['가세요?','do you go?']], r:[['포장해 주세요','To go, please',[['포장해','pack it'],['주세요','please']]],['먹고 갈게요',"I'll have it here",[['먹고','eat and'],['갈게요',"I'll go"]]]] },
 { id:'hot-ice', s:'cafe', re:/(따뜻|뜨거|아이스|차가운).*(드릴|하세요|하시|이세요|아이스|따뜻)/, ko:'따뜻한 거요, 아이스요?', en:'Hot or iced?', label:'Hot or iced?', w:[['따뜻한 거요','a hot one'],['아이스요?','iced?']], r:[['아이스로 주세요','Iced, please',[['아이스로','as iced'],['주세요','please give me']]],['따뜻한 걸로 주세요','Hot, please',[['따뜻한 걸로','as a hot one'],['주세요','please give me']]]] },
 { id:'size', s:'cafe', re:/사이즈/, ko:'사이즈는 어떻게 드릴까요?', en:'What size would you like?', label:'What size?', w:[['사이즈는','size'],['어떻게','how'],['드릴까요?','shall I give?']], r:[['작은 걸로 주세요','A small one, please',[['작은 걸로','as a small one'],['주세요','please give me']]],['큰 걸로 주세요','A large one, please',[['큰 걸로','as a big one'],['주세요','please give me']]]] },
 { id:'buzzer', s:'cafe', re:/진동벨|벨.*울리/, ko:'진동벨 울리면 오세요', en:'Come up when the buzzer goes', label:'Take the buzzer', w:[['진동벨','buzzer'],['울리면','when it rings'],['오세요','please come']], r:[['네, 감사합니다','OK, thank you',[['네','yes'],['감사합니다','thank you']]]] },
 { id:'how-many', s:'food', re:/몇\s*(분|명)/, ko:'몇 분이세요?', en:'How many people?', label:'How many people?', w:[['몇','how many'],['분이세요?','people is it?']], r:[['한 명이에요','Just one',[['한','one'],['명이에요','person it is']]],['두 명이에요','Two of us',[['두','two'],['명이에요','people it is']]]] },
 { id:'order', s:'food', re:/주문.*(하시|도와|하실|받)|뭐\s*드릴/, ko:'주문하시겠어요?', en:'Are you ready to order?', label:'Ready to order?', w:[['주문','order'],['하시겠어요?','would you like to do?']], r:[['이거 하나 주세요','One of these, please',[['이거','this'],['하나','one'],['주세요','please give me']]],['잠시만요','One moment, please',[['잠시만요','just a moment']]]] },
 { id:'spicy', s:'food', re:/(매운|맵).*(괜찮|드|데)|매워/, ko:'좀 매운데 괜찮으세요?', en:"It's a bit spicy, is that OK?", label:"It's spicy, OK?", w:[['좀','a bit'],['매운데','spicy, so'],['괜찮으세요?','is it OK?']], r:[['네, 괜찮아요',"Yes, that's fine",[['네','yes'],['괜찮아요',"it's fine"]]],['안 맵게 해 주세요','Not spicy, please',[['안','not'],['맵게','spicily'],['해 주세요','please make']]]] },
 { id:'where-to', s:'taxi', re:/어디(로|까지|)\s*(가|모실|모셔)/, ko:'어디로 가세요?', en:'Where are you going?', label:'Where to?', w:[['어디로','to where'],['가세요?','are you going?']], r:[['여기로 가 주세요','To here, please',[['여기로','to here'],['가 주세요','please go']]]] },
 { id:'drop-here', s:'taxi', re:/(여기|어디).*(세워|내려|내리)/, ko:'여기 세워 드릴까요?', en:'Shall I stop here?', label:'Stop here?', w:[['여기','here'],['세워','stop'],['드릴까요?','shall I, for you?']], r:[['네, 여기서 내릴게요',"Yes, I'll get out here",[['네','yes'],['여기서','from here'],['내릴게요',"I'll get off"]]]] },
 { id:'wait', s:'any', re:/(잠시만|잠깐만).*(기다|요)/, ko:'잠시만 기다려 주세요', en:'Please wait a moment', label:'Please wait', w:[['잠시만','just a moment'],['기다려','wait'],['주세요','please']], r:[['네, 괜찮아요',"OK, that's fine",[['네','yes'],['괜찮아요',"it's fine"]]]] },
 { id:'sold-out', s:'any', re:/품절|다\s*(떨어|나갔|팔)/, ko:'죄송해요, 품절이에요', en:"Sorry, it's sold out", label:'Sold out', w:[['죄송해요','sorry'],['품절이에요',"it's sold out"]], r:[['아, 괜찮아요',"Oh, that's OK",[['아','oh'],['괜찮아요',"it's fine"]]]] },
 { id:'from-where', s:'any', re:/어디(서|에서)\s*(왔|오셨|오신)|어느\s*나라/, ko:'어디에서 오셨어요?', en:'Where are you from?', label:'Where are you from?', w:[['어디에서','from where'],['오셨어요?','did you come?']], r:[['영국에서 왔어요',"I'm from the UK",[['영국에서','from the UK'],['왔어요','I came']]]] },
 { id:'korean-good', s:'any', re:/한국(말|어).*(잘|하세|하시)/, ko:'한국말 잘하시네요', en:'Your Korean is good!', label:'Complimenting your Korean', w:[['한국말','Korean'],['잘하시네요','you do well']], r:[['아니에요, 아직 배우고 있어요',"Not really, I'm still learning",[['아니에요','not at all'],['아직','still'],['배우고 있어요',"I'm learning"]]]] },
 { id:'goodbye', s:'any', re:/안녕히\s*(가|계)세요|또\s*오세요|좋은\s*하루/, ko:'안녕히 가세요', en:'Goodbye (to you, leaving)', label:'Saying goodbye', w:[['안녕히','in peace'],['가세요','please go']], r:[['안녕히 계세요','Goodbye (to them, staying)',[['안녕히','in peace'],['계세요','please stay']]],['수고하세요','Thanks, take it easy (to staff)',[['수고하세요','keep up the good work']]]] },
];
const SAYS = [
 ['How much is this?','이거 얼마예요?',[['이거','this'],['얼마예요?','how much is it?']]],
 ["Sorry, I didn't understand",'죄송해요, 잘 못 들었어요',[['죄송해요','sorry'],['잘','well'],['못 들었어요',"I couldn't hear"]]],
 ['Please say it slowly','천천히 말해 주세요',[['천천히','slowly'],['말해 주세요','please speak']]],
 ['One more time, please','한 번 더 말해 주세요',[['한 번 더','one more time'],['말해 주세요','please say']]],
 ['Where is the toilet?','화장실 어디예요?',[['화장실','toilet'],['어디예요?','where is it?']]],
 ["I don't speak much Korean",'한국어 잘 못해요',[['한국어','Korean'],['잘','well'],['못해요',"I can't do"]]],
];
// What a conversation was about. Claude picks one afterwards; nobody has to choose.
const TOPICS = { shop:['Shopping','점'], food:['Food and drink','밥'], travel:['Getting around','길'], home:['Home life','집'], friends:['Friends','친'], work:['Work','일'], health:['Health','약'], errands:['Errands','심'], talk:['Everyday talk','말'] };
// Only for conversations saved before the app worked this out by itself.
const PEOPLE = { shop:['Shop or café','점','polite'], partner:['My partner','애','casual'], friend:['A friend','친','casual'], group:['A group','들','polite'], new:['Someone new','첫','polite'], solo:['Just me','나','polite'] };
const OLD = { store:'shop', cafe:'shop', food:'shop', taxi:'shop', any:'new' };
const DEMO = [
 { who:'them', said:'ko', ko:'밥 먹었어?', en:'Have you eaten?', words:[['밥','rice, a meal'],['먹었어?','did you eat?']], r:[['아니, 아직','No, not yet']] },
 { who:'me', said:'en', en:"Not yet, I'm starving.", ko:'아직, 배고파 죽겠어', words:[['아직','not yet'],['배고파',"I'm hungry"],['죽겠어','I could die']] },
 { who:'them', said:'ko', ko:'뭐 먹고 싶어?', en:'What do you want to eat?', words:[['뭐','what'],['먹고','eat'],['싶어?','do you want to?']], r:[['아무거나 좋아',"Anything's good"],['치킨 먹고 싶어','I want chicken']] },
 { who:'me', said:'en', en:"Let's order chicken.", ko:'치킨 시켜 먹자', words:[['치킨','chicken'],['시켜','order and'],['먹자',"let's eat"]] },
 { who:'them', said:'ko', ko:'좋아, 맥주도 마실래?', en:'Good idea, want a beer too?', words:[['좋아','good'],['맥주도','beer too'],['마실래?','want to drink?']], r:[['응, 좋아','Yeah, sounds good'],['아니, 괜찮아',"No, I'm good"]] },
 { who:'me', said:'ko', ko:'네, 좋아요', en:'Yes, sounds good', better:'응, 좋아', betterEn:'Yeah, sounds good', why:'네 and 요 are polite. With your partner, 응 and 좋아 sound closer.' },
 { who:'them', said:'ko', ko:'그럼 내가 시킬게', en:"Then I'll order", words:[['그럼','then'],['내가','I'],['시킬게',"I'll order"]], r:[['고마워','Thanks']] },
 { who:'me', said:'en', en:"You're the best.", ko:'자기 최고야', words:[['자기','babe, you'],['최고야','are the best']] },
];
const DEMO_ITEMS = [
 { id:'demo-starving', side:'say', label:"I'm starving", ko:'', en:"I'm starving", words:[], reply:{ ko:'배고파 죽겠어', en:"I'm starving", words:[['배고파',"I'm hungry"],['죽겠어',"I could die"]] } },
 { id:'demo-order-chicken', side:'say', label:"Let's order chicken", ko:'', en:"Let's order chicken", words:[], reply:{ ko:'치킨 시켜 먹자', en:"Let's order chicken", words:[['치킨','chicken'],['시켜','order and'],['먹자',"let's eat"]] } },
 { id:'demo-what-eat', side:'hear', label:'What do you want to eat?', ko:'뭐 먹고 싶어?', en:'What do you want to eat?', words:[['뭐','what'],['먹고','eat'],['싶어?','do you want to?']], reply:{ ko:'아무거나 좋아', en:"Anything's good", words:[['아무거나','anything'],['좋아','is good']] } },
 { id:'demo-best', side:'say', label:"You're the best", ko:'', en:"You're the best", words:[], reply:{ ko:'자기 최고야', en:"You're the best", words:[['자기','babe / you'],['최고야','are the best']] } },
];
if (typeof module !== 'undefined') module.exports = { LIB, SAYS, DEMO, DEMO_ITEMS };
