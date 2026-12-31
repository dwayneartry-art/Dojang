PACKS.id = { levels: 'Tunas;Langganan;Si pintar;Ahli', age: y => y ? `${y} tahun` : 'bayi',
 cities: 'Jakarta,Bandung,Surabaya,Yogyakarta,Semarang,Solo,Malang,Bogor,Depok,Tangerang,Bekasi,Denpasar,Ubud,Canggu,Seminyak,Kuta,Sanur,Uluwatu,Jimbaran,Nusa Dua,Nusa Penida,Nusa Lembongan,Pererenan,Kerobokan,Berawa,Batu Bolong,Echo Beach,Tabanan,Gianyar,Singaraja,Lovina,Amed,Kintamani,Lombok,Mataram,Gili Trawangan,Labuan Bajo,Komodo,Flores,Medan,Danau Toba,Padang,Palembang,Makassar,Manado,Balikpapan,Raja Ampat,Borobudur,Bromo,Malioboro',
 basics: [
  ['give', "minta: I'd like", 'Say minta, then the thing. Adding ya at the end keeps it friendly.', /\bminta\b|\b(satu|dua|tiga) ya\b/i, 'Minta {} ya => {}, please', 'yang ini=This one;yang itu=That one;air putih=Water;kopi satu=One coffee;bon=The bill;kantong=A bag', `
   Minta:I'd like|yang ini:this one|ya:please => This one, please
   Kopi:coffee|satu:one|ya:please => One coffee, please
   Yang ini:this one|dua:two|ya:please => Two of these, please
   Minta:I'd like|bon:the bill|ya:please => The bill, please`],
  ['want', 'mau: want to', 'Say mau, then the action. The word never changes, whoever is talking.', /\b(mau|pengen|ingin)\b/i, 'Saya mau {} => I want to {}', 'makan=eat;tidur=sleep;istirahat=rest;pulang=go home;beli ini=buy this;nonton film=watch a film', `
   Saya:I|mau:want to|pulang:go home => I want to go home
   Saya:I|mau:want to|beli:buy|ini:this => I want to buy this
   Saya:I|mau:want to|istirahat:rest|sebentar:a bit => I want to rest a bit
   Mau:do you want to|makan:eat|apa?:what => What do you want to eat?`],
  ['go', 'ke: to', 'Ke means to a place. Di means at a place.', /\bke\s?\w+|\bpergi\b/i, "Saya mau ke {} => I'm going to {}", 'kafe=the café;toilet=the toilet;kantor=work;pasar=the market;rumah sakit=the hospital;bandara=the airport', `
   Saya:I|mau pulang:am going home|sekarang:now => I'm going home now
   Mau:are you going|ke mana?:to where => Where are you going?
   Besok:tomorrow|saya:I|ke pantai:to the beach => I'm going to the beach tomorrow
   Ayo:come on|pergi:go|bareng:together => Let's go together`],
  ['have', 'ada: there is', 'Ada means there is, or do you have. Nggak ada means there is none.', /\bada\b|\bpunya\b/i, 'Ada {}? => Do you have {}?', 'air dingin=cold water;meja kosong=a free table;yang lebih kecil=a smaller one;warna lain=another colour;menu bahasa Inggris=an English menu', `
   Ada:is there|menu:a menu|bahasa Inggris?:in English => Do you have an English menu?
   Ada:is there|waktu?:time => Do you have time?
   Saya:I|nggak ada:don't have|waktu:time => I don't have time
   Saya:I|nggak ada:don't have|uang tunai:cash => I don't have any cash`],
  ['ask', 'di mana, berapa, apa: where, how much, what', 'The question word usually goes at the end.', /berapa|di mana|kapan|\bapa\b|siapa/i, '{} di mana? => Where is {}?', 'Toilet=the toilet;Stasiun=the station;ATM=the cash machine;Pintu keluar=the exit;Kasir=the till;Halte bus=the bus stop', `
   Ini:this|berapa?:how much => How much is this?
   Toilet:the toilet|di mana?:where => Where is the toilet?
   Ini:this|apa?:what => What is this?
   Bukanya:it opens|jam berapa?:what time => What time does it open?`],
  ['is', 'ini: this is', 'There is no word for is. Say ini, then the thing.', /\b(ini|itu)\b/i, 'Ini {} => This is {}', 'teman saya=my friend;punya saya=mine;tas saya=my bag;kopi=coffee;hadiah=a present;asli=real', `
   Ini:this|teman saya:my friend => This is my friend
   Ini:this|punya saya:mine => It's mine
   Ini:this|pertama kali:the first time|saya ke sini:I come here => It's my first time here
   Saya:I|dari:from|Inggris:England => I'm from England`],
  ['like', 'suka: like', 'Say suka, then the thing. Add banget for really.', /\bsuka\b/i, 'Saya suka {} => I like {}', 'kopi=coffee;makanan di sini=the food here;musik=music;kucing=cats;sepak bola=football;ini=this', `
   Saya:I|suka:like|kopi:coffee => I like coffee
   Saya:I|suka:like|anjing:dogs => I like dogs
   Kamu:you|suka?:like it => Do you like it?
   Saya:I|suka banget:really like|tempat ini:this place => I love this place`],
  ['did', 'sudah: already', 'Put sudah before the action to show it is done. People shorten it to udah.', /\b(sudah|udah|tadi|kemarin)\b/i, "Saya sudah {} => I've {}", 'makan=eaten;bayar=paid;pesan=ordered;coba=tried it;selesai=finished', `
   Saya:I|sudah:already|makan:eat => I've already eaten
   Kemarin:yesterday|saya:I|ketemu:met|teman:a friend => I saw a friend yesterday
   Beli:bought|ini:this|di mana?:where => Where did you buy it?
   Seru:fun|banget:really|tadi:just now => It was a lot of fun`],
  ['not', 'nggak: not', 'Nggak goes before actions and feelings. In formal talk and writing it is tidak.', /\b(nggak|gak|enggak|tidak|belum|jangan)\b/i, 'Nggak {} => {}', "mau=I don't want to;tahu=I don't know;bisa=I can't;pedas=It's not spicy;mahal=It's not expensive;apa-apa=It's fine", `
   Saya:I|nggak:not|mengerti:understand => I don't understand
   Saya:I|nggak bisa:can't|makan:eat|pedas:spicy => I can't eat spicy food
   Ini:this|nggak:not|pedas,:spicy|kan?:right => Is it not spicy?
   Saya:I|belum:not yet|selesai:finished => I haven't finished yet`],
  ['help', 'tolong: please, could you', 'Start with tolong and people are happy to help. Adding ya keeps it warm.', /\btolong\b|\bbisa .*\?/i, 'Tolong {} => Please {}', 'bantu saya=help me;ulangi=repeat that;tunggu sebentar=wait a moment;bicara pelan-pelan=speak slowly;tulis di sini=write it here;foto saya=take a photo of me', `
   Tolong:please|bantu:help|saya:me => Please help me
   Tolong:please|bicara:speak|pelan-pelan:slowly => Please speak slowly
   Tolong:please|ulangi:repeat|sekali lagi:one more time => Please say it one more time
   Tolong:please|berhenti:stop|di sini:here => Please stop here`] ],
 places: [
  ['shop', 'Minta {} ya => {}, please', 'yang ini=This one;yang itu=That one;yang besar=The big one;yang kecil=The small one;yang ini dua=Two of these;kantong=One bag', `
   Ini berapa? => How much is this?
   Saya ambil yang ini => I'll take this one
   Lihat-lihat dulu ya => I'm just looking
   Ada warna lain? => Do you have another colour?
   Bisa pakai kartu? => Can I pay by card?`],
  ['cafe', '{} satu ya => One {}, please', 'Es kopi susu=iced coffee with milk;Kopi hitam=black coffee;Es teh=iced tea;Jus jeruk=orange juice;Air putih=water', `
   Makan di sini => To have here
   Dibungkus ya => To go, please
   Nggak pakai gula ya => No sugar, please
   Bisa pakai kartu? => Can I pay by card?
   Password wifi-nya apa? => What's the wifi password?`],
  ['food', 'Minta {} ya => {}, please', 'ini satu=One of these;air putih=Some water;bir=A beer;menunya=The menu;sambal=Some chilli sauce;bon=The bill', `
   Untuk dua orang => There are two of us
   Permisi => Excuse me (to call the staff)
   Ini pedas? => Is this spicy?
   Minta bon ya => The bill, please
   Enak banget, makasih => That was delicious, thank you`],
  ['taxi', 'Ke {} ya => To {}, please', 'alamat ini=this address;bandara=the airport;pusat kota=the city centre;stasiun=the station;pantai=the beach', `
   Berhenti di sini ya => Please stop here
   Berapa lama? => How long does it take?
   Belok kanan ya => Turn right, please
   Belok kiri ya => Turn left, please
   Bisa pakai kartu? => Can I pay by card?`],
  ['pharmacy', 'Saya sakit {} => My {} hurts', 'kepala=head;tenggorokan=throat;perut=stomach;punggung=back;gigi=tooth', `
   Saya pilek => I have a cold
   Ada obatnya? => Do you have something for this?
   Berapa kali sehari? => How many times a day?
   Saya ada alergi => I have an allergy
   Saya ada resep => I have a prescription`, `
   Sakitnya di mana? / Kepala saya sakit
   Diminum setelah makan ya / Oke, makasih`] ],
 lib: `
  greeting | selamat (datang|pagi|siang|sore|malam) | Selamat datang! | Halo => Hello
  bag | kantong|kresek|plastik | Perlu kantong? | Nggak usah, makasih => No, thank you | Iya, satu ya => Yes, one please
  pay-how | (cash|tunai|kartu|qris).*(atau|\\?)|bayar.*(pakai|apa) | Bayarnya tunai atau kartu? | Pakai kartu => By card | Tunai => In cash
  receipt | struk|\\bbon\\b|nota | Mau struknya? | Nggak usah, makasih => No, thank you | Iya, boleh => Yes, please
  need-else | ada lagi|yang lain|tambah | Ada lagi? | Itu saja => That's everything
  looking-for | cari apa|bisa dibantu | Cari apa, Kak? | Lihat-lihat dulu ya => I'm just looking
  here-or-go | (makan|minum) di sini|bungkus|take ?away | Makan di sini atau dibungkus? | Dibungkus ya => To go, please | Makan di sini => To have here
  hot-ice | panas|\\bes\\b|dingin | Panas atau dingin? | Dingin ya => Iced, please | Panas ya => Hot, please
  size | ukuran|besar atau | Ukurannya apa? | Yang kecil ya => A small one, please | Yang besar ya => A large one, please
  how-many | (untuk )?berapa orang | Untuk berapa orang? | Dua orang => Two of us | Sendiri => Just me
  order | mau pesan|pesan apa | Mau pesan apa? | Ini satu ya => One of these, please | Sebentar ya => One moment, please
  spicy | pedas | Agak pedas, nggak apa-apa? | Nggak apa-apa => That's fine | Jangan pedas ya => Not spicy, please
  where-to | (mau )?ke mana | Mau ke mana? | Ke alamat ini ya => To this address, please
  drop-here | (turun|berhenti|stop) di sini | Turun di sini? | Iya, di sini saja => Yes, here is fine
  wait | tunggu|sebentar | Tunggu sebentar ya | Oke => OK
  sold-out | habis|kosong | Maaf, sudah habis | Nggak apa-apa => That's OK
  from-where | (asal|dari) (mana|negara) | Dari mana? | Saya dari Inggris => I'm from England
  goodbye | hati-hati|sampai jumpa|makasih ya | Hati-hati di jalan ya! | Makasih, sampai jumpa => Thanks, see you`,
 says: `
  Ini berapa?
  Maaf, saya nggak mengerti
  Pelan-pelan ya
  Sekali lagi ya
  Toilet di mana?
  Bahasa Indonesia saya masih sedikit`,
 demo: `
  Sudah:already|makan?:eat | Belum => Not yet
  Belum,:not yet|lapar:hungry|banget:really
  Mau:want to|makan:eat|apa?:what | Apa saja => Anything's good | Mau ayam => I want chicken
  Pesan:order|ayam:chicken|yuk:let's
  Boleh,:sure|bir:beer|juga?:too | Boleh => Yeah, sounds good | Nggak, makasih => No, thanks
  Iya,:yes|boleh:sounds good
  Aku:I|yang pesan:will order|ya:OK | Makasih => Thanks
  Kamu:you|terbaik:are the best`,
 ways: `
  Minta yang ini ya = a Yang ini ya | a Saya mau yang ini | f Boleh minta yang ini?
  Kopi satu ya = a Minta kopi satu | a Pesan kopi satu ya
  Minta bon ya = a Minta bill ya | a Bisa minta bonnya?
  Saya mau pulang = c Aku mau pulang | c Pengen pulang : I feel like going home
  Mau makan apa? = c Pengen makan apa? | f Mau makan apa, Pak? : to an older man
  Mau ke mana? = c Ke mana?
  Ayo pergi bareng = c Yuk, bareng | a Ayo pergi sama-sama
  Ini berapa? = a Berapa harganya? | a Harganya berapa? | c Berapaan?
  Toilet di mana? = a Kamar mandi di mana? : the usual word for bathroom | a WC di mana?
  Ini apa? = c Apa nih?
  Saya sudah makan = c Aku udah makan
  Saya nggak mengerti = c Aku nggak ngerti | f Saya tidak mengerti
  Tolong bicara pelan-pelan = a Pelan-pelan ya | a Bisa pelan-pelan?
  Tolong ulangi sekali lagi = a Sekali lagi ya | c Apa? : quick
  Tolong berhenti di sini = a Berhenti di sini ya | a Stop di sini ya
  Dibungkus ya = a Bungkus satu ya | a Take away ya
  Enak banget, makasih = f Enak sekali, terima kasih
  Halo = a Permisi : when you walk in | a Selamat pagi : in the morning`,
 said: `
  Selamat pagi!
  Tidurnya nyenyak?
  Hai! Ayo belajar lagi hari ini!
  Hari ini mau ngobrol sama siapa?
  Gimana hari ini?
  Tadi ngapain aja?
  Belum tidur?
  Satu lagi aja, yuk!
  Tok tok! Siapa ya?
  Pelan-pelan aja
  Salah juga nggak apa-apa
  Kamu pintar banget!
  Kamu sudah bagus
  Coba bilang satu kalimat aja
  Geli, ah!
  Latihan bareng, yuk
  Benar!
  Nah, itu dia!
  Sempurna!
  Bagus!
  Sudah kuduga!
  Nggak apa-apa, coba lagi
  Coba lagi aja
  Aku ngerti!
  Aku tahu maksudmu!
  Hampir!
  Sedikit lagi
  Nggak ada yang bisa menghentikanmu!
  Wah, keren!
  Kamu hebat banget!
  Hari ini kamu keren!
  Wah, kamu benar-benar ngobrol!
  Berani banget!
  Target hari ini selesai!
  Mereka bilang apa?
  Ikuti aku!
  Susun bareng, yuk
  Sekarang coba sendiri
  Giliranmu!
  Cukup tahu ini aja
  Ganti katanya
  Tahu yang ini?
  Aku mendengarkan
  Wah, kamu tahu banyak!
  Awal yang bagus!
  Nggak apa-apa, mulai dari awal
  Tanya apa aja!
  Hai! Aku Ttogi
  Dengarkan bareng, yuk
  Mau ke mana?
  Ayo mulai!
  Ayo rekam obrolan pertamamu!
  Lama nggak ketemu! Senang lihat kamu
  Yuk pelajari obrolan tadi
  Setiap hari! Hebat
  Masih sepi di sini
  Yuk belajar dari sini
  Dasar-dasarnya selesai!
  Aku butuh obrolan!
  Selesai semua! Rekam lagi ya
  Hai! Aku Ttogi. Latihan bareng lagi hari ini, yuk!
  Mau makan apa?
  Mau ayam
  Saya capek
  Nggak lapar? Aku lapar!
  Nyam! Enak banget!
  Kamu datang! Aku nungguin
  Selamat Tahun Baru!
  Pilih satu!
  Baju baru! Gimana?
  Aku udah besar, kan?` };
