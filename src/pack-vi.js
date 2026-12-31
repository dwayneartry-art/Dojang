PACKS.vi = { levels: 'Mầm non;Khách quen;Lanh lợi;Chuyên gia', age: y => y ? `${y} tuổi` : 'em bé',
 cities: 'Hà Nội,Sài Gòn,Thành phố Hồ Chí Minh,Đà Nẵng,Hội An,Huế,Nha Trang,Đà Lạt,Phú Quốc,Cần Thơ,Hải Phòng,Hạ Long,Ninh Bình,Sa Pa,Hà Giang,Mũi Né,Phan Thiết,Vũng Tàu,Quy Nhơn,Phong Nha,Buôn Ma Thuột,Cát Bà,Côn Đảo,Tam Cốc,Bến Thành,Quận Một,Quận Ba,Thảo Điền,Bùi Viện,Phố Cổ,Hoàn Kiếm,Hồ Tây,Tây Hồ,Ba Đình,Mỹ Khê,An Bàng,Bà Nà,Nội Bài,Tân Sơn Nhất,Củ Chi,Mê Kông',
 basics: [
  ['give', 'cho tôi: give me, please', 'Say cho tôi, then the thing. Nhé at the end keeps it friendly.', /\bcho (tôi|em|anh|chị|mình)\b/i, 'Cho tôi {} nhé => {}, please', 'cái này=This one;cái kia=That one;nước=Water;một ly cà phê=One coffee;cái túi=A bag;thực đơn=The menu', `
   Cho tôi:give me|cái này:this one|nhé:please => This one, please
   Cho tôi:give me|một ly:one glass of|cà phê:coffee|nhé:please => One coffee, please
   Cho tôi:give me|hai cái:two|này:of these|nhé:please => Two of these, please
   Tính tiền:work out the money|giúp tôi:for me|nhé:please => The bill, please`],
  ['want', 'muốn: want to', 'Say tôi muốn, then the action. The words never change their endings.', /\bmuốn\b/i, 'Tôi muốn {} => I want to {}', 'ăn=eat;ngủ=sleep;nghỉ=rest;về nhà=go home;mua cái này=buy this;xem phim=watch a film', `
   Tôi:I|muốn:want to|về nhà:go home => I want to go home
   Tôi:I|muốn:want to|mua:buy|cái này:this => I want to buy this
   Tôi:I|muốn:want to|nghỉ:rest|một chút:a bit => I want to rest a bit
   Bạn:you|muốn:want to|ăn gì?:eat what => What do you want to eat?`],
  ['go', 'đi: go', 'Say đi, then the place. There is no word for to.', /\b(đi|về)\b/i, "Tôi đi {} => I'm going to {}", 'quán cà phê=the café;vệ sinh=the toilet;làm=work;chợ=the market;bệnh viện=the hospital;sân bay=the airport', `
   Tôi:I|về nhà:go home|đây:now => I'm going home
   Bạn:you|đi đâu?:go where => Where are you going?
   Ngày mai:tomorrow|tôi:I|đi biển:go to the beach => I'm going to the beach tomorrow
   Đi:go|cùng nhau:together|nhé:OK => Let's go together`],
  ['have', 'có… không?: do you have', 'Wrap the thing in có and không. On its own, không có means there is none.', /\bcó\b.*không|không có|\bcòn\b/i, 'Có {} không? => Do you have {}?', 'nước=water;bàn trống=a free table;cái nhỏ hơn=a smaller one;màu khác=another colour;thực đơn tiếng Anh=an English menu', `
   Có:do you have|thực đơn:a menu|tiếng Anh:in English|không?:or not => Do you have an English menu?
   Bạn:you|có:have|thời gian:time|không?:or not => Do you have time?
   Tôi:I|không có:don't have|thời gian:time => I don't have time
   Tôi:I|không có:don't have|tiền mặt:cash => I don't have any cash`],
  ['ask', 'ở đâu, bao nhiêu, gì: where, how much, what', 'The question word goes at the end.', /ở đâu|bao nhiêu|mấy giờ|\bgì\b|khi nào|\bai\b/i, '{} ở đâu? => Where is {}?', 'Nhà vệ sinh=the toilet;Nhà ga=the station;Lối ra=the exit;Trạm xe buýt=the bus stop;Cây ATM=the cash machine;Quầy thu ngân=the till', `
   Cái này:this|bao nhiêu:how much|tiền?:money => How much is this?
   Nhà vệ sinh:the toilet|ở đâu?:where => Where is the toilet?
   Cái này:this|là:is|cái gì?:what => What is this?
   Mấy giờ:what time|mở cửa?:open the door => What time does it open?`],
  ['is', 'là: is, am', 'Là joins two things: tôi là, đây là. Leave it out before describing words.', /\blà\b/i, "Tôi là {} => I'm {}", 'người Anh=English;sinh viên=a student;khách du lịch=a tourist;giáo viên=a teacher;bạn của anh ấy=his friend', `
   Đây:this|là:is|bạn tôi:my friend => This is my friend
   Cái này:this|là:is|của tôi:mine => It's mine
   Đây:this|là:is|lần đầu:the first time|của tôi:my => It's my first time
   Tôi:I|đến từ:come from|Anh:England => I'm from England`],
  ['like', 'thích: like', 'Say thích, then the thing. Add lắm at the end for a lot.', /\bthích\b/i, 'Tôi thích {} => I like {}', 'cà phê=coffee;đồ ăn ở đây=the food here;âm nhạc=music;mèo=cats;bóng đá=football;cái này=this', `
   Tôi:I|thích:like|cà phê:coffee => I like coffee
   Tôi:I|thích:like|chó:dogs => I like dogs
   Bạn:you|có thích:like it|không?:or not => Do you like it?
   Tôi:I|rất thích:really like|chỗ này:this place => I love this place`],
  ['did', '…rồi: already', 'Put rồi at the end to show it is done.', /\brồi\b|\bđã\b|hôm qua/i, "Tôi {} rồi => I've {}", 'ăn=eaten;trả tiền=paid;gọi món=ordered;thử=tried it;làm xong=finished', `
   Tôi:I|ăn:eat|rồi:already => I've already eaten
   Hôm qua:yesterday|tôi:I|gặp:met|một người bạn:a friend => I saw a friend yesterday
   Bạn:you|mua:bought|ở đâu?:where => Where did you buy it?
   Vui:fun|lắm:very => It was a lot of fun`],
  ['not', 'không: not', 'Put không right before the action. For not yet, use chưa.', /\b(không|chưa|đừng)\b/i, 'Tôi không {} => {}', "hiểu=I don't understand;biết=I don't know;muốn=I don't want to;ăn thịt=I don't eat meat;uống rượu=I don't drink;thích=I don't like it", `
   Tôi:I|không:not|hiểu:understand => I don't understand
   Tôi:I|không ăn được:can't eat|cay:spicy => I can't eat spicy food
   Cái này:this|có cay:is spicy|không?:or not => Is it spicy or not?
   Tôi:I|chưa:not yet|xong:finished => I haven't finished yet`],
  ['help', 'làm ơn, giúp tôi: please, for me', 'Say the action, then giúp tôi. With được không? at the end it becomes could you.', /\b(giúp|làm ơn|được không)\b/i, '{} được không? => Could you {}?', 'Giúp tôi=help me;Nói lại=repeat that;Chờ một chút=wait a moment;Nói chậm hơn=speak more slowly;Viết ra=write it down;Chụp ảnh giúp tôi=take a photo for me', `
   Giúp tôi:help me|được không?:is it OK => Could you help me?
   Nói:speak|chậm hơn:more slowly|được không?:is it OK => Could you speak more slowly?
   Nói lại:say again|giúp tôi:for me|nhé:please => Please say it one more time
   Dừng:stop|ở đây:here|nhé:please => Please stop here`] ],
 places: [
  ['shop', 'Cho tôi {} nhé => {}, please', 'cái này=This one;cái kia=That one;cái to=The big one;cái nhỏ=The small one;hai cái này=Two of these;cái túi=One bag', `
   Cái này bao nhiêu tiền? => How much is this?
   Tôi lấy cái này => I'll take this one
   Tôi chỉ xem thôi => I'm just looking
   Có màu khác không? => Do you have another colour?
   Trả bằng thẻ được không? => Can I pay by card?`],
  ['cafe', 'Cho tôi một {} nhé => One {}, please', 'cà phê sữa đá=iced coffee with milk;cà phê đen=black coffee;trà đá=iced tea;nước cam=orange juice;chai nước=bottle of water', `
   Uống ở đây => To have here
   Mang về nhé => To go, please
   Không đường nhé => No sugar, please
   Trả bằng thẻ được không? => Can I pay by card?
   Mật khẩu wifi là gì? => What's the wifi password?`],
  ['food', 'Cho tôi {} nhé => {}, please', 'một tô phở=A bowl of pho;nước=Some water;một chai bia=A beer;thực đơn=The menu;đũa=Chopsticks;thêm cơm=More rice', `
   Hai người => There are two of us
   Em ơi => Excuse me (to call the staff)
   Cái này có cay không? => Is this spicy?
   Tính tiền nhé => The bill, please
   Ngon lắm, cảm ơn => That was delicious, thank you`],
  ['taxi', 'Cho tôi đến {} => To {}, please', 'địa chỉ này=this address;sân bay=the airport;trung tâm=the city centre;nhà ga=the station;khách sạn này=this hotel', `
   Dừng ở đây nhé => Please stop here
   Mất bao lâu? => How long does it take?
   Rẽ phải nhé => Turn right, please
   Rẽ trái nhé => Turn left, please
   Trả bằng thẻ được không? => Can I pay by card?`],
  ['pharmacy', 'Tôi bị đau {} => My {} hurts', 'đầu=head;họng=throat;bụng=stomach;lưng=back;răng=tooth', `
   Tôi bị cảm => I have a cold
   Có thuốc cho cái này không? => Do you have something for this?
   Uống mấy lần một ngày? => How many times a day?
   Tôi bị dị ứng => I have an allergy
   Tôi có đơn thuốc => I have a prescription`, `
   Bạn đau ở đâu? / Tôi bị đau đầu
   Uống sau khi ăn nhé / Vâng, cảm ơn`] ],
 lib: `
  greeting | xin chào|chào (anh|chị|em|bạn|mừng) | Xin chào! | Chào bạn => Hello
  bag | \\btúi\\b|\\bbao\\b | Bạn có cần túi không? | Không cần, cảm ơn => No, thank you | Có, cho tôi một cái => Yes, one please
  pay-how | tiền mặt|chuyển khoản|(quẹt|bằng) thẻ | Trả tiền mặt hay thẻ? | Bằng thẻ => By card | Tiền mặt => In cash
  receipt | hóa đơn|hoá đơn | Bạn có lấy hóa đơn không? | Không cần, cảm ơn => No, thank you | Có, cho tôi xin => Yes, please
  need-else | gì nữa|thêm gì | Bạn cần gì nữa không? | Thế thôi => That's everything
  looking-for | (tìm|cần) gì | Bạn tìm gì? | Tôi chỉ xem thôi => I'm just looking
  here-or-go | mang (về|đi)|ở đây hay|tại chỗ | Dùng ở đây hay mang về? | Mang về nhé => To go, please | Ở đây => To have here
  hot-ice | nóng hay|đá hay|có đá | Nóng hay đá? | Đá nhé => Iced, please | Nóng nhé => Hot, please
  size | (size|cỡ) (nào|gì)|lớn hay|nhỏ hay | Cỡ nào? | Cỡ nhỏ nhé => A small one, please | Cỡ lớn nhé => A large one, please
  how-many | mấy người|bao nhiêu người|đi mấy | Mấy người? | Hai người => Two of us | Một người => Just me
  order | gọi (món|gì)|dùng gì|ăn gì|uống gì | Bạn gọi món gì? | Cho tôi cái này nhé => This one, please | Chờ một chút nhé => One moment, please
  spicy | \\bcay\\b | Hơi cay, có được không? | Được => That's fine | Đừng cay nhé => Not spicy, please
  where-to | (đi|về|đến) đâu | Bạn đi đâu? | Đến địa chỉ này nhé => To this address, please
  drop-here | (xuống|dừng) ở đây|ở đây (được|đúng) | Dừng ở đây được không? | Được, ở đây nhé => Yes, here is fine
  wait | (chờ|đợi) (một )?(chút|tí|xíu) | Chờ một chút nhé | Không sao => No problem
  sold-out | hết (rồi|hàng) | Xin lỗi, hết rồi | Không sao => That's OK
  from-where | (người nước nào|từ đâu|đến từ) | Bạn là người nước nào? | Tôi đến từ Anh => I'm from England
  goodbye | tạm biệt|hẹn gặp|đi cẩn thận | Tạm biệt, hẹn gặp lại! | Cảm ơn, tạm biệt => Thanks, bye`,
 says: `
  Cái này bao nhiêu tiền?
  Xin lỗi, tôi không hiểu
  Nói chậm thôi nhé
  Nói lại lần nữa nhé
  Nhà vệ sinh ở đâu?
  Tôi nói tiếng Việt chưa giỏi`,
 demo: `
  Ăn cơm:eat a meal|chưa?:yet | Chưa => Not yet
  Chưa,:not yet|đói:hungry|quá:too much
  Muốn:want to|ăn gì?:eat what | Gì cũng được => Anything's good | Ăn gà đi => I want chicken
  Gọi:order|gà:chicken|đi:let's
  Được đó,:good idea|uống bia:drink beer|luôn không?:as well | Ừ, được => Yeah, sounds good | Thôi, không cần => No, I'm good
  Ừ,:yes|được đó:sounds good
  Vậy:then|để tôi:let me|gọi:order | Cảm ơn => Thanks
  Bạn:you|là nhất:are number one`,
 ways: `
  Cho tôi cái này nhé = a Tôi lấy cái này | a Cho em cái này : if you are younger than them
  Cho tôi một ly cà phê nhé = a Cho một cà phê
  Tính tiền giúp tôi nhé = a Tính tiền nhé | a Tính tiền, em ơi : to younger staff
  Tôi muốn về nhà = c Muốn về quá : I really want to go home
  Bạn muốn ăn gì? = c Ăn gì đây?
  Bạn đi đâu? = c Đi đâu đấy? : in the north | c Đi đâu vậy? : in the south
  Đi cùng nhau nhé = c Đi chung nha : in the south | c Đi thôi : let's go
  Cái này bao nhiêu tiền? = a Bao nhiêu tiền? | a Cái này giá bao nhiêu?
  Nhà vệ sinh ở đâu? = a Toilet ở đâu?
  Cái này là cái gì? = c Cái gì đây?
  Tôi không hiểu = c Không hiểu
  Nói chậm hơn được không? = a Nói chậm thôi nhé
  Nói lại giúp tôi nhé = a Nói lại lần nữa nhé | c Hả? : friends only
  Dừng ở đây nhé = a Cho tôi xuống đây
  Mang về nhé = a Cho mang về | a Cho mang đi
  Ngon lắm, cảm ơn = c Ngon quá!
  Không cần, cảm ơn = a Thôi, cảm ơn`,
 said: `
  Chào buổi sáng!
  Ngủ ngon không?
  Chào! Hôm nay cũng học nhé!
  Hôm nay nói chuyện với ai?
  Hôm nay thế nào?
  Hôm nay làm gì?
  Chưa ngủ à?
  Một câu nữa thôi!
  Cốc cốc! Ai đó?
  Cứ từ từ
  Sai cũng không sao
  Bạn thông minh thật!
  Bạn đang làm tốt lắm
  Thử nói một câu thôi
  Nhột quá!
  Cùng luyện tập nhé
  Đúng rồi!
  Chính nó!
  Hoàn hảo!
  Tốt!
  Biết ngay mà!
  Không sao, thử lại nhé
  Cứ thử lại
  Tôi hiểu bạn nói gì!
  Tôi biết ý bạn rồi!
  Suýt nữa!
  Gần đúng rồi
  Không ai cản được bạn!
  Ôi, tuyệt vời!
  Bạn làm tốt lắm!
  Hôm nay bạn giỏi lắm!
  Ôi, bạn nói chuyện thật rồi!
  Dũng cảm lắm!
  Xong mục tiêu hôm nay!
  Họ nói gì?
  Nói theo tôi!
  Cùng ghép câu nhé
  Giờ thử một mình nhé
  Đến lượt bạn!
  Chỉ cần biết cái này
  Đổi từ đi
  Biết câu này không?
  Tôi đang nghe
  Ôi, bạn biết nhiều quá!
  Khởi đầu tốt!
  Không sao, bắt đầu lại từ đầu
  Hỏi gì cũng được!
  Chào! Tôi là Ttogi
  Cùng nghe nhé
  Đi đâu đấy?
  Bắt đầu nào!
  Ghi âm cuộc nói chuyện đầu tiên nào!
  Lâu quá không gặp! Vui quá
  Học lại câu lúc nãy nhé
  Ngày nào cũng học! Giỏi quá
  Ở đây yên quá
  Học từ cuộc này nhé
  Xong phần cơ bản!
  Tôi cần một cuộc nói chuyện!
  Xong hết rồi! Ghi thêm nhé
  Chào! Tôi là Ttogi. Hôm nay lại cùng luyện tập nhé!
  Muốn ăn gì?
  Tôi muốn ăn gà
  Tôi mệt
  Bạn không đói à? Tôi đói rồi!
  Măm măm! Ngon quá!
  Bạn đến rồi! Tôi chờ mãi
  Chúc mừng năm mới!
  Chọn một cái đi!
  Quần áo mới! Đẹp không?
  Tôi lớn rồi này!` };
