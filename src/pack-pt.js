PACKS.pt = { levels: 'Broto;Freguês;Craque;Mestre', age: y => y ? `${y} ano${y > 1 ? 's' : ''}` : 'bebê',
 cities: 'São Paulo,Rio de Janeiro,Salvador,Brasília,Fortaleza,Recife,Olinda,Belo Horizonte,Curitiba,Porto Alegre,Florianópolis,Manaus,Belém,Natal,João Pessoa,Maceió,Goiânia,Vitória,Foz do Iguaçu,Ouro Preto,Paraty,Búzios,Jericoacoara,Trancoso,Pipa,Gramado,Copacabana,Ipanema,Leblon,Lapa,Santa Teresa,Pinheiros,Vila Madalena,Avenida Paulista,Pelourinho,Lisboa,Porto,Coimbra,Braga,Faro,Lagos,Sintra,Cascais,Évora,Funchal,Aveiro,Nazaré,Ericeira,Luanda,Maputo',
 basics: [
  ['give', 'por favor: please', 'Say the thing, then por favor. It works in every shop, café and restaurant.', /por favor|me (v[eê]|d[aá]|traz)/i, '{}, por favor => {}, please', 'Este=This one;Esse=That one;Água=Water;Um café=One coffee;A conta=The bill;Uma sacola=One bag', `
   Este,:this one|por favor:please => This one, please
   Um café,:one coffee|por favor:please => One coffee, please
   Dois desses,:two of these|por favor:please => Two of these, please
   A conta,:the bill|por favor:please => The bill, please`],
  ['want', 'quero: I want to', 'Say quero, then the action. In a shop, queria sounds softer.', /quer(o|ia|e|emos)/i, 'Quero {} => I want to {}', 'comer=eat;dormir=sleep;descansar=rest;ir pra casa=go home;comprar isso=buy this;ver um filme=watch a film', `
   Quero:I want|ir:to go|pra casa:home => I want to go home
   Quero:I want|comprar:to buy|isso:this => I want to buy this
   Quero:I want|descansar:to rest|um pouco:a bit => I want to rest a bit
   O que:what|você quer:do you want|comer?:to eat => What do you want to eat?`],
  ['go', "vou pra, vou pro: I'm going to", 'Pra is for feminine words and pro for masculine ones. Mix them up and people still understand.', /\b(vou|vai|vamos|v[aã]o)\b|aonde/i, "Vou {} => I'm going to {}", 'pro café=the café;pro banheiro=the toilet;pro trabalho=work;pro mercado=the market;pro hospital=the hospital;pro aeroporto=the airport', `
   Vou:I'm going|pra casa:home => I'm going home
   Aonde:where to|você vai?:are you going => Where are you going?
   Amanhã:tomorrow|vou:I'm going|pra praia:to the beach => I'm going to the beach tomorrow
   Vamos:let's go|juntos:together => Let's go together`],
  ['have', 'tem…?: do you have', 'Tem works for do you have and for is there. About yourself, say tenho.', /\b(tem|tenho|temos)\b/i, 'Tem {}? => Do you have {}?', 'água=water;mesa=a table;tempo=time;um menor=a smaller one;outra cor=another colour;cardápio em inglês=an English menu', `
   Tem:do you have|cardápio:a menu|em inglês?:in English => Do you have an English menu?
   Você tem:do you have|tempo?:time => Do you have time?
   Não tenho:I don't have|tempo:time => I don't have time
   Não tenho:I don't have|dinheiro vivo:cash => I don't have any cash`],
  ['ask', 'onde, quanto, o que: where, how much, what', 'Start with the question word and let your voice rise at the end.', /quanto|onde|quando|o que [eé]|que horas/i, 'Onde fica {}? => Where is {}?', 'o banheiro=the toilet;a estação=the station;a saída=the exit;o ponto de ônibus=the bus stop;o caixa=the till;o elevador=the lift', `
   Quanto:how much|custa:does it cost|isso?:this => How much is this?
   Onde:where|fica:is|o banheiro?:the toilet => Where is the toilet?
   O que:what|é:is|isso?:this => What is this?
   Que horas:what time|abre?:does it open => What time does it open?`],
  ['is', 'é and sou: it is, I am', 'Sou is who you are. Estou, usually said tô, is how you feel right now.', /\b(sou|[eé]|somos|s[aã]o)\b/i, "Sou {} => I'm {}", 'da Inglaterra=from England;novo aqui=new here;estudante=a student;vegetariano=vegetarian;alérgico a amendoim=allergic to peanuts', `
   É:it is|meu amigo:my friend => This is my friend
   É:it is|meu:mine => It's mine
   É:it is|minha primeira vez:my first time => It's my first time
   Sou:I'm|da Inglaterra:from England => I'm from England`],
  ['like', 'gosto de: I like', 'Gosto always needs de. De and o join up as do, de and a as da.', /gost(o|a|ei)|adoro/i, 'Gosto {} => I like {}', 'de café=coffee;da comida daqui=the food here;de música=music;de futebol=football;dessa cidade=this city;disso=this', `
   Gosto:I like|de café:coffee => I like coffee
   Gosto:I like|de cachorros:dogs => I like dogs
   Você:you|gosta?:like it => Do you like it?
   Adoro:I love|esse lugar:this place => I love this place`],
  ['did', 'comi, fui, comprei: I did', 'The ending shows it is finished. Como is I eat, comi is I ate.', /\b(fui|foi|comi|fiz|comprei|vi|ontem|j[aá])\b/i, 'Ontem {} => Yesterday I {}', 'fui pra praia=went to the beach;vi um filme=watched a film;comi muito=ate a lot;trabalhei=worked;fiquei em casa=stayed at home;comprei roupa=bought clothes', `
   Já:already|comi:I ate => I've already eaten
   Ontem:yesterday|vi:I saw|um amigo:a friend => I saw a friend yesterday
   Onde:where|você comprou:did you buy|isso?:it => Where did you buy it?
   Foi:it was|muito divertido:a lot of fun => It was a lot of fun`],
  ['not', 'não: not', 'Put não right before the action. That is all it takes.', /(^|\s)n[aã]o\s/i, 'Não {} => {}', "entendo=I don't understand;sei=I don't know;posso=I can't;quero=I don't want to;como carne=I don't eat meat;bebo=I don't drink", `
   Não:not|entendo:I understand => I don't understand
   Não posso:I can't|comer:eat|comida apimentada:spicy food => I can't eat spicy food
   Não é:is it not|apimentado?:spicy => Is it not spicy?
   Ainda não:not yet|terminei:I finished => I haven't finished yet`],
  ['help', 'pode…?: could you', 'Say pode, then the action. It is polite enough for anyone.', /\bpode(ria)?\b|ajud/i, 'Pode {}? => Could you {}?', 'me ajudar=help me;repetir=repeat that;esperar um pouco=wait a moment;falar mais devagar=speak more slowly;escrever=write it down;tirar uma foto minha=take a photo of me', `
   Pode:could you|me ajudar?:help me => Could you help me?
   Pode:could you|falar:speak|mais devagar?:more slowly => Could you speak more slowly?
   Pode:could you|repetir,:repeat|por favor?:please => Could you repeat that, please?
   Pode:could you|me mostrar:show me|aquele?:that one => Could you show me that one?`] ],
 places: [
  ['shop', '{}, por favor => {}, please', 'Este=This one;Esse=That one;O grande=The big one;O pequeno=The small one;Dois desses=Two of these;Uma sacola=One bag', `
   Quanto custa isso? => How much is this?
   Vou levar esse => I'll take this one
   Só estou olhando => I'm just looking
   Tem outra cor? => Do you have another colour?
   Vou pagar com cartão => I'll pay by card`],
  ['cafe', 'Um {}, por favor => One {}, please', 'café com leite=coffee with milk;cafezinho=small black coffee;chá=tea;suco de laranja=orange juice;pão de queijo=cheese bread', `
   É pra comer aqui => To have here
   Pra viagem, por favor => To go, please
   Sem açúcar, por favor => No sugar, please
   Vou pagar com cartão => I'll pay by card
   Qual é a senha do wifi? => What's the wifi password?`],
  ['food', '{}, por favor => {}, please', 'Um desses=One of these;Água=Some water;Uma cerveja=A beer;O cardápio=The menu;Mais arroz=More rice;A conta=The bill', `
   Mesa pra dois => There are two of us
   Com licença => Excuse me (to call the staff)
   Isso é apimentado? => Is this spicy?
   A conta, por favor => The bill, please
   Estava uma delícia, obrigado => That was delicious, thank you`],
  ['taxi', '{}, por favor => {}, please', 'Pra esse endereço=To this address;Pro aeroporto=To the airport;Pro centro=To the city centre;Pra estação=To the station', `
   Pode parar aqui, por favor => Please stop here
   Quanto tempo leva? => How long does it take?
   Vire à direita, por favor => Turn right, please
   Vire à esquerda, por favor => Turn left, please
   Posso pagar com cartão? => Can I pay by card?`],
  ['pharmacy', 'Estou com dor {} => My {} hurts', 'de cabeça=head;de garganta=throat;de barriga=stomach;nas costas=back;de dente=tooth', `
   Estou resfriado => I have a cold
   Tem alguma coisa pra isso? => Do you have something for this?
   Quantas vezes por dia? => How many times a day?
   Tenho alergia => I have an allergy
   Tenho receita => I have a prescription`, `
   Onde dói? / Estou com dor de cabeça
   Tome depois de comer / Tá bom, obrigado`] ],
 lib: `
  greeting | bem.?vind|bom dia|boa (tarde|noite) | Oi, seja bem-vindo! | Oi => Hello
  bag | sacola | Precisa de sacola? | Não, obrigado => No, thank you | Sim, uma, por favor => Yes, one please
  pay-how | cr[eé]dito|d[eé]bito|dinheiro ou|como .*pagar|pix | Dinheiro ou cartão? | No cartão => By card | Em dinheiro => In cash
  receipt | recibo|nota|cpf | Quer a nota? | Não precisa, obrigado => No, thank you | Sim, por favor => Yes, please
  need-else | mais alguma coisa|algo mais | Mais alguma coisa? | Não, é só isso => No, that's everything
  looking-for | procurando|posso ajudar | Está procurando alguma coisa? | Só estou olhando => I'm just looking
  here-or-go | viagem|comer aqui|levar | Pra comer aqui ou pra viagem? | Pra viagem, por favor => To go, please | Pra comer aqui => To have here
  hot-ice | quente|gelad|com gelo | Quente ou gelado? | Gelado, por favor => Iced, please | Quente, por favor => Hot, please
  size | tamanho|pequeno, m | Qual tamanho? | Pequeno, por favor => A small one, please | Grande, por favor => A large one, please
  how-many | quantas pessoas|quantos (s[aã]o|v[aã]o) | Quantas pessoas? | Duas => Two of us | Só eu => Just me
  order | pedir|pedido|vai querer | Já quer pedir? | Um desses, por favor => One of these, please | Só um momento, por favor => One moment, please
  spicy | apimentad|pimenta|picante | É um pouco apimentado, tudo bem? | Tudo bem => That's fine | Sem pimenta, por favor => Not spicy, please
  where-to | (pra onde|para onde|aonde) | Pra onde vamos? | Pra esse endereço, por favor => To this address, please
  drop-here | (par(o|ar)|deix).*aqui|aqui (est[aá]|t[aá]) bom | Posso parar aqui? | Pode, aqui está bom => Yes, here is fine
  wait | um (momento|minut)|esper | Só um momento, por favor | Claro => Of course
  sold-out | acabou|esgotad|n[aã]o tem mais | Desculpa, acabou | Não tem problema => That's OK
  from-where | de onde voc | De onde você é? | Sou da Inglaterra => I'm from England
  goodbye | tchau|at[eé] (logo|mais)|volte sempre | Tchau, até mais! | Tchau! => Bye`,
 says: `
  Quanto custa isso?
  Desculpa, não entendi
  Mais devagar, por favor
  De novo, por favor
  Onde fica o banheiro?
  Não falo muito português`,
 demo: `
  Você:you|já comeu?:have you eaten | Ainda não => Not yet
  Ainda não,:not yet|estou morrendo:I'm dying|de fome:of hunger
  O que:what|você quer:do you want|comer?:to eat | Qualquer coisa => Anything's good | Quero frango => I want chicken
  Vamos pedir:let's order|frango:chicken
  Boa ideia,:good idea|quer cerveja:do you want beer|também?:too | Quero, sim => Yeah, sounds good | Não, valeu => No, thanks
  Sim,:yes|pode ser:sounds good
  Então:then|eu peço:I'll order | Obrigado => Thanks
  Você é:you are|o máximo:the best`,
 ways: `
  Este, por favor = a Esse aqui, por favor | a Me vê esse, por favor : very common at a counter
  Um café, por favor = a Me vê um café, por favor | a Queria um café : a little softer
  A conta, por favor = a Pode trazer a conta? | a Fecha a conta, por favor
  Quanto custa isso? = a Quanto é? | a Quanto tá? : relaxed
  Onde fica o banheiro? = a Onde é o banheiro? | a O banheiro, por favor?
  Aonde você vai? = c Vai aonde? | a Pra onde você vai?
  O que você quer comer? = c Quer comer o quê?
  Vou pra casa = a Estou indo pra casa : on the way right now
  Não entendo = a Não entendi : I didn't catch it
  Pode falar mais devagar? = a Mais devagar, por favor
  Pode repetir, por favor? = a Pode falar de novo? | c Como? : quick
  Vou pagar com cartão = a No cartão, por favor | a Vai ser no cartão
  Vou levar esse = a Quero esse | c Vou levar
  Estou resfriado = a Tô gripado : very common | a Estou resfriada : if you are a woman
  Não, obrigado = a Não, obrigada : if you are a woman | c Não, valeu
  Foi muito divertido = c Foi muito legal
  Oi = a Olá | c E aí?`,
 said: `
  Bom dia!
  Dormiu bem?
  Oi! Bora aprender hoje também!
  Com quem você vai falar hoje?
  Como foi seu dia?
  O que você fez hoje?
  Ainda acordado?
  Só mais uma!
  Toc, toc! Quem é?
  Pode ir com calma
  Tudo bem errar
  Você é muito esperto!
  Você está indo bem
  Tenta falar uma coisinha só
  Isso faz cócegas!
  Vamos praticar juntos
  Isso mesmo!
  É isso aí!
  Perfeito!
  Boa!
  Eu sabia!
  Tudo bem, vamos de novo
  É só tentar de novo
  Entendi você!
  Eu sei o que você quer dizer!
  Quase!
  Está quase lá
  Ninguém te segura!
  Uau, incrível!
  Você mandou muito bem!
  Você arrasou hoje!
  Uau, uma conversa de verdade!
  Que coragem!
  Metas de hoje, feitas!
  O que disseram?
  Repete comigo!
  Vamos montar
  Agora sozinho
  Sua vez!
  É só isso que você precisa
  Troca a palavra
  Você sabe essa?
  Estou ouvindo
  Uau, você sabe muito!
  Bom começo!
  Tudo bem, vamos começar do zero
  Pergunta o que quiser!
  Oi! Eu sou o Ttogi
  Vamos ouvir juntos
  Aonde você vai?
  Vamos começar!
  Vamos gravar sua primeira conversa!
  Quanto tempo! Que bom te ver
  Vamos aprender o que você disse antes
  Todo dia! Que legal
  Está tudo quieto por aqui
  Vamos aprender com essa
  O básico, pronto!
  Preciso de uma conversa!
  Tudo feito! Grava mais uma
  Oi! Eu sou o Ttogi. Vamos praticar juntos hoje também!
  O que você quer comer?
  Quero frango
  Estou cansado
  Você não tá com fome? Eu tô!
  Nham! Que delícia!
  Você chegou! Eu tava esperando
  Feliz Ano Novo!
  Escolhe um!
  Roupa nova! Que tal?
  Olha como eu cresci!` };
