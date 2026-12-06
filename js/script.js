
const $=id=>document.getElementById(id),b=$('pato');let ctx,t;
function quack(){
  const A=window.AudioContext||window.webkitAudioContext;if(!A)return;
  ctx=ctx||new A();ctx.resume();
  const s=ctx.currentTime+.01,d=.24,p=.9+Math.random()*.25;
  const o=ctx.createOscillator(),g=ctx.createGain(),m=ctx.createOscillator(),mg=ctx.createGain();
  o.type='sawtooth';o.frequency.setValueAtTime(330*p,s);o.frequency.linearRampToValueAtTime(370*p,s+.05);o.frequency.exponentialRampToValueAtTime(210*p,s+d);
  m.frequency.value=75;mg.gain.value=45;m.connect(mg).connect(o.frequency);
  g.gain.setValueAtTime(0.0001,s);g.gain.exponentialRampToValueAtTime(.9,s+.025);g.gain.setValueAtTime(.8,s+.12);g.gain.exponentialRampToValueAtTime(.0001,s+d);
  [[950,5,1],[2100,7,.6]].forEach(([f,q,v])=>{const bp=ctx.createBiquadFilter(),k=ctx.createGain();bp.type='bandpass';bp.Q.value=q;bp.frequency.setValueAtTime(f*.7,s);bp.frequency.linearRampToValueAtTime(f*1.15,s+.07);bp.frequency.linearRampToValueAtTime(f*.8,s+d);k.gain.value=v*1.6;o.connect(bp).connect(k).connect(g)});
  g.connect(ctx.destination);o.start(s);m.start(s);o.stop(s+d);m.stop(s+d);
}

const P=[["Patinho ajudante",10,.2],["Ninho barulhento",55,1.5],["Lagoa",500,10],["Fazenda de patos",4500,60],["Fábrica de quacks",40000,350],["Banco do Pão",350000,2000],["Templo do Pato",4500000,12000],["Foguete patinho",70000000,70000],["Galáxia Quack",1000000000,400000]];
const U=[];
[["Bico afiado",50],["Megafone",300],["Bico de aço",2000],["Bico de diamante",15000],["Grito cósmico",120000]].forEach(([n,c])=>U.push({n,c,d:"Dobra os quacks por toque",k:'t'}));
[["Toque turbinado",20000],["Toque lendário",1500000]].forEach(([n,c])=>U.push({n,c,d:"Cada toque ganha +2% da produção por segundo",k:'p'}));
P.forEach(([n,c],i)=>[[5,10,"Pão fresco"],[25,25,"Pão dourado"]].forEach(([m,q,x])=>U.push({n:x+": "+n,c:c*m,d:"Dobra a produção de "+n,k:'b',i,q})));
/* ================= AVENTURA (RPG) ================= */
// Armas, armaduras e acessórios: t=tipo, a=ataque, d=defesa, p=preço em moedas exclusivas do RPG, r=raridade, o=onde
const G={
 w1:{t:'arma',n:'Bico de Madeira',a:15,r:'Comum',o:'Presente da descoberta',x:'Lasca um pouco, mas bica.'},
 w2:{t:'arma',n:'Lança de Junco',a:25,p:55,r:'Comum',o:'Mercador',x:'Leve e comprida.'},
 w3:{t:'arma',n:'Espada de Concha',a:40,r:'Incomum',o:'Missão do Ferreiro',x:'Afiada pela maré.'},
 w4:{t:'arma',n:'Bico de Bronze',a:55,p:180,r:'Incomum',o:'Mercador, após o Bosque',x:'Faz um belo plim.'},
 w5:{t:'arma',n:'Tridente do Lago',a:70,p:350,r:'Raro',o:'Mercador, após o Pântano',fx:'lento',x:'20% de causar lentidão.'},
 w6:{t:'arma',n:'Espada das Penas',a:85,c:10,p:600,r:'Raro',o:'Mercador, após os Penhascos',x:'+10% de crítico.'},
 w7:{t:'arma',n:'Martelo do Milho',a:110,r:'Épico',o:'Missão da Bigorna',fx:'atordoa',x:'18% de atordoar.'},
 w8:{t:'arma',n:'Lâmina do Primeiro Quack',a:155,c:8,r:'Lendário',o:'Altar escondido nas Ruínas',x:'Ela canta baixinho.'},
 w9:{t:'arma',n:'Enma — Lâmina do Juramento',a:235,c:18,r:'Mítico',o:'Quest secreta tardia do Ferreiro',fx:'enma',x:'A cada ataque, consome 4 MP para ampliar o dano em 25%. Sem MP, golpeia normalmente.'},
 a1:{t:'armadura',n:'Colete de Palha',d:3,p:30,r:'Comum',o:'Mercador',x:'Pinica, mas protege.'},
 a2:{t:'armadura',n:'Capa de Penas',d:6,s:4,r:'Incomum',o:'Missão do Javalão',x:'+4 de velocidade.'},
 a3:{t:'armadura',n:'Armadura de Junco',d:9,p:85,r:'Comum',o:'Mercador, após a Lagoa',x:'Trançada com capricho.'},
 a4:{t:'armadura',n:'Colete de Casca',d:13,p:200,r:'Incomum',o:'Mercador, após o Bosque',x:'Casca de árvore velha.'},
 a5:{t:'armadura',n:'Armadura Escamada',d:23,v:1,r:'Raro',o:'Chefe do Porto',x:'Imune a veneno.'},
 a6:{t:'armadura',n:'Manto das Garças',d:17,m:20,v:1,r:'Raro',o:'Chefe do Pântano',x:'+20 MP e imune a veneno.'},
 a7:{t:'armadura',n:'Armadura do Guardião',d:28,h:30,r:'Épico',o:'Chefe dos Penhascos',x:'+30 HP.'},
 a8:{t:'armadura',n:'Traje do Primeiro Quack',d:40,h:80,m:30,v:1,r:'Lendário',o:'Enigma final nas Ruínas',x:'Dourado como a primeira manhã.'},
 j1:{t:'acessorio',n:'Anel da Lagoa',m:15,r:'Incomum',o:'Patinho perdido',x:'+15 MP.'},
 j2:{t:'acessorio',n:'Amuleto Dourado',h:30,q:25,r:'Raro',o:'Balança do Mercador',x:'+30 HP e +25% de moedas em batalhas.'},
 j3:{t:'acessorio',n:'Pena da Sorte',c:14,s:3,r:'Raro',o:'Caverna dos Penhascos',x:'+14% de crítico.'},
 j4:{t:'acessorio',n:'Medalhão do Guardião',a:8,d:8,h:20,r:'Épico',o:'Um chefe escondido na Lagoa',x:'Ataque, defesa e vida.'},
 w10:{t:'arma',n:'Wado Ichimonji',a:120,c:8,r:'Épico',o:'Biblioteca Afogada',x:'Lâmina precisa, equilibrada e confiável.'},
 w11:{t:'arma',n:'Sandai Kitetsu',a:140,c:12,r:'Épico',o:'Deserto das Ossadas',x:'Lâmina amaldiçoada: alto crítico.'},
 w12:{t:'arma',n:'Shusui',a:165,c:10,r:'Lendário',o:'Chefe da Torre do Sino Partido',x:'Uma lâmina negra de grande peso.'},
 w13:{t:'arma',n:'Sabre de Shanks',a:175,c:14,r:'Lendário',o:'Recompensa do Guardião Rubro',x:'Corte veloz e preciso.'},
 w14:{t:'arma',n:'Yoru — Lâmina da Noite',a:190,c:12,r:'Lendário',o:'Recompensa do Cavaleiro do Eclipse',x:'Uma espada negra colossal.'},
 w15:{t:'arma',n:'Santoryu — Wado, Sandai e Enma',a:310,c:24,r:'Mítico',o:'Quest suprema do Ferreiro no Abismo',fx:'enma',x:'Wado Ichimonji, Sandai Kitetsu e Enma são usadas simultaneamente. Ocupa um único espaço de arma, possui 310 ATQ — exatamente 75 a mais que a Enma — e preserva o corte especial da Enma: +25% de dano por 4 MP.'},
 a9:{t:'armadura',n:'Casaco do Caçador',d:34,h:55,p:1300,r:'Épico',o:'Mercador da Biblioteca',x:'Proteção leve para longas expedições.'},
 a10:{t:'armadura',n:'Couraça de Ossos',d:48,h:85,p:2600,r:'Lendário',o:'Deserto das Ossadas',x:'Placas fósseis quase impenetráveis.'},
 a11:{t:'armadura',n:'Manto da Maré Abissal',d:58,h:110,m:12,r:'Lendário',o:'Biblioteca Afogada',x:'Resiste às pressões do abismo.'},
 a12:{t:'armadura',n:'Armadura do Eclipse',d:72,h:150,m:15,r:'Mítico',o:'Torre do Sino Partido',x:'Forjada para enfrentar o fim.'}};
const ATQ_BASE={w1:15,w2:25,w3:40,w4:55,w5:70,w6:85,w7:110,w8:155,w9:235,w10:120,w11:140,w12:165,w13:175,w14:190,w15:310};
const CONS={pao:{n:'Pão Fofinho',d:'Recupera 50 HP',p:10,h:50},sopa:{n:'Sopa de Milho',d:'Recupera 150 HP',p:38,h:150},nectar:{n:'Néctar Azul',d:'Recupera 28 MP',p:22,m:28},antidoto:{n:'Chá de Hortelã',d:'Cura veneno e lentidão',p:12,cura:1},fumaca:{n:'Bomba de Penas',d:'Fuga garantida (menos de chefes)',p:25,foge:1}};
const SP={
 rajada:{n:'Rajada de Penas',c:10,pw:1.25,el:'vento',d:'Dano mágico de vento (mais fraco, custa 10 MP)',o:'Dona Marreca ensina de graça'},
 cura:{n:'Cura da Lagoa',c:22,heal:.22,d:'Recupera 22% do HP',o:'Dona Marreca, por moedas'},
 bolha:{n:'Bolha Protetora',c:18,buff:'bolha',turns:2,d:'+35% de defesa por 2 turnos',o:'Dona Marreca, após a Lagoa'},
 trovoada:{n:'Quack Trovoada',c:22,pw:1.8,el:'raio',d:'Dano elétrico forte',o:'Relíquia da Coruja'},
 redemoinho:{n:'Redemoinho',c:24,pw:1.05,all:1,el:'vento',d:'Atinge todos os inimigos',o:'Chefe do Bosque'},
 gelo:{n:'Sopro Congelante',c:22,pw:1.3,el:'gelo',fx:'lento',d:'Dano de gelo, 55% de lentidão',o:'Chefe do Pântano'},
 escudo:{n:'Escudo Dourado',c:24,buff:'escudo',turns:2,d:'Dano recebido cai 35% por 2 turnos',o:'Chefe dos Penhascos'},
 mare:{n:'Canto da Maré',c:10,mana:.16,cd:7,d:'Recupera 16% do MP (custa 10 MP; recarga longa)',o:'Enigma do Porto'},
 milho:{n:'Chuva de Milho',c:30,pw:1.5,all:1,d:'Grande dano em área',o:'Tesouro do Cartógrafo'},
 supremo:{n:'Quack Supremo',c:48,pw:3.2,d:'Dano mágico devastador',o:'As três páginas da Marreca'}};
// golpes: p=força, fx=efeito, h=cura própria, up=aumenta ataque, charge=prepara golpe
const M=(n,p=1,o={})=>({n,p,...o});
const REG=[
 {id:'vila',n:'Vila Bico Dourado',ic:'🏡',cor:'#f6c65b',x:'Cheiro de pão e fofoca no ar.'},
 {id:'lagoa',n:'Lagoa do Começo',ic:'🪷',cor:'#5cc3d8',x:'Água calma. Calma demais num canto.',t:0,boss:'bagre'},
 {id:'bosque',n:'Bosque das Migalhas',ic:'🌲',cor:'#5fae6b',x:'Alguém deixou uma trilha de migalhas.',t:1,boss:'raposa',req:'bagre'},
 {id:'pantano',n:'Pântano das Garças',ic:'🌫️',cor:'#6d7f68',x:'A névoa sussurra de volta.',t:2,boss:'garca',req:'raposa'},
 {id:'penhasco',n:'Penhascos do Ninho',ic:'⛰️',cor:'#b0907a',x:'Vento forte e ninhos enormes.',t:3,boss:'aguia',req:'garca'},
 {id:'porto',n:'Porto Afundado',ic:'⚓',cor:'#4777b8',x:'Um mercado inteiro debaixo d’água.',t:4,boss:'polvo',req:'aguia'},
 {id:'ruinas',n:'Ruínas do Primeiro Quack',ic:'🏛️',cor:'#8a6fc0',x:'Aqui o silêncio tem peso.',t:5,boss:'eco',req:'polvo'},
 {id:'minas',n:'Mina de Sal Negro',ic:'⛏️',cor:'#777985',x:'O minério canta sob toneladas de pedra.',t:6,boss:'minasboss',req:'eco'},
 {id:'biblioteca',n:'Biblioteca Afogada',ic:'📚',cor:'#438fa8',x:'Livros antigos flutuam em águas profundas.',t:7,boss:'biblioboss',req:'minasboss'},
 {id:'deserto',n:'Deserto das Ossadas',ic:'🏜️',cor:'#c69b62',x:'O vento carrega nomes que ninguém lembra.',t:8,boss:'desertboss',req:'biblioboss'},
 {id:'forja',n:'Forja Celeste',ic:'🔥',cor:'#d66a42',x:'O metal ainda pulsa como um coração.',t:9,boss:'forjaboss',req:'desertboss'},
 {id:'torre',n:'Torre do Sino Partido',ic:'🗼',cor:'#7566a8',x:'Cada badalada rouba um pedaço da coragem.',t:10,boss:'torreboss',req:'forjaboss'},
 {id:'abismo',n:'Abismo do Primeiro Som',ic:'🕳️',cor:'#34364f',x:'A origem do silêncio espera abaixo de tudo.',t:11,boss:'abismoboss',req:'torreboss'},
 {id:'jardimcinza',n:'Jardim das Cinzas',ic:'🥀',cor:'#77716f',x:'Flores crescem onde o mundo foi queimado.',t:12,boss:'cinzaboss',req:'silencio',dlc:1},
 {id:'vidro',n:'Pântano de Vidro',ic:'🪷',cor:'#5c9eaa',x:'Cada passo quebra uma memória congelada.',t:13,boss:'vidroboss',req:'cinzaboss',dlc:1},
 {id:'cidadela',n:'Cidadela Ferrugem',ic:'🏰',cor:'#a45f43',x:'Máquinas antigas ainda obedecem a um rei morto.',t:14,boss:'ferrugemboss',req:'vidroboss',dlc:1},
 {id:'cinzasmar',n:'Mar de Cinzas',ic:'🌊',cor:'#686d83',x:'Ondas de fuligem escondem navios sem tripulação.',t:15,boss:'marboss',req:'ferrugemboss',dlc:1},
 {id:'cripta',n:'Cripta dos Reis',ic:'⚰️',cor:'#837a9b',x:'Os antigos reis ainda cobram seus tributos.',t:16,boss:'criptaboss',req:'marboss',dlc:1},
 {id:'invertida',n:'Floresta Invertida',ic:'🌳',cor:'#537a61',x:'As raízes apontam para um céu subterrâneo.',t:17,boss:'florestaboss',req:'criptaboss',dlc:1},
 {id:'observatorio',n:'Observatório Partido',ic:'🔭',cor:'#586caa',x:'Estrelas mortas giram em órbitas impossíveis.',t:18,boss:'observatorioboss',req:'florestaboss',dlc:1},
 {id:'fenda',n:'Fenda Rubra',ic:'🩸',cor:'#a33f50',x:'O próprio espaço sangra por suas rachaduras.',t:19,boss:'fendaboss',req:'observatorioboss',dlc:1},
 {id:'trono',n:'Trono de Sal',ic:'👑',cor:'#c1b9a2',x:'Um monarca sem rosto aguarda seu sucessor.',t:20,boss:'tronoboss',req:'fendaboss',dlc:1},
 {id:'nucleo',n:'Núcleo do Nada',ic:'🌑',cor:'#332b48',x:'Aqui termina até mesmo o conceito de fim.',t:21,boss:'nucleoboss',req:'tronoboss',dlc:1}];
const TIER=[{hp:30,a:12,d:3,s:7,xp:16,q:8},{hp:68,a:22,d:8,s:11,xp:38,q:18},{hp:115,a:32,d:13,s:14,xp:72,q:32},{hp:175,a:44,d:19,s:18,xp:120,q:55},{hp:245,a:57,d:25,s:21,xp:185,q:85},{hp:330,a:72,d:33,s:25,xp:290,q:130},{hp:470,a:88,d:43,s:29,xp:390,q:180},{hp:620,a:105,d:55,s:33,xp:520,q:245},{hp:820,a:122,d:68,s:37,xp:690,q:330},{hp:1050,a:142,d:82,s:41,xp:880,q:430},{hp:1320,a:162,d:98,s:45,xp:1100,q:560},{hp:1650,a:185,d:116,s:49,xp:1400,q:720},{hp:1950,a:205,d:130,s:53,xp:1650,q:850},{hp:2250,a:225,d:145,s:57,xp:1950,q:980},{hp:2600,a:248,d:160,s:61,xp:2300,q:1150},{hp:3000,a:270,d:178,s:65,xp:2700,q:1350},{hp:3450,a:295,d:195,s:69,xp:3150,q:1580},{hp:3950,a:320,d:215,s:73,xp:3650,q:1850},{hp:4550,a:350,d:238,s:77,xp:4200,q:2150},{hp:5250,a:380,d:260,s:81,xp:4850,q:2500},{hp:6100,a:415,d:285,s:85,xp:5600,q:2900},{hp:7200,a:455,d:315,s:90,xp:6500,q:3400}];
const FOES={
 lagoa:[['Bagre do Lodo','🐟','raio',[M('Cabeçada'),M('Jato de lodo',.8,{fx:'lento'})]],['Caranguejo Ranzinza','🦀','gelo',[M('Beliscão'),M('Casca dura',0,{def:1})]],['Sapo Selvagem','🐸','vento',[M('Linguada'),M('Cuspe ácido',.7,{fx:'veneno'})]]],
 bosque:[['Raposa Caçadora','🦊','gelo',[M('Mordida'),M('Bote',1.4)]],['Corvo Ladino','🐦‍⬛','raio',[M('Bicada'),M('Grasnado',.6,{fx:'lento'})]],['Javali Selvagem','🐗','vento',[M('Investida',1.1),M('Fúria',0,{up:1})]]],
 pantano:[['Garça Caçadora','🦩','raio',[M('Estocada'),M('Feitiço de névoa',1.2,{mag:1,fx:'lento'})]],['Cobra d’Água','🐍','gelo',[M('Bote'),M('Veneno',.8,{fx:'veneno'})]],['Jacaré do Pântano','🐊','gelo',[M('Dentada',1.15),M('Giro',1.5)]]],
 penhasco:[['Falcão de Guerra','🦅','gelo',[M('Garras'),M('Grito de guerra',0,{up:1})]],['Águia Predadora','🦅','raio',[M('Rasante',1.2),M('Vendaval',1,{mag:1,fx:'lento'})]],['Morcego das Cavernas','🦇','vento',[M('Mordida'),M('Sugar',.9,{drena:1})]]],
 porto:[['Enguia Elétrica','⚡','gelo',[M('Chicote'),M('Descarga',1.35,{mag:1,fx:'lento'})]],['Polvo Guardião','🐙','raio',[M('Tentáculo'),M('Tinta',.8,{fx:'veneno'})]],['Tubarão Errante','🦈','raio',[M('Mordida',1.1),M('Frenesi',0,{up:1})]]],
 ruinas:[['Sentinela de Pedra','🗿','vento',[M('Soco'),M('Muralha',0,{def:1})]],['Sombra Faminta','👤','raio',[M('Toque frio'),M('Sugar som',1.1,{mag:1,drena:1})]],['Serpente Antiga','🐉','gelo',[M('Mordida',1.1),M('Peçonha antiga',1,{mag:1,fx:'veneno'})]]],
 minas:[['Mineiro Corrompido','⛏️','vento',[M('Picareta',1.1),M('Desabamento',1.5)]],['Golem de Ferro','🤖','raio',[M('Punho de minério'),M('Blindagem',0,{def:1})]],['Víbora de Cristal','🐍','gelo',[M('Mordida vítrea'),M('Estilhaços',1.3,{mag:1})]]],
 biblioteca:[['Escriba Afogado','📚','raio',[M('Tinta negra'),M('Página cortante',1.3)]],['Guardião de Coral','🪸','vento',[M('Lança coralina'),M('Muralha de coral',0,{def:1})]],['Sereia do Silêncio','🧜','gelo',[M('Canto profundo',1.2,{mag:1,fx:'lento'}),M('Maré sugadora',1.1,{drena:1})]]],
 deserto:[['Escorpião de Osso','🦂','gelo',[M('Ferrão',1.2,{fx:'veneno'}),M('Cauda sísmica',1.5)]],['Abutre Carmesim','🦅','raio',[M('Rasante'),M('Carniça',0,{h:.1})]],['Cavaleiro Fóssil','💀','vento',[M('Corte seco',1.2),M('Postura antiga',0,{def:1})]]],
 forja:[['Autômato Incandescente','🔥','gelo',[M('Martelo rubro',1.4),M('Explosão de brasa',1.5,{mag:1})]],['Salamandra de Aço','🦎','vento',[M('Mordida metálica'),M('Sopro ígneo',1.4,{mag:1,fx:'veneno'})]],['Ferreiro Oco','⚒️','raio',[M('Marreta',1.5),M('Reforçar armadura',0,{def:1})]]],
 torre:[['Cavaleiro do Sino','🔔','vento',[M('Badalada',1.4,{mag:1}),M('Escudo sonoro',0,{def:1})]],['Monge da Lâmina Negra','🥷','raio',[M('Corte duplo',1.5),M('Passo sombrio',0,{up:1})]],['Corvo do Eclipse','🌑','gelo',[M('Mergulho',1.5),M('Asas da noite',1.2,{fx:'lento'})]]],
 abismo:[['Devorador de Ecos','👁️','vento',[M('Drenar voz',1.4,{drena:1}),M('Vazio',1.6,{mag:1})]],['Leviatã Abissal','🐉','raio',[M('Maré esmagadora',1.6),M('Redemoinho',1.4,{mag:1,fx:'lento'})]],['Arauto do Fim','☠️','gelo',[M('Lança do fim',1.6),M('Profecia',0,{up:1})]]]};

FOES.jardimcinza=[['Mariposa de Brasa','🦋','gelo',[M('Pó incandescente',1.5,{mag:1}),M('Asas de cinza',1.3,{fx:'lento'})]],['Cervo Carbonizado','🦌','raio',[M('Chifrada negra',1.6),M('Raízes queimadas',0,{def:1})]],['Flor Cadavérica','🥀','vento',[M('Esporos cinzentos',1.4,{fx:'veneno'}),M('Murchar',0,{h:.08})]]];
FOES.vidro=[['Sanguessuga Vítrea','🪱','raio',[M('Mordida cristalina',1.6),M('Estilhaço',1.4,{mag:1})]],['Garça de Cristal','🦢','vento',[M('Bico facetado',1.7),M('Refração',0,{def:1})]],['Lodo Espelhado','🪞','gelo',[M('Reflexo cortante',1.5),M('Poça tóxica',1.3,{fx:'veneno'})]]];
FOES.cidadela=[['Autômato de Sucata','🤖','raio',[M('Punho hidráulico',1.7),M('Reparar placas',0,{h:.08})]],['Cão de Engrenagens','🐕','gelo',[M('Mandíbula dentada',1.6),M('Carga mecânica',1.8)]],['Artilheiro Ferrugem','🎯','vento',[M('Disparo de rebites',1.7),M('Mira travada',0,{up:1})]]];
FOES.cinzasmar=[['Náufrago de Fuligem','🏴‍☠️','gelo',[M('Gancho enfumaçado',1.7),M('Névoa negra',1.3,{fx:'lento'})]],['Baleia de Cinzas','🐋','raio',[M('Abalo das ondas',1.8),M('Sopro de fuligem',1.5,{mag:1})]],['Medusa Carbonária','🪼','vento',[M('Tentáculos',1.5,{fx:'veneno'}),M('Maré escura',1.6,{mag:1})]]];
FOES.cripta=[['Coveiro Real','⚰️','raio',[M('Pá sepulcral',1.8),M('Erguer ossos',0,{up:1})]],['Sentinela Mumificado','🧟','gelo',[M('Faixa esmagadora',1.7),M('Enfaixar feridas',0,{h:.08})]],['Coruja Funerária','🦉','vento',[M('Grito fúnebre',1.6,{mag:1,fx:'lento'}),M('Garras',1.5)]]];
FOES.invertida=[['Aranha de Raiz','🕷️','gelo',[M('Fio estrangulador',1.8,{fx:'lento'}),M('Mordida',1.6)]],['Macaco do Avesso','🐒','raio',[M('Salto invertido',1.7),M('Confundir',1.3,{mag:1})]],['Ent de Cabeça Baixa','🌲','vento',[M('Tronco esmagador',1.9),M('Casca viva',0,{def:1})]]];
FOES.observatorio=[['Astrônomo Cego','🔭','gelo',[M('Órbita cortante',1.8,{mag:1}),M('Prever golpe',0,{def:1})]],['Cometa Faminto','☄️','raio',[M('Impacto celeste',1.9),M('Cauda ardente',1.5,{mag:1,fx:'veneno'})]],['Corvo Estelar','🌠','vento',[M('Bicada astral',1.7),M('Eclipse menor',1.5,{fx:'lento'})]]];
FOES.fenda=[['Parasita Rubro','🩸','gelo',[M('Drenar sangue',1.8,{drena:1}),M('Coagular',0,{h:.08})]],['Cavaleiro Rasgado','⚔️','raio',[M('Corte dimensional',1.9),M('Fenda aberta',1.5,{mag:1})]],['Olho da Fenda','👁️','vento',[M('Raio vermelho',1.8,{mag:1}),M('Olhar paralisante',1.2,{fx:'lento'})]]];
FOES.trono=[['Arauto Salino','🧂','raio',[M('Lança de sal',1.9),M('Tempestade branca',1.6,{mag:1})]],['Leão de Sal','🦁','gelo',[M('Mordida real',2),M('Rugido',0,{up:1})]],['Dama do Trono','👸','vento',[M('Véu cristalino',1.7,{mag:1,fx:'veneno'}),M('Coroa protetora',0,{def:1})]]];
FOES.nucleo=[['Fragmento do Nada','◼️','raio',[M('Apagamento',2,{mag:1}),M('Vácuo',1.7,{drena:1})]],['Quack Perdido','🦆','vento',[M('Bico primordial',2),M('Memória quebrada',1.6,{fx:'lento'})]],['Devorador de Mundos','🌑','gelo',[M('Engolir estrela',2.1,{mag:1}),M('Colapso',1.8)]]];

const CH=M('Respira fundo...',0,{charge:1});
const BOSS={
 bagre:{n:'Barão Bagre',ic:'🐡',t:0,hp:150,fraco:'vento',f:[[M('Bigodada'),M('Lama',.6,{fx:'lento'}),CH,M('Onda de Lodo',2.3)],[M('Bigodada',1.15),CH,M('Onda de Lodo',2.4),M('Banho de lama',0,{h:.12})]],rw:{}},
 raposa:{n:'Rainha Raposa',ic:'🦊',t:1,hp:330,fraco:'gelo',f:[[M('Garra'),M('Dança astuta',0,{up:1}),M('Garra'),CH,M('Bote Real',2.2)],[M('Garra dupla',1.3),CH,M('Bote Real',2.4),M('Poeira',.7,{fx:'lento'})]],rw:{sp:'redemoinho'}},
 garca:{n:'Feiticeira Garça',ic:'🦩',t:2,hp:560,fraco:'raio',f:[[M('Névoa venenosa',.8,{mag:1,fx:'veneno'}),M('Estocada'),M('Beber o brejo',0,{h:.1}),CH,M('Tempestade Cinzenta',2.2,{mag:1})],[M('Maldição',1.1,{mag:1,fx:'lento'}),CH,M('Tempestade Cinzenta',2.4,{mag:1}),M('Drenar',1,{drena:1})]],rw:{sp:'gelo',g:'a6'}},
 aguia:{n:'Águia Tirana',ic:'🦅',t:3,hp:850,fraco:'gelo',f:[[M('Rasante',1.15),M('Vendaval',.9,{fx:'lento'}),CH,M('Mergulho Mortal',2.5)],[M('Grito tirânico',0,{up:1}),M('Rasante',1.2),CH,M('Mergulho Mortal',2.6)]],rw:{sp:'escudo',g:'a7'}},
 polvo:{n:'Almirante Polvo',ic:'🐙',t:4,hp:1150,fraco:'raio',adds:1,f:[[M('Oito tapas',1.2),M('Tinta negra',.8,{fx:'veneno'}),CH,M('Canhão de Água',2.3,{mag:1})],[M('Abraço',1.1,{drena:1}),CH,M('Canhão de Água',2.6,{mag:1}),M('Maré brava',0,{up:1})]],rw:{g:'a5'}},
 eco:{n:'O Eco Vazio',ic:'🔔',t:5,hp:2100,fraco:'vento',f:[[M('Silêncio',.9,{mag:1,fx:'lento'}),M('Golpe oco'),CH,M('Badalada Muda',2.2,{mag:1})],[M('Reflexo',1.15),M('Engolir som',1,{drena:1}),M('Névoa oca',.8,{fx:'veneno'}),CH,M('Badalada Muda',2.4,{mag:1})],[M('Desespero',1.35),CH,M('Fim do Quack',2.8,{mag:1}),M('Eco do eco',0,{up:1})]],rw:{}},
 javalao:{n:'Javalão da Cerca',ic:'🐗',t:1,hp:230,fraco:'vento',f:[[M('Trombada'),CH,M('Atropelo',2.1)]],rw:{}},
 corvo:{n:'Corvo Surrupiador',ic:'🐦‍⬛',t:1,hp:190,fraco:'raio',f:[[M('Bicada'),M('Brilho nos olhos',.5,{fx:'lento'}),M('Bicada dupla',1.4)]],rw:{}},
 caranguejo:{n:'Rei Caranguejo Dourado',ic:'🦀',t:3,hp:700,fraco:'gelo',secret:1,f:[[M('Pinça real',1.2),M('Casca de ouro',0,{def:1}),CH,M('Guilhotina',2.4)]],rw:{g:'j4'}},
 anciao:{n:'Morcego Ancião',ic:'🦇',t:3,hp:620,fraco:'vento',f:[[M('Mordida',1.1),M('Sugar memórias',1,{drena:1}),CH,M('Ultrassom',2.2,{mag:1,fx:'lento'})]],rw:{g:'j3'}},
 fantasma:{n:'Tubarão Fantasma',ic:'🦈',t:5,hp:1500,fraco:'raio',secret:1,f:[[M('Mordida fria',1.2),M('Assombrar',1,{mag:1,fx:'veneno'}),CH,M('Maré Fantasma',2.5,{mag:1})]],rw:{moedas:500}},
 santoryu:{n:'Mestre do Santoryu',ic:'🗡️',t:11,hp:10200,a:215,d:145,fraco:'gelo',secret:1,adds:1,f:[[M('Corte da Raposa',1.5),M('Giro das Três Lâminas',1.3),CH,M('Santoryu: Oni Giri',2.7)],[M('Tatsu Maki',1.65,{mag:1}),M('Passo de Três Sombras',1.05,{fx:'lento'}),CH,M('Santoryu: Três Mil Mundos',3.0)],[M('Corte de Nove Sombras',1.8),M('Defesa das Três Bainhas',0,{def:1}),CH,M('Santoryu: Asura',3.3,{mag:1})]],rw:{}},
 guardiaoenma:{n:'Ronin do Primeiro Quack',ic:'👺',t:10,hp:7600,a:165,d:110,fraco:'raio',secret:1,f:[[M('Corte da Penumbra',1.15),M('Postura Inabalável',0,{up:1}),CH,M('Juízo da Lâmina',2.1,{mag:1})],[M('Corte das Três Marés',1.4),M('Passo Fantasma',.9,{fx:'lento'}),CH,M('Último Juramento',2.4,{mag:1})]],rw:{g:'w9',moedas:1200,xp:1800}},
 minasboss:{n:'Colosso da Mina',ic:'🗿',t:6,hp:3600,a:112,d:62,fraco:'raio',f:[[M('Marreta tectônica',1.5),M('Armadura de minério',0,{def:1}),CH,M('Queda de estalactites',2.3)],[M('Ruptura',1.7),CH,M('Avalanche de ferro',2.6,{mag:1})]],rw:{g:'w10',moedas:900,xp:900}},
 biblioboss:{n:'A Bibliotecária Afogada',ic:'🧜',t:7,hp:5200,a:128,d:76,fraco:'raio',f:[[M('Maré de tinta',1.5,{mag:1,fx:'lento'}),M('Página viva',1.4),M('Reescrever feridas',0,{h:.08}),CH,M('Dilúvio de letras',2.5,{mag:1})],[M('Canto abissal',1.7,{mag:1,drena:1}),CH,M('Biblioteca submersa',2.8,{mag:1})]],rw:{g:'a11',sp:'milho',moedas:1300,xp:1300}},
 desertboss:{n:'Rei das Ossadas',ic:'💀',t:8,hp:6900,a:145,d:88,fraco:'gelo',f:[[M('Tempestade de ossos',1.6),M('Exército fóssil',0,{up:1}),CH,M('Sepultura real',2.6)],[M('Lança ancestral',1.8),M('Recompor carcaça',0,{h:.1}),CH,M('Areia devoradora',2.9,{mag:1})]],rw:{g:'w11',g2:'a10',moedas:1800,xp:1700}},
 forjaboss:{n:'Mestre da Forja Oca',ic:'🔥',t:9,hp:8800,a:162,d:98,fraco:'vento',f:[[M('Bigorna viva',1.7),M('Aço líquido',1.3,{mag:1,fx:'veneno'}),CH,M('Erupção da forja',2.8,{mag:1})],[M('Martelo do mundo',2),M('Reforja',0,{h:.1}),CH,M('Chuva de metal',3,{mag:1})]],rw:{g:'a12',moedas:2400,xp:2100}},
 torreboss:{n:'Cavaleiro do Eclipse',ic:'🌑',t:10,hp:10800,a:180,d:112,fraco:'raio',f:[[M('Corte lunar',1.8),M('Sino quebrado',1.5,{mag:1,fx:'lento'}),CH,M('Eclipse total',3)],[M('Lâmina negra',2),M('Manto noturno',0,{def:1}),CH,M('Queda da lua',3.2,{mag:1})]],rw:{g:'w12',moedas:3200,xp:2800}},
 abismoboss:{n:'Leviatã do Primeiro Silêncio',ic:'🐉',t:11,hp:14500,a:205,d:128,fraco:'vento',f:[[M('Abismo devorador',1.8,{mag:1,drena:1}),M('Maré terminal',2),CH,M('Esmagamento do mundo',3.1)],[M('Rasgo do vazio',2.2),M('Coração abissal',0,{h:.08}),CH,M('Noite sem fim',3.4,{mag:1})]],rw:{g:'w14',moedas:6000,xp:5000}},
 silencio:{n:'O Primeiro Silêncio — Fim de Todas as Coisas',ic:'🌌',t:11,hp:15500,a:260,d:165,fraco:'raio',f:[[M('Apagar memória',1.8,{mag:1,fx:'veneno'}),M('Pulso do nada',2),CH,M('Queda do firmamento',3.2,{mag:1})],[M('Rasgar destino',2.2),M('Silenciar magia',1.7,{mag:1,drena:1}),M('Casca do vazio',0,{def:1}),CH,M('Extinção',3.5,{mag:1})],[M('Último eco',2.5),M('Devorar esperança',2,{drena:1}),CH,M('Fim absoluto',4,{mag:1}),M('Reconstituir o nada',0,{h:.06})]],rw:{moedas:12000,xp:10000}},

cinzaboss:{n:'Driade da Última Brasa',ic:'🌺',t:12,hp:18000,a:280,d:175,fraco:'gelo',f:[[M('Pétalas em chamas',1.8,{mag:1}),M('Espinhos cinzentos',1.7,{fx:'veneno'}),CH,M('Jardim incendiado',3.2,{mag:1})],[M('Raiz carbonizada',2),M('Renascimento de cinzas',0,{h:.1}),CH,M('Sol negro',3.5,{mag:1})]],rw:{moedas:9000,xp:7000}},
vidroboss:{n:'Oráculo do Espelho Partido',ic:'🪞',t:13,hp:20500,a:300,d:190,fraco:'vento',f:[[M('Reflexo fatal',1.9),M('Prisão facetada',1.5,{fx:'lento'}),CH,M('Mil estilhaços',3.3,{mag:1})],[M('Duplicar ferida',2),M('Corpo de vidro',0,{def:1}),CH,M('Maré de cacos',3.6)]],rw:{moedas:10000,xp:8000}},
ferrugemboss:{n:'Rei das Engrenagens',ic:'⚙️',t:14,hp:23500,a:325,d:205,fraco:'raio',f:[[M('Moinho de aço',2),M('Reforçar couraça',0,{def:1}),CH,M('Prensa colossal',3.4)],[M('Serra circular',2.2),M('Reparo automático',0,{h:.08}),CH,M('Colapso mecânico',3.8)]],rw:{moedas:11000,xp:9000}},
marboss:{n:'A Leviatã das Cinzas',ic:'🐳',t:15,hp:26500,a:350,d:220,fraco:'gelo',f:[[M('Onda de fuligem',2,{mag:1}),M('Cauda abissal',2),CH,M('Tsunami negro',3.5,{mag:1})],[M('Engolir navio',2.3,{drena:1}),M('Chuva de carvão',1.8,{mag:1}),CH,M('Mar sem retorno',4)]],rw:{moedas:12000,xp:10000}},
criptaboss:{n:'Imperador dos Sete Túmulos',ic:'👑',t:16,hp:30000,a:375,d:240,fraco:'vento',f:[[M('Decreto sepulcral',2),M('Legião de ossos',0,{up:1}),CH,M('Túmulo real',3.6)],[M('Lança dos reis',2.2),M('Roubar vida',1.8,{drena:1}),CH,M('Coroa dos mortos',4)]],rw:{moedas:13000,xp:11000}},
florestaboss:{n:'A Árvore ao Contrário',ic:'🌳',t:17,hp:33500,a:400,d:255,fraco:'raio',f:[[M('Raízes do céu',2.1,{mag:1}),M('Casca imortal',0,{def:1}),CH,M('Queda da floresta',3.7)],[M('Seiva corrosiva',2,{fx:'veneno'}),M('Broto regenerador',0,{h:.1}),CH,M('Eclipse das raízes',4.1,{mag:1})]],rw:{moedas:14000,xp:12000}},
observatorioboss:{n:'O Astrônomo do Fim',ic:'🌠',t:18,hp:37000,a:425,d:270,fraco:'gelo',f:[[M('Constelação cortante',2.2,{mag:1}),M('Prever destino',0,{def:1}),CH,M('Chuva de cometas',3.8)],[M('Supernova',2.4,{mag:1}),M('Dobrar órbita',1.8,{fx:'lento'}),CH,M('Noite das estrelas mortas',4.2,{mag:1})]],rw:{moedas:15000,xp:13000}},
fendaboss:{n:'A Ferida que Caminha',ic:'🩸',t:19,hp:41000,a:450,d:290,fraco:'vento',f:[[M('Corte dimensional',2.3),M('Sangrar realidade',1.8,{fx:'veneno'}),CH,M('Ruptura rubra',4)],[M('Devorar matéria',2.5,{drena:1}),M('Cicatrizar fenda',0,{h:.1}),CH,M('Apocalipse vermelho',4.4,{mag:1})]],rw:{moedas:16000,xp:14000}},
tronoboss:{n:'A Soberana do Trono de Sal',ic:'👸',t:20,hp:45500,a:480,d:310,fraco:'raio',f:[[M('Coroa de sal',2.4,{mag:1}),M('Muralha branca',0,{def:1}),CH,M('Maré de sal',4.1)],[M('Lança régia',2.6),M('Purificar feridas',0,{h:.12}),CH,M('Decreto da eternidade',4.5,{mag:1})]],rw:{moedas:18000,xp:15000}},
nucleoboss:{n:'QUACK ZERO — O Devorador do Primeiro Quack',ic:'🕳️',t:21,hp:42000,a:420,d:280,fraco:'raio',f:[[M('Apagar existência',2.4,{mag:1,fx:'veneno'}),M('Vácuo absoluto',2.2,{drena:1}),CH,M('Colapso de mundos',4.2,{mag:1})],[M('Roubar o primeiro som',2.6,{drena:1}),M('Reescrever destino',0,{h:.1}),M('Armadura do nada',0,{def:1}),CH,M('Fim de todos os Quacks',4.6,{mag:1})],[M('Zero absoluto',2.8,{mag:1}),M('Devorar memória',2.4,{drena:1}),CH,M('QUACK ZERO',5,{mag:1}),M('Renascimento do vazio',0,{h:.12})]],rw:{moedas:30000,xp:25000}}};
const LORE={
 intro:['A Rachadura','O Ovo de Ouro que seguia suas vidas rachou. Da luz saiu um caminho.'],
 bagre:['Os Ovos de Ouro','Cada Ovo é um pedaço de lembrança: o Sino guardava um pouco de você a cada vida.'],
 raposa:['Os Renascimentos','Você não renasce por acaso. O Sino puxa seu pato de volta até que ele volte para buscá-lo.'],
 garca:['Os Guardiões','Três guardiões vigiavam o Sino: a Garça, a Águia e um patinho muito teimoso.'],
 aguia:['Os Predadores','No lugar do Sino ficou um zumbido oco. Só os predadores o ouvem, e ele não os deixa dormir.'],
 polvo:['O Desaparecimento','O Sino não foi roubado. O patinho guardião o quebrou de propósito, para prender o Eco que morava dentro.'],
 eco:['O Primeiro Quack','O guardião teimoso era você. O Primeiro Quack nunca foi um poder: é a coragem de responder quando o silêncio chama.'],
 guardiaoenma:['A Lâmina que Escolhe','A Enma não se curva à força bruta. Ela responde a quem aceita carregar o peso de cada golpe.'],
 santoryu:['O Juramento das Três Lâminas','Wado, Sandai e Enma formam o verdadeiro trio. Só quem domina as três lâminas pode enfrentar o Mestre do Santoryu.']};
const Q={
 painel:{n:'Reconstruir o painel da cidade',by:'Capitão Ganso',d:'Reúna 3 pranchas nas margens da Lagoa e 4 pregos derrotando inimigos. O painel reabrirá os trabalhos da vila.',ok:r=>(r.f.pranchas||0)>=3&&(r.f.pregos||0)>=4,rw:{moedas:180,xp:90,it:{pao:2}}},
 perdido:{n:'O patinho sumido',by:'Capitão Ganso',d:'Pingo foi atrás de migalhas no Bosque. Explore até achar pistas.',req:'bagre',ok:r=>r.f.pingo,rw:{g:'j1',moedas:30,xp:90}},
 conchas:{n:'Conchas para a forja',by:'Pato Ferreiro',d:'Traga 3 conchas: procure nas pedras da Lagoa.',ok:r=>(r.f.concha||0)>=3,rw:{g:'w3',moedas:25,xp:60}},
 javali:{n:'O terror da cerca',by:'Capitão Ganso',d:'O Javalão ronda o Bosque. Enfrente-o.',req:'bagre',ok:r=>r.k.includes('javalao'),rw:{g:'a2',xp:150,moedas:120}},
 reliquia:{n:'A relíquia roubada',by:'Coruja Bibliotecária',d:'Um corvo levou meu diapasão para o Bosque.',req:'bagre',ok:r=>r.k.includes('corvo'),rw:{sp:'trovoada',moedas:50,xp:130}},
 balanca:{n:'A balança do Mercador',by:'Pato Mercador',d:'Perdi minha balança no Pântano. Está em algum lugar fundo.',req:'raposa',ok:r=>r.f.balanca,rw:{g:'j2',it:{sopa:3},moedas:160,xp:220}},
 caverna:{n:'O que há na caverna?',by:'Capitão Ganso',d:'Investigue a caverna escura dos Penhascos. Leve uma luz.',req:'garca',ok:r=>r.k.includes('anciao'),rw:{xp:400,moedas:300}},
 tesouro:{n:'O mapa rasgado',by:'Pato Cartógrafo',d:'Meu mapa marca um tesouro no Porto. Falta saber onde cavar.',req:'aguia',ok:r=>r.f.tesouro,rw:{sp:'milho',moedas:250,xp:450}},
 paginas:{n:'As três páginas',by:'Dona Marreca',d:'Meu livro perdeu páginas no Pântano, nos Penhascos e no Porto.',req:'raposa',ok:r=>['pg1','pg2','pg3'].every(x=>r.f[x]),rw:{sp:'supremo',moedas:220,xp:600}},
 bigorna:{n:'A bigorna afundada',by:'Pato Ferreiro',d:'Minha bigorna da sorte está no Porto, presa no gelo de lodo.',req:'aguia',ok:r=>r.f.bigorna,rw:{g:'w7',moedas:200,xp:400}},
 mapas:{n:'Cartas para além do Sino',by:'Pato Cartógrafo',d:'Derrote os guardiões da Mina e da Biblioteca para recuperar dois mapas antigos.',req:'eco',ok:r=>bos('minasboss')&&bos('biblioboss'),rw:{moedas:900,xp:700}},
 eclipse:{n:'A noite que não termina',by:'Coruja Bibliotecária',d:'Derrote o Rei das Ossadas e o Mestre da Forja para reunir os selos do Eclipse.',req:'biblioboss',ok:r=>bos('desertboss')&&bos('forjaboss'),rw:{g:'w13',moedas:1800,xp:1400}},
 santoryu:{n:'O juramento das três lâminas',by:'Pato Ferreiro',d:'Após conquistar a Enma, reúna Wado Ichimonji, Sandai Kitetsu e Enma. Aceite o juramento e conclua três provas e o duelo final no Abismo antes de enfrentar os chefes finais.',req:'guardiaoenma',ok:r=>r.k.includes('santoryu'),rw:{g:'w15',moedas:7200,xp:6000}},
 ultimo:{n:'O último juramento',by:'Capitão Ganso',d:'Derrote o Cavaleiro do Eclipse e o Leviatã do Primeiro Silêncio. Você pode enfrentar o fim com qualquer arma; Enma e Santoryu são opcionais.',ok:r=>bos('torreboss')&&bos('abismoboss'),rw:{moedas:6500,xp:5200}}};
const CAP=[['bagre','1. A água parada','Vença o Barão Bagre na Lagoa.'],['raposa','2. Migalhas e mentiras','Vença a Rainha Raposa no Bosque.'],['garca','3. A guardiã perdida','Vença a Feiticeira Garça no Pântano.'],['aguia','4. Acima das nuvens','Vença a Águia Tirana nos Penhascos.'],['polvo','5. O mercado submerso','Peça o mapa ao Cartógrafo e vença o Almirante Polvo.'],['eco','6. A resposta','Com os 5 fragmentos, enfrente o Eco Vazio nas Ruínas.'],['minasboss','7. O minério que canta','Atravesse a Mina de Sal Negro e derrote seu Colosso.'],['biblioboss','8. A biblioteca submersa','Recupere os arquivos antigos da Biblioteca Afogada.'],['desertboss','9. Os reis esquecidos','Vença o Rei das Ossadas no deserto.'],['forjaboss','10. O coração da forja','Derrote o Mestre da Forja Oca.'],['torreboss','11. O eclipse','Suba a Torre do Sino Partido e vença o Cavaleiro do Eclipse.'],['abismoboss','12. A boca do abismo','Derrote o Leviatã do Primeiro Silêncio.'],['silencio','13. O último Quack','Enfrente o Primeiro Silêncio.']];
const FRAG=['bagre','raposa','garca','aguia','polvo'];
// Contratos repetíveis do Capitão Ganso: derrotar inimigos em cada região.
const CONTRATOS=[
 {id:'lagoa',n:'Patrulha da Lagoa',d:'Derrote 4 inimigos na Lagoa do Começo.',meta:4,moedas:45,xp:25},
 {id:'bosque',n:'Migalhas suspeitas',d:'Derrote 5 inimigos no Bosque das Migalhas.',meta:5,moedas:110,xp:60,req:'bagre'},
 {id:'pantano',n:'Limpeza do Pântano',d:'Derrote 5 inimigos no Pântano das Garças.',meta:5,moedas:190,xp:100,req:'raposa'},
 {id:'penhasco',n:'Vigília dos Penhascos',d:'Derrote 6 inimigos nos Penhascos do Ninho.',meta:6,moedas:310,xp:165,req:'garca'},
 {id:'porto',n:'Patrulha do Porto',d:'Derrote 6 inimigos no Porto Afundado.',meta:6,moedas:470,xp:240,req:'aguia'},
 {id:'ruinas',n:'Ecos nas Ruínas',d:'Derrote 7 inimigos nas Ruínas do Primeiro Quack.',meta:7,moedas:680,xp:350,req:'polvo'},
 {id:'jardimcinza',n:'Cinzas inquietas',d:'Derrote 7 criaturas no Jardim das Cinzas.',meta:7,moedas:2200,xp:1400,req:'silencio'},
 {id:'vidro',n:'Reflexos hostis',d:'Derrote 7 inimigos no Pântano de Vidro.',meta:7,moedas:2600,xp:1700,req:'cinzaboss'},
 {id:'cidadela',n:'Sucata em movimento',d:'Derrote 8 máquinas na Cidadela Ferrugem.',meta:8,moedas:3100,xp:2000,req:'vidroboss'},
 {id:'cinzasmar',n:'Maré de fuligem',d:'Derrote 8 criaturas no Mar de Cinzas.',meta:8,moedas:3600,xp:2300,req:'ferrugemboss'},
 {id:'cripta',n:'Silêncio nos túmulos',d:'Derrote 8 guardiões na Cripta dos Reis.',meta:8,moedas:4200,xp:2700,req:'marboss'},
 {id:'invertida',n:'Raízes invasoras',d:'Derrote 8 criaturas na Floresta Invertida.',meta:8,moedas:4800,xp:3100,req:'criptaboss'},
 {id:'observatorio',n:'Órbita perigosa',d:'Derrote 9 inimigos no Observatório Partido.',meta:9,moedas:5500,xp:3500,req:'florestaboss'},
 {id:'fenda',n:'Sangue da realidade',d:'Derrote 9 criaturas na Fenda Rubra.',meta:9,moedas:6300,xp:4000,req:'observatorioboss'},
 {id:'trono',n:'A guarda do monarca',d:'Derrote 9 guardiões no Trono de Sal.',meta:9,moedas:7200,xp:4600,req:'fendaboss'},
 {id:'nucleo',n:'Ecos do nada',d:'Derrote 10 criaturas no Núcleo do Nada.',meta:10,moedas:8500,xp:5400,req:'tronoboss'}
];
const EV=[['Um caracol apressado pede passagem. Você espera. Ele agradece com um Chá de Hortelã.',r=>addIt('antidoto',1)],['Você encontra um piquenique abandonado.',r=>addIt('pao',2)],['Uma fonte brilhante restaura suas forças.',r=>{const s=stats();r.hp=s.hp;r.mp=s.mp}],['Um sapo filósofo conta uma história. Você aprende algo.',r=>xp(25*(1+r.vi))],['Uma garrafa boiando guarda um Néctar Azul.',r=>addIt('nectar',1)],['Um peixe-bumerangue devolve moedas que nunca foram suas.',r=>{r.moedas+=15;diz('+15 moedas.')}]];

function novoRpg(){return{on:false,seen:false,lvl:1,xp:0,hp:60,mp:40,mpScaleV:3,moedas:0,contrato:{id:null,abates:0},vi:0,gear:['w1'],eq:{arma:'w1'},up:{},sup:{},it:{pao:3},sp:[],sel:[],ex:{},ac:[],done:[],k:[],f:{}}}
function validaRpg(v,rb){const o=novoRpg();if(v&&typeof v==='object'){const n=(x,d)=>Number.isFinite(x)&&x>=0?x:d,l=(a,t)=>Array.isArray(a)?[...new Set(a.filter(x=>t(x)))]:[],has=T=>x=>Object.hasOwn(T,x);
 o.on=v.on===true;o.seen=v.seen===true;o.lvl=Math.max(1,Math.min(40,Math.floor(n(v.lvl,1))));o.xp=n(v.xp,0);o.hp=n(v.hp,60);o.mp=n(v.mp,20);o.moedas=n(v.moedas,0);const cid=v.contrato&&v.contrato.id;o.contrato={id:CONTRATOS.some(c=>c.id===cid)?cid:null,abates:Math.floor(n(v.contrato&&v.contrato.abates,0))};
 o.gear=l(v.gear,has(G));if(!o.gear.includes('w1'))o.gear.push('w1');o.eq={};for(const s of['arma','armadura','acessorio']){const i=v.eq&&v.eq[s];if(o.gear.includes(i)&&G[i].t===s)o.eq[s]=i}
 // Migração única v3: eleva o MP base para 40 + 4,6 por nível,
 // preservando a proporção atual do recurso nos saves antigos.
 const bonusMp=Object.values(o.eq).reduce((a,i)=>a+(G[i].m||0),0);
 if(v.mpScaleV!==3){
  const oldMax=v.mpScaleV===2?Math.round(40+4.25*(o.lvl-1))+bonusMp:20+2*(o.lvl-1)+bonusMp;
  const newMax=Math.round(40+4.6*(o.lvl-1))+bonusMp;
  o.mp=Math.min(newMax,Math.round(o.mp*newMax/Math.max(1,oldMax)));
  o.mpScaleV=3;
 }else{o.mpScaleV=3}
 for(const i in v.up||{})if(Object.hasOwn(G,i))o.up[i]=Math.min(G[i].t==='arma'?10:3,Math.floor(n(v.up[i],0)));
 o.sup={};for(const i in v.sup||{})if(Object.hasOwn(SP,i))o.sup[i]=Math.min(10,Math.floor(n(v.sup[i],0)));
 o.it={};for(const i in CONS){const c=Math.floor(n(v.it&&v.it[i],0));if(c)o.it[i]=c}
 o.sp=l(v.sp,has(SP));o.sel=l(v.sel,x=>o.sp.includes(x)).slice(0,5);for(const i in v.ex||{})if(REG.some(r=>r.id===i))o.ex[i]=Math.floor(n(v.ex[i],0));
 o.ac=l(v.ac,has(Q));o.done=l(v.done,has(Q));o.k=l(v.k,has(BOSS));for(const i in v.f||{})if(/^\w{1,20}$/.test(i)&&i!=='__proto__')o.f[i]=n(+v.f[i],0)}
 if(o.k.includes('guardiaoenma')||o.gear.includes('w9')){o.f.enmaStage=6;o.f.enmaQuestV=2;}else if(o.f.enmaQuestV!==2){if(o.f.enmaStage===5)o.f.enmaStage=4;o.f.enmaQuestV=2;}if(o.f.santoryuV!==2){if(o.gear.includes('w15')||o.k.includes('santoryu')||o.done.includes('santoryu')){o.gear=o.gear.filter(i=>i!=='w15');if(o.eq.arma==='w15')delete o.eq.arma;o.k=o.k.filter(i=>i!=='santoryu');o.done=o.done.filter(i=>i!=='santoryu');if(!o.ac.includes('santoryu'))o.ac.push('santoryu');o.f.santoryuProva1=0;o.f.santoryuProva2=0;o.f.santoryuProva3=0;}o.f.santoryuV=2;}if(['raposa','garca','aguia','polvo','eco'].some(k=>o.k.includes(k))&&!o.done.includes('painel'))o.done.push('painel');if(rb>=5)o.on=true;return o}

/* ---- regras ---- */
let view={tab:'mapa',reg:null},luta=null,fala='',cena10=false,RPG_MS=650;
const rp=()=>S.rpg,bos=i=>rp().k.includes(i),acaso=a=>a[Math.floor(Math.random()*a.length)];

const DLC_MATS={jardimcinza:'cinzaeterna',vidro:'vidrolunar',cidadela:'acoabissal',cinzasmar:'perolacinza',cripta:'salprimordial',invertida:'seivaviva',observatorio:'poeiraestelar',fenda:'sanguecristal',trono:'salmonarca',nucleo:'essencianula'};
// Cada região fornece um material próprio. As regiões iniciais dão recursos simples;
// os últimos mapas e a DLC fornecem ligas e minerais cada vez mais raros.
const REG_MATS={lagoa:'conchabruta',bosque:'fibraresistente',pantano:'cobrebruto',penhasco:'ferroninho',porto:'pratasalina',ruinas:'cristalantigo',minas:'ferronegro',biblioteca:'pratamemoria',deserto:'ourofossil',forja:'acoceleste',torre:'obsidianasino',abismo:'ligaabissal'};
const MAT_NAMES={fragmentosMetal:'Fragmentos de Metal',conchabruta:'Concha Bruta',fibraresistente:'Fibra Resistente',cobrebruto:'Cobre Bruto',ferroninho:'Ferro de Ninho',pratasalina:'Prata Salina',cristalantigo:'Cristal Antigo',ferronegro:'Ferro Negro',pratamemoria:'Prata de Memória',ourofossil:'Ouro Fóssil',acoceleste:'Aço Celeste',obsidianasino:'Obsidiana do Sino',ligaabissal:'Liga Abissal',cinzaeterna:'Cinza Eterna',vidrolunar:'Vidro Lunar',acoabissal:'Aço Abissal',perolacinza:'Pérola de Cinzas',salprimordial:'Sal Primordial',seivaviva:'Seiva Viva',poeiraestelar:'Poeira Estelar',sanguecristal:'Sangue Cristalizado',salmonarca:'Sal do Monarca',essencianula:'Essência Nula'};
function addMat(id,n=1){const r=rp(),k='mat_'+id;r.f[k]=(r.f[k]||0)+n;}
function matCount(id){return rp().f['mat_'+id]||0}
function hasMat(id,n){return matCount(id)>=n}
function spendMat(id,n){if(!hasMat(id,n))return false;const k='mat_'+id;rp().f[k]-=n;return true}
function matLabel(id,n){return (MAT_NAMES[id]||id)+' '+matCount(id)+'/'+n}
const ARMA_ETAPAS=[
 {nivel:4,boss:'minasboss',nome:'Colosso da Mina'},
 {nivel:5,boss:'biblioboss',nome:'Bibliotecária Afogada'},
 {nivel:6,boss:'desertboss',nome:'Rei das Ossadas'},
 {nivel:7,boss:'forjaboss',nome:'Mestre da Forja Oca'},
 {nivel:8,boss:'abismoboss',nome:'Leviatã do Primeiro Silêncio'},
 {nivel:9,boss:'observatorioboss',nome:'Astrônomo do Fim'},
 {nivel:10,boss:'tronoboss',nome:'Soberana do Trono de Sal'}
];
const MAGIA_ETAPAS=[
 {nivel:1,boss:'bagre',nome:'Barão Bagre'},
 {nivel:2,boss:'aguia',nome:'Águia Tirana'},
 {nivel:3,boss:'minasboss',nome:'Colosso da Mina'},
 {nivel:4,boss:'biblioboss',nome:'Bibliotecária Afogada'},
 {nivel:5,boss:'abismoboss',nome:'Leviatã do Primeiro Silêncio'},
 {nivel:6,boss:'cinzaboss',nome:'Dríade da Última Brasa'},
 {nivel:7,boss:'criptaboss',nome:'Imperador dos Sete Túmulos'},
 {nivel:8,boss:'florestaboss',nome:'Árvore ao Contrário'},
 {nivel:9,boss:'observatorioboss',nome:'Astrônomo do Fim'},
 {nivel:10,boss:'tronoboss',nome:'Soberana do Trono de Sal'}
];
function limiteArma(r=rp()) {let cap=3;for(const e of ARMA_ETAPAS)if(bos(e.boss))cap=e.nivel;return cap;}
function proximaEtapaArma(nivel){return ARMA_ETAPAS.find(e=>e.nivel===nivel)||null}
function limiteMagia(r=rp()) {let cap=0;for(const e of MAGIA_ETAPAS)if(bos(e.boss))cap=e.nivel;return cap;}
function proximaEtapaMagia(nivel){return MAGIA_ETAPAS.find(e=>e.nivel===nivel)||null}
function materialMelhoria(id,l){
 if(id==='w15')return ['cinzaeterna','vidrolunar','acoabissal','perolacinza','salprimordial','seivaviva','poeiraestelar','essencianula'][l-2]||'essencianula';
 // +3 conserva a tabela original por força da arma; do +4 em diante,
 // cada nova etapa usa o minério da região que a história acabou de abrir.
 const porNivel={4:'ferronegro',5:'pratamemoria',6:'ourofossil',7:'acoceleste',8:'ligaabissal',9:'poeiraestelar',10:'essencianula'};
 const g=G[id];
 if(g.t==='arma'&&l+1>=4)return porNivel[l+1]||'essencianula';
 const valor=Math.max(ATQ_BASE[id]??g.a??0,g.d||0);
 if(valor<=20)return 'conchabruta';
 if(valor<=35)return 'cobrebruto';
 if(valor<=55)return 'ferroninho';
 if(valor<=80)return 'pratasalina';
 if(valor<=105)return 'cristalantigo';
 if(valor<=125)return 'ourofossil';
 if(valor<=160)return 'acoceleste';
 return 'ligaabissal';
}
function arredondaATQ5(valor){return Math.ceil((valor-1e-9)/5)*5;}
function valorATQArma(base,nivel){
 const atual=arredondaATQ5(base*(1+.15*nivel));
 if(nivel<=0)return atual;
 const anterior=arredondaATQ5(base*(1+.15*(nivel-1)));
 return Math.max(atual,anterior+5);
}
const MAT_MAGIA={1:'conchabruta',2:'cobrebruto',3:'ferronegro',4:'pratamemoria',5:'ligaabissal',6:'cinzaeterna',7:'salprimordial',8:'seivaviva',9:'poeiraestelar',10:'essencianula'};
const CUSTO_MAGIA=[0,55,110,190,300,470,700,1000,1400,1900,2500];
function materialMagia(nivel){return MAT_MAGIA[nivel]||'essencianula'}
function custoMagia(nivel){return CUSTO_MAGIA[nivel]||2500}
function stats(){const r=rp(),l=r.lvl,s={hp:60+16*(l-1),mp:Math.round(40+4.6*(l-1)),a:Math.round(10+2.6*l),d:Math.round(4+1.6*l),s:8+l,c:5,q:0,v:0};
 for(const i of Object.values(r.eq)){const g=G[i],nivel=r.up[i]||0,m=1+.15*nivel;s.a+=g.t==='arma'?valorATQArma(g.a||0,nivel):Math.round((g.a||0)*m);s.d+=Math.round((g.d||0)*m);s.hp+=g.h||0;s.mp+=g.m||0;s.s+=g.s||0;s.c+=g.c||0;s.q+=g.q||0;s.v+=g.v||0}return s}
const prox=l=>Math.round(32*Math.pow(l,1.5));
function xp(n){const r=rp();r.xp+=Math.round(n);let up=0;while(r.lvl<40&&r.xp>=prox(r.lvl)){r.xp-=prox(r.lvl);r.lvl++;up=1}if(up){const s=stats();r.hp=Math.min(s.hp,r.hp+Math.ceil(s.hp*.25));r.mp=Math.min(s.mp,r.mp+Math.ceil(s.mp*.25));diz('Subiu para o nível '+r.lvl+'! Recuperou 25% do HP e do MP.')} }
function diz(t){fala+=(fala?' ':'')+t}
function addIt(i,n){rp().it[i]=Math.min(99,(rp().it[i]||0)+n)}
function dar(g){const r=rp();if(!r.gear.includes(g)){r.gear.push(g);diz('Equipamento novo: '+G[g].n+'!')}}
function aprende(i){const r=rp();if(!r.sp.includes(i)){r.sp.push(i);if(r.sel.length<5)r.sel.push(i);diz('Magia aprendida: '+SP[i].n+'!')}}
function premia(w){if(w.g)dar(w.g);if(w.g2)dar(w.g2);if(w.sp)aprende(w.sp);if(w.it)for(const i in w.it){addIt(i,w.it[i]);diz('+'+w.it[i]+' '+CONS[i].n+'.')}if(w.moedas){rp().moedas+=w.moedas;diz('+'+fmt(w.moedas)+' moedas.')}if(w.xp){diz('+'+w.xp+' XP.');xp(w.xp)}}
function paga(c){const r=rp();if(r.moedas<c){diz('Faltam moedas do RPG.');return false}r.moedas-=c;return true}
function aberta(g){if(g.id==='vila'||g.id==='lagoa')return true;if(g.id==='bosque'&&!rp().done.includes('painel'))return false;if(!bos(g.req))return false;if(g.id==='porto')return !!rp().f.mapa;if(g.id==='ruinas')return FRAG.every(bos);if(g.id==='abismo')return bos('torreboss')&&rp().gear.includes('w9')&&bos('guardiaoenma')&&rp().done.includes('eclipse');return true}
function cura(){const s=stats(),r=rp();r.hp=s.hp;r.mp=s.mp}

/* ---- combate ---- */
function inimigo(reg){const t=TIER[REG.find(r=>r.id===reg).t],f=acaso(FOES[reg]);return{reg,n:f[0],ic:f[1],fraco:f[2],mv:f[3],t,hp:Math.round(t.hp*1.4),max:Math.round(t.hp*1.4),a:Math.round(t.a*1.1),d:Math.round(t.d*1.23),s:t.s,xp:t.xp,moedas:t.q,st:{},i:0}}
function chefe(id){const b=BOSS[id],t=TIER[b.t];return{id,n:b.n,ic:b.ic,fraco:b.fraco,f:b.f,mv:b.f[0],fase:0,boss:1,t,hp:b.hp,max:b.hp,a:Math.round((b.a??Math.round(t.a*1.12))*1.08),d:Math.round((b.d??Math.round(t.d*1.1))*1.07),s:t.s+1,xp:t.xp*6,moedas:t.q*8,st:{},i:0}}
function lutar(es,fim){if(luta)return;const r=rp();if(r.hp<1)r.hp=1;luta={es,alvo:0,log:['A batalha começou!'],st:{},busy:false,menu:'',cd:0,fim,boss:es.some(e=>e.boss),over:false};fala='';
 const s=stats();if(Math.max(...es.map(e=>e.s))>s.s){anota('Eles são mais rápidos e atacam primeiro!');luta.busy=true;turnoInimigo(0,luta)}render()}
function anota(t){luta.log.push(t);if(luta.log.length>4)luta.log.shift()}
const dano=(a,d)=>Math.max(1,Math.round(a*a/(a+d)*(.9+Math.random()*.2)));
// Inimigos comuns causam 15% mais dano que na versão anterior; chefes não mudam.
// O multiplicador continua abaixo do dano original: .75 x 1.15 = .8625.
const multDanoInimigo=e=>e.boss ? 0.75 : 0.75*1.15;
function fere(e,v){e.hp=Math.max(0,e.hp-v);e.hit=1;e.num=v}
function agir(tipo,arg){const L=luta;if(!L||L.busy||L.over)return;const r=rp(),s=stats(),vivos=L.es.filter(e=>e.hp>0);let e=L.es[L.alvo];if(!e||e.hp<=0){e=vivos[0];L.alvo=L.es.indexOf(e)}
 const fraco=L.st.lento?.75:1;
 if(tipo==='atacar'){const cr=Math.random()*100<s.c,w=G[r.eq.arma]||{};let v=Math.round(dano(s.a,e.d*(e.st.def?1.8:1))*(cr?1.8:1)*fraco);if(w.fx==='enma'&&r.mp>=4){r.mp-=4;v=Math.round(v*1.25);anota('A Enma desperta: -4 MP e corte devastador!')}fere(e,v);anota((cr?'Crítico! ':'')+'Você bicou '+e.n+': '+v+' de dano.');if(w.fx==='lento'&&Math.random()<.2){e.st.lento=2;anota(e.n+' ficou lento.')}if(w.fx==='atordoa'&&Math.random()<.18&&!e.boss){e.st.atordoado=1;anota(e.n+' ficou atordoado.')}}
 else if(tipo==='defender'){L.st.defesa=1;r.mp=Math.min(s.mp,r.mp+2);anota('Você se protege e recupera 2 MP.')}
 else if(tipo==='magia'){const m=SP[arg];if(!m||!r.sp.includes(arg)||!r.sel.includes(arg)||r.mp<m.c||(m.cd&&L.cd>0))return;const nivelArcano=r.sup[arg]||0,bonusArcano=1+nivelArcano*.10;r.mp-=m.c;L.fx=m.el||(m.heal?'cura':'brilho');
  if(m.heal){if(L.healUsed){r.mp=Math.min(s.mp,r.mp+m.c);anota('A Cura da Lagoa só pode ser usada uma vez por batalha.');render();return}L.healUsed=1;const v=Math.round(s.hp*m.heal*bonusArcano);r.hp=Math.min(s.hp,r.hp+v);anota(m.n+(nivelArcano?' +'+nivelArcano:'')+': +'+v+' HP.')}
  else if(m.mana){const v=Math.round(s.mp*m.mana*bonusArcano);r.mp=Math.min(s.mp,r.mp+v);L.cd=m.cd+1;anota(m.n+(nivelArcano?' +'+nivelArcano:'')+': +'+v+' MP.')}
  else if(m.buff){const duracao=(m.turns||3)+Math.floor(nivelArcano/3);L.st[m.buff]=duracao;anota(m.n+(nivelArcano?' +'+nivelArcano:'')+' ativada por '+duracao+' turnos!')}
  else{for(const x of m.all?vivos:[e]){const weak=m.el&&x.fraco===m.el,v=Math.round(dano((s.a*.55+r.lvl*2+5)*m.pw*bonusArcano,x.d*.9)*(weak?1.25:1)*fraco*1.25);fere(x,v);if(m.fx==='lento'&&Math.random()<.55)x.st.lento=3;anota(m.n+(nivelArcano?' +'+nivelArcano:'')+' em '+x.n+': '+v+(weak?' (fraqueza!)':'')+'.')}}}
 else if(tipo==='item'){const c=CONS[arg];if(!c||!(r.it[arg]>0)||(c.foge&&L.boss))return;r.it[arg]--;if(!r.it[arg])delete r.it[arg];if(c.h)r.hp=Math.min(s.hp,r.hp+c.h);if(c.m)r.mp=Math.min(s.mp,r.mp+c.m);if(c.cura){delete L.st.veneno;delete L.st.lento}anota('Você usou '+c.n+'.');if(c.foge){encerra('fuga');return}}
 else if(tipo==='fugir'){if(L.boss){anota('Não dá para fugir de um chefe!');render();return}if(Math.random()<Math.max(.25,Math.min(.95,.65+(s.s-Math.max(...vivos.map(x=>x.s)))*.04-(L.st.lento?.2:0)))){encerra('fuga');return}anota('A fuga falhou!')}
 else return;
 // Consumíveis da mochila não gastam o turno do jogador: ele pode usar itens
 // sucessivamente e ainda atacar ou lançar uma magia antes da resposta inimiga.
 if(tipo==='item'){L.menu='';L.busy=false;salva();render();return}
 L.menu='';L.busy=true;
 for(const x of L.es)if(x.boss&&x.hp>0){const f=Math.min(x.f.length-1,Math.floor((1-x.hp/x.max)*x.f.length));if(f>x.fase){x.fase=f;x.mv=x.f[f];x.i=0;x.carga=0;anota(x.n+' mudou de postura! Fase '+(f+1)+'.')}}
 if(L.es.every(x=>x.hp<=0)){render();depois(()=>encerra('vitoria'),L);return}
 render();turnoInimigo(0,L)}
function depois(fn,L){setTimeout(()=>{if(luta===L)fn()},RPG_MS)}
function turnoInimigo(i,L){depois(()=>{const r=rp(),s=stats();L.es.forEach(x=>x.hit=0);L.fx='';L.hurt=0;
 while(i<L.es.length&&L.es[i].hp<=0)i++;
 if(i>=L.es.length){if(L.st.veneno&&!r.f.cheatInv){const v=Math.max(2,Math.round(s.hp*.06));r.hp=Math.max(0,r.hp-v);anota('Veneno: -'+v+' HP.')}
  for(const k of['veneno','lento','bolha','escudo'])if(L.st[k]&&--L.st[k]<=0)delete L.st[k];delete L.st.defesa;if(L.cd>0)L.cd--;L.vez=-1;
  if(r.hp<=0)return encerra('derrota');L.busy=false;salva();render();return}
 const e=L.es[i];L.vez=i;
 if(e.st.def)e.st.def--;
 if(e.st.atordoado){e.st.atordoado=0;anota(e.n+' está atordoado e perde a vez.')}
 else if(e.st.lento&&(e.st.lento--,Math.random()<(e.boss?.2:.4))){anota(e.n+' está lento e perde a vez.')}
 else{const m=e.boss?e.mv[e.i++%e.mv.length]:(Math.random()<.65?e.mv[0]:e.mv[1]);
  if(m.charge)anota('⚠ '+e.n+' respira fundo. Um golpe forte vem aí: defenda!');
  else if(m.up){e.a=Math.min(Math.round(e.t.a*1.5),Math.round(e.a*1.15));anota(e.n+' usa '+m.n+': ataque aumentou.')}
  else if(m.def){e.st.def=3;anota(e.n+' usa '+m.n+': defesa aumentou.')}
  else if(m.h){const v=Math.round(e.max*m.h);e.hp=Math.min(e.max,e.hp+v);anota(e.n+' usa '+m.n+': +'+v+' HP.')}
  else{let d=s.d*(L.st.bolha?1.35:1);if(m.mag)d*=.7;let v=dano(e.a*m.p*multDanoInimigo(e),d);if(L.st.defesa)v=Math.ceil(v*.35);if(L.st.escudo)v=Math.ceil(v*.65);if(!r.f.cheatInv)r.hp=Math.max(0,r.hp-v);else v=0;L.hurt=v;anota(e.n+' usa '+m.n+': -'+v+' HP.');
   if(m.drena)e.hp=Math.min(e.max,e.hp+Math.round(v*.8));
   if(m.fx&&!L.st.defesa&&Math.random()<(e.boss?.7:.45)){if(m.fx==='veneno'&&s.v)anota('Sua armadura ignora o veneno.');else{L.st[m.fx]=3;anota('Você ficou com '+m.fx+'!')}}}}
 render();if(r.hp<=0)return depois(()=>encerra('derrota'),L);turnoInimigo(i+1,L)},L)}
function avancaContrato(es){
 const c=rp().contrato,job=CONTRATOS.find(x=>x.id===c.id);if(!job||c.abates>=job.meta)return;
 const n=es.filter(e=>!e.boss&&e.reg===job.id).length;if(!n)return;
 c.abates=Math.min(job.meta,c.abates+n);diz('Contrato: '+c.abates+'/'+job.meta+' inimigos derrotados.');
 if(c.abates>=job.meta)diz('Contrato concluído! Volte ao Capitão Ganso para receber '+fmt(job.moedas)+' moedas e '+job.xp+' XP.');
}
function encerra(res){const L=luta;if(!L||L.over)return;L.over=true;luta=null;const r=rp();fala='';
 if(res==='vitoria'){const s=stats();let moedas=0,x=0;L.es.forEach(e=>{x+=e.xp;moedas+=e.moedas||0});const boss=L.es.find(e=>e.id);if(boss&&r.k.includes(boss.id)){x=Math.round(x*.25);moedas=Math.round(moedas*.25)}moedas=Math.round(moedas*(1+s.q/100));r.moedas+=moedas;avancaContrato(L.es);if(r.ac.includes('painel')){const pregos=L.es.filter(e=>!e.boss&&e.reg==='lagoa').length;r.f.pregos=Math.min(4,(r.f.pregos||0)+pregos);if(pregos)diz('Pregos recuperados: '+r.f.pregos+'/4.')}diz('Vitória! +'+x+' XP e +'+fmt(moedas)+' moedas do RPG.');
  if(Math.random()<.38){addMat('fragmentosMetal',1);diz('Recurso obtido: Fragmentos de Metal.')}
  const inimigoReg=L.es.find(e=>e.reg)||(()=>{const b=L.es.find(e=>e.boss),g=b&&REG.find(x=>x.boss===b.id);return g?{reg:g.id}:null})();
  if(inimigoReg){const bossDrop=L.es.some(e=>e.boss),baseMat=REG_MATS[inimigoReg.reg],dlcMat=DLC_MATS[inimigoReg.reg];
   if(baseMat&&(bossDrop||Math.random()<.52)){const qtd=bossDrop?2:1;addMat(baseMat,qtd);diz((bossDrop?'Material de chefe: ':'Material encontrado: ')+MAT_NAMES[baseMat]+' x'+qtd+'.')}
   if(dlcMat&&(bossDrop||Math.random()<.48)){const qtd=bossDrop?2:1;addMat(dlcMat,qtd);diz('Minério raro obtido: '+MAT_NAMES[dlcMat]+' x'+qtd+'!')}
  }
  if(boss&&!r.k.includes(boss.id)){r.k.push(boss.id);premia(BOSS[boss.id].rw);if(boss.id==='guardiaoenma'){r.f.enmaStage=6;r.f.enmaQuestV=2;diz('A figura se ajoelha. A Enma aceitou seu espírito e agora é sua!')}if(FRAG.includes(boss.id))diz('Você recuperou um fragmento do Sino ('+FRAG.filter(bos).length+'/5).');if(LORE[boss.id])diz('Revelação no Diário: '+LORE[boss.id][0]+'.')}
  else if(Math.random()<.3){const i=acaso(['pao','pao','nectar','antidoto','sopa']);addIt(i,1);diz('Achou: '+CONS[i].n+'.')}
  xp(x);if(L.fim)L.fim();if(boss&&boss.id==='eco')diz('O Sino toca outra vez. O Primeiro Silêncio caiu. A campanha terminou — mas uma expansão inteira despertou além da fenda!')}
 else if(res==='derrota'){const s=stats();r.hp=Math.ceil(s.hp/2);r.mp=Math.ceil(s.mp/2);view.reg='vila';diz('Você desmaiou e acordou na vila. Nada foi perdido. Equipe-se, descanse e tente de novo.')}
 else diz('Você escapou.');
 salva();render()}

/* ---- exploração ---- */
function explorar(id){const r=rp();if(r.hp<=0)return;r.ex[id]=(r.ex[id]||0)+1;r.vi++;const n=r.ex[id],x=Math.random();
 if(id==='bosque'&&r.ac.includes('perdido')&&!r.f.pingo&&n>=3){r.f.pingo=1;diz('Você achou Pingo dormindo num cogumelo! Avise o Capitão.');return}
 if(n===1||x<.68){const k=n<3?1:1+Math.floor(Math.random()*(id==='lagoa'?2:3));lutar(Array.from({length:k},()=>inimigo(id)));return}
 if(x<.8){const moedas=TIER[REG.find(g=>g.id===id).t].q*2;rp().moedas+=moedas;diz('Um saco esquecido: +'+fmt(moedas)+' moedas.')}
 else{const e=acaso(EV);diz(e[0]);e[1](r)}}
// pontos de interesse: v=quando aparece, l=nome, s=descrição, go=ação
const once=(f,l,s,v,fn)=>({v:r=>!r.f[f]&&v(r),l,s,go:r=>{if(fn(r)!==false)r.f[f]=1}});
const ex=(r,i,n)=>(r.ex[i]||0)>=n;
function enigma(txt,ops){view.enigma={txt,ops};}
function inimigoProvaSantoryu(nome,hp,ataque,defesa,ic){
 const fases=[
  [M('Corte de reconhecimento',1.25),M('Postura fechada',0,{def:1}),CH,M('Estocada tripla',2.1)],
  [M('Passo cortante',1.45),M('Giro das bainhas',1.25),CH,M('Corte decisivo',2.5)],
  [M('Ritmo implacável',1.6),M('Guarda perfeita',0,{def:1}),CH,M('Lâmina final',2.8,{mag:1})]
 ];
 return {reg:'abismo',n:nome,ic:ic||'🗡️',t:TIER[11],hp,max:hp,a:ataque,d:defesa,s:TIER[11].s+2,xp:2200,moedas:1100,st:{},i:0,boss:1,f:fases,mv:fases[0],fase:0};
}
const santoryuTemArmas=r=>r.gear.includes('w10')&&r.gear.includes('w11')&&r.gear.includes('w9');
const SPOTS={
 lagoa:[{v:r=>r.ac.includes('painel')&&(r.f.pranchas||0)<3,l:'🪵 Pranchas à deriva',s:'Recupere madeira aproveitável para reconstruir o painel da vila.',go:r=>{r.f.pranchas=(r.f.pranchas||0)+1;diz('Prancha recuperada ('+r.f.pranchas+'/3).')}}, {v:r=>(r.f.concha||0)<3,l:'Pedras molhadas',s:'Algo brilha entre elas',go:r=>{if(Math.random()<.6){r.f.concha=(r.f.concha||0)+1;diz('Uma concha! ('+r.f.concha+'/3)')}else lutar([inimigo('lagoa')])}},
  once('bau1','Baú encalhado','Está meio aberto',r=>ex(r,'lagoa',2),r=>premia({it:{pao:3,nectar:1},xp:20,moedas:12})),
  {v:r=>ex(r,'lagoa',5)&&!bos('caranguejo'),l:'Bolhas douradas no fundo',s:'Seria preciso uma bolha para descer',go:r=>{if(!r.sp.includes('bolha'))return diz('A água é funda demais. Talvez uma magia ajude.');lutar([chefe('caranguejo')])}}],
 bosque:[{v:r=>r.ac.includes('javali')&&!bos('javalao'),l:'Cerca arrebentada',s:'O Javalão passou aqui',go:()=>lutar([chefe('javalao')])},
  {v:r=>r.ac.includes('reliquia')&&!bos('corvo'),l:'Ninho brilhante',s:'Algo tilinta lá em cima',go:()=>lutar([chefe('corvo')])},
  once('cogu','Três cogumelos cantores','Em que ordem tocar?',r=>ex(r,'bosque',2),r=>{enigma('Uma placa diz: "O pequeno acorda primeiro, o grande por último."',[['Grande, médio, pequeno',0],['Pequeno, médio, grande',1],['Médio, grande, pequeno',0]].map(([n,ok])=>[n,()=>{if(ok){r.f.cogu=1;premia({it:{sopa:2},moedas:60,xp:80})}else{diz('Os cogumelos desafinam e chamam companhia!');lutar([inimigo('bosque'),inimigo('bosque')])}}]));return false}),
  once('oco','Tronco que ronca','Um vento forte abriria caminho',r=>ex(r,'bosque',6),r=>{if(!r.sp.includes('redemoinho')){diz('Há algo dentro, mas o tronco está entupido de folhas.');return false}premia({it:{sopa:3,nectar:3},moedas:130,xp:150})})],
 pantano:[once('lanterna','Vaga-lumes presos','Estão numa gaiola de raízes',r=>ex(r,'pantano',2),r=>{diz('Livres, eles entram no seu bolso. Agora você tem uma Lanterna de Vaga-lumes!')}),
  {v:r=>r.ac.includes('balanca')&&!r.f.balanca,l:'Poça borbulhante',s:'Algo metálico lá dentro',go:r=>{lutar([inimigo('pantano'),inimigo('pantano')],()=>{r.f.balanca=1;diz('Você pescou a balança!')})}},
  once('pg1','Página na névoa','Presa num galho',r=>r.ac.includes('paginas')&&ex(r,'pantano',3),r=>diz('Página 1: "O silêncio teme quem responde."'))],
 penhasco:[{v:r=>!bos('anciao'),l:'Caverna escura',s:'Não se vê um palmo',go:r=>{if(!r.f.lanterna)return diz('Escuro demais. No pântano há quem brilhe.');lutar([chefe('anciao')])}},
  once('pg2','Ninho abandonado','Um papel entre as penas',r=>r.ac.includes('paginas')&&ex(r,'penhasco',2),r=>diz('Página 2: "O guardião era pequeno e muito teimoso."')),
  once('ovo','Eco na pedra','Parece responder',r=>ex(r,'penhasco',4),r=>{enigma('A pedra pergunta: "O que nasce de novo, mas nunca esquece?"',[['O rio',0],['O Ovo de Ouro',1],['O corvo',0]].map(([n,ok])=>[n,()=>{if(ok){r.f.ovo=1;premia({it:{sopa:4},moedas:300,xp:250})}else diz('"Errado", repete a pedra, três vezes.')}]));return false})],
 porto:[once('maresia','Concha-sino','Toca uma charada',r=>true,r=>{enigma('"Tenho leito e não durmo, tenho boca e não grasno." O que sou?',[['Um rio',1],['Um sino',0],['Um polvo',0]].map(([n,ok])=>[n,()=>{if(ok){r.f.maresia=1;aprende('mare')}else{diz('A concha se irrita.');lutar([inimigo('porto'),inimigo('porto')])}}]));return false}),
  once('tesouro','Âncora marcada com X','O mapa rasgado aponta para cá',r=>r.ac.includes('tesouro')&&r.f.maresia,r=>{premia({moedas:600});diz('Você desenterrou o tesouro!')}),
  once('bigorna','Bloco de lodo','Gelo faria ele rachar',r=>r.ac.includes('bigorna'),r=>{if(!r.sp.includes('gelo')){diz('Mole demais para quebrar.');return false}diz('Congelado e rachado: a bigorna!')}),
  once('pg3','Cabine do capitão','Cheira a papel molhado',r=>r.ac.includes('paginas')&&ex(r,'porto',2),r=>diz('Página 3: "Responda três vezes: ontem, hoje e amanhã."')),
  {v:r=>ex(r,'porto',7)&&r.eq.acessorio==='j3'&&!bos('fantasma'),l:'Sombra sob o cais',s:'Sua pena da sorte treme',go:()=>lutar([chefe('fantasma')])}],
 ruinas:[once('lamina','Altar sem nome','Pede quem leu as três páginas',r=>ex(r,'ruinas',3),r=>{if(!r.done.includes('paginas')){diz('As inscrições não fazem sentido ainda.');return false}dar('w8')}),
  once('traje','Estátua do guardião','Ela espera uma resposta',r=>bos('eco')||ex(r,'ruinas',5),r=>{enigma('Quantas vezes se responde ao silêncio, e quando?',[['Uma vez, hoje',0],['Três: ontem, hoje e amanhã',1],['Nunca',0]].map(([n,ok])=>[n,()=>{if(ok){r.f.traje=1;dar('a8')}else diz('A estátua continua imóvel.')}]));return false}),
  {v:r=>r.f.enmaStage===1&&(r.f.enmaOre||0)<5&&ex(r,'ruinas',3),l:'⛏ Veio de Minério Celeste',s:'Cinco fragmentos são necessários. Dois Sentinelas protegem cada veio.',go:r=>{const guardas=Array.from({length:2},()=>{const e=inimigo('ruinas');e.n='Sentinela do Minério';e.ic='🪨';e.hp=Math.round(e.hp*1.1);e.max=e.hp;e.a=Math.round(e.a*1.05);e.d=Math.round(e.d*1.08);e.xp=Math.round(e.xp*1.3);e.moedas=Math.round((e.moedas||0)*1.25);return e});lutar(guardas,()=>{r.f.enmaOre=Math.min(5,(r.f.enmaOre||0)+1);diz('Você extraiu um Minério Celeste! ('+r.f.enmaOre+'/5).')})}},
  {v:r=>r.f.enmaStage===2&&(r.f.enmaRunes||0)<3&&ex(r,'ruinas',6),l:'🔮 Eco da Lâmina',s:'Um eco antigo guarda cada runa necessária para abrir o santuário.',go:r=>{const e=inimigo('ruinas');e.n='Eco da Lâmina';e.ic='👻';e.hp=Math.round(e.hp*1.65);e.max=e.hp;e.a=Math.round(e.a*1.2);e.d=Math.round(e.d*1.2);e.xp=Math.round(e.xp*1.8);e.moedas=Math.round((e.moedas||0)*1.6);lutar([e],()=>{r.f.enmaRunes=Math.min(3,(r.f.enmaRunes||0)+1);diz('Uma Runa do Juramento se desprende das pedras! ('+r.f.enmaRunes+'/3).')})}},
  {v:r=>r.f.enmaStage===3&&(r.f.enmaScabbard||0)<3&&ex(r,'ruinas',8),l:'🗡 Espectro da Bainha',s:'Um guardião espectral protege cada fragmento. Recupere três pedaços para concluir a relíquia.',go:r=>{const e=inimigo('ruinas');e.n='Espectro da Bainha';e.ic='🗡️';e.hp=Math.round(e.hp*2.1);e.max=e.hp;e.a=Math.round(e.a*1.25);e.d=Math.round(e.d*1.2);e.xp=Math.round(e.xp*2.2);e.moedas=Math.round((e.moedas||0)*2.5);lutar([e],()=>{r.f.enmaScabbard=Math.min(3,(r.f.enmaScabbard||0)+1);diz('Você recuperou um Fragmento da Bainha! ('+r.f.enmaScabbard+'/3).')})}},
  {v:r=>r.f.enmaStage===5&&!bos('guardiaoenma')&&r.f.enmaTempera&&bos('eco')&&r.gear.includes('w8')&&ex(r,'ruinas',24)&&ex(r,'forja',12)&&ex(r,'torre',10)&&ex(r,'deserto',8),l:'⚔ Santuário do Corte Imóvel',s:'Após a tempera, vença o Eco Vazio, conquiste a Lâmina do Primeiro Quack e complete 24 expedições nas Ruínas, 12 na Forja, 10 na Torre e 8 no Deserto.',go:()=>{diz('O selo se parte. O Ronin do Primeiro Quack desembainha a lâmina antiga. O teste começou!');lutar([chefe('guardiaoenma')])}}],
 minas:[once('minacrista','Cristal de ressonância','Um cristal preso na parede pulsa com energia.',r=>ex(r,'minas',2),r=>premia({moedas:420,xp:300,it:{nectar:2}}))],
 biblioteca:[once('biblioteca_chave','Arquivo das Marés','Uma chave repousa dentro de um livro selado.',r=>ex(r,'biblioteca',3),r=>{r.f.chaveMar=1;premia({moedas:650,xp:450})})],
 deserto:[once('deserto_tumba','Tumba dos Sete Reis','A tumba exige uma oferenda de moedas.',r=>ex(r,'deserto',3),r=>{if(!paga(500))return false;premia({g:'a10',moedas:300,xp:600})})],
 forja:[once('forja_brasa','Coração da Forja','Uma brasa eterna ainda está acesa.',r=>ex(r,'forja',3),r=>premia({moedas:900,xp:700,it:{sopa:2}})),
  {v:r=>r.f.enmaStage===4&&!r.f.enmaTempera&&ex(r,'forja',12),l:'🔥 Câmara da Tempera Ancestral',s:'A Enma precisa suportar o calor da Forja Celeste. Um Guardião da Tempera protege o cadinho.',go:r=>{diz('O cadinho desperta. A liga só aceitará a Enma se você vencer o Guardião da Tempera!');const guardiao=inimigoProvaSantoryu('Guardião da Tempera',6800,160,108,'🔥');guardiao.reg='forja';guardiao.t=TIER[9];lutar([guardiao],()=>{r.f.enmaTempera=1;r.f.enmaStage=5;diz('A lâmina foi temperada. O último selo do Santuário do Corte Imóvel está pronto para ser procurado.')})}}],
 torre:[once('torre_selo','Selo do Eclipse','Uma inscrição aponta para o último andar.',r=>ex(r,'torre',4),r=>{r.f.seloEclipse=1;premia({moedas:1200,xp:900})})],
 abismo:[once('abismo_eco','Eco primordial','Uma voz oferece poder em troca de uma lembrança.',r=>ex(r,'abismo',3),r=>premia({moedas:1800,xp:1200})),
  {v:r=>r.ac.includes('santoryu')&&santoryuTemArmas(r)&&!r.f.santoryuProva1&&ex(r,'abismo',10),l:'⚔ Prova do Corte',s:'Após dez expedições no Abismo, enfrente o Espadachim do Fio Cego e prove precisão e controle.',go:r=>{diz('A primeira lâmina exige precisão. O Espadachim do Fio Cego surge na beira do vazio.');lutar([inimigoProvaSantoryu('Espadachim do Fio Cego',4200,188,132,'🥷')],()=>{r.f.santoryuProva1=1;diz('Primeiro selo conquistado: o Corte.')})}},
  {v:r=>r.ac.includes('santoryu')&&santoryuTemArmas(r)&&r.f.santoryuProva1&&!r.f.santoryuProva2&&ex(r,'abismo',12),l:'🛡 Prova da Guarda',s:'Após doze expedições, resista ao Guardião das Bainhas e seu sentinela. Sobreviva ao contra-ataque.',go:r=>{diz('O Guardião das Bainhas protege a segunda marca, acompanhado por um sentinela abissal.');lutar([inimigoProvaSantoryu('Guardião das Bainhas',5400,198,142,'🛡️'),inimigo('abismo')],()=>{r.f.santoryuProva2=1;diz('Segundo selo conquistado: a Guarda.')})}},
  {v:r=>r.ac.includes('santoryu')&&santoryuTemArmas(r)&&r.f.santoryuProva2&&!r.f.santoryuProva3&&ex(r,'abismo',14),l:'🔥 Prova do Fôlego',s:'Após quatorze expedições, enfrente a Sombra das Três Bainhas. Prepare todos os recursos.',go:r=>{diz('A Sombra das Três Bainhas surge. A terceira marca exige resistência até o último golpe.');lutar([inimigoProvaSantoryu('Sombra das Três Bainhas',6800,208,150,'🌑')],()=>{r.f.santoryuProva3=1;diz('Terceiro selo conquistado: o Fôlego. O mestre agora aceitará o duelo final.')})}},
  {v:r=>r.ac.includes('santoryu')&&santoryuTemArmas(r)&&r.f.santoryuProva1&&r.f.santoryuProva2&&r.f.santoryuProva3&&!bos('santoryu')&&ex(r,'abismo',16),l:'👹 Mestre do Santoryu',s:'Após dezesseis expedições e três provas, o mestre aceita o duelo final. Ele luta ao lado de um sentinela abissal.',go:()=>{diz('As três lâminas ressoam. O Mestre do Santoryu revela sua verdadeira postura e bloqueia a passagem!');lutar([chefe('santoryu'),inimigo('abismo')])}},
  {v:r=>bos('abismoboss')&&r.done.includes('ultimo')&&!bos('silencio'),l:'🌌 O Primeiro Silêncio',s:'A última fenda se abriu. O inimigo além dela é mais forte que qualquer guardião anterior.',go:()=>{diz('A realidade se dobra. O Primeiro Silêncio desperta para apagar o último Quack. Você pode usar qualquer arma; Santoryu é uma opção, não uma exigência.');lutar([chefe('silencio')])}}]};


Object.assign(SPOTS,{
 jardimcinza:[once('dlc_q1','🌺 A flor que não queima','Uma flor negra guarda a primeira Cinza Eterna.',r=>ex(r,'jardimcinza',2),r=>{addMat('cinzaeterna',3);premia({moedas:1800,xp:1200});diz('A flor entrega três porções de Cinza Eterna.')})],
 vidro:[{v:r=>!r.f.dlc_q2&&ex(r,'vidro',3),l:'🪞 O lago dos reflexos',s:'O espelho pede um preço: vença seu reflexo.',go:r=>{const e=inimigo('vidro');e.n='Reflexo do Pato';e.hp=Math.round(e.hp*2.4);e.max=e.hp;e.a=Math.round(e.a*1.35);lutar([e],()=>{r.f.dlc_q2=1;addMat('vidrolunar',3);diz('O reflexo se parte e revela Vidro Lunar.')})}}],
 cidadela:[once('dlc_q3','⚙️ Oficina sem mestre','Reative a prensa e recupere Aço Abissal.',r=>ex(r,'cidadela',3),r=>{addMat('acoabissal',3);premia({moedas:2600,xp:1800})})],
 cinzasmar:[once('dlc_q4','🐚 O sino naufragado','Uma pérola escura pulsa no casco de um navio.',r=>ex(r,'cinzasmar',3),r=>{addMat('perolacinza',3);premia({moedas:3000,xp:2000})})],
 cripta:[once('dlc_q5','⚰️ Tributo aos reis','Resolva o enigma do túmulo e tome o Sal Primordial.',r=>ex(r,'cripta',3),r=>{enigma('A inscrição diz: “O que resta quando até a coroa vira pó?”',[['O orgulho',()=>diz('A cripta rejeita a resposta.')],['O sal da memória',()=>{r.f.dlc_q5=1;addMat('salprimordial',4);premia({moedas:3600,xp:2400});diz('O túmulo se abre.') }],['O ouro',()=>diz('A cripta rejeita a resposta.')]]);return false})],
 invertida:[once('dlc_q6','🌱 Coração das raízes','Uma árvore viva oferece sua seiva a quem vencer seu guardião.',r=>ex(r,'invertida',4),r=>{addMat('seivaviva',4);premia({moedas:4200,xp:2800})})],
 observatorio:[once('dlc_q7','🌠 Chuva de estrelas','Recolha poeira de uma estrela que caiu dentro da torre.',r=>ex(r,'observatorio',4),r=>{addMat('poeiraestelar',4);premia({moedas:5000,xp:3300})})],
 fenda:[once('dlc_q8','🩸 O coração da ferida','Extraia o cristal sem deixar a fenda consumir você.',r=>ex(r,'fenda',4),r=>{addMat('sanguecristal',5);premia({moedas:5800,xp:3800})})],
 trono:[once('dlc_q9','👑 A coroa partida','A rainha deixou um último tributo: Sal do Monarca.',r=>ex(r,'trono',4),r=>{addMat('salmonarca',5);premia({moedas:6800,xp:4500})})],
 nucleo:[{v:r=>!r.f.dlc_q10&&ex(r,'nucleo',4),l:'◼️ A última essência',s:'O núcleo guarda Essência Nula, mas cobra uma batalha.',go:r=>{const e=inimigo('nucleo');e.n='Guardião da Essência';e.hp=Math.round(e.hp*2.6);e.max=e.hp;e.a=Math.round(e.a*1.4);e.d=Math.round(e.d*1.3);lutar([e],()=>{r.f.dlc_q10=1;addMat('essencianula',6);premia({moedas:9000,xp:6000})})}}]
});

/* ---- interface ---- */
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
function bt(box,a,c,d,fn,o={}){const e=el('button','item'+(o.cls?' '+o.cls:'')),l=el('span');l.append(el('b','',a),el('small','',c));e.append(l,el('span','',d||''));if(o.off){e.disabled=true;e.dataset.off=1}if(o.moedas!==undefined){e.dataset.moedas=o.moedas;e.disabled=o.off||rp().moedas<o.moedas}
 e.onclick=()=>{if(e.disabled)return;if(!luta)fala='';fn();salva();render();draw()};box.append(e);return e}
const volta=(box,fn)=>bt(box,'‹ Voltar','','',fn);
function barra(nome,v,max,cor){const d=el('div','bar'),i=el('i');i.style.width=Math.max(0,Math.min(100,v/max*100))+'%';i.style.background=cor;d.append(i,el('span','',nome+' '+Math.round(v)+'/'+Math.round(max)));return d}
function valorEquipamento(g,id,k){
 const base=Number(g&&g[k]||0),nivel=id?(rp().up[id]||0):0;
 if(g&&g.t==='arma'&&k==='a')return valorATQArma(base,nivel);
 return Math.round(base*(1+.15*nivel));
}
function valorArmaEmCombate(g,id){
 // O bônus de +55% já foi incorporado ao ATQ-base de cada arma.
 return g&&g.t==='arma' ? valorEquipamento(g,id,'a') : 0;
}
const attrs=(g,id)=>[['a','ATQ'],['d','DEF'],['h','HP'],['m','MP'],['s','VEL'],['c','CRÍT']]
 .filter(([k])=>g[k]).map(([k,n])=>{
  const valor=valorEquipamento(g,id,k),nivel=id?(rp().up[id]||0):0;
  const base=n+' +'+valor+(nivel?' ('+g[k]+' base)':'');
  return base;
 }).join(' · ');
function compara(i){
 const g=G[i],r=rp(),atualId=r.eq[g.t],atual=G[atualId]||{};
 return[['a','ATQ'],['d','DEF'],['h','HP'],['m','MP'],['s','VEL'],['c','CRÍT']]
  .map(([k,n])=>{const x=valorEquipamento(g,i,k)-valorEquipamento(atual,atualId,k);return x?n+' '+(x>0?'+':'')+x:''})
  .filter(Boolean).join(' ');
}
function render(){const A=$('aventura');if(!A||A.hidden)return;const y=A.scrollTop;A.textContent='';const r=rp(),s=stats();r.hp=Math.min(r.hp,s.hp);r.mp=Math.min(r.mp,s.mp);
 const st=el('div','card');if(!luta)st.append(el('b','','Nível '+r.lvl+' · ATQ '+s.a+' · DEF '+s.d+' · VEL '+s.s+' · CRÍT '+s.c+'%'),barra('HP',r.hp,s.hp,'#e8606c'),barra('MP',r.mp,s.mp,'#5b8fe8'),barra('XP',r.xp,prox(r.lvl),'#e5ac22'),el('small','',['arma','armadura','acessorio'].map(t=>r.eq[t]?G[r.eq[t]].n:'sem '+(t==='acessorio'?'acessório':t)).join(' · ')));else st.append(el('b','','Seu pato · nível '+r.lvl),barra('HP',r.hp,s.hp,'#e8606c'),barra('MP',r.mp,s.mp,'#5b8fe8'));st.append(el('small','saldo-rpg','🪙 '+fmt(r.moedas)+' moedas do RPG'));A.append(st);
 if(luta){telaLuta(A);A.scrollTop=y;return}
 const abas=el('div','abas');for(const[k,n]of [['mapa','Mapa'],['mochila','Mochila'],['magias','Magias'],['missoes','Missões'],['diario','Diário'],...(bos('nucleoboss')?[['cheats','Cheats']]:[])]){const x=el('button','',n);x.setAttribute('aria-pressed',view.tab===k);x.onclick=()=>{view={tab:k,reg:view.reg};fala='';render()};abas.append(x)}A.append(abas);
 if(fala){const f=el('div','card narra',fala);f.setAttribute('role','status');A.append(f)}
 if(view.enigma){const e=view.enigma;A.append(el('p','card',e.txt));e.ops.forEach(([n,fn])=>bt(A,n,'','',()=>{view.enigma=null;fn()}));volta(A,()=>view.enigma=null)}
 else({mapa:telaMapa,mochila:telaMochila,magias:telaMagias,missoes:telaMissoes,diario:telaDiario,cheats:telaCheats})[view.tab](A);A.scrollTop=y}
function telaMapa(A){const r=rp();if(view.npc)return telaNpc(A);
 if(!view.reg){const m=el('div','mapa');for(const g of REG.filter(g=>!g.dlc||bos('silencio'))){const ok=aberta(g);const x=bt(m,ok?g.ic+' '+g.n:'🔒 ???',ok?g.x:g.id==='porto'&&bos('aguia')?'Falta um mapa. Quem faz mapas?':g.id==='ruinas'&&bos('polvo')?'Faltam fragmentos.':'O caminho está bloqueado.',g.boss&&bos(g.boss)?'✔':'',()=>view.reg=g.id,{off:!ok,cls:'reg'});x.style.setProperty('--c',g.cor)}A.append(m);return}
 const g=REG.find(x=>x.id===view.reg),cab=el('div','banner',g.ic+' '+g.n);cab.style.setProperty('--c',g.cor);cab.onclick=()=>{if(g.id!=='lagoa'||r.f.reflexo)return;cab.n=(cab.n||0)+1;if(cab.n>=5){r.f.reflexo=1;premia({moedas:40,it:{nectar:2}});diz('Seu reflexo piscou e deixou um presente.');salva();render()}};A.append(cab,el('p','',g.x));
 if(g.id==='vila'){if(r.done.includes('painel'))A.append(el('p','card','📌 O painel de avisos foi reconstruído! Novos trabalhos e rotas foram liberados.'));const custoDescanso=15+2*r.lvl;bt(A,'🛏️ Descansar no ninho','Recupera todo HP e MP. O custo aumenta com o nível.','🪙 '+fmt(custoDescanso)+' moedas',()=>{if(paga(custoDescanso)){cura();diz('Que soneca boa. Recursos restaurados.')}},{moedas:custoDescanso});for(const[id,n,d]of NPCS)bt(A,n,d,'›',()=>view.npc=id)}
 else{bt(A,'🧭 Explorar','Combates, achados e acontecimentos',(r.ex[g.id]||0)+'x',()=>explorar(g.id));
  for(const p of SPOTS[g.id]||[])if(p.v(r))bt(A,'❔ '+p.l,p.s,'›',()=>p.go(r));
  const n=r.ex[g.id]||0,b=BOSS[g.boss],bloqSantoryu=false;if((n>=4||bos(g.boss))&&!bloqSantoryu)bt(A,b.ic+' '+b.n,bos(g.boss)?'Revanche (recompensa menor)':'Chefe da região. Descanse antes!','⚔',()=>lutar([chefe(g.boss)].concat(b.adds?[inimigo(g.id)]:[])),{cls:'perigo'});else A.append(el('p','','Explore mais '+(4-n)+' vez(es) para achar o covil do chefe.'));
  if(g.id==='bosque'&&n>=3)bt(A,'🦔 Ouriço andarilho','"Pão por moedas, sem perguntas."','25 moedas',()=>{if(paga(25))addIt('pao',3)},{moedas:25});
  if(g.id==='pantano')bt(A,'🦉 Coruja em viagem','"A névoa guarda vaga-lumes presos."','›',()=>diz('"Quem brilha no brejo ilumina a montanha", diz a Coruja.'))}
 volta(A,()=>view.reg=null)}
const NPCS=[['mercador','🛒 Pato Mercador','Armas, armaduras e lanches'],['ferreiro','🔨 Pato Ferreiro','Melhora equipamentos'],['marreca','✨ Dona Marreca','Ensina magias'],['ganso','📜 Capitão Ganso','Quadro de missões'],['carto','🗺️ Pato Cartógrafo','Mapas e boatos'],['coruja','🦉 Coruja Bibliotecária','Histórias antigas']];
function telaNpc(A){const r=rp(),id=view.npc,n=NPCS.find(x=>x[0]===id);A.append(el('div','banner',n[1]));
 const falas={mercador:'"Tudo fresquinho! Menos o que é de ferro."',ferreiro: r.gear.includes('w9')?'"A Enma aceitou seu espírito. Agora, Wado, Sandai e Enma podem formar o verdadeiro Santoryu."':bos('torreboss')&&r.done.includes('conchas')&&r.done.includes('bigorna')?'"O Cavaleiro do Eclipse caiu. Agora posso revelar o segredo da Enma..."':bos('aguia')?'"Seu bico anda famoso lá no alto. Ainda há lâminas que esperam por você."':'"Bata no ferro, nunca no pé."',marreca:'"Magia é quack com educação."',ganso:bos('eco')?'"O Sino voltou! Vou fingir que não chorei."':'"Atenção, recruta! E cuidado com a poça."',carto:'"Eu desenho o que os outros têm medo de ver."',coruja:'"Silêncio na biblioteca. Bem, nem tanto."'};if(id!=='ferreiro')A.append(el('p','card',falas[id]));
 if(id==='mercador'){const libera={a3:'bagre',w4:'raposa',a4:'raposa',w5:'garca',w6:'aguia'};for(const i in G){const g=G[i];if(!g.p||(libera[i]&&!bos(libera[i])))continue;const t=r.gear.includes(i);bt(A,g.n,attrs(g,i)+' · '+g.r+' | '+(compara(i)||'sem mudança'),t?'Na mochila':fmt(g.p)+' moedas',()=>{if(!r.gear.includes(i)&&paga(g.p))dar(i)},{off:t,moedas:t?0:g.p})}
  for(const i in CONS){const c=CONS[i];bt(A,c.n+' ('+(r.it[i]||0)+')',c.d,fmt(c.p)+' moedas',()=>{if((r.it[i]||0)<99&&paga(c.p))addIt(i,1)},{moedas:c.p})}}
 if(id==='ferreiro'){
  A.append(el('p','card','Melhore suas armas e armaduras usando moedas e materiais. Os custos e recursos aumentam conforme o nível, e novas etapas são liberadas com o avanço da história.'));
  const inventarioMateriais=Object.keys(MAT_NAMES).filter(k=>matCount(k)>0).map(k=>MAT_NAMES[k]+' x'+matCount(k)).join(' · ');
  A.append(el('small','',inventarioMateriais?'Materiais na mochila: '+inventarioMateriais:'Você ainda não encontrou materiais de forja. Explore e vença inimigos para coletá-los.'));
  for(const i of r.gear){const g=G[i],l=r.up[i]||0;if(g.t==='acessorio')continue;const base=g.p||(80+((ATQ_BASE[i]??g.a)||0)*8+(g.d||0)*8),c=Math.round(base*.4*(l+1)),limite=g.t==='arma'?limiteArma(r):3,usaMaterial=l>=2,mat=usaMaterial?materialMelhoria(i,l):null,need=g.t==='arma'?(i==='w15'?Math.max(1,l-1):l<=2?Math.max(1,l):Math.max(2,Math.ceil(l/2))):Math.max(1,l),etapaBloqueio=g.t==='arma'&&l>=limite&&limite<10?proximaEtapaArma(l+1):null,travado=l>=limite,extra=travado?(etapaBloqueio?' · Libera após '+etapaBloqueio.nome:' · Máximo') :usaMaterial?' · '+MAT_NAMES[mat]+' '+matCount(mat)+'/'+need:' · Somente moedas';
   const chaveAtributo=g.t==='arma'?'a':'d',nomeAtributo=g.t==='arma'?'ATQ':'DEF';
   const atualAtributo=valorEquipamento(g,i,chaveAtributo),proximoAtributo=g.t==='arma'?valorATQArma(g[chaveAtributo]||0,l+1):Math.round((g[chaveAtributo]||0)*(1+.15*(l+1)));
   const detalhe=nomeAtributo+' atual: '+atualAtributo+' → '+(travado?atualAtributo:proximoAtributo)+' no próximo nível. Cada nível aumenta em 15% o atributo principal. '+(travado?(etapaBloqueio?'O próximo nível será liberado ao derrotar '+etapaBloqueio.nome+'.':'Limite máximo alcançado.'):(usaMaterial?'Requer dinheiro e '+MAT_NAMES[mat]+'.':'Este é um dos dois primeiros níveis e custa apenas dinheiro.'))+extra;
   bt(A,g.n+' +'+l+' · '+nomeAtributo+' '+atualAtributo,detalhe,l>=10?'Máximo':travado?'🔒 História':fmt(c)+' moedas',()=>{if(travado)return;if(usaMaterial&&!hasMat(mat,need)){diz('Materiais insuficientes: '+MAT_NAMES[mat]+' ('+need+' necessários).');return}if(paga(c)){if(usaMaterial)spendMat(mat,need);r.up[i]=l+1;diz(g.n+' melhorado para +'+(l+1)+'! '+nomeAtributo+' agora '+valorEquipamento(g,i,chaveAtributo)+'.')}},{off:travado,moedas:travado?0:c})}
  const questsFerreiro=['conchas','bigorna'],todasConcluidas=questsFerreiro.every(k=>r.done.includes(k)),enmaLiberada=todasConcluidas&&bos('torreboss');
  if(todasConcluidas&&!enmaLiberada)A.append(el('p','card','O ferreiro guardou uma lenda sobre uma espada proibida. Ele só revelará o segredo depois que você derrotar o Cavaleiro do Eclipse, no fim da Torre.'));
  if(enmaLiberada){const etapa=Math.floor(r.f.enmaStage||0),minerios=Math.floor(r.f.enmaOre||0);A.append(el('h3','','⚒ Segredo da Forja — Enma'));
   const runas=Math.floor(r.f.enmaRunes||0);
   if(etapa===0)bt(A,'📜 A lenda da lâmina','O ferreiro encontrou uma inscrição sobre uma espada que escolhe seu portador.','Ouvir história',()=>{r.f.enmaStage=1;diz('O ferreiro revela a lenda da Enma. Para reconstruir o selo, serão necessários 5 Minérios Celestes. Cada veio é protegido por dois Sentinelas. Depois, você terá de recuperar três Runas do Juramento e três Fragmentos da Bainha. A lâmina não será conquistada sem provar sua resistência.')});
   else if(etapa===1){A.append(el('p','card','Minérios Celestes: '+minerios+'/5. Cada veio é protegido por dois Sentinelas fortalecidos.'));if(minerios>=5)bt(A,'Entregar os 5 Minérios Celestes','O ferreiro vai preparar o selo, mas ele precisará de três runas antigas.','Forjar o selo',()=>{r.f.enmaStage=2;diz('O ferreiro funde os cinco minérios, mas a liga rejeita a forma. “Faltam três Runas do Juramento. Elas estão presas aos Ecos da Lâmina, nas profundezas das Ruínas. Encontre-os!”')})}
   else if(etapa===2){A.append(el('p','card','Runas do Juramento: '+runas+'/3. Explore as Ruínas (ao menos 6 vezes) e enfrente um Eco da Lâmina para recuperar cada runa.'));if(runas>=3)bt(A,'Entregar as três runas','O ferreiro poderá reconstruir a bainha ancestral.','Prosseguir',()=>{r.f.enmaStage=3;diz('As runas se encaixam no metal, mas o ferreiro percebe que falta a bainha original. Três Fragmentos da Bainha estão presos aos Espectros nas Ruínas. Encontre-os!')})}
   else if(etapa===3){const frag=Math.floor(r.f.enmaScabbard||0);A.append(el('p','card','Fragmentos da Bainha: '+frag+'/3. A partir da oitava expedição, enfrente um Espectro da Bainha por fragmento. Eles são mais resistentes e perigosos.'));if(frag>=3)bt(A,'Entregar os três fragmentos','A bainha ancestral será reconstruída.','Completar a relíquia',()=>{r.f.enmaStage=4;diz('A bainha ancestral está restaurada! Agora a lâmina precisa ser temperada na Forja Celeste. Explore a Forja doze vezes e derrote o Guardião da Tempera. Depois, volte às Ruínas: o Ronin só aceitará o duelo após o Eco Vazio, a Lâmina do Primeiro Quack e expedições suficientes em quatro regiões.')})}
   else if(etapa===4){const tempera=!!r.f.enmaTempera,exp=ex(r,'forja',12);A.append(el('p','card','Tempera ancestral: '+(tempera?'concluída':'pendente')+'. Explore a Forja Celeste 12 vezes ('+(r.ex.forja||0)+'/12) e derrote o Guardião da Tempera.'));}
   else if(etapa===5){const eco=bos('eco'),lamina=r.gear.includes('w8');A.append(el('p','card','Última etapa: o Ronin aguarda no Santuário do Corte Imóvel. Prepare-se para uma caçada longa por quatro regiões.'));A.append(el('small','', (eco?'✔ ':'○ ')+'Derrote o Eco Vazio.'));A.append(el('small','', (lamina?'✔ ':'○ ')+'Conquiste a Lâmina do Primeiro Quack.'));for(const [id,meta,nome] of [['ruinas',24,'Ruínas'],['forja',12,'Forja Celeste'],['torre',10,'Torre do Sino'],['deserto',8,'Deserto das Ossadas']])A.append(el('small','', (ex(r,id,meta)?'✔ ':'○ ')+meta+' expedições em '+nome+' ('+(r.ex[id]||0)+'/'+meta+').'));}
   else A.append(el('p','card','A lenda tornou-se sua. A Enma está na sua mochila: arma mítica com 235 ATQ e 18% de crítico. Cada ataque consome 4 MP para causar 25% mais dano; sem MP suficiente, o ataque funciona normalmente.'));
  }
 }
 if(id==='ferreiro'&&r.ac.includes('santoryu')){
  const checks=[['w10','Wado Ichimonji'],['w11','Sandai Kitetsu'],['w9','Enma']];
  const provas=[['santoryuProva1','Prova do Corte — 10 expedições no Abismo'],['santoryuProva2','Prova da Guarda — 12 expedições no Abismo'],['santoryuProva3','Prova do Fôlego — 14 expedições no Abismo']];
  A.append(el('h3','','⚔ Juramento das Três Lâminas'));
  A.append(el('p','card','A Santoryu terá 310 ATQ — exatamente 75 a mais que a Enma. Reúna Wado Ichimonji, Sandai Kitetsu e Enma, vença as três provas e complete 16 expedições no Abismo para enfrentar o Mestre. Após a campanha, a DLC permitirá aprimorá-la até +10 com minérios raros.'));
  for(const [id,nome] of checks)A.append(el('small','', (r.gear.includes(id)?'✔ ':'○ ')+nome));
  for(const [id,nome] of provas)A.append(el('small','', ((r.f[id]?'✔ ':'○ ')+nome)));
  A.append(el('small','',(ex(r,'abismo',16)?'✔ ':'○ ')+'Dezesseis expedições no Abismo ('+(r.ex.abismo||0)+'/16).'));
  if(bos('santoryu'))A.append(el('p','card','O Mestre foi derrotado! Volte ao Ferreiro e entregue a missão para receber a Santoryu.'));
 }
 if(id==='marreca'){
  for(const[i,c,req]of[['rajada',0],['cura',60],['bolha',140,'bagre']]){const t=r.sp.includes(i),lock=req&&!bos(req);bt(A,SP[i].n,SP[i].d+(lock?' (vença o Barão Bagre)':''),t?'Aprendida':c?fmt(c)+' moedas':'grátis',()=>{if(!r.sp.includes(i)&&(!c||paga(c)))aprende(i)},{off:t||lock,moedas:t?0:c})}
  A.append(el('h3','','✨ Santuário de Aprimoramento Arcano'));
  A.append(el('p','card','Aprimore cada magia aprendida individualmente. Cada nível aumenta em 10% sua potência de ataque, cura ou recuperação de MP; magias defensivas ganham +1 turno a cada três níveis. O poder máximo acompanha os chefes derrotados.'));
  A.append(el('small','', 'Limite arcano atual: +'+limiteMagia(r)+'/+10. Materiais exigidos são consumidos junto com as moedas.'));
  for(const i of r.sp){const m=SP[i],l=r.sup[i]||0,alvo=l+1,limite=limiteMagia(r),mat=alvo<=10?materialMagia(alvo):null,need=alvo>=9?2:1,custo=custoMagia(alvo),bloqueio=alvo>limite?proximaEtapaMagia(alvo):null,travado=alvo>limite||l>=10;
   const ganho=m.heal||m.mana?'cura/recuperação +'+Math.round(alvo*10)+'%':m.buff?'duração +'+Math.floor(alvo/3)+' turno(s)':'dano mágico +'+Math.round(alvo*10)+'%';
   const detalhe=travado?(bloqueio?'Disponível após derrotar '+bloqueio.nome+'.':'Esta magia alcançou o nível máximo.'):'Próximo nível: '+ganho+'. Custa moedas e '+MAT_NAMES[mat]+' x'+need+'.';
   bt(A,m.n+' +'+l,detalhe,l>=10?'Máximo':travado?'🔒 História':fmt(custo)+' moedas · '+MAT_NAMES[mat]+' '+matCount(mat)+'/'+need,()=>{if(travado)return;if(!hasMat(mat,need)){diz('Falta '+MAT_NAMES[mat]+': são necessárias '+need+' unidade(s).');return}if(paga(custo)){spendMat(mat,need);r.sup[i]=alvo;diz(m.n+' recebeu aprimoramento arcano +'+alvo+'!')}},{off:travado,moedas:travado?0:custo})
  }
 }
 if(id==='carto'){if(bos('aguia')&&!r.f.mapa)bt(A,'Mapa do Porto Afundado','"Um presente para quem venceu a Águia."','pegar',()=>{r.f.mapa=1;diz('Porto Afundado revelado!')});else A.append(el('p','',r.f.mapa?'O Porto já está no seu mapa.':'"Volte quando tiver visto o mundo do alto."'));bt(A,'Comprar um boato','Uma dica sobre segredos','20 moedas',()=>{if(paga(20))diz(acaso(['"Toque cinco vezes no nome da Lagoa."','"Bolhas douradas pedem uma Bolha Protetora."','"Com a Pena da Sorte, olhe sob o cais."','"Um redemoinho desentope qualquer tronco."']))},{moedas:20})}
 if(id==='ganso'){
  const c=r.contrato,job=CONTRATOS.find(x=>x.id===c.id);
  A.append(el('h3','','Contratos de caça (repetíveis)'));
  if(job){
   const pronto=c.abates>=job.meta;
   bt(A,'📜 '+job.n,job.d+' · Progresso: '+Math.min(c.abates,job.meta)+'/'+job.meta,pronto?'Resgatar '+fmt(job.moedas)+' moedas':'Em andamento',()=>{
    if(!pronto)return;r.moedas+=job.moedas;diz('Contrato entregue: +'+fmt(job.moedas)+' moedas e +'+job.xp+' XP.');xp(job.xp);r.contrato={id:null,abates:0};
   },{off:!pronto});
   bt(A,'Cancelar contrato','Abandonar este contrato sem receber a recompensa','Cancelar',()=>{r.contrato={id:null,abates:0};diz('Contrato abandonado.')});
  }else{
   A.append(el('p','card','Escolha um contrato. Derrote os inimigos indicados e volte aqui para receber moedas e XP.'));
   for(const c of CONTRATOS){if(c.req&&!bos(c.req))continue;bt(A,'📜 '+c.n,c.d,'+'+fmt(c.moedas)+' moedas',()=>{r.contrato={id:c.id,abates:0};diz('Contrato aceito: '+c.n+'.');},{})}
  }
 }
 if(id==='coruja')for(const i in LORE)if(i==='intro'||bos(i))A.append(el('p','card',LORE[i][0]+': '+LORE[i][1]));
 for(const i in Q){const q=Q[i];if(q.by!==n[1].slice(n[1].indexOf(' ')+1)||(q.req&&!bos(q.req)))continue;missao(A,i,true)}
 volta(A,()=>view.npc=null)}
function missao(A,i,npc){const r=rp(),q=Q[i],feito=r.done.includes(i),ac=r.ac.includes(i),pronto=ac&&!feito&&q.ok(r);bt(A,'📌 '+q.n,q.d+' ('+q.by+')'+(q.rw.moedas?' · Recompensa: '+fmt(q.rw.moedas)+' moedas':''),feito?'Concluída':pronto?(npc?'Entregar':'Pronta!'):ac?'Em curso':npc?'Aceitar':'',()=>{if(!npc)return;if(!ac)r.ac.push(i);else if(pronto){r.done.push(i);diz('Missão concluída!');premia(q.rw)}},{off:!npc||feito||(ac&&!pronto)})}
function telaMochila(A){const r=rp();for(const[t,n]of[['arma','Armas'],['armadura','Armaduras'],['acessorio','Acessórios']]){A.append(el('h3','',n));let falta=0;for(const i in G){const g=G[i];if(g.t!==t)continue;if(!r.gear.includes(i)){falta++;bt(A,'??? ('+g.r+')','Ainda não descoberto','',()=>{},{off:1});continue}const e=r.eq[t]===i;bt(A,g.n+(r.up[i]?' +'+r.up[i]:''),g.r+' · '+attrs(g,i)+'. '+g.x+(e?'':' | Troca: '+(compara(i)||'igual')),e?'Tirar':'Equipar',()=>{if(e)delete r.eq[t];else r.eq[t]=i},{cls:e?'on':''})}}
 A.append(el('h3','','Consumíveis'));let n=0;for(const i in r.it){n++;const c=CONS[i];bt(A,c.n+' x'+r.it[i],c.d,c.h||c.m?'Usar':'em batalha',()=>{const s=stats();if(!(r.it[i]>0))return;if((c.h&&r.hp>=s.hp)||(c.m&&r.mp>=s.mp))return diz('Já está cheio.');r.it[i]--;if(!r.it[i])delete r.it[i];r.hp=Math.min(s.hp,r.hp+(c.h||0));r.mp=Math.min(s.mp,r.mp+(c.m||0))},{off:!(c.h||c.m)})}if(!n)A.append(el('p','','Vazio. O Mercador vende lanches.'))}
function telaMagias(A){const r=rp();A.append(el('p','','Leve até 5 magias para a batalha ('+r.sel.length+'/5).'));for(const i in SP){const m=SP[i],t=r.sp.includes(i),e=r.sel.includes(i),lvl=r.sup[i]||0,bonus=m.buff?'duração +'+Math.floor(lvl/3)+' turno(s)':(m.heal?'cura':m.mana?'recuperação de MP':'dano mágico')+' +'+Math.round(lvl*10)+'%';bt(A,t?m.n+(lvl?' +'+lvl:''):'???',t?m.d+' · '+m.c+' MP · Aprimoramento arcano +'+lvl+' ('+bonus+')':'Como aprender: '+m.o,t?(e?'Preparada':'Preparar'):'',()=>{if(e)r.sel=r.sel.filter(x=>x!==i);else if(r.sel.length<5)r.sel.push(i);else diz('Você só pode preparar 5 magias. Retire uma antes.')},{off:!t,cls:e?'on':''})}}
function telaMissoes(A){A.append(el('h3','','Campanha'));for(const[b,n,d]of CAP){A.append(el('p','card',(bos(b)?'✔ ':'○ ')+n+': '+d));if(!bos(b))break}A.append(el('h3','','Missões secundárias'));let k=0;for(const i of rp().ac){missao(A,i,false);k++}if(!k)A.append(el('p','','Converse com os moradores da Vila.'))}
function telaDiario(A){const r=rp();A.append(el('p','','Fragmentos do Sino: '+FRAG.filter(bos).length+'/5 · Chefes: '+r.k.length+'/'+Object.keys(BOSS).length+' · Missões: '+r.done.length+'/'+Object.keys(Q).length+' · Segredos: '+(['bau1','cogu','oco','lanterna','ovo','maresia','lamina','traje','reflexo'].filter(x=>r.f[x]).length+(r.f.enmaStage===6?1:0))+'/10'));if(r.f.enmaStage>0){const etapa=Math.floor(r.f.enmaStage),etapas=['','Minere 5 Minérios Celestes nas Ruínas ('+(r.f.enmaOre||0)+'/5).','Recupere 3 Runas do Juramento enfrentando os Ecos da Lâmina ('+(r.f.enmaRunes||0)+'/3).','Recupere 3 Fragmentos da Bainha enfrentando os Espectros ('+(r.f.enmaScabbard||0)+'/3).','Explore a Forja Celeste 12 vezes e derrote o Guardião da Tempera.','Derrote o Eco Vazio, conquiste a Lâmina do Primeiro Quack e complete 24 Ruínas, 12 Forja, 10 Torre e 8 Deserto para desafiar o Ronin.','Enma conquistada! A Lâmina do Juramento está na sua mochila.'];A.append(el('p','card','Segredo da Forja — '+etapas[Math.min(6,etapa)]));}if(r.ac.includes('santoryu')||r.gear.includes('w15')){A.append(el('p','card','Juramento das Três Lâminas — Provas: '+[r.f.santoryuProva1,r.f.santoryuProva2,r.f.santoryuProva3].filter(Boolean).length+'/3 · Expedições no Abismo: '+(r.ex.abismo||0)+'/16 · Santoryu: '+(r.gear.includes('w15')?'conquistada':'a conquistar')+'.'));}const materiaisDiario=Object.keys(MAT_NAMES).filter(id=>matCount(id)>0).map(id=>MAT_NAMES[id]+': '+matCount(id)).join(' · ');if(materiaisDiario)A.append(el('p','card','Materiais de forja: '+materiaisDiario+'.'));if(bos('silencio')){A.append(el('p','card','Santoryu: +'+(r.up.w15||0)+'/10.'));}for(const i in LORE){const t=i==='intro'||bos(i);const c=el('div','card');c.append(el('b','',t?LORE[i][0]:'???'),el('small','',t?LORE[i][1]:'Uma lembrança ainda escondida.'));A.append(c)}}
function telaCheats(A){
 A.append(el('div','banner','🧪 Painel de Experimentos — desbloqueado após QUACK ZERO'));
 A.append(el('p','card','Você venceu a campanha e a expansão. Estes comandos são opcionais e não afetam o desafio já conquistado.'));
 const r=rp(),s=stats();
 bt(A,'💰 +10.000 moedas','Adiciona moedas exclusivas do RPG.','Ativar',()=>{r.moedas+=10000;diz('O painel concedeu 10.000 moedas.')});
 bt(A,'❤️ Restaurar HP e MP','Recupera todos os recursos.','Ativar',()=>{cura();diz('Recursos restaurados.')});
 bt(A,'⬆️ Nível 40','Define o nível máximo e restaura atributos.','Ativar',()=>{r.lvl=40;r.xp=0;cura();diz('Nível máximo alcançado.')});
 bt(A,'🎒 Todas as armas e armaduras','Adiciona todos os equipamentos ao inventário.','Ativar',()=>{Object.keys(G).forEach(k=>dar(k));diz('Inventário completo.')});
 bt(A,'✨ Todas as magias','Aprende e prepara todas as magias.','Ativar',()=>{Object.keys(SP).forEach(k=>aprende(k));r.sel=Object.keys(SP).slice(0,5);diz('Todas as magias aprendidas.')});
 bt(A,'🛡️ Invulnerabilidade (alternar)','Ativa ou desativa a proteção total.',''+(r.f.cheatInv?'Ligada':'Desligada'),()=>{r.f.cheatInv=r.f.cheatInv?0:1;diz('Invulnerabilidade '+(r.f.cheatInv?'ativada':'desativada')+'.')});
 volta(A,()=>view.tab='mapa');
}
function telaLuta(A){const L=luta,r=rp();const arena=el('div','arena'+(L.fx?' fx-'+L.fx:''));const fila=el('div','foes');L.es.forEach((e,i)=>{const x=el('button','foe'+(e.boss?' chefe':'')+(i===L.alvo?' alvo':'')+(e.hit?' hit':'')+(L.vez===i?' vez':'')+(e.hp<=0?' morto':''));x.disabled=e.hp<=0||L.busy;x.append(el('span','bicho',e.ic),el('b','',e.n),barra('HP',e.hp,e.max,'#e8606c'),el('small','',[e.hit?'-'+e.num:'',e.st.lento?'lento':'',e.st.def?'protegido':'',e.st.atordoado?'atordoado':'','fraco: '+e.fraco].filter(Boolean).join(' · ')));x.onclick=()=>{L.alvo=i;render()};fila.append(x)});
 const eu=el('div','eu'+(L.hurt?' hit':''));eu.innerHTML=mini;if(L.hurt)eu.append(el('span','',' -'+L.hurt));
 for(const[c,costas]of[['.mr',false],['.mc',true]])eu.querySelector(c).innerHTML=R.filter(x=>S.usa[x.s]===x.id&&(x.s==='costas')===costas).map(x=>x.g).join('');arena.append(fila,eu);A.append(arena,el('b','turno',L.busy?'Turno dos inimigos...':'Seu turno! Toque num inimigo para mirar.'));
 const efeitos=Object.keys(L.st);if(efeitos.length)A.append(el('small','','Efeitos em você: '+efeitos.join(', ')));
 const lg=el('div','card log');lg.setAttribute('aria-live','polite');L.log.forEach(t=>lg.append(el('small','',t)));A.append(lg);
 const ac=el('div','acoes');const add=(n,fn,off)=>{const x=el('button','',n);x.disabled=L.busy||!!off;x.onclick=fn;ac.append(x)};
 add('⚔ Atacar',()=>agir('atacar'));add('🛡 Defender',()=>agir('defender'));add('✨ Magias',()=>{L.menu=L.menu==='m'?'':'m';render()},!r.sel.length);add('🍞 Itens',()=>{L.menu=L.menu==='i'?'':'i';render()},!Object.keys(r.it).length);add('🏃 Fugir',()=>agir('fugir'),L.boss);A.append(ac);
 const sub=(a,c,d,fn,off)=>{const e=bt(A,a,c,d,()=>{},{off:off||L.busy});e.onclick=fn};
 if(L.menu==='m')for(const i of r.sel){const m=SP[i];sub(m.n+(r.sup[i]?' +'+r.sup[i]:''),m.d,m.cd&&L.cd?'recarga '+L.cd:m.c+' MP',()=>agir('magia',i),r.mp<m.c||(m.cd&&L.cd>0))}
 if(L.menu==='i')for(const i in r.it){const c=CONS[i];sub(c.n+' x'+r.it[i],c.d,'Usar',()=>agir('item',i),c.foge&&L.boss)}}

/* ---- descoberta, tema e integração ---- */
function rpgReset(){luta=null;view={tab:'mapa',reg:null};fala='';fecha()}
function fecha(){cena10=false;$('descoberta').hidden=true}
let modoJogo='clicker',abaClicker='jogo';
const abasClicker=['jogo','loja','melhorias','renascer','roupinhas','salvar'];
function mostraAbaClicker(id){
 abaClicker=id;abasClicker.forEach(x=>$(x).hidden=x!==id);
 document.querySelectorAll('#navClicker button[data-t]').forEach(x=>x.setAttribute('aria-selected',x.dataset.t===id));
 $('dourado').hidden=id!=='jogo';
}
function entrarRpg(){
 if(!rp().on)return;
 modoJogo='rpg';abasClicker.forEach(x=>$(x).hidden=true);$('navClicker').hidden=true;
 $('aventura').hidden=false;$('dourado').hidden=true;$('titulo').textContent='Pato Quack · RPG';
 $('app').classList.add('modo-rpg');$('irRpg').hidden=true;$('irClicker').hidden=false;
 render();draw();
}
function voltarClicker(){
 modoJogo='clicker';$('aventura').hidden=true;$('navClicker').hidden=false;
 $('titulo').textContent='Pato Quack · Clicker';$('app').classList.remove('modo-rpg');
 $('irClicker').hidden=true;$('irRpg').hidden=!rp().on;mostraAbaClicker(abaClicker);draw();
}
function rpgDraw(){
 const r=rp();if(!r.on&&S.rb>=5){r.on=true;salva()}
 if(!r.on&&modoJogo==='rpg'){
  modoJogo='clicker';$('aventura').hidden=true;$('navClicker').hidden=false;
  $('titulo').textContent='Pato Quack · Clicker';$('app').classList.remove('modo-rpg');mostraAbaClicker(abaClicker);
 }
 $('app').classList.toggle('lutando',!!luta&&modoJogo==='rpg');
 $('irRpg').hidden=!r.on||modoJogo==='rpg';$('irClicker').hidden=modoJogo!=='rpg';
 $('navClicker').hidden=modoJogo==='rpg';$('aventura').hidden=modoJogo!=='rpg';
 if(r.on&&!r.seen&&!S.alem&&!cena10){cena10=true;$('descoberta').hidden=false}
 if(cena10&&(r.seen||S.alem||!r.on))fecha();
 $('app').inert=S.alem||cena10;
 document.querySelectorAll('#aventura [data-moedas]').forEach(e=>e.disabled=!!e.dataset.off||rp().moedas<+e.dataset.moedas);
}
function rpgInit(){
 $('irRpg').onclick=entrarRpg;$('irClicker').onclick=voltarClicker;
 $('atravessar').onclick=()=>{rp().seen=true;cura();fecha();salva();entrarRpg()};
}
const raiz=document.documentElement,temaHost=raiz.getAttribute('data-theme');let tema='system';
try{const v=localStorage.getItem('patoquack-theme');if(['light','dark','system'].includes(v))tema=v}catch(e){}
function aplicaTema(){if(tema==='system'){temaHost?raiz.setAttribute('data-theme',temaHost):raiz.removeAttribute('data-theme')}else raiz.setAttribute('data-theme',tema);document.querySelectorAll('[data-tema]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.tema===tema))}
document.querySelectorAll('[data-tema]').forEach(x=>x.onclick=()=>{tema=x.dataset.tema;try{localStorage.setItem('patoquack-theme',tema)}catch(e){}aplicaTema()});aplicaTema();

const novo=()=>({rpg:novoRpg(),q:0,run:0,all:0,cl:0,ov:0,rb:0,k:0,z:0,zu:[],alem:false,tem:[],usa:{},own:P.map(()=>0),up:[],ts:Date.now()});
function valida(v){if(!v||!Array.isArray(v.own))throw 0;const o=novo(),num=x=>Number.isFinite(x)&&x>=0?x:0;
 ['q','run','all','cl','ov','rb','k'].forEach(c=>o[c]=num(v[c]));if(v.k===undefined)o.k=5*o.rb*(o.rb+1)/2;
 o.own=o.own.map((_,i)=>Math.floor(num(v.own[i])));o.up=Array.isArray(v.up)?v.up.filter(Number.isInteger):[];
 o.tem=Array.isArray(v.tem)?v.tem.filter(x=>R.some(r=>r.id===x)):[];R.forEach(r=>{if(v.usa&&v.usa[r.s]===r.id&&o.tem.includes(r.id))o.usa[r.s]=r.id});
 o.z=v.z===undefined?o.ov:num(v.z);o.zu=Array.isArray(v.zu)?v.zu.filter(x=>Z.some(u=>u.id===x)):[];o.alem=v.alem===true;o.rpg=validaRpg(v.rpg,o.rb);
 o.ts=num(v.ts)||Date.now();return o}
const Z=[
 {id:'bico',n:'Bico eterno',d:'Toques valem o dobro',c:3},
 {id:'heranca',n:'Herança de família',d:'Cada vida começa com 10 patinhos ajudantes',c:4},
 {id:'pena',n:'Pena divina',d:'+50% de produção por segundo',c:6},
 {id:'sono',n:'Soneca produtiva',d:'Ganho fora do jogo sobe de 50% para 100%',c:8},
 {id:'sorte',n:'Sorte dourada',d:'O patinho dourado aparece 2x mais',c:10},
 {id:'alma',n:'Alma generosa',d:'+50% de Quackeries ao renascer',c:12},
 {id:'celeste',n:'Quack celestial',d:'Dobra todos os ganhos',c:30}];
const tz=id=>S.zu.includes(id);
const R=[
{id:'mochila',s:'cabeça',n:'Chapéu de palha do Luffy',c:15,g:'<g><path d="M139 47q8-29 48-30 36 0 45 30z" fill="#d9ad52" stroke="#9a6a2b" stroke-width="3"/><path d="M127 47q58-13 117 0-3 12-58 13-53-1-59-13z" fill="#edc873" stroke="#9a6a2b" stroke-width="3"/><path d="M139 43q58-12 96 0l-2 8q-47-9-92 0z" fill="#c62828" stroke="#8f1717" stroke-width="2"/><path d="M150 34q38-8 74 0" fill="none" stroke="#fff0bc" stroke-width="2"/></g>'},
 {id:'capa',s:'costas',n:'Capa estrelada',c:22,g:'<path d="M160 140Q70 110 20 215q60-5 70 15 40-30 80-30z" fill="#4338a8"/><path d="M75 165l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#ffd86b"/>'},
 {id:'moicano',s:'cabelo',n:'Moicano rosa',c:6,g:'<path d="M138 62L120 30l30 8-8-36 30 24 8-40 16 38 26-28-4 38 26-8-24 26q-50-24-100 10z" fill="#ec4899"/>'},
 {id:'afro',s:'cabelo',n:'Black power',c:9,g:'<g fill="#4a2c1d"><circle cx="135" cy="62" r="27"/><circle cx="150" cy="30" r="30"/><circle cx="188" cy="18" r="33"/><circle cx="224" cy="32" r="26"/></g>'},
 {id:'topete',s:'cabelo',n:'Topete de cantor',c:11,g:'<path d="M132 78Q112 8 188 12q50-26 76 18 4 22-24 20-18-12-46-6-42 4-62 34z" fill="#232038"/>'},
 {id:'trancas',s:'cabelo',n:'Tranças ruivas',c:14,g:'<path d="M130 70q8-48 60-42 40 2 52 30-50-18-112 12z" fill="#d9632b"/><g fill="#d9632b"><circle cx="130" cy="82" r="14"/><circle cx="122" cy="104" r="12"/><circle cx="117" cy="123" r="10"/></g>'},
{id:'marinho',s:'costas',n:'Conjunto das três espadas do Zoro',c:125,g:'<g transform="translate(40 195) rotate(-33)" stroke-linejoin="round"><g transform="translate(0 0)"><path d="M8-5h94q9 5 0 10H8z" fill="#f1eee4" stroke="#aeb4ba" stroke-width="2"/><path d="M15 0h78" stroke="#fff" stroke-width="2"/><path d="M-27-4H1V4h-28z" fill="#f7f3e9" stroke="#aaa"/><path d="M-23-4v8m6-8v8m6-8v8m6-8v8" stroke="#b6a98d" stroke-width="2"/><path d="M1-11h7v22H1z" fill="#d5b56b" stroke="#8a6a30" stroke-width="2"/><path d="M90-5v10" stroke="#d5b56b" stroke-width="3"/></g><g transform="translate(0 12)"><path d="M8-5h94q9 5 0 10H8z" fill="#9c2637" stroke="#531522" stroke-width="2"/><path d="M15 0h78" stroke="#e99aa5" stroke-width="2"/><path d="M-27-4H1V4h-28z" fill="#29222b" stroke="#17131a"/><path d="M-22-4l7 8-7 0 7-8m-1 0l7 8-7 0 7-8" fill="none" stroke="#b83b4b" stroke-width="2"/><path d="M1-11h7v22H1z" fill="#caa14c" stroke="#76551f" stroke-width="2"/><path d="M90-5v10" stroke="#caa14c" stroke-width="3"/></g><g transform="translate(0 24)"><path d="M8-5h94q9 5 0 10H8z" fill="#512d74" stroke="#27143d" stroke-width="2"/><path d="M15 0h78" stroke="#ba9bd6" stroke-width="2"/><path d="M-27-4H1V4h-28z" fill="#56356f" stroke="#2e1a42"/><path d="M-22-4h4m-4 4h4m-4 4h4m3-8h4m-4 4h4m-4 4h4" stroke="#c6a7df" stroke-width="2"/><path d="M1-11h7v22H1z" fill="#d2a84f" stroke="#76551f" stroke-width="2"/><path d="M90-5v10" stroke="#d2a84f" stroke-width="3"/></g><path d="M38-9v42m23-42v42" stroke="#b58a46" stroke-width="5" opacity=".95"/><path d="M34-8h8v40h-8zM59-8h8v40h-8z" fill="none" stroke="#f0d49a" stroke-width="2"/></g>'},
{id:'franzida',s:'sobrancelha',n:'Sobrancelha espiral do Sanji',c:12,g:'<path d="M183 63q9-7 17-3 6 3 2 8-3 4-7 1-3-3 0-5 2-2 4 0" fill="none" stroke="#30231f" stroke-width="2.1" stroke-linecap="round"/>'},
 {id:'pescador',s:'cabeça',n:'Chapéu de pescador',c:13,g:'<path d="M148 46q2-42 40-40 36 0 38 40z" fill="#4f86a8"/><path d="M126 58q10-22 62-18 50-2 62 20-60-14-124-2z" fill="#3b6a88"/>'},
 {id:'mago',s:'cabeça',n:'Chapéu de mago',c:35,g:'<path d="M135 48L195-55l35 100z" fill="#4338a8"/><ellipse cx="182" cy="46" rx="66" ry="10" fill="#312a80"/>'},
 {id:'antena',s:'cabeça',n:'Antenas alienígenas',c:18,g:'<path d="M165 40L145-5M205 40l22-45" stroke="#3f9b4f" stroke-width="7" fill="none"/><circle cx="145" cy="-8" r="13" fill="#7be07f"/><circle cx="228" cy="-8" r="13" fill="#7be07f"/>'},
 {id:'monoculo',s:'rosto',n:'Monóculo dourado',c:19,g:'<circle cx="204" cy="78" r="18" fill="none" stroke="#d69a12" stroke-width="5"/><path d="M190 90q-14 30 0 55" fill="none" stroke="#d69a12" stroke-width="3"/>'},
 {id:'laco',s:'pescoço',n:'Gravata borboleta',c:5,g:'<path d="M165 150l28 14 28-14v32l-28-14-28 14z" fill="#d6304a"/><circle cx="193" cy="166" r="7" fill="#a81f36"/>'},
 {id:'cachecol',s:'pescoço',n:'Cachecol listrado',c:12,g:'<path d="M135 142q55 32 108 0l4 18q-55 34-114 0zM150 162l-12 52 22 4 10-48z" fill="#2e9e6b"/><path d="M165 156l-3 18M200 161v18" stroke="#fff" stroke-width="7"/>'},
 {id:'oculos',s:'rosto',n:'Óculos escuros',c:10,g:'<path d="M180 66h46v14q-4 14-23 12-20 0-23-14zM180 70l-48 6" fill="#111" stroke="#111" stroke-width="5"/><path d="M188 72l10 0" stroke="#fff" stroke-width="4"/>'},
 {id:'bone',s:'cabeça',n:'Boné azul',c:8,g:'<path d="M138 56q5-44 50-42 40 2 44 38z" fill="#2563c9"/><path d="M205 46q45-4 70 14-35 6-70-4z" fill="#1a478f"/>'},
 {id:'cartola',s:'cabeça',n:'Cartola',c:25,g:'<path d="M152 42V-18h66v60z" fill="#222"/><path d="M130 40h110v12H130z" fill="#222"/><path d="M152 22h66v12h-66z" fill="#c0392b"/>'},
 {id:'coroa',s:'cabeça',n:'Coroa real',c:75,g:'<path d="M148 48l-6-48 24 22 20-34 20 34 24-22-6 48z" fill="#ffb300" stroke="#a66a00" stroke-width="4"/><circle cx="186" cy="30" r="7" fill="#d6304a"/>'}];
let S=novo(),boost=0;
const grupos=()=>Math.floor(S.q/100000);
const premio=()=>Math.floor(grupos()*2*(tz('alma')?1.5:1));
const premioZ=()=>grupos();
try{const v=JSON.parse(localStorage.getItem('patoquack'));if(v)S=valida(v)}catch(e){}
const fmt=v=>{if(!Number.isFinite(v))return'impossível';if(v>=1e21)return v.toExponential(2).replace('.',',').replace('e+',' e');if(v<1000)return String(Math.floor(v*10)/10).replace('.',',');const u=['',' mil',' mi',' bi',' tri',' quatri',' quinti'];let i=0;while(v>=1000&&i<u.length-1){v/=1000;i++}return v.toLocaleString('pt-BR',{maximumFractionDigits:2})+u[i]};
const mult=()=>(1+S.ov*.2)*(tz('celeste')?2:1);
const has=i=>S.up.includes(i);
const each=i=>P[i][2]*2**U.filter((u,j)=>u.k=='b'&&u.i==i&&has(j)).length;
const base=()=>P.reduce((a,_,i)=>a+each(i)*S.own[i],0)*mult()*(tz('pena')?1.5:1);
const qps=()=>base()*(Date.now()<boost?7:1);
const toque=()=>(2**U.filter((u,j)=>u.k=='t'&&has(j)).length*mult()*(tz('bico')?2:1)+base()*.02*U.filter((u,j)=>u.k=='p'&&has(j)).length)*(Date.now()<boost?7:1);
let lote=1;
const preco=(i,n=lote)=>Math.ceil(P[i][1]*1.12**S.own[i]*(1.12**n-1)/.12*(1-1e-12));
const ganha=v=>{S.q+=v;S.run+=v;S.all+=v};
const META=250000;
const ovos=()=>Math.floor(Math.sqrt(S.run/META));
const aviso=m=>{$('aviso').textContent=m;clearTimeout(aviso.t);aviso.t=setTimeout(()=>$('aviso').textContent='',5000)};
const salva=()=>{try{localStorage.setItem('patoquack',JSON.stringify(S))}catch(e){}};
function item(box,fn){const e=document.createElement('button');e.className='item';e.innerHTML='<span><b></b><small></small></span><span></span>';e.onclick=()=>{fn();salva();draw()};$(box).appendChild(e);return e}
const pe=P.map((_,i)=>item('loja',()=>{const c=preco(i);if(S.q>=c){S.q-=c;S.own[i]+=lote}}));
const ue=U.map((u,j)=>item('melhorias',()=>{if(!has(j)&&S.q>=u.c){S.q-=u.c;S.up.push(j)}}));
const re=R.map(r=>item('roupinhas',()=>{if(!S.tem.includes(r.id)){if(S.k<r.c)return;S.k-=r.c;S.tem.push(r.id);S.usa[r.s]=r.id}else if(S.usa[r.s]===r.id)delete S.usa[r.s];else S.usa[r.s]=r.id}));
re.forEach((e,i)=>e.insertAdjacentHTML('afterbegin','<svg class="ico" viewBox="10 -60 270 270" aria-hidden="true">'+(R[i].s==='costas'?R[i].g:'')+'<circle cx="185" cy="95" r="62" fill="#ffd426"/><circle cx="204" cy="78" r="10" fill="#102a36"/><path d="M220 92q30-4 64 16 2 10-14 10h-48z" fill="#f5781f"/>'+(R[i].s==='costas'?'':R[i].g)+'</svg>'));
pe.forEach((e,i)=>e.insertAdjacentHTML('afterbegin','<svg class="ico" aria-hidden="true"></svg>'));
const bl=document.querySelectorAll('#lotes button');bl.forEach(x=>x.onclick=()=>{lote=+x.dataset.n;bl.forEach(y=>y.setAttribute('aria-pressed',y==x));draw()});
const vazio=document.createElement('p');vazio.textContent='Nenhuma melhoria disponível agora. Junte mais quacks e compre na Loja.';$('melhorias').appendChild(vazio);
const set=(e,a,c,d)=>{const x=e.querySelectorAll('b,small,:scope>span:last-child');x[0].textContent=a;x[1].textContent=c;x[2].textContent=d};
const mini='<svg viewBox="0 0 50 40"><g class="mc" transform="translate(-.8 -1.8) scale(.177)"></g><path d="M3 20q8 5 16 3h12q14 6 6 13-8 5-22 3Q3 36 3 20z" fill="#ffd426" stroke="#b98a00"/><circle cx="32" cy="15" r="11" fill="#ffd426" stroke="#b98a00"/><path d="M40 15l10 4-10 4z" fill="#f5781f"/><circle cx="35" cy="12" r="2" fill="#102a36"/><g class="mr" transform="translate(-.8 -1.8) scale(.177)"></g></svg>';
const I=['<path d="M4 22q16 22 32 0z" fill="#9a6a34"/><ellipse cx="15" cy="19" rx="6" ry="8" fill="#fff4d6"/><ellipse cx="26" cy="19" rx="6" ry="8" fill="#fff4d6"/>',
'<ellipse cx="20" cy="26" rx="18" ry="10" fill="#3a9fc0"/><circle cx="25" cy="24" r="6" fill="#4caf50"/>',
'<path d="M5 18L20 6l15 12v18H5z" fill="#c0463a"/><path d="M15 36V24h10v12z" fill="#fff4d6"/>',
'<path d="M4 36V18l11 7v-7l11 7V6h9v30z" fill="#78818c"/>',
'<path d="M4 15L20 4l16 11zM6 32h28v5H6zM9 17h5v14H9zM18 17h5v14h-5zM27 17h5v14h-5z" fill="#d9a520"/>',
'<path d="M3 36h34v-6H3zM8 30h24v-8H8zM13 22h14v-8H13z" fill="#b8793e"/><circle cx="20" cy="8" r="5" fill="#ffd426"/>',
'<path d="M20 2q12 12 7 28H13Q8 14 20 2z" fill="#e8eef2" stroke="#78818c"/><circle cx="20" cy="15" r="4" fill="#2563c9"/><path d="M14 30l6 9 6-9z" fill="#f5781f"/>',
'<circle cx="20" cy="20" r="18" fill="#32205c"/><ellipse cx="20" cy="20" rx="16" ry="6" fill="none" stroke="#c9a8ff" stroke-width="3" transform="rotate(-25 20 20)"/><circle cx="20" cy="20" r="5" fill="#ffd426"/>'];
function cena(){
 const n=Math.min(S.own[0],18),L=$('lago');
 while(L.children.length>n)L.lastChild.remove();
 while(L.children.length<n){const i=L.children.length,d=document.createElement('div'),x=(i*37)%85;d.className='aj';d.style.animationDelay='-'+(i*.7)+'s';d.p={x:x*2.5,y:15+(i%3)*30,tx:Math.random()*280,ty:15+Math.random()*75,v:18+Math.random()*30,espera:Math.random()*6};d.classList.add('r');d.innerHTML='<i>quack</i><div class="vira">'+mini+'</div>';L.appendChild(d)}
 const k=S.own.slice(1).join();if(cena.k!==k){cena.k=k;$('obras').innerHTML=S.own.map((q,i)=>i&&q?'<span class="obra" title="'+P[i][0]+'"><svg viewBox="0 0 40 40">'+I[i-1]+'</svg>×'+q+'</span>':'').join('')}
}
const ze=Z.map(u=>item('qz',()=>{if(tz(u.id)||S.z<u.c)return;S.z-=u.c;S.zu.push(u.id);if(u.id==='heranca')S.own[0]=Math.max(S.own[0],10)}));
function idade(){const a=Math.sqrt(Math.min(1,S.run/META)),mix=(x,y)=>'rgb('+x.map((c,i)=>Math.round(c+(y[i]-c)*a))+')';
 b.style.setProperty('--duck',mix([255,212,38],[222,213,180]));b.style.setProperty('--wing',mix([242,183,5],[190,180,150]));
 [.2,.45,.7,.9].forEach((m,i)=>{b.querySelector('.v'+(i+1)).style.opacity=Math.max(0,Math.min(1,(a-m+.15)/.15))})}
function paraiso(){$('alem').hidden=!S.alem;$('app').inert=S.alem;$('zs').textContent='Você tem '+S.z+' Quackzikill. As melhorias daqui duram para sempre.';
 ze.forEach((e,i)=>{const u=Z[i],t=tz(u.id);set(e,u.n,u.d,t?'Comprada':u.c+' QZ');e.disabled=t||S.z<u.c})}
let morrendo;
function morre(svg){const M=$('morte'),c=svg.cloneNode(true),corpo=c.querySelector('#corpo');c.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));
 c.setAttribute('style',b.getAttribute('style')||'');
 corpo.insertAdjacentHTML('beforeend','<g class="xis"><circle cx="204" cy="78" r="14" fill="var(--duck)"/><path d="M195 69l18 18M213 69l-18 18" stroke="#102a36" stroke-width="6" stroke-linecap="round"/></g>');
 const alma=corpo.cloneNode(true);alma.querySelector('.xis').remove();alma.removeAttribute('class');
 const g1=document.createElementNS('http://www.w3.org/2000/svg','g'),g2=g1.cloneNode();g1.setAttribute('class','cai');g2.setAttribute('class','alma');g2.style.filter='grayscale(1) brightness(1.8)';
 corpo.replaceWith(g1);g1.appendChild(corpo);g2.appendChild(alma);c.appendChild(g2);
 M.innerHTML='';M.appendChild(c);M.hidden=false;$('paraiso').hidden=true;$('alem').scrollTop=0;
 clearTimeout(morrendo);morrendo=setTimeout(()=>{M.hidden=true;M.innerHTML='';$('paraiso').hidden=false},4200)}
$('morte').hidden=true;
$('voltar').onclick=()=>{S.alem=false;S.ts=Date.now();salva();draw()};
function draw(){
 cena();idade();paraiso();rpgDraw();
 const veste=costas=>R.filter(r=>S.usa[r.s]===r.id&&(r.s==='costas')===costas).map(r=>r.g).join(''),traje=veste(false),atras=veste(true);for(const[q,h]of[['.mr',traje],['.mc',atras],['#roupas',traje],['#costas',atras]])document.querySelectorAll(q).forEach(m=>{if(m.t!==h){m.t=h;m.innerHTML=h}});
 $('total').textContent=fmt(Math.floor(S.q))+(Math.floor(S.q)==1?' quack':' quacks');
 $('taxa').textContent=fmt(qps())+' por segundo · '+fmt(toque())+' por toque'+(Date.now()<boost?' · FRENESI x7':'');
 pe.forEach((e,i)=>{set(e,P[i][0]+' ('+S.own[i]+')','+'+fmt(each(i)*mult()*(tz('pena')?1.5:1))+' por segundo cada',fmt(preco(i)));e.disabled=S.q<preco(i);e.style.setProperty('--p',Math.min(100,S.q/preco(i)*100)+'%');const c=e.firstChild;if(!c.innerHTML){c.setAttribute('viewBox',i?'0 0 40 40':'0 0 50 40');c.innerHTML=i?I[i-1]:mini.slice(mini.indexOf('>')+1,mini.lastIndexOf('</svg>')).replace(/<g class="m."[^>]*><\/g>/g,'')}});
 let n=0;ue.forEach((e,j)=>{const u=U[j],v=!has(j)&&S.run>=u.c*.3&&(u.k!='b'||S.own[u.i]>=u.q);e.hidden=!v;if(v){n++;set(e,u.n,u.d,fmt(u.c));e.disabled=S.q<u.c;e.style.setProperty('--p',Math.min(100,S.q/u.c*100)+'%')}});vazio.hidden=n>0;
 $('qk').textContent='Você tem '+S.k+' Quackeries. Elas só vêm ao renascer: 2 a cada 100 mil quacks guardados. Se renascer agora: '+premio()+'.';
 re.forEach((e,i)=>{const r=R[i],t=S.tem.includes(r.id),u=S.usa[r.s]===r.id;set(e,r.n,'Lugar: '+r.s,u?'Tirar':t?'Vestir':r.c+' Quackeries');e.disabled=!t&&S.k<r.c});
 
 const o=ovos();
 $('rinfo').textContent='Renascer zera quacks, loja e melhorias, e dá Ovos de Ouro. Cada ovo aumenta todos os ganhos em 20% para sempre. '+(o?'Você receberá '+o+' ovo(s), '+premio()+' Quackeries e '+premioZ()+' Quackzikill agora.':'Faltam '+fmt(Math.ceil(META-S.run))+' quacks produzidos nesta vida para o primeiro ovo.');
 $('rb').disabled=!o;
 $('stats').textContent='Quackzikill: '+S.z+' · Ovos de Ouro: '+S.ov+' (+'+S.ov*20+'%) · Renascimentos: '+S.rb+' · Toques: '+S.cl+' · Quacks desde o início: '+fmt(Math.floor(S.all));
}
function confirma(btn,label,txt,fn){let armed=0,h;$(btn).onclick=()=>{clearTimeout(h);if(!armed){armed=1;$(label).textContent='Toque de novo para confirmar';h=setTimeout(()=>{armed=0;$(label).textContent=txt},4000);return}armed=0;$(label).textContent=txt;fn();salva();draw()}}
confirma('rb','rbt','Renascer',()=>{const o=ovos();if(!o)return;const q=premio(),z=premioZ(),velho=b.querySelector('svg').cloneNode(true);velho.querySelector('#roupas').innerHTML=R.filter(r=>r.s!=='rosto'&&S.usa[r.s]===r.id).map(r=>r.g).join('');const estilo=b.getAttribute('style');const k={rpg:S.rpg,z:S.z+z,zu:S.zu,alem:true,k:S.k+q,tem:S.tem,usa:S.usa,ov:S.ov+o,rb:S.rb+1,all:S.all,cl:S.cl};morre(velho);S=Object.assign(novo(),k);luta=null;view={tab:'mapa',reg:null};fala='';if(tz('heranca'))S.own[0]=10;boost=0;$('dourado').hidden=true;agenda();aviso('Você renasceu e ganhou '+o+' ovo(s) de ouro, '+q+' Quackeries e '+z+' Quackzikill!')});
confirma('zerar','zt','Apagar todo o progresso',()=>{S=novo();boost=0;rpgReset()});
function migalhas(ev){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const R0=b.getBoundingClientRect(),x=ev.clientX||R0.x+R0.width/2,y=ev.clientY||R0.y+R0.height/2;
 for(let i=0;i<6;i++){const m=document.createElement('i');m.className='migalha';m.style.left=x+'px';m.style.top=y+'px';document.body.appendChild(m);const dx=(Math.random()-.5)*160;
 m.animate([{transform:'none',opacity:1},{transform:'translate('+dx/2+'px,'+(-40-Math.random()*60)+'px) rotate(160deg)',opacity:1,offset:.4},{transform:'translate('+dx+'px,110px) rotate(360deg)',opacity:0}],{duration:700+Math.random()*300,easing:'ease-in-out'}).onfinish=()=>m.remove()}}
function troca(v){rpgReset();S=v;S.ts=Date.now();boost=0;salva();draw()}
const ler=i=>{try{const t=localStorage.getItem('patoquack-'+i);return t?JSON.parse(t):null}catch(e){return null}};
function espacos(){[1,2,3].forEach(i=>{const v=ler(i);$('s'+i+'i').textContent='Espaço '+i+': '+(v?fmt(Math.floor(v.q))+' quacks, '+v.rb+' renascimentos, '+new Date(v.salvo).toLocaleString('pt-BR'):'vazio');$('s'+i+'c').disabled=!v})}
[1,2,3].forEach(i=>{
 confirma('s'+i+'s','s'+i+'sl','Salvar no espaço '+i,()=>{try{localStorage.setItem('patoquack-'+i,JSON.stringify({...S,salvo:Date.now()}));aviso('Jogo salvo no espaço '+i+'.')}catch(e){aviso('Este navegador não deixou salvar. Use o código do jogo.')}espacos()});
 confirma('s'+i+'c','s'+i+'cl','Carregar espaço '+i,()=>{try{troca(valida(ler(i)));aviso('Espaço '+i+' carregado.')}catch(e){aviso('Não foi possível ler este espaço.')}})});
$('gerar').onclick=()=>{const c=$('codigo');c.value=btoa(JSON.stringify(S));const manual=()=>{c.focus();c.select();aviso('Código gerado. Selecione e copie.')};try{navigator.clipboard.writeText(c.value).then(()=>aviso('Código copiado.'),manual)}catch(e){manual()}};
confirma('carregar','carl','Carregar código',()=>{try{troca(valida(JSON.parse(atob($('codigo').value.trim()))));aviso('Jogo carregado.')}catch(e){aviso('Código inválido. Cole o código completo.')}});
espacos();
b.addEventListener('click',ev=>{
 quack();const v=toque();ganha(v);S.cl++;
 const T=$('total');T.classList.remove('pulo');void T.offsetWidth;T.classList.add('pulo');migalhas(ev);
 b.classList.remove('q');void b.offsetWidth;b.classList.add('q');clearTimeout(t);t=setTimeout(()=>b.classList.remove('q'),350);
 const e=document.createElement('span');e.className='balao';e.textContent='+'+fmt(v);e.style.left=(10+Math.random()*60)+'%';e.style.top=(5+Math.random()*25)+'%';b.appendChild(e);setTimeout(()=>e.remove(),900);draw()});
document.querySelectorAll('#navClicker button[data-t]').forEach(x=>x.onclick=()=>{if(modoJogo!=='clicker')return;mostraAbaClicker(x.dataset.t)});
let parado=matchMedia('(prefers-reduced-motion:reduce)').matches,antes=0;
const rotulo=()=>{$('lago').classList.toggle('parado',parado);$('mov').firstChild.textContent=parado?'Mover patinhos':'Pausar patinhos'};
$('mov').onclick=()=>{parado=!parado;rotulo()};rotulo();
function anda(ms){const dt=Math.min(.05,(ms-antes)/1000);antes=ms;const L=$('lago');if(L.clientWidth){anda.W=L.clientWidth-46;anda.H=L.clientHeight-40}const W=anda.W||290,H=anda.H||72;
 for(const d of L.children){const p=d.p;if(!parado){if(p.espera>0){p.espera-=dt;if(Math.random()<dt*.12){d.classList.remove('bicando');void d.offsetWidth;d.classList.add('bicando')}if(Math.random()<dt*.05){d.classList.remove('fala');void d.offsetWidth;d.classList.add('fala')}}else{d.classList.remove('r','bicando');const dx=p.tx-p.x,dy=p.ty-p.y,q=Math.hypot(dx,dy);if(q<4){p.tx=Math.random()*W;p.ty=14+Math.random()*(H-14);p.espera=2+Math.random()*7;d.classList.add('r')}else{p.x+=dx/q*p.v*dt;p.y+=dy/q*p.v*dt;d.children[1].style.transform='scaleX('+(dx<0?-1:1)+')'}}}
 p.x=Math.min(p.x,W);p.tx=Math.min(p.tx,W);d.style.transform='translate('+p.x+'px,'+(p.y+(parado?0:Math.sin(ms/(p.espera>0?600:130)+p.v)*(p.espera>0?1:3)))+'px)';d.style.zIndex=Math.round(p.y)}
 requestAnimationFrame(anda)}
requestAnimationFrame(anda);
const g=$('dourado');let espera,resta=0;
function agenda(){resta=0;espera=(60+Math.random()*120)/(tz('sorte')?2:1)}
setInterval(()=>{if($('jogo').hidden||document.hidden||S.alem||cena10){g.hidden=true;return}
 if(resta>0){g.hidden=false;resta-=.25;if(resta<=0){g.hidden=true;agenda()}}
 else{espera-=.25;if(espera<=0){g.style.left=(5+Math.random()*65)+'%';g.style.top=(20+Math.random()*45)+'%';resta=12;g.hidden=false}}},250);
g.onclick=()=>{g.hidden=true;if(Math.random()<.5){boost=Date.now()+30000;aviso('Patinho dourado! Frenesi x7 por 30 segundos.')}else{const v=Math.max(50*mult(),Math.min(S.q*.15,base()*900)+base()*13);ganha(v);aviso('Patinho dourado! +'+fmt(v)+' quacks.')}draw();agenda()};
function tick(){const now=Date.now();let d=Math.max(0,(now-S.ts)/1000);S.ts=now;if(d>60){const v=base()*Math.min(d,28800)*(tz('sono')?1:.5);if(v>=1){ganha(v);aviso('Enquanto você esteve fora: +'+fmt(Math.floor(v))+' quacks.')}}else ganha(qps()*d)}
rpgInit();tick();draw();agenda();setInterval(()=>{tick();draw()},200);setInterval(salva,3000);addEventListener('pagehide',salva);document.addEventListener('visibilitychange',()=>{if(document.hidden)salva()});
