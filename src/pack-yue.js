// Cantonese as it is spoken in Hong Kong, in traditional characters. Readings are Jyutping without the tone numbers.
PACKS.yue = { reads: '要兩個呢啲，唔該^jiu loeng go ni di, m goi;食咩好？^sik me hou?;去邊呀？^heoi bin aa?;行啦^haang laa;呢個幾錢呀？^ni go gei cin aa?;廁所喺邊度？^ci so hai bin dou?;呢個係咩嚟㗎？^ni go hai me lei gaa?;咩嚟㗎？^me lei gaa?;再講多次吖，唔該^zoi gong do ci aa, m goi;吓？^haa?;好想返屋企呀^hou soeng faan uk kei aa;我唔係好明^ngo m hai hou ming;呢度有落^ni dou jau lok;外賣，唔該^ngoi maai, m goi;好好食呀！^hou hou sik aa!',
 levels: '幼苗^jau miu;熟客^suk haak;叻仔^lek zai;專家^zyun gaa', age: y => y ? `${y}歲` : 'BB',
 cities: '香港,九龍,新界,中環,上環,灣仔,銅鑼灣,北角,太古,尖沙咀,佐敦,油麻地,旺角,太子,深水埗,觀塘,沙田,大埔,元朗,屯門,荃灣,將軍澳,西貢,堅尼地城,西營盤,赤柱,淺水灣,山頂,維港,大嶼山,東涌,大澳,長洲,南丫島,坪洲,赤鱲角,迪士尼,海洋公園,蘭桂坊,廟街,女人街,澳門,氹仔,廣州,深圳,佛山,珠海,東莞',
 basics: [
  ['give', '唔該: please, thanks', 'Say 要, the thing, then 唔該. 唔該 is please and also thank you for a small favour.', /唔該|俾我|我要/, '要^jiu{}，唔該^, m goi => {}, please', '呢個^ni go=This one;嗰個^go go=That one;水^seoi=Water;一杯咖啡^jat bui gaa fe=One coffee;餐牌^caan paai=The menu;一個袋^jat go doi=One bag', `
   要^jiu:I want|呢個，^ni go,:this one|唔該^m goi:please => This one, please
   要^jiu:I want|一杯^jat bui:one cup|咖啡，^gaa fe,:coffee|唔該^m goi:please => One coffee, please
   呢個^ni go:this one|要兩個，^jiu loeng go,:I want two|唔該^m goi:please => Two of these, please
   唔該，^m goi,:please|埋單^maai daan:the bill => The bill, please`],
  ['want', '想: want to', 'Say 我想, then the action. Words never change their endings.', /想/, '我想^ngo soeng{} => I want to {}', '食嘢^sik je=eat;瞓覺^fan gaau=sleep;休息^jau sik=rest;返屋企^faan uk kei=go home;買呢個^maai ni go=buy this;睇戲^tai hei=watch a film', `
   我^ngo:I|想^soeng:want to|返屋企^faan uk kei:go home => I want to go home
   我^ngo:I|想^soeng:want to|買^maai:buy|呢個^ni go:this => I want to buy this
   我^ngo:I|想^soeng:want to|休息^jau sik:rest|一陣^jat zan:a while => I want to rest a bit
   你^nei:you|想^soeng:want to|食^sik:eat|乜嘢？^mat je?:what => What do you want to eat?`],
  ['go', '去: go', 'Say 去, then the place. Going home or back to work uses 返.', /去|返/, "我去^ngo heoi{} => I'm going to {}", '咖啡店^gaa fe dim=the café;洗手間^sai sau gaan=the toilet;返工^faan gung=work;街市^gaai si=the market;醫院^ji jyun=the hospital;機場^gei coeng=the airport', `
   我^ngo:I|返屋企^faan uk kei:go home|喇^laa:now => I'm going home
   你^nei:you|去^heoi:go|邊度？^bin dou?:where => Where are you going?
   我^ngo:I|聽日^ting jat:tomorrow|去^heoi:go to|沙灘^saa taan:the beach => I'm going to the beach tomorrow
   一齊^jat cai:together|去^heoi:go|啦^laa:let's => Let's go together`],
  ['have', '有冇: do you have', '有 is have and 冇 is have not. Say them together and it is a question.', /有|冇/, '有冇^jau mou{}？^? => Do you have {}?', '水^seoi=water;位^wai=a table;細啲嘅^sai di ge=a smaller one;第二隻色^dai ji zek sik=another colour;英文餐牌^jing man caan paai=an English menu', `
   有冇^jau mou:do you have|英文^jing man:English|餐牌？^caan paai?:menu => Do you have an English menu?
   你^nei:you|有冇^jau mou:do you have|時間？^si gaan?:time => Do you have time?
   我^ngo:I|冇^mou:don't have|時間^si gaan:time => I don't have time
   我^ngo:I|冇^mou:don't have|現金^jin gam:cash => I don't have any cash`],
  ['ask', '邊度, 幾多錢, 乜嘢: where, how much, what', 'The question word goes at the end.', /邊度|幾多|幾錢|幾點|乜|咩|邊個/, '{}喺邊度？^hai bin dou? => Where is {}?', '洗手間^sai sau gaan=the toilet;地鐵站^dei tit zaam=the station;出口^ceot hau=the exit;巴士站^baa si zaam=the bus stop;收銀處^sau ngan cyu=the till', `
   呢個^ni go:this|幾多錢？^gei do cin?:how much money => How much is this?
   洗手間^sai sau gaan:the toilet|喺^hai:is at|邊度？^bin dou?:where => Where is the toilet?
   呢個^ni go:this|係^hai:is|乜嘢？^mat je?:what => What is this?
   幾點^gei dim:what time|開門？^hoi mun?:open the door => What time does it open?`],
  ['is', '係: am, is', '係 joins two things: 我係, 呢個係. Leave it out before describing words.', /係/, "我係^ngo hai{} => I'm {}", '英國人^jing gwok jan=British;學生^hok saang=a student;遊客^jau haak=a tourist;老師^lou si=a teacher;佢朋友^keoi pang jau=their friend', `
   呢個^ni go:this|係^hai:is|我^ngo:my|朋友^pang jau:friend => This is my friend
   呢個^ni go:this|係^hai:is|我嘅^ngo ge:mine => It's mine
   我^ngo:I|第一次^dai jat ci:the first time|嚟^lei:come => It's my first time here
   我^ngo:I|由^jau:from|英國^jing gwok:the UK|嚟^lei:come => I'm from England`],
  ['like', '鍾意: like', 'Say 鍾意, then the thing. Add 好 in front for a lot.', /鍾意|中意/, '我鍾意^ngo zung ji{} => I like {}', '咖啡^gaa fe=coffee;呢度啲嘢食^ni dou di je sik=the food here;音樂^jam ngok=music;貓^maau=cats;足球^zuk kau=football;呢個^ni go=this', `
   我^ngo:I|鍾意^zung ji:like|咖啡^gaa fe:coffee => I like coffee
   我^ngo:I|鍾意^zung ji:like|狗^gau:dogs => I like dogs
   你^nei:you|鍾唔鍾意？^zung m zung ji?:like it or not => Do you like it?
   我^ngo:I|好鍾意^hou zung ji:really like|呢度^ni dou:here => I love this place`],
  ['did', '咗: done', 'Put 咗 right after the action to show it is done.', /咗|尋日|琴日/, "我^ngo{}咗^zo => I've {}", '食^sik=eaten;買^maai=bought it;試^si=tried it;睇^tai=seen it;訂^deng=booked it', `
   我^ngo:I|食咗^sik zo:have eaten|喇^laa:already => I've already eaten
   我^ngo:I|尋日^cam jat:yesterday|見咗^gin zo:saw|朋友^pang jau:a friend => I saw a friend yesterday
   你^nei:you|喺邊度^hai bin dou:where|買㗎？^maai gaa?:bought it => Where did you buy it?
   好^hou:very|好玩^hou waan:fun|呀^aa:softens it => It was a lot of fun`],
  ['not', '唔: not', 'Put 唔 right before the action. For not yet, use 仲未.', /唔|仲未|未/, '我唔^ngo m{} => {}', "明^ming=I don't understand;知^zi=I don't know;得閒^dak haan=I'm not free;想去^soeng heoi=I don't want to go;食肉^sik juk=I don't eat meat;飲酒^jam zau=I don't drink", `
   我^ngo:I|唔明^m ming:don't understand => I don't understand
   我^ngo:I|唔食得^m sik dak:can't eat|辣^laat:spicy => I can't eat spicy food
   呢個^ni go:this|辣唔辣？^laat m laat?:spicy or not => Is it spicy or not?
   我^ngo:I|仲未^zung mei:not yet|搞掂^gaau dim:finished => I haven't finished yet`],
  ['help', '可唔可以…？: could you', 'It means can or cannot. Say it first, then the action.', /可唔可以|幫/, '可唔可以^ho m ho ji{}？^? => Could you {}?', '幫我^bong ngo=help me;講多次^gong do ci=say that again;等一陣^dang jat zan=wait a moment;講慢啲^gong maan di=speak more slowly;寫低^se dai=write it down;幫我影相^bong ngo jing soeng=take a photo of me', `
   可唔可以^ho m ho ji:could you|幫^bong:help|我？^ngo?:me => Could you help me?
   可唔可以^ho m ho ji:could you|講^gong:speak|慢啲？^maan di?:more slowly => Could you speak more slowly?
   唔該，^m goi,:please|講^gong:say it|多次^do ci:once more => Please say it one more time
   喺呢度^hai ni dou:here|停，^ting,:stop|唔該^m goi:please => Please stop here`] ],
 places: [
  ['shop', '要^jiu{}，唔該^, m goi => {}, please', '呢個^ni go=This one;嗰個^go go=That one;大嗰個^daai go go=The big one;細嗰個^sai go go=The small one;兩個呢啲^loeng go ni di=Two of these;一個袋^jat go doi=One bag', `
   呢個 幾多錢？^ni_go gei_do_cin? => How much is this?
   我 要 呢個^ngo jiu ni_go => I'll take this one
   我 睇吓 先^ngo tai_haa sin => I'm just looking
   有冇 第二隻色？^jau_mou dai_ji_zek_sik? => Do you have another colour?
   可唔可以 碌卡？^ho_m_ho_ji luk_kaat? => Can I pay by card?`],
  ['cafe', '一杯^jat bui{}，唔該^, m goi => One {}, please', '凍奶茶^dung naai caa=iced milk tea;熱奶茶^jit naai caa=hot milk tea;咖啡^gaa fe=coffee;凍檸茶^dung ning caa=iced lemon tea;水^seoi=water', `
   喺度 食^hai_dou sik => To have here
   拎走， 唔該^ling_zau, m_goi => To go, please
   走甜， 唔該^zau_tim, m_goi => No sugar, please
   可唔可以 碌卡？^ho_m_ho_ji luk_kaat? => Can I pay by card?
   Wi-Fi 密碼 係 乜嘢？^waifai mat_maa hai mat_je? => What's the wifi password?`],
  ['food', '要^jiu{}，唔該^, m goi => {}, please', '一個呢個^jat go ni go=One of these;一碗飯^jat wun faan=A bowl of rice;一支啤酒^jat zi be zau=A beer;餐牌^caan paai=The menu;一杯凍水^jat bui dung seoi=Some cold water;一對筷子^jat deoi faai zi=Chopsticks', `
   兩 位^loeng wai => There are two of us
   唔該^m_goi => Excuse me (to call the staff)
   呢個 辣唔辣？^ni_go laat_m_laat? => Is this spicy?
   唔該， 埋單^m_goi, maai_daan => The bill, please
   好 好食， 多謝^hou hou_sik, do_ze => That was delicious, thank you`],
  ['taxi', '去^heoi{}，唔該^, m goi => To {}, please', '呢個地址^ni go dei zi=this address;機場^gei coeng=the airport;中環^zung waan=Central;地鐵站^dei tit zaam=the station;呢間酒店^ni gaan zau dim=this hotel', `
   喺呢度 停， 唔該^hai_ni_dou ting, m_goi => Please stop here
   要 幾耐？^jiu gei_noi? => How long does it take?
   轉右， 唔該^zyun_jau, m_goi => Turn right, please
   轉左， 唔該^zyun_zo, m_goi => Turn left, please
   前面 有落， 唔該^cin_min jau_lok, m_goi => Let me off just ahead, please`],
  ['pharmacy', '我^ngo{}痛^tung => My {} hurts', '頭^tau=head;喉嚨^hau lung=throat;肚^tou=stomach;背脊^bui zek=back;牙^ngaa=tooth', `
   我 傷風^ngo soeng_fung => I have a cold
   有冇 藥？^jau_mou joek? => Do you have something for this?
   一日 食 幾次？^jat_jat sik gei_ci? => How many times a day?
   我 有 敏感^ngo jau man_gam => I have an allergy
   我 有 醫生紙^ngo jau ji_sang_zi => I have a prescription`, `
   邊度 唔舒服？^bin_dou m_syu_fuk? / 我 頭 痛^ngo tau tung
   食完飯 先 食^sik_jyun_faan sin sik / 好， 唔該^hou, m_goi`] ],
 lib: `
  greeting | 歡迎|你好|早晨 | 歡迎 光臨^fun_jing gwong_lam | 你好^nei_hou => Hello
  bag | 袋 | 要唔要 袋？^jiu_m_jiu doi? | 唔使 喇， 唔該^m_sai laa, m_goi => No, thank you | 要 一個， 唔該^jiu jat_go, m_goi => Yes, one please
  pay-how | 現金|八達通|碌卡|點俾|信用卡 | 現金 定 八達通？^jin_gam ding baat_daat_tung? | 八達通^baat_daat_tung => By Octopus card | 現金^jin_gam => In cash
  receipt | 收據|單據|張單 | 要唔要 收據？^jiu_m_jiu sau_geoi? | 唔使 喇， 唔該^m_sai laa, m_goi => No, thank you | 要， 唔該^jiu, m_goi => Yes, please
  need-else | 仲有冇|仲要|其他 | 仲要唔要 其他？^zung_jiu_m_jiu kei_taa? | 夠 喇， 唔該^gau laa, m_goi => That's everything, thank you
  looking-for | 搵(緊)?(乜|咩)|幫到你 | 有乜 幫到你？^jau_mat bong_dou_nei? | 我 睇吓 先^ngo tai_haa sin => I'm just looking
  here-or-go | 堂食|外賣|拎走|喺度食 | 堂食 定 外賣？^tong_sik ding ngoi_maai? | 外賣， 唔該^ngoi_maai, m_goi => To go, please | 堂食^tong_sik => To have here
  hot-ice | 凍定|熱定|定凍|定熱 | 熱 定 凍？^jit ding dung? | 凍， 唔該^dung, m_goi => Iced, please | 熱， 唔該^jit, m_goi => Hot, please
  size | 大(杯|定)|細(杯|定)|幾大 | 大杯 定 細杯？^daai_bui ding sai_bui? | 細杯， 唔該^sai_bui, m_goi => A small one, please | 大杯， 唔該^daai_bui, m_goi => A large one, please
  how-many | 幾(多)?位 | 幾多位？^gei_do_wai? | 兩 位^loeng wai => Two of us | 一 位^jat wai => Just me
  order | 叫嘢|嗌嘢|食(乜|咩|啲乜) | 想 食 啲乜？^soeng sik di_mat? | 要 呢個， 唔該^jiu ni_go, m_goi => This one, please | 等 一陣， 唔該^dang jat_zan, m_goi => One moment, please
  spicy | 辣 | 有少少 辣， OK 嗎？^jau_siu_siu laat, ou_kei maa? | 冇 問題^mou man_tai => That's fine | 唔要 辣， 唔該^m_jiu laat, m_goi => Not spicy, please
  where-to | 去邊 | 去 邊度？^heoi bin_dou? | 去 呢個 地址， 唔該^heoi ni_go dei_zi, m_goi => To this address, please
  drop-here | 喺(呢)?度(停|落)|停呢度 | 喺呢度 停， 好唔好？^hai_ni_dou ting, hou_m_hou? | 好， 喺呢度^hou, hai_ni_dou => Yes, here is fine
  wait | 等(等|一陣|陣) | 請 等 一陣^cing dang jat_zan | 冇 問題^mou man_tai => No problem
  sold-out | 賣晒|冇貨|冇晒|沽清 | 唔好意思， 賣晒 喇^m_hou_ji_si, maai_saai laa | 唔緊要^m_gan_jiu => That's OK
  from-where | 邊度(嚟|人)|邊個國家 | 你 係 邊度人？^nei hai bin_dou_jan? | 我 由 英國 嚟^ngo jau jing_gwok lei => I'm from England
  goodbye | 拜拜|再見|慢慢行 | 拜拜， 慢慢行^baai_baai, maan_maan_haang | 拜拜^baai_baai => Bye`,
 says: `
  呢個 幾多錢？^ni_go gei_do_cin?
  唔好意思， 我 唔明^m_hou_ji_si, ngo m_ming
  講 慢啲， 唔該^gong maan_di, m_goi
  再 講 多次， 唔該^zoi gong do_ci, m_goi
  洗手間 喺 邊度？^sai_sau_gaan hai bin_dou?
  我 廣東話 唔係 幾好^ngo gwong_dung_waa m_hai gei_hou`,
 demo: `
  食咗飯^sik zo faan:eaten|未呀？^mei aa?:or not yet | 未^mei => Not yet
  未呀，^mei aa,:not yet|肚餓^tou ngo:hungry|到死^dou sei:to death
  想^soeng:want to|食^sik:eat|乜嘢？^mat je?:what | 是但 啦^si_daan laa => Anything's good | 想 食 雞^soeng sik gai => I want chicken
  叫^giu:order|炸雞^zaa gai:fried chicken|啦^laa:let's
  好呀，^hou aa,:good idea|啤酒^be zau:beer|要唔要？^jiu m jiu?:want or not | 好 呀^hou aa => Yeah, sounds good | 唔使 喇^m_sai laa => No, I'm good
  好呀，^hou aa,:yes|冇問題^mou man tai:no problem
  咁^gam:then|我叫^ngo giu:I'll order|啦^laa:OK | 唔該 晒^m_goi saai => Thanks
  你^nei:you|最好^zeoi hou:are the best|喇^laa:softens it`,
 ways: `
  要呢個，唔該 = a 呢個，唔該 | a 我想要呢個
  要一杯咖啡，唔該 = a 一杯咖啡，唔該
  唔該，埋單 = a 埋單，唔該
  我想返屋企 = c 好想返屋企呀 : I really want to go home
  你想食乜嘢？ = c 食咩好？ : what shall we eat?
  你去邊度？ = c 去邊呀？
  一齊去啦 = c 行啦 : let's go
  呢個幾多錢？ = a 幾多錢？ | a 呢個幾錢呀？
  洗手間喺邊度？ = a 廁所喺邊度？ : the everyday word
  呢個係乜嘢？ = a 呢個係咩嚟㗎？ | c 咩嚟㗎？
  我唔明 = a 我唔係好明 : softer
  我食咗喇 = c 食咗喇
  可唔可以講慢啲？ = a 講慢啲，唔該
  唔該，講多次 = a 再講多次吖，唔該 | c 吓？ : friends only
  喺呢度停，唔該 = a 呢度有落 : on a minibus
  拎走，唔該 = a 外賣，唔該
  好好食，多謝 = c 好好食呀！`,
 said: `
  早晨！^zou san!
  瞓得好唔好？^fan dak hou m hou?
  哈囉！今日又學嘢啦！^haa lou! gam jat jau hok je laa!
  今日同邊個傾偈？^gam jat tung bin go king gai?
  今日點呀？^gam jat dim aa?
  今日做咗啲乜？^gam jat zou zo di mat?
  仲未瞓呀？^zung mei fan aa?
  做多一個啦！^zou do jat go laa!
  咯咯！邊個呀？^lok lok! bin go aa?
  慢慢嚟^maan maan lei
  錯咗都唔緊要^co zo dou m gan jiu
  你真係好叻！^nei zan hai hou lek!
  你做得好好^nei zou dak hou hou
  試吓講一句^si haa gong jat geoi
  好痕呀！^hou han aa!
  一齊練習啦^jat cai lin zaap laa
  啱喇！^ngaam laa!
  就係咁！^zau hai gam!
  完美！^jyun mei!
  好！^hou!
  我就知！^ngo zau zi!
  唔緊要，再嚟過^m gan jiu, zoi lei gwo
  再試一次^zoi si jat ci
  我明你講乜！^ngo ming nei gong mat!
  我知你想講乜！^ngo zi nei soeng gong mat!
  差少少！^caa siu siu!
  就快得喇^zau faai dak laa
  冇人阻到你！^mou jan zo dou nei!
  嘩，好勁呀！^waa, hou ging aa!
  你做得好好呀！^nei zou dak hou hou aa!
  你今日好勁！^nei gam jat hou ging!
  嘩，真係傾咗偈！^waa, zan hai king zo gai!
  好勇敢！^hou jung gam!
  今日目標，搞掂！^gam jat muk biu, gaau dim!
  佢哋講乜？^keoi dei gong mat?
  跟我講！^gan ngo gong!
  一齊砌句嘢^jat cai cai geoi je
  而家自己試吓^ji gaa zi gei si haa
  到你喇！^dou nei laa!
  識呢個就夠^sik ni go zau gau
  轉個字試吓^zyun go zi si haa
  識唔識呢句？^sik m sik ni geoi?
  我聽緊^ngo teng gan
  嘩，你識好多！^waa, nei sik hou do!
  好開始！^hou hoi ci!
  唔緊要，由頭開始^m gan jiu, jau tau hoi ci
  問乜都得！^man mat dou dak!
  哈囉！我係 Ttogi^haa lou! ngo hai Ttogi
  一齊聽吓^jat cai teng haa
  去邊度？^heoi bin dou?
  開始啦！^hoi ci laa!
  錄低第一次傾偈啦！^luk dai dai jat ci king gai laa!
  好耐冇見！好開心^hou noi mou gin! hou hoi sam
  一齊學返頭先講嘅嘢^jat cai hok faan tau sin gong ge je
  日日都嚟！好勁^jat jat dou lei! hou ging
  呢度好靜呀^ni dou hou zing aa
  由呢段學起啦^jau ni dyun hok hei laa
  基本功，搞掂！^gei bun gung, gaau dim!
  我要一段對話！^ngo jiu jat dyun deoi waa!
  搞掂晒！再錄多段啦^gaau dim saai! zoi luk do dyun laa
  哈囉！我係 Ttogi。今日又一齊練習啦！^haa lou! ngo hai Ttogi. gam jat jau jat cai lin zaap laa!
  想食乜嘢？^soeng sik mat je?
  我想食雞^ngo soeng sik gai
  我好攰^ngo hou gui
  你唔肚餓咩？我好餓呀！^nei m tou ngo me? ngo hou ngo aa!
  好好食！^hou hou sik!
  你嚟喇！我等咗你好耐^nei lei laa! ngo dang zo nei hou noi
  新年快樂！^san nin faai lok!
  揀一個！^gaan jat go!
  新衫呀！靚唔靚？^san saam aa! leng m leng?
  我大個咗喇！^ngo daai go zo laa!` };
