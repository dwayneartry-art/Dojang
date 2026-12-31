PACKS.ja = { reads: '家帰りたい^ie kaeritai;何を召し上がりますか？^nani o meshiagarimasu ka?;どこ行くの？^doko iku no?;どちらに行かれますか？^dochira ni ikaremasu ka?;一緒に行こう^issho ni ikou;一緒に行きませんか？^issho ni ikimasen ka?;お手洗いはどちらですか？^otearai wa dochira desu ka?;分かんない^wakannai;もう一回お願いします^mou ikkai onegai shimasu;何食べたい？^nani tabetai?',
 levels: '若葉^wakaba;常連^jouren;物知り^monoshiri;博士^hakase', age: y => y ? `${y}歳` : '赤ちゃん',
 cities: '東京,大阪,京都,札幌,福岡,名古屋,横浜,神戸,広島,仙台,奈良,金沢,那覇,沖縄,箱根,鎌倉,日光,熱海,小樽,函館,長崎,熊本,鹿児島,別府,高松,松山,岡山,新潟,富山,長野,軽井沢,渋谷,新宿,池袋,浅草,上野,銀座,秋葉原,原宿,六本木,品川,下北沢,中目黒,梅田,難波,心斎橋,道頓堀,嵐山,祇園,伏見稲荷,天神,博多,成田空港,羽田空港,関西空港,富士山',
 basics: [
  ['give', 'ください: please give me', 'Say the thing, then ください. It works in every shop, café and restaurant.', /ください|お願いします/, '{}ください^kudasai => {}, please', 'これ^kore=This one;それ^sore=That one;お水^omizu=Water;コーヒー一つ^koohii hitotsu=One coffee;レシート^reshiito=The receipt;袋^fukuro=A bag', `
   これ^kore:this|ください^kudasai:please give me => This one, please
   コーヒー^koohii:coffee|一つ^hitotsu:one|ください^kudasai:please => One coffee, please
   これ^kore:this|二つ^futatsu:two|ください^kudasai:please => Two of these, please
   お会計^okaikei:the bill|お願いします^onegai shimasu:please => The bill, please`],
  ['want', '〜たいです: I want to', 'Take the action, end it in たい, and add です to be polite.', /たい(です|な|ね|よ|。|$)/, '{}たいです^tai desu => I want to {}', '食べ^tabe=eat;寝^ne=sleep;休み^yasumi=rest;帰り^kaeri=go home;これを買い^kore o kai=buy this;映画が見^eiga ga mi=watch a film', `
   家に^ie ni:to home|帰りたいです^kaeritai desu:I want to go back => I want to go home
   これを^kore o:this|買いたいです^kaitai desu:I want to buy => I want to buy this
   少し^sukoshi:a bit|休みたいです^yasumitai desu:I want to rest => I want to rest a bit
   何が^nani ga:what|食べたいですか？^tabetai desu ka?:do you want to eat => What do you want to eat?`],
  ['go', 'に行きます: go to', 'Say the place, add に, then 行きます. に does the job of the word "to".', /に(行|帰|来)|どこ(に|へ|行)/, "{}に行きます^ni ikimasu => I'm going to {}", 'カフェ^kafe=the café;トイレ^toire=the toilet;仕事^shigoto=work;市場^ichiba=the market;病院^byouin=the hospital;空港^kuukou=the airport', `
   家に^ie ni:to home|帰ります^kaerimasu:I go back => I'm going home
   どこに^doko ni:to where|行きますか？^ikimasu ka?:are you going => Where are you going?
   明日^ashita:tomorrow|海に^umi ni:to the sea|行きます^ikimasu:I go => I'm going to the beach tomorrow
   一緒に^issho ni:together|行きましょう^ikimashou:let's go => Let's go together`],
  ['have', 'ありますか？: do you have', 'あります is for things. For people and animals it is います.', /(あり|い)ま(す|せん)|ある/, '{}ありますか？^arimasu ka? => Do you have {}?', 'お水^omizu=water;席^seki=a table;小さいの^chiisai no=a small one;他の色^hoka no iro=another colour;英語のメニュー^eigo no menyuu=an English menu', `
   英語の^eigo no:English|メニュー^menyuu:menu|ありますか？^arimasu ka?:is there => Do you have an English menu?
   時間^jikan:time|ありますか？^arimasu ka?:is there => Do you have time?
   時間が^jikan ga:time|ありません^arimasen:there is none => I don't have time
   現金が^genkin ga:cash|ありません^arimasen:there is none => I don't have any cash`],
  ['ask', 'どこ, いくら, 何: where, how much, what', 'Say the thing, then the question word and ですか.', /(どこ|いくら|いつ|何|なん|誰)/, '{}はどこですか？^wa doko desu ka? => Where is {}?', 'トイレ^toire=the toilet;駅^eki=the station;出口^deguchi=the exit;バス停^basutei=the bus stop;レジ^reji=the till;コンビニ^konbini=the convenience store', `
   これ^kore:this|いくらですか？^ikura desu ka?:how much is it => How much is this?
   トイレ^toire:the toilet|どこですか？^doko desu ka?:where is it => Where is the toilet?
   これ^kore:this|何ですか？^nan desu ka?:what is it => What is this?
   何時に^nanji ni:at what time|開きますか？^akimasu ka?:does it open => What time does it open?`],
  ['is', 'です: it is', 'Add です to the end. With close friends you can leave it off.', /(です|だよ|だね)/, "{}です^desu => It's {}", '私の^watashi no=mine;本当^hontou=true;初めて^hajimete=my first time;無料^muryou=free;大丈夫^daijoubu=fine', `
   私の^watashi no:my|友達です^tomodachi desu:friend, it is => This is my friend
   私のです^watashi no desu:mine, it is => It's mine
   初めてです^hajimete desu:the first time, it is => It's my first time
   イギリスから^igirisu kara:from the UK|来ました^kimashita:I came => I'm from England`],
  ['like', 'が好きです: I like', 'Say the thing, add が, then 好きです.', /好き/, '{}が好きです^ga suki desu => I like {}', 'コーヒー^koohii=coffee;日本料理^nihon ryouri=Japanese food;音楽^ongaku=music;猫^neko=cats;サッカー^sakkaa=football;これ^kore=this', `
   コーヒーが^koohii ga:coffee|好きです^suki desu:I like => I like coffee
   犬が^inu ga:dogs|好きです^suki desu:I like => I like dogs
   好きですか？^suki desu ka?:do you like it => Do you like it?
   ここ^koko:this place|大好きです^daisuki desu:I love => I love this place`],
  ['did', '〜ました: I did', 'ます becomes ました when it is done. 食べます is eat, 食べました is ate.', /(ました|かった|った[。よね]?$)/, '昨日^kinou{} => Yesterday I {}', '映画を見ました^eiga o mimashita=watched a film;たくさん食べました^takusan tabemashita=ate a lot;仕事しました^shigoto shimashita=worked;友達に会いました^tomodachi ni aimashita=met a friend;家にいました^ie ni imashita=stayed at home', `
   もう^mou:already|食べました^tabemashita:I ate => I've already eaten
   昨日^kinou:yesterday|友達に^tomodachi ni:a friend|会いました^aimashita:I met => I saw a friend yesterday
   どこで^doko de:where|買いましたか？^kaimashita ka?:did you buy it => Where did you buy it?
   すごく^sugoku:really|楽しかったです^tanoshikatta desu:it was fun => It was a lot of fun`],
  ['not', '〜ません: not', 'Change ます to ません and it becomes a no.', /(ません|ない)/, '{}ません^masen => {}', "分かり^wakari=I don't understand;行き^iki=I'm not going;でき^deki=I can't do it;飲み^nomi=I don't drink;要り^iri=I don't need it", `
   分かりません^wakarimasen:I don't understand => I don't understand
   辛いのは^karai no wa:spicy things|食べられません^taberaremasen:I can't eat => I can't eat spicy food
   辛く^karaku:spicy|ないですか？^nai desu ka?:is it not => Is it not spicy?
   まだ^mada:still|終わってません^owattemasen:I'm not finished => I haven't finished yet`],
  ['help', '〜てください: please do it', 'You know ください for things. After an action it means please do this for me.', /て(ください|くれ|もらえ)/, '{}ください^kudasai => Please {}', '手伝って^tetsudatte=help me;見せて^misete=show me;待って^matte=wait;ゆっくり話して^yukkuri hanashite=speak slowly;ここに書いて^koko ni kaite=write it here;写真を撮って^shashin o totte=take a photo', `
   手伝って^tetsudatte:help|ください^kudasai:please => Please help me
   ゆっくり^yukkuri:slowly|話して^hanashite:speak|ください^kudasai:please => Please speak slowly
   もう一度^mou ichido:one more time|言って^itte:say|ください^kudasai:please => Please say it one more time
   ここで^koko de:here|止めて^tomete:stop|ください^kudasai:please => Please stop here`] ],
 places: [
  ['shop', '{}ください^kudasai => {}, please', 'これ^kore=This one;それ^sore=That one;大きいの^ookii no=The big one;小さいの^chiisai no=The small one;これ二つ^kore futatsu=Two of these;袋^fukuro=One bag', `
   これ いくら ですか？^kore ikura desu ka? => How much is this?
   これ に します^kore ni shimasu => I'll take this one
   見てる だけ です^miteru dake desu => I'm just looking
   他の 色 ありますか？^hoka_no iro arimasu_ka? => Do you have another colour?
   カードで お願いします^kaado_de onegai_shimasu => I'll pay by card`],
  ['cafe', '{}一つください^hitotsu kudasai => One {}, please', 'アイスコーヒー^aisu koohii=iced coffee;ホットラテ^hotto rate=hot latte;緑茶^ryokucha=green tea;ケーキ^keeki=slice of cake;お水^omizu=water', `
   店内で お願いします^tennai_de onegai_shimasu => To have here
   持ち帰りで お願いします^mochikaeri_de onegai_shimasu => To go, please
   砂糖 なしで お願いします^satou nashi_de onegai_shimasu => No sugar, please
   カードで お願いします^kaado_de onegai_shimasu => I'll pay by card
   Wi-Fiの パスワードは 何ですか？^waifai_no pasuwaado_wa nan_desu_ka? => What's the wifi password?`],
  ['food', '{}ください^kudasai => {}, please', 'これ一つ^kore hitotsu=One of these;お水^omizu=Some water;ビール^biiru=A beer;メニュー^menyuu=The menu;お箸^ohashi=Chopsticks;ご飯おかわり^gohan okawari=More rice', `
   二人 です^futari desu => There are two of us
   すみません^sumimasen => Excuse me (to call the staff)
   これ 辛い ですか？^kore karai desu_ka? => Is this spicy?
   お会計 お願いします^okaikei onegai_shimasu => The bill, please
   ごちそうさまでした^gochisousama deshita => That was delicious, thank you`],
  ['taxi', '{}までお願いします^made onegai shimasu => To {}, please', 'この住所^kono juusho=this address;空港^kuukou=the airport;駅^eki=the station;ホテル^hoteru=the hotel;ここ^koko=here', `
   ここで 止めて ください^koko_de tomete kudasai => Please stop here
   どのくらい かかりますか？^dono_kurai kakarimasu_ka? => How long does it take?
   そこを 右に お願いします^soko_o migi_ni onegai_shimasu => Turn right, please
   そこを 左に お願いします^soko_o hidari_ni onegai_shimasu => Turn left, please
   カード 使えますか？^kaado tsukaemasu_ka? => Can I pay by card?`],
  ['pharmacy', '{}が痛いです^ga itai desu => My {} hurts', '頭^atama=head;喉^nodo=throat;お腹^onaka=stomach;腰^koshi=back;歯^ha=tooth', `
   風邪を ひきました^kaze_o hikimashita => I have a cold
   これに 効く 薬 ありますか？^kore_ni kiku kusuri arimasu_ka? => Do you have something for this?
   一日 何回 ですか？^ichinichi nankai desu_ka? => How many times a day?
   アレルギーが あります^arerugii_ga arimasu => I have an allergy
   処方箋が あります^shohousen_ga arimasu => I have a prescription`, `
   どこが 痛いですか？^doko_ga itai_desu_ka? / 頭が 痛いです^atama_ga itai_desu
   食後に 飲んで ください^shokugo_ni nonde kudasai / 分かりました^wakarimashita`] ],
 lib: `
  greeting | いらっしゃい | いらっしゃいませ^irasshaimase | こんにちは^konnichiwa => Hello
  bag | 袋 | 袋は ご利用ですか？^fukuro_wa goriyou_desu_ka? | 大丈夫です^daijoubu desu => No, thank you | はい、 お願いします^hai, onegai_shimasu => Yes, please
  pay-how | 支払|現金|カード.*(か|？) | お支払いは どうされますか？^oshiharai_wa dou_saremasu_ka? | カードで お願いします^kaado_de onegai_shimasu => By card, please | 現金で^genkin_de => In cash
  receipt | レシート|領収書 | レシートは ご利用ですか？^reshiito_wa goriyou_desu_ka? | 大丈夫です^daijoubu desu => No, thank you | お願いします^onegai_shimasu => Yes, please
  points | ポイント|会員 | ポイントカードは お持ちですか？^pointo_kaado_wa omochi_desu_ka? | ないです^nai_desu => No, I don't have it
  heat-up | 温め|あたため | 温めますか？^atatamemasu_ka? | お願いします^onegai_shimasu => Yes, please | そのままで 大丈夫です^sonomama_de daijoubu_desu => It's fine as it is
  need-else | 以上で|他に|ほかに | ご注文は 以上で よろしいですか？^gochuumon_wa ijou_de yoroshii_desu_ka? | はい、 以上です^hai, ijou_desu => Yes, that's everything
  looking-for | お探し | 何か お探しですか？^nanika osagashi_desu_ka? | 見てる だけ です^miteru dake desu => I'm just looking
  here-or-go | 店内|持ち帰り|お持ち帰り | 店内で お召し上がりですか？^tennai_de omeshiagari_desu_ka? | 持ち帰りで お願いします^mochikaeri_de onegai_shimasu => To go, please | はい、 店内で^hai, tennai_de => Yes, to have here
  hot-ice | ホット|アイス|温かい|冷たい | ホットと アイス、 どちらに しますか？^hotto_to aisu, dochira_ni shimasu_ka? | アイスで^aisu_de => Iced, please | ホットで^hotto_de => Hot, please
  size | サイズ | サイズは いかが しますか？^saizu_wa ikaga shimasu_ka? | Sサイズで^esu_saizu_de => A small one, please | Lサイズで^eru_saizu_de => A large one, please
  how-many | 何名|何人 | 何名様 ですか？^nanmeisama desu_ka? | 二人 です^futari desu => Two of us | 一人 です^hitori desu => Just me
  order | ご注文 | ご注文は お決まりですか？^gochuumon_wa okimari_desu_ka? | これ 一つ ください^kore hitotsu kudasai => One of these, please | もう少し 待って ください^mou_sukoshi matte kudasai => One moment, please
  spicy | 辛 | 少し 辛い ですが、 大丈夫ですか？^sukoshi karai desu_ga, daijoubu_desu_ka? | 大丈夫です^daijoubu desu => That's fine | 辛く しないで ください^karaku shinaide kudasai => Not spicy, please
  where-to | どちらまで|どこまで | どちらまで ですか？^dochira_made desu_ka? | この住所まで お願いします^kono_juusho_made onegai_shimasu => To this address, please
  drop-here | (こちら|ここ)で(よろしい|いい|大丈夫) | こちらで よろしいですか？^kochira_de yoroshii_desu_ka? | はい、 ここで 大丈夫です^hai, koko_de daijoubu_desu => Yes, here is fine
  wait | 少々|お待ち | 少々 お待ち ください^shoushou omachi kudasai | はい^hai => OK
  sold-out | 売り切れ|品切れ | すみません、 売り切れ です^sumimasen, urikire desu | 大丈夫です^daijoubu desu => That's OK
  from-where | どこから|どちらから|ご出身 | どちらから ですか？^dochira_kara desu_ka? | イギリスから 来ました^igirisu_kara kimashita => I'm from England
  goodbye | ありがとうございました|またお越し | ありがとうございました^arigatou_gozaimashita | どうも^doumo => Thanks`,
 says: `
  これ いくら ですか？^kore ikura desu ka?
  すみません、 分かりません^sumimasen, wakarimasen
  ゆっくり お願いします^yukkuri onegai_shimasu
  もう一度 お願いします^mou_ichido onegai_shimasu
  トイレ どこ ですか？^toire doko desu ka?
  日本語は あまり 話せません^nihongo_wa amari hanasemasen`,
 demo: `
  ご飯^gohan:a meal|食べた？^tabeta?:did you eat | まだ^mada => Not yet
  まだ。^mada.:not yet|お腹^onaka:stomach|ぺこぺこ^pekopeko:is empty
  何^nani:what|食べたい？^tabetai?:do you want to eat | 何でも いいよ^nandemo ii_yo => Anything's good | チキンが 食べたい^chikin_ga tabetai => I want chicken
  チキン^chikin:chicken|頼もうよ^tanomou yo:let's order
  いいね、^ii ne,:good idea|ビールも^biiru mo:beer too|飲む？^nomu?:drink | うん、 飲む^un, nomu => Yeah, sounds good | ううん、 いいや^uun, ii_ya => No, I'm good
  うん、^un,:yes|いいよ^ii yo:sounds good
  じゃあ^jaa:then|頼むね^tanomu ne:I'll order | ありがとう^arigatou => Thanks
  最高^saikou:the best|だよ^da yo:you are`,
 ways: `
  これ^kore ください = a これをください | a これ、お願いします
  コーヒー一つください = a コーヒーお願いします
  お会計お願いします = a お会計で : quick | a チェックお願いします
  家に帰りたいです = c 帰りたい | c 家帰りたい
  何が食べたいですか？ = c 何食べたい？ | f 何を召し上がりますか？ : to someone older
  どこに行きますか？ = c どこ行くの？ | f どちらに行かれますか？
  一緒に行きましょう = c 一緒に行こう | a 一緒に行きませんか？ : asking them
  これいくらですか？ = a いくらですか？ | c これいくら？
  トイレどこですか？ = a トイレはどこですか？ | f お手洗いはどちらですか？
  これ何ですか？ = c これ何？ | a これは何ですか？
  分かりません = c 分かんない | a ちょっと分かりません : softer
  もう食べました = c もう食べたよ
  もう一度言ってください = a もう一回お願いします | a すみません、もう一度 : quick
  ゆっくり話してください = a もう少しゆっくりお願いします
  手伝ってください = c 手伝って | f 手伝っていただけますか？
  これにします = a これください | c これにする
  見てるだけです = a ちょっと見てるだけです
  持ち帰りでお願いします = a テイクアウトで : quick`.replace('これ^kore ください', 'これください'),
 said: `
  おはよう！^ohayou!
  よく眠れた？^yoku_nemureta?
  やあ！今日も賢くなろう！^yaa! kyou mo kashikoku narou!
  今日は誰と話すの？^kyou wa dare to hanasu no?
  今日はどうだった？^kyou wa dou datta?
  今日は何したの？^kyou wa nani shita no?
  まだ起きてるの？^mada okiteru no?
  あと一つだけやろう！^ato hitotsu dake yarou!
  トントン！どなた？^ton ton! donata?
  ゆっくりでいいよ^yukkuri de ii yo
  間違えてもいいよ^machigaete mo ii yo
  本当に賢いね！^hontou ni kashikoi ne!
  いい感じだよ^ii kanji da yo
  一言だけ言ってみて^hitokoto dake itte mite
  くすぐったい！^kusuguttai!
  一緒に練習しよう^issho ni renshuu shiyou
  そうそう！^sou sou!
  それだよ！^sore da yo!
  完璧！^kanpeki!
  いいね！^ii ne!
  さすが！^sasuga!
  大丈夫、もう一回やろう^daijoubu, mou ikkai yarou
  もう一回やればいいよ^mou ikkai yareba ii yo
  分かったよ！^wakatta yo!
  言いたいこと、分かるよ！^iitai koto, wakaru yo!
  惜しい！^oshii!
  もう少し^mou sukoshi
  もう誰も止められない！^mou dare mo tomerarenai!
  わあ、すごい！^waa, sugoi!
  本当によくできたね！^hontou ni yoku dekita ne!
  今日はかっこよかったよ！^kyou wa kakkoyokatta yo!
  わあ、本当に会話したね！^waa, hontou ni kaiwa shita ne!
  勇気があるね！^yuuki ga aru ne!
  今日の目標、達成！^kyou no mokuhyou, tassei!
  何て言ってた？^nante itteta?
  真似してみて！^mane shite mite!
  一緒に作ろう^issho ni tsukurou
  今度は一人でやってみて^kondo wa hitori de yatte mite
  君の番だよ！^kimi no ban da yo!
  これだけ覚えればいいよ^kore dake oboereba ii yo
  言葉を変えてみて^kotoba o kaete mite
  これ、知ってる？^kore, shitteru?
  聞いてるよ^kiiteru yo
  わあ、たくさん知ってるね！^waa, takusan shitteru ne!
  いいスタートだね！^ii sutaato da ne!
  大丈夫、最初からやろう^daijoubu, saisho kara yarou
  何でも聞いて！^nandemo kiite!
  やあ！ぼくはトギ^yaa! boku wa togi
  一緒に聞いてみよう^issho ni kiite miyou
  どこに行くの？^doko ni iku no?
  始めよう！^hajimeyou!
  最初の会話を録音しよう！^saisho no kaiwa o rokuon shiyou!
  久しぶり！会えて嬉しい^hisashiburi! aete ureshii
  さっきの会話、一緒に学ぼう^sakki no kaiwa, issho ni manabou
  毎日やってるね！すごい^mainichi yatteru ne! sugoi
  まだ静かだね^mada shizuka da ne
  この会話から学ぼう^kono kaiwa kara manabou
  基礎、終わり！^kiso, owari!
  会話が必要だよ！^kaiwa ga hitsuyou da yo!
  全部終わった！また録音してね^zenbu owatta! mata rokuon shite ne
  やあ！ぼくはトギ。今日も一緒に練習しよう！^yaa! boku wa togi. kyou mo issho ni renshuu shiyou!
  何食べたい？^nani tabetai?
  チキンが食べたい^chikin ga tabetai
  疲れました^tsukaremashita
  お腹空かない？ぼくお腹空いた！^onaka sukanai? boku onaka suita!
  もぐもぐ！おいしい！^mogu mogu! oishii!
  来た！待ってたよ^kita! matteta yo
  あけましておめでとう！^akemashite omedetou!
  選んでみて！^erande mite!
  新しい服だ！どう？^atarashii fuku da! dou?
  大きくなったでしょ？^ookiku natta desho?` };
