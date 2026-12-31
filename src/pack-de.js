PACKS.de = { levels: 'Keimling;Stammgast;Schlaukopf;Profi', age: y => y ? `${y} Jahr${y > 1 ? 'e' : ''}` : 'Baby',
 cities: 'Berlin,Hamburg,München,Köln,Frankfurt,Stuttgart,Düsseldorf,Leipzig,Dresden,Hannover,Nürnberg,Bremen,Bonn,Heidelberg,Freiburg,Münster,Mannheim,Augsburg,Potsdam,Lübeck,Rostock,Sylt,Rügen,Garmisch,Neuschwanstein,Kreuzberg,Neukölln,Prenzlauer Berg,Friedrichshain,Mitte,Charlottenburg,Alexanderplatz,Hauptbahnhof,Reeperbahn,St. Pauli,Schwabing,Marienplatz,Wien,Salzburg,Graz,Innsbruck,Hallstatt,Zürich,Bern,Basel,Luzern,Interlaken,Zermatt,Vaduz',
 basics: [
  ['give', 'bitte: please', 'Say the thing, then bitte. It works in every shop, café and restaurant.', /\bbitte\b|ich (hätte|nehme|möchte)/i, '{}, bitte => {}, please', 'Das hier=This one;Das da=That one;Ein Wasser=Water;Einen Kaffee=One coffee;Die Rechnung=The bill;Eine Tüte=One bag', `
   Das hier,:this one|bitte:please => This one, please
   Einen Kaffee,:one coffee|bitte:please => One coffee, please
   Zwei davon,:two of these|bitte:please => Two of these, please
   Die Rechnung,:the bill|bitte:please => The bill, please`],
  ['want', 'ich will, ich möchte: I want to', 'The action goes to the end. Ich möchte is softer than ich will.', /\b(will|willst|möchte|möchtest)\b/i, 'Ich will {} => I want to {}', 'essen=eat;schlafen=sleep;mich ausruhen=rest;nach Hause gehen=go home;das kaufen=buy this;einen Film sehen=watch a film', `
   Ich will:I want|nach Hause:home|gehen:to go => I want to go home
   Ich möchte:I'd like|das:this|kaufen:to buy => I'd like to buy this
   Ich will:I want|mich kurz:for a bit|ausruhen:to rest => I want to rest a bit
   Was:what|willst du:do you want|essen?:to eat => What do you want to eat?`],
  ['go', "ich gehe: I'm going", 'Use gehen on foot and fahren by car, bus or train.', /\b(gehe|geh|gehst|geht|gehen|fahre|fahr|fährst|fahren)\b|\bwohin\b/i, "Ich gehe {} => I'm going to {}", 'ins Café=the café;aufs Klo=the toilet;zur Arbeit=work;auf den Markt=the market;ins Krankenhaus=the hospital;zum Bahnhof=the station', `
   Ich gehe:I'm going|nach Hause:home => I'm going home
   Wohin:where to|gehst du?:are you going => Where are you going?
   Morgen:tomorrow|fahre ich:I'm going|an den Strand:to the beach => I'm going to the beach tomorrow
   Gehen wir:shall we go|zusammen?:together => Shall we go together?`],
  ['have', 'haben Sie…?: do you have', 'Haben Sie for strangers, hast du for friends. About yourself, say ich habe.', /\b(haben Sie|hast du|habe|hab|gibt es|gibt's)\b/i, 'Haben Sie {}? => Do you have {}?', 'Wasser=water;einen Tisch=a table;das kleiner=a smaller one;eine andere Farbe=another colour;eine englische Karte=an English menu', `
   Haben Sie:do you have|eine englische:an English|Karte?:menu => Do you have an English menu?
   Hast du:do you have|Zeit?:time => Do you have time?
   Ich habe:I have|keine Zeit:no time => I don't have time
   Ich habe:I have|kein Bargeld:no cash => I don't have any cash`],
  ['ask', 'wo, wie viel, was: where, how much, what', 'Start with the question word, then the action word.', /\b(wo|was|wann|wer|wie viel|wieviel|wie spät)\b/i, 'Wo ist {}? => Where is {}?', 'die Toilette=the toilet;der Bahnhof=the station;der Ausgang=the exit;die Haltestelle=the bus stop;die Kasse=the till;der Aufzug=the lift', `
   Was:what|kostet das?:does this cost => How much is this?
   Wo ist:where is|die Toilette?:the toilet => Where is the toilet?
   Was ist:what is|das?:this => What is this?
   Wann:when|machen Sie auf?:do you open => What time do you open?`],
  ['is', 'das ist, ich bin: this is, I am', 'Das ist points at things and people. Ich bin is for yourself.', /\b(das ist|ich bin|du bist|wir sind)\b/i, "Ich bin {} => I'm {}", 'neu hier=new here;Student=a student;Vegetarier=vegetarian;müde=tired;allergisch gegen Nüsse=allergic to nuts', `
   Das ist:this is|mein Freund:my friend => This is my friend
   Das ist:this is|meins:mine => It's mine
   Ich bin:I'm|zum ersten Mal:for the first time|hier:here => It's my first time here
   Ich komme:I come|aus England:from England => I'm from England`],
  ['like', 'ich mag: I like', 'Ich mag is for things. For doing something, add gern: ich koche gern.', /\b(mag|magst|gern|gerne|gefällt|liebe)\b/i, 'Ich mag {} => I like {}', 'Kaffee=coffee;das Essen hier=the food here;Musik=music;Katzen=cats;Fußball=football;diese Stadt=this city', `
   Ich mag:I like|Kaffee:coffee => I like coffee
   Ich mag:I like|Hunde:dogs => I like dogs
   Magst du:do you like|das?:it => Do you like it?
   Ich liebe:I love|diesen Ort:this place => I love this place`],
  ['did', 'ich habe… gemacht: I did', 'Say habe, and the finished action goes to the end: ich habe gegessen.', /\b(habe?|hast|hat|haben|bin) .*ge\w+|\b(gestern|schon|war)\b/i, 'Gestern habe ich {} => Yesterday I {}', 'einen Film gesehen=watched a film;viel gegessen=ate a lot;gearbeitet=worked;einen Freund getroffen=met a friend;Kleidung gekauft=bought clothes', `
   Ich habe:I have|schon:already|gegessen:eaten => I've already eaten
   Gestern:yesterday|habe ich:I|einen Freund:a friend|getroffen:met => I met a friend yesterday
   Wo:where|hast du das:did you, that|gekauft?:buy => Where did you buy it?
   Das hat:that|echt Spaß:really fun|gemacht:was => It was a lot of fun`],
  ['not', 'nicht and kein: not, no', 'Nicht comes after the action. Kein goes before a thing.', /\b(nicht|kein|keine|keinen|nix)\b/i, 'Ich {} nicht => {}', "verstehe=I don't understand it;weiß=I don't know;kann=I can't;will=I don't want to;rauche=I don't smoke", `
   Ich verstehe:I understand|das:that|nicht:not => I don't understand
   Ich kann:I can|nicht scharf:not spicy|essen:eat => I can't eat spicy food
   Ist das:is it|nicht scharf?:not spicy => Is it not spicy?
   Ich bin:I am|noch nicht:not yet|fertig:finished => I haven't finished yet`],
  ['help', 'können Sie…?: could you', 'Können Sie for strangers, kannst du for friends. The action goes last.', /\b(können Sie|könnten Sie|kannst du)\b|helfen/i, 'Können Sie {}? => Could you {}?', 'mir helfen=help me;das wiederholen=repeat that;kurz warten=wait a moment;langsamer sprechen=speak more slowly;das aufschreiben=write it down;ein Foto von mir machen=take a photo of me', `
   Können Sie:could you|mir helfen?:help me => Could you help me?
   Können Sie:could you|langsamer:more slowly|sprechen?:speak => Could you speak more slowly?
   Können Sie:could you|das bitte:that, please|wiederholen?:repeat => Could you repeat that, please?
   Können Sie:could you|mir das da:me that one|zeigen?:show => Could you show me that one?`] ],
 places: [
  ['shop', '{}, bitte => {}, please', 'Das hier=This one;Das da=That one;Das große=The big one;Das kleine=The small one;Zwei davon=Two of these;Eine Tüte=One bag', `
   Was kostet das? => How much is this?
   Ich nehme das hier => I'll take this one
   Ich schaue nur => I'm just looking
   Haben Sie eine andere Farbe? => Do you have another colour?
   Mit Karte, bitte => By card, please`],
  ['cafe', 'Einen {}, bitte => One {}, please', 'Kaffee=black coffee;Milchkaffee=coffee with milk;Tee=tea;Orangensaft=orange juice;Käsekuchen=cheesecake', `
   Zum Hiertrinken => To have here
   Zum Mitnehmen, bitte => To go, please
   Ohne Zucker, bitte => No sugar, please
   Mit Karte, bitte => By card, please
   Wie ist das WLAN-Passwort? => What's the wifi password?`],
  ['food', '{}, bitte => {}, please', 'Einmal das hier=One of these;Ein stilles Wasser=Some still water;Ein Bier=A beer;Die Karte=The menu;Noch etwas Brot=More bread;Die Rechnung=The bill', `
   Wir sind zu zweit => There are two of us
   Entschuldigung => Excuse me (to call the staff)
   Ist das scharf? => Is this spicy?
   Die Rechnung, bitte => The bill, please
   Das war sehr lecker, danke => That was delicious, thank you`],
  ['taxi', '{}, bitte => {}, please', 'Zu dieser Adresse=To this address;Zum Flughafen=To the airport;In die Innenstadt=To the city centre;Zum Bahnhof=To the station', `
   Halten Sie bitte hier => Please stop here
   Wie lange dauert das? => How long does it take?
   Hier rechts, bitte => Turn right, please
   Hier links, bitte => Turn left, please
   Kann ich mit Karte zahlen? => Can I pay by card?`],
  ['pharmacy', 'Ich habe {} => My {} hurts', 'Kopfschmerzen=head;Halsschmerzen=throat;Bauchschmerzen=stomach;Rückenschmerzen=back;Zahnschmerzen=tooth', `
   Ich habe eine Erkältung => I have a cold
   Haben Sie etwas dagegen? => Do you have something for this?
   Wie oft am Tag? => How many times a day?
   Ich habe eine Allergie => I have an allergy
   Ich habe ein Rezept => I have a prescription`, `
   Wo tut es weh? / Ich habe Kopfschmerzen
   Nehmen Sie das nach dem Essen / Alles klar, danke`] ],
 lib: `
  greeting | willkommen|guten (tag|morgen|abend)|\\bhallo\\b|moin|grüß | Hallo, willkommen! | Hallo => Hello
  bag | tüte|tasche | Brauchen Sie eine Tüte? | Nein, danke => No, thank you | Ja, bitte => Yes, please
  pay-how | \\bbar\\b|mit karte|wie .*(zahlen|bezahlen) | Bar oder mit Karte? | Mit Karte, bitte => By card, please | Bar => In cash
  receipt | bon\\b|beleg|quittung | Brauchen Sie den Bon? | Nein, danke => No, thank you | Ja, bitte => Yes, please
  points | payback|punkte|kundenkarte | Sammeln Sie Punkte? | Nein => No
  need-else | sonst noch|noch (et)?was|darf'?s .*sein | Sonst noch etwas? | Nein, das ist alles => No, that's everything
  looking-for | (suchen|helfen) .*\\?|kann ich ihnen helfen | Kann ich Ihnen helfen? | Ich schaue nur => I'm just looking
  here-or-go | mitnehmen|hier essen|für hier | Zum Hieressen oder zum Mitnehmen? | Zum Mitnehmen, bitte => To go, please | Zum Hieressen => To have here
  hot-ice | heiß|kalt|mit eis | Heiß oder kalt? | Kalt, bitte => Iced, please | Heiß, bitte => Hot, please
  size | größe|groß oder|klein oder | Klein oder groß? | Klein, bitte => A small one, please | Groß, bitte => A large one, please
  how-many | wie viele (personen|sind)|zu wievielt | Für wie viele Personen? | Wir sind zu zweit => Two of us | Nur ich => Just me
  order | bestellen|schon gewählt|was darf | Möchten Sie bestellen? | Das hier, bitte => This one, please | Einen Moment noch, bitte => One moment, please
  spicy | scharf | Das ist etwas scharf, ist das okay? | Ja, das ist okay => Yes, that's fine | Nicht scharf, bitte => Not spicy, please
  where-to | wohin|wo (soll|geht) | Wohin geht's? | Zu dieser Adresse, bitte => To this address, please
  drop-here | (halten|raus|absetzen).*(hier)?\\?|hier (gut|okay|recht) | Soll ich hier halten? | Ja, hier ist gut => Yes, here is fine
  wait | moment|augenblick|sekunde|warten | Einen Moment, bitte | Kein Problem => No problem
  sold-out | ausverkauft|aus\\b|nicht mehr da|haben wir nicht mehr | Tut mir leid, das ist ausverkauft | Macht nichts => That's OK
  from-where | woher|wo kommen sie | Woher kommen Sie? | Ich komme aus England => I'm from England
  goodbye | tschüss|wiedersehen|schönen (tag|abend)|bis bald | Tschüss, schönen Tag noch! | Danke, gleichfalls => Thanks, you too`,
 says: `
  Was kostet das?
  Entschuldigung, das habe ich nicht verstanden
  Langsamer, bitte
  Noch einmal, bitte
  Wo ist die Toilette?
  Ich spreche nicht so gut Deutsch`,
 demo: `
  Hast du:have you|schon gegessen?:eaten already | Noch nicht => Not yet
  Noch nicht,:not yet|ich sterbe:I'm dying|vor Hunger:of hunger
  Was:what|willst du:do you want|essen?:to eat | Egal => Anything's good | Hähnchen => I want chicken
  Lass uns:let's|Hähnchen:chicken|bestellen:order
  Gute Idee,:good idea|auch:also|ein Bier?:a beer | Ja, gerne => Yeah, sounds good | Nein, danke => No, thanks
  Ja,:yes|klingt gut:sounds good
  Dann:then|bestelle ich:I'll order | Danke => Thanks
  Du bist:you are|die Beste:the best`,
 ways: `
  Das hier, bitte = a Ich hätte gern das hier : very common | a Ich nehme das hier
  Einen Kaffee, bitte = a Ich hätte gern einen Kaffee | a Ich nehme einen Kaffee
  Die Rechnung, bitte = a Zahlen, bitte : quick and normal | a Wir würden gern zahlen
  Was kostet das? = a Wie viel kostet das?
  Wo ist die Toilette? = a Wo sind hier die Toiletten? | c Wo ist das Klo?
  Wohin gehst du? = c Wo gehst du hin? | f Wohin gehen Sie?
  Was willst du essen? = a Was möchtest du essen? | f Was möchten Sie essen?
  Ich verstehe das nicht = a Das habe ich nicht verstanden : I didn't catch it | c Hä? : friends only
  Was ist das? = c Was ist das denn?
  Können Sie langsamer sprechen? = a Langsamer, bitte | c Kannst du langsamer reden?
  Können Sie das bitte wiederholen? = a Wie bitte? : quick | c Kannst du das nochmal sagen?
  Mit Karte, bitte = a Ich zahle mit Karte | a Geht auch Karte? : is card OK?
  Ich habe eine Erkältung = a Ich bin erkältet
  Ich will nach Hause gehen = a Ich möchte nach Hause | c Ich will heim
  Hallo = a Guten Tag | c Hi | a Moin : in the north
  Das hat echt Spaß gemacht = c Das war echt cool`,
 said: `
  Guten Morgen!
  Gut geschlafen?
  Hallo! Heute lernen wir wieder was!
  Mit wem redest du heute?
  Wie war dein Tag?
  Was hast du heute gemacht?
  Noch wach?
  Nur noch eine!
  Klopf, klopf! Wer ist da?
  Lass dir Zeit
  Fehler sind okay
  Du bist echt schlau!
  Du machst das gut
  Sag einfach mal einen Satz
  Das kitzelt!
  Lass uns zusammen üben
  Richtig!
  Genau so!
  Perfekt!
  Gut!
  Ich wusste es!
  Macht nichts, nochmal
  Versuch es einfach nochmal
  Ich hab dich verstanden!
  Ich weiß, was du meinst!
  Ganz knapp!
  Du hast es fast
  Dich hält keiner auf!
  Wow, der Wahnsinn!
  Das hast du richtig gut gemacht!
  Du warst heute super!
  Wow, ein echtes Gespräch!
  Das war mutig!
  Tagesziele geschafft!
  Was haben sie gesagt?
  Sprich mir nach!
  Lass uns das bauen
  Jetzt du allein
  Du bist dran!
  Mehr brauchst du nicht
  Tausch das Wort
  Kennst du das?
  Ich höre zu
  Wow, du weißt ja viel!
  Guter Anfang!
  Macht nichts, wir fangen vorne an
  Frag mich alles!
  Hallo! Ich bin Ttogi
  Hören wir zusammen zu
  Wohin gehst du?
  Los geht's!
  Nehmen wir dein erstes Gespräch auf!
  Lange nicht gesehen! Schön, dass du da bist
  Lernen wir, was du vorhin gesagt hast
  Jeden Tag! Stark
  Ganz schön ruhig hier
  Lernen wir aus diesem hier
  Grundlagen geschafft!
  Ich brauche ein Gespräch!
  Alles fertig! Nimm mir noch eins auf
  Hallo! Ich bin Ttogi. Üben wir heute wieder zusammen!
  Was willst du essen?
  Ich will Hähnchen
  Ich bin müde
  Hast du keinen Hunger? Ich schon!
  Mjam! Lecker!
  Da bist du ja! Ich hab gewartet
  Frohes neues Jahr!
  Such dir was aus!
  Neue Sachen! Wie seh ich aus?
  Schau, wie groß ich bin!` };
