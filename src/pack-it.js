PACKS.it = { levels: 'Germoglio;Di casa;Genietto;Esperto', age: y => y ? `${y} ann${y > 1 ? 'i' : 'o'}` : 'neonato',
 cities: 'Roma,Milano,Napoli,Torino,Firenze,Venezia,Bologna,Genova,Palermo,Catania,Bari,Verona,Pisa,Siena,Lucca,Perugia,Trieste,Padova,Parma,Modena,Lecce,Matera,Cagliari,Olbia,Taormina,Siracusa,Amalfi,Positano,Sorrento,Capri,Ischia,Pompei,Cinque Terre,Portofino,Rimini,Como,Bellagio,Bergamo,Trento,Bolzano,Cortina,Trastevere,Termini,Navigli,Brera,Rialto,San Marco,Sardegna,Sicilia,Puglia,Toscana,Lugano',
 basics: [
  ['give', 'per favore: please', 'Say the thing, then per favore. It works in every shop, café and restaurant.', /per favore|per piacere|vorrei|mi (dà|da|porta)|prendo/i, '{}, per favore => {}, please', "Questo=This one;Quello=That one;Dell'acqua=Water;Un caffè=One coffee;Il conto=The bill;Un sacchetto=One bag", `
   Questo,:this one|per favore:please => This one, please
   Un caffè,:one coffee|per favore:please => One coffee, please
   Due di questi,:two of these|per favore:please => Two of these, please
   Il conto,:the bill|per favore:please => The bill, please`],
  ['want', 'voglio, vorrei: I want to', 'Voglio is fine with friends. In a shop, vorrei is the polite one.', /\b(voglio|vorrei|vuoi|vuole)\b/i, 'Voglio {} => I want to {}', 'mangiare=eat;dormire=sleep;riposare=rest;andare a casa=go home;comprare questo=buy this;vedere un film=watch a film', `
   Voglio:I want|andare:to go|a casa:home => I want to go home
   Vorrei:I'd like|comprare:to buy|questo:this => I'd like to buy this
   Voglio:I want|riposare:to rest|un po':a bit => I want to rest a bit
   Cosa:what|vuoi:do you want|mangiare?:to eat => What do you want to eat?`],
  ['go', "vado: I'm going", 'Vado, then the place. The little word in front changes: a casa, al bar, in stazione.', /\b(vado|vai|va|andiamo|andate|vanno)\b/i, "Vado {} => I'm going to {}", "al bar=the café;in bagno=the toilet;al lavoro=work;al mercato=the market;in ospedale=the hospital;all'aeroporto=the airport", `
   Vado:I'm going|a casa:home => I'm going home
   Dove:where|vai?:are you going => Where are you going?
   Domani:tomorrow|vado:I'm going|al mare:to the sea => I'm going to the beach tomorrow
   Andiamo:let's go|insieme:together => Let's go together`],
  ['have', 'avete…?: do you have', 'Avete is for a shop or a restaurant. Ask a friend hai…? About yourself, say ho.', /\b(avete|hai|ho|abbiamo|c'[eè])\b/i, 'Avete {}? => Do you have {}?', "dell'acqua=water;un tavolo=a table;uno più piccolo=a smaller one;un altro colore=another colour;un menù in inglese=an English menu", `
   Avete:do you have|un menù:a menu|in inglese?:in English => Do you have an English menu?
   Hai:do you have|tempo?:time => Do you have time?
   Non ho:I don't have|tempo:time => I don't have time
   Non ho:I don't have|contanti:cash => I don't have any cash`],
  ['ask', "dov'è, quanto, cosa: where is, how much, what", 'Start with the question word and let your voice rise at the end.', /quanto|dov'[eè]|\bdove\b|quando|cos'[eè]|che ora/i, "Dov'è {}? => Where is {}?", "il bagno=the toilet;la stazione=the station;l'uscita=the exit;la fermata=the bus stop;la cassa=the till;l'ascensore=the lift", `
   Quanto:how much|costa:does it cost|questo?:this => How much is this?
   Dov'è:where is|il bagno?:the toilet => Where is the toilet?
   Che cos'è:what is|questo?:this => What is this?
   A che ora:at what time|apre?:does it open => What time does it open?`],
  ['is', 'è and sono: it is, I am', 'È is it is. Sono is I am.', /(^|\s)([eè]|sono|sei|siamo)\s/i, "Sono {} => I'm {}", 'inglese=English;nuovo qui=new here;uno studente=a student;vegetariano=vegetarian;allergico alle arachidi=allergic to peanuts', `
   È:it is|un mio amico:a friend of mine => This is my friend
   È:it is|mio:mine => It's mine
   È:it is|la mia prima volta:my first time => It's my first time
   Vengo:I come|dall'Inghilterra:from England => I'm from England`],
  ['like', 'mi piace: I like', 'It really means "it pleases me". For more than one thing, say mi piacciono.', /piac(e|ciono)|adoro/i, 'Mi piace {} => I like {}', "il caffè=coffee;il cibo qui=the food here;la musica=music;il calcio=football;questa città=this city;questo=this", `
   Mi piace:I like|il caffè:coffee => I like coffee
   Mi piacciono:I like|i cani:dogs => I like dogs
   Ti piace?:do you like it => Do you like it?
   Adoro:I love|questo posto:this place => I love this place`],
  ['did', 'ho mangiato: I ate', 'Use ho with the finished form. Going takes sono: sono andato.', /\b(ho|sono|hai) \w+(to|tto|so|sto)\b|\bieri\b|\bgi[aà]\b|\bera\b|\bstat[oa]\b/i, 'Ieri {} => Yesterday I {}', 'ho visto un film=watched a film;ho mangiato tanto=ate a lot;ho lavorato=worked;ho comprato vestiti=bought clothes;ho visto un amico=saw a friend', `
   Ho già:I have already|mangiato:eaten => I've already eaten
   Ieri:yesterday|ho visto:I saw|un amico:a friend => I saw a friend yesterday
   Dove:where|l'hai comprato?:did you buy it => Where did you buy it?
   È stato:it was|molto divertente:a lot of fun => It was a lot of fun`],
  ['not', 'non: not', 'Put non right before the action. That is all it takes.', /(^|\s)non\s/i, 'Non {} => {}', "capisco=I don't understand;lo so=I don't know;posso=I can't;voglio=I don't want to;mangio carne=I don't eat meat;bevo=I don't drink", `
   Non:not|capisco:I understand => I don't understand
   Non posso:I can't|mangiare:eat|piccante:spicy food => I can't eat spicy food
   Non è:is it not|piccante?:spicy => Is it not spicy?
   Non ho ancora:I haven't yet|finito:finished => I haven't finished yet`],
  ['help', 'può…?: could you', 'Say può to someone you do not know and puoi to a friend.', /\b(pu[oò]|puoi|potrebbe)\b|aiut/i, 'Può {}? => Could you {}?', 'aiutarmi=help me;ripetere=repeat that;aspettare un attimo=wait a moment;parlare più lentamente=speak more slowly;scriverlo=write it down;farmi una foto=take a photo of me', `
   Può:could you|aiutarmi?:help me => Could you help me?
   Può:could you|parlare:speak|più lentamente?:more slowly => Could you speak more slowly?
   Può:could you|ripetere,:repeat|per favore?:please => Could you repeat that, please?
   Può:could you|mostrarmi:show me|quello?:that one => Could you show me that one?`] ],
 places: [
  ['shop', '{}, per favore => {}, please', 'Questo=This one;Quello=That one;Quello grande=The big one;Quello piccolo=The small one;Due di questi=Two of these;Un sacchetto=One bag', `
   Quanto costa questo? => How much is this?
   Prendo questo => I'll take this one
   Sto solo guardando => I'm just looking
   Avete un altro colore? => Do you have another colour?
   Pago con la carta => I'll pay by card`],
  ['cafe', 'Un {}, per favore => One {}, please', 'cappuccino=cappuccino;caffè=black coffee;tè=tea;cornetto=croissant;succo=fruit juice', `
   Da bere qui => To have here
   Da portare via, per favore => To go, please
   Senza zucchero, per favore => No sugar, please
   Pago con la carta => I'll pay by card
   Qual è la password del wifi? => What's the wifi password?`],
  ['food', '{}, per favore => {}, please', "Uno di questi=One of these;Dell'acqua=Some water;Una birra=A beer;Il menù=The menu;Altro pane=More bread;Il conto=The bill", `
   Siamo in due => There are two of us
   Mi scusi => Excuse me (to call the staff)
   È piccante? => Is this spicy?
   Il conto, per favore => The bill, please
   Era buonissimo, grazie => That was delicious, thank you`],
  ['taxi', '{}, per favore => {}, please', "A questo indirizzo=To this address;All'aeroporto=To the airport;In centro=To the city centre;Alla stazione=To the station", `
   Si fermi qui, per favore => Please stop here
   Quanto ci vuole? => How long does it take?
   A destra, per favore => Turn right, please
   A sinistra, per favore => Turn left, please
   Posso pagare con la carta? => Can I pay by card?`],
  ['pharmacy', 'Mi fa male {} => My {} hurts', 'la testa=head;la gola=throat;la pancia=stomach;la schiena=back;un dente=tooth', `
   Ho il raffreddore => I have a cold
   Ha qualcosa per questo? => Do you have something for this?
   Quante volte al giorno? => How many times a day?
   Ho un'allergia => I have an allergy
   Ho la ricetta => I have a prescription`, `
   Dove le fa male? / Mi fa male la testa
   Lo prenda dopo i pasti / Va bene, grazie`] ],
 lib: `
  greeting | buon(giorno|asera)|benvenut|salve | Buongiorno, benvenuti! | Buongiorno => Hello
  bag | sacchetto|busta|borsa | Vuole un sacchetto? | No, grazie => No, thank you | Sì, grazie => Yes, please
  pay-how | contanti|(carta|bancomat).*\\?|come paga | Contanti o carta? | Con la carta => By card | In contanti => In cash
  receipt | scontrino|ricevuta | Vuole lo scontrino? | No, grazie => No, thank you | Sì, grazie => Yes, please
  need-else | altro\\?|qualcos'altro|nient'altro | Desidera altro? | No, basta così => No, that's everything
  looking-for | (cerca|aiutar|posso esser) | Posso aiutarla? | Sto solo guardando => I'm just looking
  here-or-go | portar(e)? via|asporto|da bere qui|mangia qui | Da mangiare qui o da portare via? | Da portare via, per favore => To go, please | Qui, grazie => Here, please
  hot-ice | cald|fredd|ghiaccio | Caldo o freddo? | Freddo, per favore => Iced, please | Caldo, per favore => Hot, please
  size | (piccolo|grande) o|che (misura|taglia|dimension) | Piccolo o grande? | Piccolo, per favore => A small one, please | Grande, per favore => A large one, please
  how-many | quanti (siete|in)|quante persone|in quanti | In quanti siete? | Siamo in due => Two of us | Solo io => Just me
  order | ordinare|cosa prend | Volete ordinare? | Questo, per favore => This one, please | Un attimo, per favore => One moment, please
  spicy | piccante | È un po' piccante, va bene? | Sì, va bene => Yes, that's fine | Non piccante, per favore => Not spicy, please
  where-to | dove (la porto|andiamo|va\\b) | Dove andiamo? | A questo indirizzo, per favore => To this address, please
  drop-here | (ferm|lasci|scend).*qui|qui va bene | La lascio qui? | Sì, qui va bene => Yes, here is fine
  wait | un (attimo|momento|secondo)|aspett | Un attimo, per favore | Certo => Of course
  sold-out | finit|esaurit|non (ne|ce n'|c') | Mi dispiace, è finito | Non fa niente => That's OK
  from-where | di dove|da dove | Di dove sei? | Vengo dall'Inghilterra => I'm from England
  goodbye | arrivederci|buona (giornata|serata)|ciao|a presto | Arrivederci, buona giornata! | Grazie, anche a lei => Thanks, you too`,
 says: `
  Quanto costa questo?
  Scusi, non ho capito
  Più lentamente, per favore
  Ancora una volta, per favore
  Dov'è il bagno?
  Non parlo bene italiano`,
 demo: `
  Hai:have you|già mangiato?:already eaten | Non ancora => Not yet
  Non ancora,:not yet|sto morendo:I'm dying|di fame:of hunger
  Cosa:what|vuoi:do you want|mangiare?:to eat | Qualsiasi cosa => Anything's good | Voglio il pollo => I want chicken
  Ordiniamo:let's order|il pollo:chicken
  Buona idea,:good idea|anche:also|una birra?:a beer | Sì, dai => Yeah, sounds good | No, sto bene così => No, I'm good
  Sì,:yes|va bene:sounds good
  Allora:then|ordino io:I'll order | Grazie => Thanks
  Sei:you are|il massimo:the best`,
 ways: `
  Questo, per favore = a Vorrei questo | a Prendo questo
  Un caffè, per favore = a Vorrei un caffè | a Prendo un caffè : common at the bar
  Il conto, per favore = a Ci porta il conto? | a Posso pagare?
  Quanto costa questo? = a Quant'è? : for the total | a Quanto viene?
  Dov'è il bagno? = a Il bagno, per favore? | c Dove sta il bagno?
  Dove vai? = f Dove va? : to a stranger
  Cosa vuoi mangiare? = a Che vuoi mangiare? | c Che si mangia? : what are we eating?
  Non capisco = a Non ho capito : I didn't catch it
  Che cos'è questo? = a Cos'è? | c Che è?
  Può parlare più lentamente? = a Più lentamente, per favore | c Puoi parlare più piano?
  Può ripetere, per favore? = a Come, scusi? : quick | c Puoi ripetere?
  Pago con la carta = a Con la carta | a Posso pagare con la carta?
  Ho il raffreddore = a Sono raffreddato
  Prendo questo = a Lo prendo
  Buongiorno = a Buonasera : from late afternoon | a Salve | c Ciao
  Voglio andare a casa = a Vorrei andare a casa | c Me ne voglio andare`,
 said: `
  Buongiorno!
  Hai dormito bene?
  Ciao! Impariamo anche oggi!
  Con chi parli oggi?
  Com'è andata oggi?
  Cosa hai fatto oggi?
  Ancora sveglio?
  Solo un'altra, dai!
  Toc toc! Chi è?
  Fai con calma
  Va bene anche sbagliare
  Sei proprio in gamba!
  Stai andando bene
  Prova a dire una cosa sola
  Mi fai il solletico!
  Esercitiamoci insieme
  Giusto!
  Proprio così!
  Perfetto!
  Bene!
  Lo sapevo!
  Va bene, riproviamo
  Prova ancora una volta
  Ti ho capito!
  Ho capito cosa vuoi dire!
  C'eri quasi!
  Ci sei quasi
  Non ti ferma nessuno!
  Wow, fantastico!
  Sei stato bravissimo!
  Oggi sei stato grande!
  Wow, una vera conversazione!
  Che coraggio!
  Obiettivi di oggi, fatti!
  Cosa hanno detto?
  Ripeti con me!
  Costruiamola insieme
  Ora prova da solo
  Tocca a te!
  Ti serve solo questo
  Cambia la parola
  Questa la sai?
  Ti ascolto
  Wow, ne sai di cose!
  Ottimo inizio!
  Va bene, partiamo dall'inizio
  Chiedimi quello che vuoi!
  Ciao! Io sono Ttogi
  Ascoltiamo insieme
  Dove vai?
  Cominciamo!
  Registriamo la tua prima conversazione!
  Quanto tempo! Che bello vederti
  Impariamo quello che hai detto prima
  Ogni giorno! Complimenti
  Che silenzio qui
  Impariamo da questa
  Le basi, fatte!
  Mi serve una conversazione!
  Tutto fatto! Registrane un'altra
  Ciao! Io sono Ttogi. Esercitiamoci insieme anche oggi!
  Cosa vuoi mangiare?
  Voglio il pollo
  Sono stanco
  Non hai fame? Io sì!
  Gnam! Buonissimo!
  Eccoti! Ti aspettavo
  Buon anno!
  Scegline uno!
  Vestiti nuovi! Come sto?
  Guarda come sono cresciuto!` };
