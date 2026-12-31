PACKS.es = { levels: 'Brote;Cliente fijo;Genio;Experto', age: y => y ? `${y} año${y > 1 ? 's' : ''}` : 'bebé',
 cities: 'Madrid,Barcelona,Valencia,Sevilla,Málaga,Bilbao,Granada,Alicante,Mallorca,Tenerife,Ciudad de México,Guadalajara,Monterrey,Cancún,Oaxaca,Puebla,Tulum,Playa del Carmen,Bogotá,Medellín,Cartagena,Cali,Buenos Aires,Córdoba,Mendoza,Bariloche,Lima,Cusco,Arequipa,Santiago,Valparaíso,Quito,Guayaquil,Montevideo,San José,Panamá,La Habana,Santo Domingo,San Juan,Guatemala,Antigua,Asunción,La Paz,Machu Picchu,Sagrada Familia,La Boca,Palermo,Coyoacán,Condesa,El Poblado',
 basics: [
  ['give', 'por favor: please', 'Say the thing, then por favor. It works in every shop, café and restaurant.', /por favor|quisiera|me (da|das|pone|trae)/i, '{}, por favor => {}, please', 'Este=This one;Ese=That one;Agua=Water;Un café=One coffee;La cuenta=The bill;Una bolsa=One bag', `
   Este,:this one|por favor:please => This one, please
   Un café,:one coffee|por favor:please => One coffee, please
   Dos de estos,:two of these|por favor:please => Two of these, please
   La cuenta,:the bill|por favor:please => The bill, please`],
  ['want', 'quiero: I want to', 'Say quiero, then the action. In a shop, quisiera sounds softer.', /quier|quisiera/i, 'Quiero {} => I want to {}', 'comer=eat;dormir=sleep;descansar=rest;ir a casa=go home;comprar esto=buy this;ver una película=watch a film', `
   Quiero:I want|ir:to go|a casa:home => I want to go home
   Quiero:I want|comprar:to buy|esto:this => I want to buy this
   Quiero:I want|descansar:to rest|un poco:a bit => I want to rest a bit
   ¿Qué:what|quieres:do you want|comer?:to eat => What do you want to eat?`],
  ['go', "voy a: I'm going to", 'Voy a works for places and for plans. A and el join up: voy al banco.', /\b(voy|vas|va|vamos|van) (a|al)\b|ad[oó]nde/i, "Voy {} => I'm going to {}", 'al café=the café;al baño=the toilet;al trabajo=work;al mercado=the market;al hospital=the hospital;al aeropuerto=the airport', `
   Voy:I'm going|a casa:home => I'm going home
   ¿Adónde:where to|vas?:are you going => Where are you going?
   Mañana:tomorrow|voy:I'm going|a la playa:to the beach => I'm going to the beach tomorrow
   Vamos:let's go|juntos:together => Let's go together`],
  ['have', '¿tiene…?: do you have', 'Ask staff ¿tiene…? and friends ¿tienes…? About yourself, say tengo.', /tien(e|es)|tengo|\bhay\b/i, '¿Tiene {}? => Do you have {}?', 'agua=water;una mesa=a table;tiempo=time;uno más pequeño=a smaller one;otro color=another colour;menú en inglés=an English menu', `
   ¿Tiene:do you have|menú:a menu|en inglés?:in English => Do you have an English menu?
   ¿Tienes:do you have|tiempo?:time => Do you have time?
   No tengo:I don't have|tiempo:time => I don't have time
   No tengo:I don't have|efectivo:cash => I don't have any cash`],
  ['ask', 'dónde, cuánto, qué: where, how much, what', 'Start with the question word and let your voice rise at the end.', /cu[aá]nto|d[oó]nde|cu[aá]ndo|qu[eé] (es|hora)/i, '¿Dónde está {}? => Where is {}?', 'el baño=the toilet;la estación=the station;la salida=the exit;la parada=the bus stop;la caja=the till;mi mesa=my table', `
   ¿Cuánto:how much|cuesta:does it cost|esto?:this => How much is this?
   ¿Dónde:where|está:is|el baño?:the toilet => Where is the toilet?
   ¿Qué:what|es:is|esto?:this => What is this?
   ¿A qué hora:at what time|abre?:does it open => What time does it open?`],
  ['is', 'es and soy: it is, I am', 'Soy is who you are. Estoy is how you feel or where you are right now.', /\b(soy|es|eres|somos|son)\b/i, "Soy {} => I'm {}", 'de Inglaterra=from England;nuevo aquí=new here;estudiante=a student;vegetariano=vegetarian;alérgico al maní=allergic to peanuts', `
   Es:it is|mi amigo:my friend => This is my friend
   Es:it is|mío:mine => It's mine
   Es:it is|mi primera vez:my first time => It's my first time
   Soy:I'm|de Inglaterra:from England => I'm from England`],
  ['like', 'me gusta: I like', 'It really means "it pleases me". For more than one thing, say me gustan.', /gusta|encanta/i, 'Me gusta {} => I like {}', 'el café=coffee;la comida de aquí=the food here;la música=music;el fútbol=football;esta ciudad=this city;esto=this', `
   Me gusta:I like|el café:coffee => I like coffee
   Me gustan:I like|los perros:dogs => I like dogs
   ¿Te gusta?:do you like it => Do you like it?
   Me encanta:I love|este lugar:this place => I love this place`],
  ['did', 'comí, fui, compré: I did', 'The ending shows it is finished. Como is I eat, comí is I ate.', /\b(fui|fue|com[ií]|hice|compr[eé]|vi|ayer|ya)\b/i, 'Ayer {} => Yesterday I {}', 'fui a la playa=went to the beach;vi una película=watched a film;comí mucho=ate a lot;trabajé=worked;me quedé en casa=stayed at home;compré ropa=bought clothes', `
   Ya:already|comí:I ate => I've already eaten
   Ayer:yesterday|vi:I saw|a un amigo:a friend => I saw a friend yesterday
   ¿Dónde:where|lo compraste?:did you buy it => Where did you buy it?
   Fue:it was|muy divertido:a lot of fun => It was a lot of fun`],
  ['not', 'no: not', 'Put no right before the action. That is all it takes.', /(^|\s)no\s/i, 'No {} => {}', "entiendo=I don't understand;sé=I don't know;puedo=I can't;quiero=I don't want to;como carne=I don't eat meat;bebo=I don't drink", `
   No:not|entiendo:I understand => I don't understand
   No puedo:I can't|comer:eat|picante:spicy food => I can't eat spicy food
   ¿No:not|pica?:is it spicy => Is it not spicy?
   Todavía no:not yet|he terminado:I have finished => I haven't finished yet`],
  ['help', '¿puede…?: could you', 'Say ¿puede…? to someone you do not know and ¿puedes…? to a friend.', /pued(e|es)|ay[uú]d/i, '¿Puede {}? => Could you {}?', 'ayudarme=help me;repetir=repeat that;esperar un momento=wait a moment;hablar más despacio=speak more slowly;escribirlo=write it down;tomarme una foto=take a photo of me', `
   ¿Puede:could you|ayudarme?:help me => Could you help me?
   ¿Puede:could you|hablar:speak|más despacio?:more slowly => Could you speak more slowly?
   ¿Puede:could you|repetir,:repeat|por favor?:please => Could you repeat that, please?
   ¿Me puede:could you, for me|mostrar:show|ese?:that one => Could you show me that one?`] ],
 places: [
  ['shop', '{}, por favor => {}, please', 'Este=This one;Ese=That one;El grande=The big one;El pequeño=The small one;Dos de estos=Two of these;Una bolsa=One bag', `
   ¿Cuánto cuesta esto? => How much is this?
   Me llevo este => I'll take this one
   Solo estoy mirando => I'm just looking
   ¿Tiene otro color? => Do you have another colour?
   Pago con tarjeta => I'll pay by card`],
  ['cafe', 'Un {}, por favor => One {}, please', 'café con leche=coffee with milk;café solo=black coffee;té=tea;jugo de naranja=orange juice;agua sin gas=still water', `
   Para tomar aquí => To have here
   Para llevar, por favor => To go, please
   Sin azúcar, por favor => No sugar, please
   Pago con tarjeta => I'll pay by card
   ¿Cuál es la clave del wifi? => What's the wifi password?`],
  ['food', '{}, por favor => {}, please', 'Uno de estos=One of these;Agua=Some water;Una cerveza=A beer;El menú=The menu;Más pan=More bread;La cuenta=The bill', `
   Somos dos => There are two of us
   Disculpe => Excuse me (to call the staff)
   ¿Esto pica? => Is this spicy?
   La cuenta, por favor => The bill, please
   Estaba muy rico, gracias => That was delicious, thank you`],
  ['taxi', '{}, por favor => {}, please', 'A esta dirección=To this address;Al aeropuerto=To the airport;Al centro=To the city centre;A la estación=To the station', `
   Pare aquí, por favor => Please stop here
   ¿Cuánto tarda? => How long does it take?
   A la derecha, por favor => Turn right, please
   A la izquierda, por favor => Turn left, please
   ¿Puedo pagar con tarjeta? => Can I pay by card?`],
  ['pharmacy', 'Me duele {} => My {} hurts', 'la cabeza=head;la garganta=throat;el estómago=stomach;la espalda=back;una muela=tooth', `
   Estoy resfriado => I have a cold
   ¿Tiene algo para esto? => Do you have something for this?
   ¿Cuántas veces al día? => How many times a day?
   Tengo una alergia => I have an allergy
   Tengo receta => I have a prescription`, `
   ¿Dónde le duele? / Me duele la cabeza
   Tómelo después de comer / Muy bien, gracias`] ],
 lib: `
  greeting | bienvenid|buen(o|a)s (d|t|n) | ¡Hola, bienvenido! | Hola => Hello
  bag | bolsa | ¿Necesita una bolsa? | No, gracias => No, thank you | Sí, una, por favor => Yes, one please
  pay-how | (tarjeta|efectivo).*(o|\\?)|c[oó]mo (va a|quiere) pagar | ¿Efectivo o tarjeta? | Con tarjeta => By card | En efectivo => In cash
  receipt | recibo|ticket|factura | ¿Quiere el recibo? | No, gracias => No, thank you | Sí, por favor => Yes, please
  need-else | algo m[aá]s | ¿Algo más? | No, eso es todo => No, that's everything
  looking-for | (busca|ayudar|ayudo) | ¿Busca algo? | Solo estoy mirando => I'm just looking
  here-or-go | para (llevar|tomar)|aqu[ií] o | ¿Para tomar aquí o para llevar? | Para llevar, por favor => To go, please | Para tomar aquí => To have here
  hot-ice | caliente|fr[ií]o|hielo | ¿Caliente o con hielo? | Con hielo, por favor => Iced, please | Caliente, por favor => Hot, please
  size | tama[ñn]o|grande o | ¿Qué tamaño? | Pequeño, por favor => A small one, please | Grande, por favor => A large one, please
  how-many | cu[aá]nt(os|as) (son|personas) | ¿Cuántos son? | Somos dos => There are two of us | Uno => Just one
  order | (ordenar|pedir|desea|tomar)\\?|listos | ¿Listos para pedir? | Uno de estos, por favor => One of these, please | Un momento, por favor => One moment, please
  spicy | pica|picante | Pica un poco, ¿está bien? | Sí, está bien => Yes, that's fine | Sin picante, por favor => Not spicy, please
  where-to | ad[oó]nde (va|vamos|lo)|a d[oó]nde | ¿Adónde va? | A esta dirección, por favor => To this address, please
  drop-here | (paro|dejo|deje).*aqu[ií]|aqu[ií] est[aá] bien | ¿Lo dejo aquí? | Sí, aquí está bien => Yes, here is fine
  wait | un moment|esper(e|a) | Espere un momento, por favor | Claro => Of course
  sold-out | (no (queda|hay))|agotad | Lo siento, ya no queda | No pasa nada => That's OK
  from-where | de d[oó]nde (eres|es) | ¿De dónde eres? | Soy de Inglaterra => I'm from England
  goodbye | hasta (luego|pronto)|que (le|te) vaya|buen d[ií]a | ¡Hasta luego! | ¡Hasta luego! => See you`,
 says: `
  ¿Cuánto cuesta esto?
  Perdón, no entendí
  Más despacio, por favor
  Otra vez, por favor
  ¿Dónde está el baño?
  No hablo mucho español`,
 demo: `
  ¿Ya:already|comiste?:did you eat | Todavía no => Not yet
  Todavía no,:not yet|me muero:I'm dying|de hambre:of hunger
  ¿Qué:what|quieres:do you want|comer?:to eat | Lo que sea => Anything's good | Quiero pollo => I want chicken
  Pidamos:let's order|pollo:chicken
  Buena idea,:good idea|¿una cerveza:a beer|también?:too | Sí, dale => Yeah, sounds good | No, gracias => No, thanks
  Sí,:yes|me parece bien:sounds good to me
  Entonces:then|pido yo:I'll order | Gracias => Thanks
  Eres:you are|lo máximo:the best`,
 ways: `
  Este, por favor = a Me da este, por favor | a Quisiera este : a little softer
  Un café, por favor = a Me da un café, por favor | a Me pone un café : in Spain
  La cuenta, por favor = a ¿Me trae la cuenta? | c La cuenta, porfa
  ¿Cuánto cuesta esto? = a ¿Cuánto es? : for the total | a ¿Cuánto vale? | a ¿Qué precio tiene?
  ¿Dónde está el baño? = a ¿Dónde está el servicio? : in Spain | a ¿El baño, por favor?
  ¿Adónde vas? = a ¿A dónde vas? | f ¿Adónde va? : to a stranger
  ¿Qué quieres comer? = a ¿Qué te apetece? : in Spain | a ¿Qué se te antoja? : in Mexico | f ¿Qué quiere comer?
  Ya comí = a Ya he comido : in Spain
  No entiendo = a No entendí : I didn't catch it
  ¿Puede hablar más despacio? = c ¿Puedes hablar más despacio? | a Más despacio, por favor
  ¿Puede repetir, por favor? = c ¿Puedes repetir? | a ¿Cómo? : quick
  Pago con tarjeta = a Con tarjeta | a Voy a pagar con tarjeta
  Me llevo este = a Me lo llevo | a Quiero este
  Estoy resfriado = a Tengo gripe : flu, said loosely | a Estoy resfriada : if you are a woman
  Quiero ir a casa = a Me quiero ir a casa | c Me quiero ir ya
  Vamos juntos = c ¿Vamos? : asking them
  Hola = a Buenas | a Buenos días : in the morning`,
 said: `
  ¡Buenos días!
  ¿Dormiste bien?
  ¡Hola! ¡Hoy también vamos a aprender!
  ¿Con quién vas a hablar hoy?
  ¿Qué tal tu día?
  ¿Qué hiciste hoy?
  ¿Todavía despierto?
  ¡Una más y ya!
  ¡Toc, toc! ¿Quién es?
  Tómate tu tiempo
  No pasa nada si te equivocas
  ¡Eres muy listo!
  Vas muy bien
  Intenta decir una sola cosa
  ¡Me haces cosquillas!
  Practiquemos juntos
  ¡Así es!
  ¡Eso es!
  ¡Perfecto!
  ¡Bien!
  ¡Lo sabía!
  No pasa nada, otra vez
  Inténtalo otra vez
  ¡Te entendí!
  ¡Ya sé qué quieres decir!
  ¡Casi, casi!
  Ya casi lo tienes
  ¡No hay quien te pare!
  ¡Guau, increíble!
  ¡Lo hiciste muy bien!
  ¡Hoy estuviste genial!
  ¡Guau, una conversación de verdad!
  ¡Qué valiente!
  ¡Metas de hoy, listas!
  ¿Qué dijeron?
  ¡Repite conmigo!
  Vamos a armarla
  Ahora tú solo
  ¡Te toca!
  Solo necesitas esto
  Cambia la palabra
  ¿Sabes esta?
  Te escucho
  ¡Guau, sabes mucho!
  ¡Buen comienzo!
  Tranquilo, empezamos desde cero
  ¡Pregúntame lo que sea!
  ¡Hola! Soy Ttogi
  Escuchemos juntos
  ¿Adónde vas?
  ¡Empecemos!
  ¡Grabemos tu primera conversación!
  ¡Cuánto tiempo! Qué gusto verte
  Aprendamos lo que dijiste antes
  ¡Todos los días! Qué bien
  Todo muy tranquilo por aquí
  Aprendamos de esta
  ¡Lo básico, listo!
  ¡Necesito una conversación!
  ¡Listo! Graba otra
  ¡Hola! Soy Ttogi. ¡Hoy también practicamos juntos!
  ¿Qué quieres comer?
  Quiero pollo
  Estoy cansado
  ¿No tienes hambre? ¡Yo sí!
  ¡Ñam! ¡Qué rico!
  ¡Ya estás aquí! Te esperaba
  ¡Feliz Año Nuevo!
  ¡Elige uno!
  ¡Ropa nueva! ¿Qué tal?
  ¡Mira cuánto he crecido!` };
