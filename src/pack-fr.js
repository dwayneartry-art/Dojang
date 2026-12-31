PACKS.fr = { levels: 'Pousse;Habitué;Petit génie;Expert', age: y => y ? `${y} an${y > 1 ? 's' : ''}` : 'bébé',
 cities: 'Paris,Lyon,Marseille,Nice,Toulouse,Bordeaux,Lille,Strasbourg,Nantes,Montpellier,Rennes,Grenoble,Annecy,Avignon,Cannes,Antibes,Biarritz,Saint-Malo,Dijon,Reims,Rouen,Tours,Chamonix,Aix-en-Provence,Montmartre,Le Marais,Belleville,Bastille,Saint-Germain,Champs-Élysées,Gare du Nord,Gare de Lyon,Versailles,Corse,Bruxelles,Liège,Genève,Lausanne,Montréal,Québec,Ottawa,Dakar,Abidjan,Tunis,Casablanca,Marrakech,Tahiti,La Réunion,Guadeloupe,Martinique',
 basics: [
  ['give', "s'il vous plaît: please", "Say the thing, then s'il vous plaît. With a friend it becomes s'il te plaît.", /s'il (vous|te) pla[iî]t|je (voudrais|prends|vais prendre)/i, "{}, s'il vous plaît => {}, please", "Celui-ci=This one;Celui-là=That one;De l'eau=Water;Un café=One coffee;L'addition=The bill;Un sac=One bag", `
   Celui-ci,:this one|s'il vous plaît:please => This one, please
   Un café,:one coffee|s'il vous plaît:please => One coffee, please
   Deux comme ça,:two like this|s'il vous plaît:please => Two of these, please
   L'addition,:the bill|s'il vous plaît:please => The bill, please`],
  ['want', 'je veux, je voudrais: I want to', 'Je veux is direct and fine with friends. In a shop, say je voudrais.', /\bje (veux|voudrais)|tu veux|envie/i, 'Je veux {} => I want to {}', 'manger=eat;dormir=sleep;me reposer=rest;rentrer=go home;acheter ça=buy this;voir un film=watch a film', `
   Je veux:I want|rentrer:to go back|à la maison:home => I want to go home
   Je voudrais:I'd like|acheter:to buy|ça:this => I'd like to buy this
   Je veux:I want|me reposer:to rest|un peu:a bit => I want to rest a bit
   Tu veux:do you want|manger:to eat|quoi ?:what => What do you want to eat?`],
  ['go', "je vais: I'm going", 'Je vais works for places and for plans. À and le join up: au café.', /\b(vais|vas|va|allons|allez|vont)\b|\bo[uù]\b/i, "Je vais {} => I'm going to {}", "au café=the café;aux toilettes=the toilet;au travail=work;au marché=the market;à l'hôpital=the hospital;à l'aéroport=the airport", `
   Je rentre:I'm going back|chez moi:to my place => I'm going home
   Tu vas:you're going|où ?:where => Where are you going?
   Demain:tomorrow|je vais:I'm going|à la plage:to the beach => I'm going to the beach tomorrow
   On y va:let's go|ensemble ?:together => Shall we go together?`],
  ['have', 'vous avez…?: do you have', "Raise your voice at the end and it is a question. About yourself, say j'ai.", /(vous avez|tu as|j'ai|il y a)/i, 'Vous avez {} ? => Do you have {}?', "de l'eau=water;une table=a table;plus petit=a smaller one;une autre couleur=another colour;un menu en anglais=an English menu", `
   Vous avez:do you have|un menu:a menu|en anglais ?:in English => Do you have an English menu?
   Tu as:do you have|le temps ?:the time => Do you have time?
   Je n'ai pas:I don't have|le temps:the time => I don't have time
   Je n'ai pas:I don't have|de liquide:any cash => I don't have any cash`],
  ['ask', 'où, combien, quoi: where, how much, what', 'In speech you can put the question word at the end.', /combien|\bo[uù]\b|quand|quoi|quelle heure|qu'est-ce/i, 'Où est {} ? => Where is {}?', "la gare=the station;la sortie=the exit;l'arrêt de bus=the bus stop;la caisse=the till;l'ascenseur=the lift;ma table=my table", `
   C'est:it is|combien ?:how much => How much is this?
   Où sont:where are|les toilettes ?:the toilets => Where is the toilet?
   C'est:it is|quoi ?:what => What is this?
   Ça ouvre:it opens|à quelle heure ?:at what time => What time does it open?`],
  ['is', "c'est, je suis: it is, I am", "C'est points at things and people. Je suis is for yourself.", /c'est|je suis/i, "Je suis {} => I'm {}", 'anglais=English;nouveau ici=new here;étudiant=a student;végétarien=vegetarian;allergique aux arachides=allergic to peanuts', `
   C'est:it is|mon ami:my friend => This is my friend
   C'est:it is|à moi:mine => It's mine
   C'est:it is|ma première fois:my first time => It's my first time
   Je viens:I come|d'Angleterre:from England => I'm from England`],
  ['like', "j'aime: I like", "J'aime bien is a relaxed I like. J'adore is I love.", /j'(aime|adore)|tu aimes|ça me pla/i, "J'aime {} => I like {}", "le café=coffee;la cuisine d'ici=the food here;la musique=music;le foot=football;cette ville=this city;ça=this", `
   J'aime bien:I like|le café:coffee => I like coffee
   J'aime bien:I like|les chiens:dogs => I like dogs
   Tu aimes ?:do you like it => Do you like it?
   J'adore:I love|cet endroit:this place => I love this place`],
  ['did', "j'ai mangé: I ate", "Use j'ai with the finished form of the action. Going takes je suis: je suis allé.", /j'ai \w+|je suis all|c'[eé]tait|\b(hier|d[eé]j[aà])\b/i, "Hier, j'ai {} => Yesterday I {}", 'vu un film=watched a film;trop mangé=ate too much;travaillé=worked;acheté des vêtements=bought clothes;vu des amis=saw some friends', `
   J'ai déjà:I have already|mangé:eaten => I've already eaten
   Hier,:yesterday|j'ai vu:I saw|un ami:a friend => I saw a friend yesterday
   Tu as acheté:you bought|ça:it|où ?:where => Where did you buy it?
   C'était:it was|super:great => It was a lot of fun`],
  ['not', 'ne… pas: not', "Put pas after the action. In speech people drop the ne: j'aime pas.", /\bpas\b/i, 'Je {} pas => {}', "ne comprends=I don't understand;ne sais=I don't know;ne peux=I can't;ne veux=I don't want to;ne bois=I don't drink", `
   Je ne comprends pas:I don't understand => I don't understand
   Je ne peux pas:I can't|manger:eat|épicé:spicy => I can't eat spicy food
   Ce n'est pas:it isn't|épicé ?:spicy => Is it not spicy?
   Je n'ai pas:I haven't|encore:yet|fini:finished => I haven't finished yet`],
  ['help', 'vous pouvez…?: could you', 'Vous pouvez for strangers, tu peux for friends. Pourriez-vous is extra polite.', /(vous pouvez|tu peux|pourriez|aid)/i, 'Vous pouvez {} ? => Could you {}?', "m'aider=help me;répéter=repeat that;attendre un instant=wait a moment;parler plus lentement=speak more slowly;l'écrire=write it down;me prendre en photo=take a photo of me", `
   Vous pouvez:could you|m'aider ?:help me => Could you help me?
   Vous pouvez:could you|parler:speak|plus lentement ?:more slowly => Could you speak more slowly?
   Vous pouvez:could you|répéter,:repeat|s'il vous plaît ?:please => Could you repeat that, please?
   Vous pouvez:could you|me montrer:show me|celui-là ?:that one => Could you show me that one?`] ],
 places: [
  ['shop', "{}, s'il vous plaît => {}, please", 'Celui-ci=This one;Celui-là=That one;Le grand=The big one;Le petit=The small one;Deux comme ça=Two of these;Un sac=One bag', `
   C'est combien ? => How much is this?
   Je vais prendre celui-ci => I'll take this one
   Je regarde, merci => I'm just looking
   Vous avez une autre couleur ? => Do you have another colour?
   Par carte, s'il vous plaît => By card, please`],
  ['cafe', "Un {}, s'il vous plaît => One {}, please", 'café crème=coffee with milk;café=black coffee;thé=tea;croissant=croissant;verre d’eau=glass of water', `
   Sur place => To have here
   À emporter, s'il vous plaît => To go, please
   Sans sucre, s'il vous plaît => No sugar, please
   Par carte, s'il vous plaît => By card, please
   C'est quoi, le mot de passe du wifi ? => What's the wifi password?`],
  ['food', "{}, s'il vous plaît => {}, please", "Le plat du jour=The dish of the day;Une carafe d'eau=Some tap water;Une bière=A beer;La carte=The menu;Du pain=Some bread;L'addition=The bill", `
   On est deux => There are two of us
   Excusez-moi => Excuse me (to call the staff)
   C'est épicé ? => Is this spicy?
   L'addition, s'il vous plaît => The bill, please
   C'était délicieux, merci => That was delicious, thank you`],
  ['taxi', "{}, s'il vous plaît => {}, please", "À cette adresse=To this address;À l'aéroport=To the airport;Au centre-ville=To the city centre;À la gare=To the station", `
   Arrêtez-vous ici, s'il vous plaît => Please stop here
   Ça prend combien de temps ? => How long does it take?
   À droite, s'il vous plaît => Turn right, please
   À gauche, s'il vous plaît => Turn left, please
   Je peux payer par carte ? => Can I pay by card?`],
  ['pharmacy', "J'ai mal {} => My {} hurts", 'à la tête=head;à la gorge=throat;au ventre=stomach;au dos=back;aux dents=tooth', `
   J'ai un rhume => I have a cold
   Vous avez quelque chose pour ça ? => Do you have something for this?
   Combien de fois par jour ? => How many times a day?
   J'ai une allergie => I have an allergy
   J'ai une ordonnance => I have a prescription`, `
   Vous avez mal où ? / J'ai mal à la tête
   À prendre après le repas / D'accord, merci`] ],
 lib: `
  greeting | bonjour|bonsoir|bienvenue | Bonjour, bienvenue ! | Bonjour => Hello
  bag | \\bsac\\b | Vous voulez un sac ? | Non merci => No, thank you | Oui, s'il vous plaît => Yes, please
  pay-how | (carte|esp[eè]ces|liquide).*(ou|\\?)|r[eé]glez|payez | Carte ou espèces ? | Par carte => By card | En espèces => In cash
  receipt | ticket|re[cç]u|facture | Vous voulez le ticket ? | Non merci => No, thank you | Oui, s'il vous plaît => Yes, please
  points | carte de fid[eé]lit[eé]|la carte du magasin | Vous avez la carte de fidélité ? | Non => No
  need-else | avec ceci|autre chose|ce sera tout | Avec ceci ? | Ce sera tout, merci => That's everything, thank you
  looking-for | (cherchez|aider|renseigne) | Je peux vous aider ? | Je regarde, merci => I'm just looking
  here-or-go | sur place|emporter | Sur place ou à emporter ? | À emporter, s'il vous plaît => To go, please | Sur place => To have here
  hot-ice | chaud|froid|glac[eé] | Chaud ou glacé ? | Glacé, s'il vous plaît => Iced, please | Chaud, s'il vous plaît => Hot, please
  size | taille|grand ou | Quelle taille ? | Petit, s'il vous plaît => A small one, please | Grand, s'il vous plaît => A large one, please
  how-many | combien de personnes|vous [eê]tes combien | Vous êtes combien ? | On est deux => Two of us | Juste moi => Just me
  order | (choisi|commander|prendre)\\s?\\? | Vous avez choisi ? | Celui-ci, s'il vous plaît => This one, please | Encore une minute, s'il vous plaît => One more minute, please
  spicy | [eé]pic[eé]|piquant | C'est un peu épicé, ça va ? | Oui, ça va => Yes, that's fine | Pas épicé, s'il vous plaît => Not spicy, please
  where-to | (vous allez o[uù]|on va o[uù]|o[uù] allez) | Vous allez où ? | À cette adresse, s'il vous plaît => To this address, please
  drop-here | (arr[eê]te|d[eé]pose|laisse).*ici|ici (ça va|c'est) | Je vous dépose ici ? | Oui, ici c'est bien => Yes, here is fine
  wait | (un instant|une minute|une seconde|patient) | Un instant, s'il vous plaît | Pas de problème => No problem
  sold-out | (plus de|plus en stock|[eé]puis[eé]|n'en a plus) | Désolé, on n'en a plus | Ce n'est pas grave => That's OK
  from-where | (d'o[uù]|vous venez) | Vous venez d'où ? | Je viens d'Angleterre => I'm from England
  goodbye | au revoir|bonne (journ|soir)|[aà] bient[oô]t | Au revoir, bonne journée ! | Merci, vous aussi => Thanks, you too`,
 says: `
  C'est combien ?
  Désolé, je n'ai pas compris
  Plus lentement, s'il vous plaît
  Encore une fois, s'il vous plaît
  Où sont les toilettes ?
  Je ne parle pas bien français`,
 demo: `
  T'as mangé ?:have you eaten | Pas encore => Not yet
  Pas encore,:not yet|je meurs:I'm dying|de faim:of hunger
  Tu veux:do you want|manger:to eat|quoi ?:what | N'importe quoi => Anything's good | Du poulet => I want chicken
  On commande:let's order|du poulet:chicken
  Bonne idée,:good idea|une bière:a beer|aussi ?:too | Ouais, ça marche => Yeah, sounds good | Non, ça va => No, I'm good
  Oui,:yes|ça marche:sounds good
  Alors:then|je commande:I'll order | Merci => Thanks
  T'es:you are|le meilleur:the best`,
 ways: `
  Celui-ci, s'il vous plaît = a Je vais prendre celui-ci | a Je voudrais celui-ci
  Un café, s'il vous plaît = a Je voudrais un café | a Je vais prendre un café | c Un café, s'il te plaît
  L'addition, s'il vous plaît = a On peut avoir l'addition ? | a Je peux payer ?
  C'est combien ? = a Ça coûte combien ? | f Combien ça coûte ?
  Où sont les toilettes ? = a Les toilettes, s'il vous plaît ?
  Tu vas où ? = f Vous allez où ? : to a stranger | c T'es où, tu vas où ?
  Tu veux manger quoi ? = a Qu'est-ce que tu veux manger ? | f Qu'est-ce que vous voulez manger ?
  Je ne comprends pas = c Je comprends pas | a Je n'ai pas compris : I didn't catch it
  C'est quoi ? = a Qu'est-ce que c'est ?
  Vous pouvez parler plus lentement ? = a Plus lentement, s'il vous plaît | c Tu peux parler plus lentement ?
  Vous pouvez répéter, s'il vous plaît ? = a Pardon ? : quick | c Tu peux répéter ?
  Par carte, s'il vous plaît = a Je paie par carte | a En carte, s'il vous plaît
  C'était super = c C'était trop bien
  J'ai un rhume = a Je suis enrhumé | c J'ai la crève : very casual
  Bonjour = a Bonsoir : in the evening | c Salut
  Je veux rentrer à la maison = a Je veux rentrer chez moi | c J'ai envie de rentrer`,
 said: `
  Bonjour !
  Bien dormi ?
  Salut ! Aujourd'hui aussi, on apprend !
  Tu vas parler à qui aujourd'hui ?
  C'était comment, ta journée ?
  Tu as fait quoi aujourd'hui ?
  Tu ne dors pas encore ?
  Allez, encore une !
  Toc, toc ! Qui est là ?
  Prends ton temps
  C'est pas grave de se tromper
  Tu es vraiment malin !
  Tu te débrouilles bien
  Essaie de dire juste une chose
  Ça chatouille !
  On s'entraîne ensemble
  C'est ça !
  Exactement !
  Parfait !
  Bien !
  J'en étais sûr !
  C'est pas grave, on recommence
  Essaie encore une fois
  Je t'ai compris !
  Je vois ce que tu veux dire !
  Presque !
  Tu y es presque
  Rien ne t'arrête !
  Waouh, incroyable !
  Tu as vraiment bien travaillé !
  Tu as été super aujourd'hui !
  Waouh, une vraie conversation !
  Quel courage !
  Objectifs du jour, terminés !
  Ils ont dit quoi ?
  Répète après moi !
  On construit ça ensemble
  Maintenant, essaie tout seul
  À toi !
  C'est tout ce qu'il te faut
  Change le mot
  Tu connais celle-ci ?
  J'écoute
  Waouh, tu en sais, des choses !
  Bon début !
  C'est pas grave, on repart de zéro
  Demande-moi ce que tu veux !
  Salut ! Moi, c'est Ttogi
  On écoute ensemble
  Tu vas où ?
  C'est parti !
  On enregistre ta première conversation !
  Ça fait longtemps ! Content de te voir
  On apprend ce que tu as dit tout à l'heure
  Tous les jours ! Impressionnant
  C'est calme ici
  On apprend avec celle-ci
  Les bases, c'est fait !
  J'ai besoin d'une conversation !
  Tout est fait ! Enregistre-m'en une autre
  Salut ! Moi, c'est Ttogi. Aujourd'hui aussi, on s'entraîne ensemble !
  Tu veux manger quoi ?
  Je veux du poulet
  Je suis fatigué
  T'as pas faim ? Moi, si !
  Miam ! Trop bon !
  Te voilà ! Je t'attendais
  Bonne année !
  Choisis !
  Des habits neufs ! Ça me va ?
  Regarde comme j'ai grandi !` };
