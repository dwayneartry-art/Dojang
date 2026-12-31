// Written with ครับ (khrap). Settings has a switch that turns every one into ค่ะ or คะ (kha).
PACKS.th = { reads: 'เก็บตังค์^kep tang;ด้วย^duai;คิดเงิน^khit ngoen;ราคา^rakha;ไปทางไหน^pai thang nai;ใส่ถุง^sai thung;อร่อยสุดๆ^aroi sut sut;กินอะไรดี?^kin arai di?;ไปกัน^pai kan',
 levels: 'ต้นอ่อน^ton on;ขาประจำ^kha pracham;คนเก่ง^khon keng;เซียน^sian', age: y => y ? `${y}ขวบ` : 'ทารก',
 cities: 'กรุงเทพ,เชียงใหม่,เชียงราย,ปาย,ภูเก็ต,กระบี่,พัทยา,หัวหิน,อยุธยา,สุโขทัย,กาญจนบุรี,ขอนแก่น,อุดรธานี,โคราช,หาดใหญ่,สมุย,พะงัน,เกาะเต่า,เกาะช้าง,เกาะเสม็ด,เกาะลันตา,พีพี,ป่าตอง,อ่าวนาง,เขาใหญ่,สยาม,สุขุมวิท,ทองหล่อ,เอกมัย,อโศก,สีลม,สาทร,อารีย์,เยาวราช,ข้าวสาร,จตุจักร,นิมมาน,สุวรรณภูมิ,ดอนเมือง,หมอชิต',
 basics: [
  ['give', 'ขอ…ครับ: can I have, please', 'Say ขอ, then the thing. Men finish with ครับ and women with ค่ะ to be polite.', /ขอ|เอา/, 'ขอ^kho{}ครับ^khrap => {}, please', 'อันนี้^an ni=This one;อันนั้น^an nan=That one;น้ำเปล่า^nam plao=Water;กาแฟแก้วนึง^kafae kaeo nueng=One coffee;เมนู^menu=The menu;ถุง^thung=A bag', `
   ขอ^kho:can I have|อันนี้^an ni:this one|ครับ^khrap:please => This one, please
   ขอ^kho:can I have|กาแฟ^kafae:coffee|แก้วนึง^kaeo nueng:one cup|ครับ^khrap:please => One coffee, please
   ขอ^kho:can I have|อันนี้^an ni:this one|สองอัน^song an:two|ครับ^khrap:please => Two of these, please
   เช็คบิล^chek bin:the bill|ด้วย^duai:too, softens it|ครับ^khrap:please => The bill, please`],
  ['want', 'อยาก: want to', 'Say อยาก, then the action. Words never change their endings.', /อยาก/, 'อยาก^yak{}ครับ^khrap => I want to {}', 'กิน^kin=eat;นอน^non=sleep;พัก^phak=rest;กลับบ้าน^klap ban=go home;ซื้ออันนี้^sue an ni=buy this;ดูหนัง^du nang=watch a film', `
   อยาก^yak:want to|กลับบ้าน^klap ban:go home|ครับ^khrap:polite => I want to go home
   อยาก^yak:want to|ซื้อ^sue:buy|อันนี้^an ni:this|ครับ^khrap:polite => I want to buy this
   อยาก^yak:want to|พัก^phak:rest|หน่อย^noi:a bit|ครับ^khrap:polite => I want to rest a bit
   อยาก^yak:want to|กิน^kin:eat|อะไร^arai:what|ครับ?^khrap?:polite => What do you want to eat?`],
  ['go', 'ไป: go', 'Say ไป, then the place. There is no word for to.', /ไป|กลับ/, "ไป^pai{}ครับ^khrap => I'm going to {}", 'ร้านกาแฟ^ran kafae=the café;ห้องน้ำ^hong nam=the toilet;ทำงาน^tham ngan=work;ตลาด^talat=the market;โรงพยาบาล^rong phayaban=the hospital;สนามบิน^sanam bin=the airport', `
   กลับ^klap:go back|บ้าน^ban:home|แล้ว^laeo:now|ครับ^khrap:polite => I'm going home
   ไป^pai:go|ไหน^nai:where|ครับ?^khrap?:polite => Where are you going?
   พรุ่งนี้^phrung ni:tomorrow|ไป^pai:go|ทะเล^thale:the sea|ครับ^khrap:polite => I'm going to the beach tomorrow
   ไป^pai:go|ด้วยกัน^duai kan:together|นะ^na:OK => Let's go together`],
  ['have', 'มี…ไหม: do you have', 'Put ไหม at the end and it becomes a question. ไม่มี means there is none.', /มี/, 'มี^mi{}ไหมครับ?^mai khrap? => Do you have {}?', 'น้ำเย็น^nam yen=cold water;โต๊ะว่าง^to wang=a free table;อันเล็กกว่านี้^an lek kwa ni=a smaller one;สีอื่น^si uen=another colour;เมนูภาษาอังกฤษ^menu phasa angkrit=an English menu', `
   มี^mi:have|เมนู^menu:menu|ภาษาอังกฤษ^phasa angkrit:English|ไหม^mai:question|ครับ?^khrap?:polite => Do you have an English menu?
   มี^mi:have|เวลา^wela:time|ไหม^mai:question|ครับ?^khrap?:polite => Do you have time?
   ไม่มี^mai mi:don't have|เวลา^wela:time|ครับ^khrap:polite => I don't have time
   ไม่มี^mai mi:don't have|เงินสด^ngoen sot:cash|ครับ^khrap:polite => I don't have any cash`],
  ['ask', 'ที่ไหน, เท่าไหร่, อะไร: where, how much, what', 'The question word goes near the end.', /(ที่ไหน|เท่าไ|อะไร|กี่โมง|เมื่อไ|ใคร)/, '{}อยู่ที่ไหนครับ?^yu thi nai khrap? => Where is {}?', 'ห้องน้ำ^hong nam=the toilet;สถานี^sathani=the station;ทางออก^thang ok=the exit;ป้ายรถเมล์^pai rot me=the bus stop;ตู้เอทีเอ็ม^tu e thi em=the cash machine', `
   อันนี้^an ni:this|เท่าไหร่^thao rai:how much|ครับ?^khrap?:polite => How much is this?
   ห้องน้ำ^hong nam:the toilet|อยู่^yu:is|ที่ไหน^thi nai:where|ครับ?^khrap?:polite => Where is the toilet?
   อันนี้^an ni:this|คือ^khue:is|อะไร^arai:what|ครับ?^khrap?:polite => What is this?
   เปิด^poet:open|กี่โมง^ki mong:what time|ครับ?^khrap?:polite => What time does it open?`],
  ['is', 'เป็น: am, is', 'เป็น says who or what someone is. Leave it out before describing words.', /เป็น|นี่/, "เป็น^pen{}ครับ^khrap => I'm {}", 'นักเรียน^nak rian=a student;คนอังกฤษ^khon angkrit=English;ครู^khru=a teacher;นักท่องเที่ยว^nak thong thiao=a tourist;เพื่อนเขา^phuean khao=their friend', `
   นี่^ni:this|เพื่อน^phuean:friend|ครับ^khrap:polite => This is my friend
   เพิ่ง^phoeng:just now|มา^ma:come|ครั้งแรก^khrang raek:the first time|ครับ^khrap:polite => It's my first time here
   มา^ma:come|จาก^chak:from|อังกฤษ^angkrit:England|ครับ^khrap:polite => I'm from England
   ไม่เป็นไร^mai pen rai:it is nothing|ครับ^khrap:polite => It's OK`],
  ['like', 'ชอบ: like', 'Say ชอบ, then the thing. Add มาก at the end for a lot.', /ชอบ/, 'ชอบ^chop{}ครับ^khrap => I like {}', 'กาแฟ^kafae=coffee;อาหารไทย^ahan thai=Thai food;ดนตรี^dontri=music;แมว^maeo=cats;ฟุตบอล^futbon=football;อันนี้^an ni=this', `
   ชอบ^chop:like|กาแฟ^kafae:coffee|ครับ^khrap:polite => I like coffee
   ชอบ^chop:like|หมา^ma:dogs|ครับ^khrap:polite => I like dogs
   ชอบ^chop:like|ไหม^mai:question|ครับ?^khrap?:polite => Do you like it?
   ชอบ^chop:like|ที่นี่^thi ni:this place|มาก^mak:a lot|ครับ^khrap:polite => I love this place`],
  ['did', '…แล้ว: already', 'Put แล้ว after the action to show it is done.', /แล้ว|เมื่อวาน/, "{}แล้วครับ^laeo khrap => I've {}", 'กิน^kin=eaten;จ่าย^chai=paid;สั่ง^sang=ordered;ลอง^long=tried it;เสร็จ^set=finished', `
   กิน^kin:eat|แล้ว^laeo:already|ครับ^khrap:polite => I've already eaten
   เมื่อวาน^muea wan:yesterday|เจอ^choe:met|เพื่อน^phuean:a friend|ครับ^khrap:polite => I saw a friend yesterday
   ซื้อ^sue:buy|ที่ไหน^thi nai:where|ครับ?^khrap?:polite => Where did you buy it?
   สนุก^sanuk:fun|มาก^mak:very|ครับ^khrap:polite => It was a lot of fun`],
  ['not', 'ไม่: not', 'Put ไม่ right before the action. For not yet, use ยังไม่.', /ไม่/, 'ไม่^mai{}ครับ^khrap => {}', "เข้าใจ^khao chai=I don't understand;รู้^ru=I don't know;ได้^dai=I can't;เผ็ด^phet=It's not spicy;แพง^phaeng=It's not expensive;เอา^ao=I don't want it", `
   ไม่^mai:not|เข้าใจ^khao chai:understand|ครับ^khrap:polite => I don't understand
   กิน^kin:eat|เผ็ด^phet:spicy|ไม่ได้^mai dai:can't|ครับ^khrap:polite => I can't eat spicy food
   ไม่^mai:not|เผ็ด^phet:spicy|ใช่ไหม^chai mai:right|ครับ?^khrap?:polite => Is it not spicy?
   ยังไม่^yang mai:not yet|เสร็จ^set:finished|ครับ^khrap:polite => I haven't finished yet`],
  ['help', 'ช่วย…หน่อย: could you', 'Start with ช่วย and end with หน่อย. It is how you ask a small favour.', /ช่วย|ได้ไหม/, 'ช่วย^chuai{}หน่อยครับ^noi khrap => Could you {}?', 'พูดช้าๆ^phut cha cha=speak slowly;พูดอีกที^phut ik thi=say that again;เขียน^khian=write it down;ถ่ายรูป^thai rup=take a photo;รอ^ro=wait', `
   ช่วย^chuai:help|หน่อย^noi:a bit|ครับ^khrap:please => Could you help me?
   พูด^phut:speak|ช้าๆ^cha cha:slowly|หน่อย^noi:a bit|ครับ^khrap:please => Please speak slowly
   พูด^phut:say|อีกที^ik thi:one more time|ได้ไหม^dai mai:can you|ครับ?^khrap?:please => Could you say that again?
   จอด^chot:stop|ตรงนี้^trong ni:right here|ครับ^khrap:please => Please stop here`] ],
 places: [
  ['shop', 'ขอ^kho{}ครับ^khrap => {}, please', 'อันนี้^an ni=This one;อันนั้น^an nan=That one;อันใหญ่^an yai=The big one;อันเล็ก^an lek=The small one;ถุง^thung=One bag', `
   อันนี้ เท่าไหร่ ครับ?^an_ni thao_rai khrap? => How much is this?
   เอา อันนี้ ครับ^ao an_ni khrap => I'll take this one
   ดู เฉยๆ ครับ^du choei_choei khrap => I'm just looking
   มี สีอื่น ไหม ครับ?^mi si_uen mai khrap? => Do you have another colour?
   จ่าย บัตร ได้ไหม ครับ?^chai bat dai_mai khrap? => Can I pay by card?`],
  ['cafe', 'ขอ^kho{}แก้วนึงครับ^kaeo nueng khrap => One {}, please', 'กาแฟเย็น^kafae yen=iced coffee;กาแฟดำ^kafae dam=black coffee;ชาเย็น^cha yen=Thai iced tea;น้ำส้ม^nam som=orange juice;น้ำเปล่า^nam plao=water', `
   ทาน ที่นี่ ครับ^than thi_ni khrap => To have here
   กลับบ้าน ครับ^klap_ban khrap => To go, please
   ไม่ใส่ น้ำตาล ครับ^mai_sai namtan khrap => No sugar, please
   หวาน น้อย ครับ^wan noi khrap => Not too sweet, please
   รหัส ไวไฟ อะไร ครับ?^rahat waifai arai khrap? => What's the wifi password?`],
  ['food', 'ขอ^kho{}ครับ^khrap => {}, please', 'อันนี้หนึ่งที่^an ni nueng thi=One of these;ผัดไทย^phat thai=Pad thai;เบียร์^bia=A beer;เมนู^menu=The menu;ข้าวเปล่า^khao plao=Plain rice;น้ำแข็ง^nam khaeng=Some ice', `
   สอง คน ครับ^song khon khrap => There are two of us
   ขอโทษ ครับ^kho_thot khrap => Excuse me (to call the staff)
   อันนี้ เผ็ด ไหม ครับ?^an_ni phet mai khrap? => Is this spicy?
   เช็คบิล ด้วย ครับ^chek_bin duai khrap => The bill, please
   อร่อย มาก ครับ^aroi mak khrap => That was delicious`],
  ['taxi', 'ไป^pai{}ครับ^khrap => To {}, please', 'ที่อยู่นี้^thi yu ni=this address;สนามบิน^sanam bin=the airport;ในเมือง^nai mueang=the city centre;สถานีรถไฟ^sathani rot fai=the train station;โรงแรมนี้^rong raem ni=this hotel', `
   จอด ตรงนี้ ครับ^chot trong_ni khrap => Please stop here
   ใช้เวลา เท่าไหร่ ครับ?^chai_wela thao_rai khrap? => How long does it take?
   เลี้ยว ขวา ครับ^liao khwa khrap => Turn right, please
   เลี้ยว ซ้าย ครับ^liao sai khrap => Turn left, please
   เปิด มิเตอร์ ด้วย ครับ^poet mitoe duai khrap => Please turn the meter on`],
  ['pharmacy', 'ปวด^puat{}ครับ^khrap => My {} hurts', 'หัว^hua=head;ท้อง^thong=stomach;หลัง^lang=back;ฟัน^fan=tooth;ขา^kha=leg', `
   เป็น หวัด ครับ^pen wat khrap => I have a cold
   มี ยา ไหม ครับ?^mi ya mai khrap? => Do you have something for this?
   กิน วันละ กี่ครั้ง ครับ?^kin wan_la ki_khrang khrap? => How many times a day?
   แพ้ยา ครับ^phae_ya khrap => I'm allergic to some medicine
   มี ใบสั่งยา ครับ^mi bai_sang_ya khrap => I have a prescription`, `
   เจ็บ ตรงไหน?^chep trong_nai? / ปวด หัว ครับ^puat hua khrap
   กิน หลังอาหาร นะ^kin lang_ahan na / ขอบคุณ ครับ^khop_khun khrap`] ],
 lib: `
  greeting | สวัสดี|ยินดีต้อนรับ|เชิญ | สวัสดี ครับ เชิญ ครับ^sawatdi khrap choen khrap | สวัสดี ครับ^sawatdi khrap => Hello
  bag | ถุง | รับ ถุง ไหม?^rap thung mai? | ไม่ เป็นไร ครับ^mai pen_rai khrap => No, thank you | เอา ครับ^ao khrap => Yes, please
  pay-how | เงินสด|บัตร|สแกน|โอน | เงินสด หรือ สแกน?^ngoen_sot rue sakaen? | สแกน ครับ^sakaen khrap => By phone, please | เงินสด ครับ^ngoen_sot khrap => In cash
  receipt | ใบเสร็จ | รับ ใบเสร็จ ไหม?^rap bai_set mai? | ไม่ เป็นไร ครับ^mai pen_rai khrap => No, thank you | เอา ครับ^ao khrap => Yes, please
  points | สมาชิก|แต้ม | มี สมาชิก ไหม?^mi samachik mai? | ไม่มี ครับ^mai_mi khrap => No, I don't have it
  heat-up | อุ่น|เวฟ | อุ่น ไหม?^un mai? | อุ่น ครับ^un khrap => Yes, please heat it up | ไม่ ต้อง ครับ^mai tong khrap => No need
  need-else | อะไรอีก|อะไรเพิ่ม | รับ อะไร เพิ่ม ไหม?^rap arai phoem mai? | แค่นี้ ครับ^khae_ni khrap => That's everything
  looking-for | หาอะไร|ช่วยอะไร | หา อะไร อยู่?^ha arai yu? | ดู เฉยๆ ครับ^du choei_choei khrap => I'm just looking
  here-or-go | (ทาน|กิน)ที่|กลับบ้าน|ห่อ | ทาน ที่นี่ หรือ กลับบ้าน?^than thi_ni rue klap_ban? | กลับบ้าน ครับ^klap_ban khrap => To go, please | ทาน ที่นี่ ครับ^than thi_ni khrap => To have here
  hot-ice | ร้อนหรือ|เย็นหรือ|ร้อนไหม | ร้อน หรือ เย็น?^ron rue yen? | เย็น ครับ^yen khrap => Iced, please | ร้อน ครับ^ron khrap => Hot, please
  size | ไซส์|ขนาด|แก้วเล็ก | แก้วเล็ก หรือ แก้วใหญ่?^kaeo_lek rue kaeo_yai? | แก้วเล็ก ครับ^kaeo_lek khrap => A small one, please | แก้วใหญ่ ครับ^kaeo_yai khrap => A large one, please
  how-many | กี่(คน|ท่าน|ที่) | กี่ ท่าน?^ki than? | สอง คน ครับ^song khon khrap => Two of us | คน เดียว ครับ^khon diao khrap => Just me
  order | (รับ|สั่ง|เอา)อะไร(ดี|ไหม|คะ|ครับ|\\?) | รับ อะไร ดี?^rap arai di? | ขอ อันนี้ ครับ^kho an_ni khrap => This one, please | แป๊บนึง ครับ^paep_nueng khrap => One moment, please
  spicy | เผ็ด | เผ็ด ได้ไหม?^phet dai_mai? | เผ็ด นิดหน่อย ครับ^phet nit_noi khrap => A little spicy | ไม่ เผ็ด ครับ^mai phet khrap => Not spicy, please
  where-to | ไปไหน|ไปที่ไหน | ไป ไหน?^pai nai? | ไป ที่อยู่นี้ ครับ^pai thi_yu_ni khrap => To this address, please
  drop-here | (จอด|ลง)ตรง | จอด ตรงนี้ ไหม?^chot trong_ni mai? | ตรงนี้ ได้ ครับ^trong_ni dai khrap => Yes, here is fine
  wait | รอ|สักครู่|แป๊บ | รอ สักครู่ นะ^ro sak_khru na | ได้ ครับ^dai khrap => OK
  sold-out | หมด | หมด แล้ว^mot laeo | ไม่ เป็นไร ครับ^mai pen_rai khrap => That's OK
  from-where | (มาจากไหน|มาจากประเทศ|คนอะไร) | มา จากไหน?^ma chak_nai? | มา จาก อังกฤษ ครับ^ma chak angkrit khrap => I'm from England
  goodbye | โชคดี|เจอกัน|ลาก่อน|ขอบคุณ | ขอบคุณ โชคดี นะ^khop_khun chok_di na | ขอบคุณ ครับ^khop_khun khrap => Thank you`,
 says: `
  อันนี้ เท่าไหร่ ครับ?^an_ni thao_rai khrap?
  ขอโทษ ครับ ไม่ เข้าใจ^kho_thot khrap mai khao_chai
  พูด ช้าๆ หน่อย ครับ^phut cha_cha noi khrap
  อีกที ได้ไหม ครับ?^ik_thi dai_mai khrap?
  ห้องน้ำ อยู่ ที่ไหน ครับ?^hong_nam yu thi_nai khrap?
  พูด ไทย ไม่ ค่อย เก่ง ครับ^phut thai mai khoi keng khrap`,
 demo: `
  กินข้าว^kin khao:eat a meal|รึยัง?^rue yang?:or not yet | ยัง^yang => Not yet
  ยัง^yang:not yet|หิว^hio:hungry|มาก^mak:very
  อยาก^yak:want to|กิน^kin:eat|อะไร?^arai?:what | อะไร ก็ได้^arai ko_dai => Anything's good | อยาก กิน ไก่^yak kin kai => I want chicken
  สั่ง^sang:order|ไก่^kai:chicken|กัน^kan:let's
  ดีเลย^di loei:good idea|เบียร์^bia:beer|ด้วยไหม?^duai mai?:too | เอา สิ^ao si => Yeah, sounds good | ไม่ เอา ดีกว่า^mai ao di_kwa => No, I'm good
  ได้^dai:yes, OK|เลย^loei:sounds good
  งั้น^ngan:then|เดี๋ยว^diao:in a moment|สั่งเอง^sang eng:I'll order | ขอบคุณ^khop_khun => Thanks
  เธอ^thoe:you|ดีที่สุด^di thi sut:are the best`,
 ways: `
  ขออันนี้ครับ = a เอาอันนี้ครับ : just as common
  ขอกาแฟแก้วนึงครับ = a เอากาแฟแก้วนึงครับ
  เช็คบิลด้วยครับ = a เก็บตังค์ด้วยครับ : at street food places | f คิดเงินด้วยครับ
  อยากกลับบ้านครับ = c อยากกลับบ้าน
  อยากกินอะไรครับ? = c กินอะไรดี? : what shall we eat?
  ไปไหนครับ? = c ไปไหน? : friends say it as a hello
  ไปด้วยกันนะ = c ไปกัน : let's go
  อันนี้เท่าไหร่ครับ? = a เท่าไหร่ครับ? | a ราคาเท่าไหร่ครับ?
  ห้องน้ำอยู่ที่ไหนครับ? = a ห้องน้ำอยู่ไหนครับ? : how it is usually said | a ห้องน้ำไปทางไหนครับ?
  อันนี้คืออะไรครับ? = a นี่อะไรครับ?
  ไม่เข้าใจครับ = c ไม่เข้าใจ
  กินแล้วครับ = f ทานแล้วครับ
  พูดช้าๆหน่อยครับ = a ช้าๆหน่อยครับ
  พูดอีกทีได้ไหมครับ? = a อีกทีครับ : quick
  จอดตรงนี้ครับ = a จอดตรงนี้เลยครับ : right here
  กลับบ้านครับ = a ใส่ถุงครับ : in a bag, at a food stall
  อร่อยมากครับ = c อร่อยสุดๆ`,
 said: `
  อรุณสวัสดิ์!^arun sawat!
  หลับสบายไหม?^lap sabai mai?
  หวัดดี! วันนี้มาเรียนกันอีก!^wat di! wan ni ma rian kan ik!
  วันนี้จะคุยกับใคร?^wan ni cha khui kap khrai?
  วันนี้เป็นไงบ้าง?^wan ni pen ngai bang?
  วันนี้ทำอะไรมา?^wan ni tham arai ma?
  ยังไม่นอนเหรอ?^yang mai non roe?
  อีกแค่อันเดียว!^ik khae an diao!
  ก๊อกๆ! ใครน่ะ?^kok kok! khrai na?
  ค่อยๆก็ได้^khoi khoi ko dai
  ผิดก็ไม่เป็นไร^phit ko mai pen rai
  เธอฉลาดจริงๆ!^thoe chalat ching ching!
  ทำได้ดีแล้ว^tham dai di laeo
  ลองพูดสักคำ^long phut sak kham
  จั๊กจี้!^chakkachi!
  มาฝึกด้วยกัน^ma fuek duai kan
  ถูกต้อง!^thuk tong!
  ใช่เลย!^chai loei!
  เพอร์เฟกต์!^phoefek!
  ดี!^di!
  ว่าแล้ว!^wa laeo!
  ไม่เป็นไร ลองใหม่^mai pen rai long mai
  ลองอีกที^long ik thi
  ฉันเข้าใจเธอ!^chan khao chai thoe!
  รู้แล้วว่าหมายถึงอะไร!^ru laeo wa mai thueng arai!
  เกือบแล้ว!^kueap laeo!
  ใกล้แล้ว^klai laeo
  ไม่มีใครหยุดเธอได้!^mai mi khrai yut thoe dai!
  ว้าว สุดยอด!^wao sut yot!
  ทำได้ดีมาก!^tham dai di mak!
  วันนี้เธอเก่งมาก!^wan ni thoe keng mak!
  ว้าว ได้คุยจริงๆแล้ว!^wao dai khui ching ching laeo!
  กล้ามาก!^kla mak!
  เป้าหมายวันนี้ เสร็จแล้ว!^pao mai wan ni set laeo!
  เขาพูดว่าอะไร?^khao phut wa arai?
  พูดตามฉัน!^phut tam chan!
  มาต่อประโยคกัน^ma to prayok kan
  ทีนี้ลองเองนะ^thi ni long eng na
  ตาเธอแล้ว!^ta thoe laeo!
  รู้แค่นี้ก็พอ^ru khae ni ko pho
  เปลี่ยนคำดู^plian kham du
  รู้จักอันนี้ไหม?^ru chak an ni mai?
  ฟังอยู่นะ^fang yu na
  ว้าว รู้เยอะเลย!^wao ru yoe loei!
  เริ่มต้นได้ดี!^roem ton dai di!
  ไม่เป็นไร เริ่มจากศูนย์กัน^mai pen rai roem chak sun kan
  ถามอะไรก็ได้!^tham arai ko dai!
  หวัดดี! ฉันชื่อโตกี^wat di! chan chue toki
  มาฟังด้วยกัน^ma fang duai kan
  ไปไหน?^pai nai?
  เริ่มกันเลย!^roem kan loei!
  มาอัดบทสนทนาแรกกัน!^ma at bot sonthana raek kan!
  ไม่เจอกันนาน! ดีใจที่ได้เจอ^mai choe kan nan! di chai thi dai choe
  มาเรียนที่พูดเมื่อกี้กัน^ma rian thi phut muea ki kan
  มาทุกวันเลย! เก่งมาก^ma thuk wan loei! keng mak
  ตรงนี้เงียบจัง^trong ni ngiap chang
  มาเรียนจากอันนี้กัน^ma rian chak an ni kan
  พื้นฐานเสร็จแล้ว!^phuen than set laeo!
  ฉันอยากได้บทสนทนา!^chan yak dai bot sonthana!
  เสร็จหมดแล้ว! อัดมาอีกนะ^set mot laeo! at ma ik na
  หวัดดี! ฉันชื่อโตกี วันนี้มาฝึกด้วยกันอีกนะ!^wat di! chan chue toki wan ni ma fuek duai kan ik na!
  อยากกินอะไร?^yak kin arai?
  อยากกินไก่^yak kin kai
  เหนื่อยครับ^nueai khrap
  ไม่หิวเหรอ? ผมหิวแล้ว!^mai hio roe? phom hio laeo!
  งั่มๆ! อร่อย!^ngam ngam! aroi!
  มาแล้ว! รออยู่เลย^ma laeo! ro yu loei
  สวัสดีปีใหม่!^sawatdi pi mai!
  เลือกหนึ่งอย่าง!^lueak nueng yang!
  เสื้อผ้าใหม่! เป็นไง?^suea pha mai! pen ngai?
  โตขึ้นเยอะเลยใช่ไหม?^to khuen yoe loei chai mai?` };
