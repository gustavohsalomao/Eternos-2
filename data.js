"use strict";
/* ===== Mesa dos Eternos — dados do jogo =====
   Para adicionar conteúdo, veja a seção "Como adicionar eventos" no README.md */

const E={gust:{n:"Gust",i:"🎶",c:"#e0a030",v:"inspira"},big:{n:"Big",i:"⚗️",c:"#2fa57a",v:"cura"},jean:{n:"Jean",i:"📜",c:"#4a8fe0",v:"estuda"},angelo:{n:"Ângelo",i:"🔧",c:"#e0743c",v:"constrói"},danilo:{n:"Danilo",i:"🎯",c:"#d9534f",v:"protege"},daniel:{n:"Daniel",i:"🧝",c:"#a46de0",v:"abençoa"}};
const R=[["🍞","Comida"],["👥","Gente"],["🗺️","Território"]];
const RES=["food","pop","land"];

/* Eixos da filosofia. Valor positivo = polo "pos", negativo = polo "neg". Faixa: -10..10 */
const AX=[
{k:"for",neg:"Harmonia",pos:"Força",ni:"🕊️",pi:"⚔️",c:"#c0562f",adjN:"pacífica",adjP:"guerreira",ln:"harmonia",lp:"força",credoN:"“Paz é a única vitória que dura.”",credoP:"“Só o forte garante o amanhã.”"},
{k:"raz",neg:"Tradição",pos:"Razão",ni:"🔮",pi:"📚",c:"#3b78c9",adjN:"devota",adjP:"racional",ln:"tradição",lp:"razão",credoN:"“Os antigos sabiam o que nós esquecemos.”",credoP:"“O que não se mede não se entende.”"},
{k:"amb",neg:"Comunidade",pi:"🏛️",ni:"🤝",pos:"Ambição",c:"#c9a227",adjN:"comunal",adjP:"ambiciosa",ln:"comunidade",lp:"ambição",credoN:"“Ninguém come sozinho.”",credoP:"“Quem não avança, recua.”"},
{k:"eng",neg:"Natureza",pos:"Engenho",ni:"🌿",pi:"⚙️",c:"#2f9a6a",adjN:"naturalista",adjP:"engenhosa",ln:"natureza",lp:"engenho",credoN:"“A terra dá o que o orgulho não toma.”",credoP:"“Todo problema tem uma máquina.”"}];

const ERAS=[
{n:"Origens",ic:"🔥",d:"Poucos, famintos e curiosos. O mundo ainda é uma floresta sem nome.",nova:"Só três coisas importam: 🍞 comida, 👥 gente e 🗺️ território. Cada escolha também molda a 🧭 filosofia da sociedade (veja o visor).",
 q:{t:"O fogo aquece, mas também queima. Vocês guardam o segredo dele com os mais sábios ou ensinam a todos?",a:[["Guardar com os sábios",{jean:1,gust:-1},{raz:1,amb:1}],["Ensinar a todos",{gust:1,danilo:-1},{amb:-1,eng:1}]]}},
{n:"Idade dos Metais",ic:"⚒️",d:"Fogo, pedra e metal mudam o que um povo consegue fazer.",nova:"Novo: o humor dos eternos aparece. Se o humor de um chegar a 0, ele abandona a mesa para sempre: sem segunda chance, e suas cartas somem. Escolhas antigas podem voltar (⏳) e o acaso 🎲 passa a interferir.",
 q:{t:"Quem forja a espada também escolhe contra quem ela será usada?",a:[["Sim, quem cria responde pelo uso",{angelo:-1,daniel:1},{for:-1,eng:-1}],["Não, a ferramenta é neutra",{angelo:1,big:-1},{eng:1,for:1}]]}},
{n:"Impérios Clássicos",ic:"🏛️",d:"Aldeias viram cidades, cidades viram impérios, e cada escolha vira lei.",nova:"Novo: sua história pesa. Filosofias fortes abrem escolhas secretas 🔓 que outras sociedades nunca veem.",
 q:{t:"Uma cidade justa precisa mais de lei ou de virtude?",a:[["De lei",{jean:1,gust:-1},{raz:1,amb:1}],["De virtude",{gust:1,danilo:-1},{raz:-1,amb:-1}]]}},
{n:"Era das Fés",ic:"🕯️",d:"Reinos, templos e cavaleiros disputam o mesmo céu. A fé organiza a vida, e também a guerra.",nova:"Novo: a Sombra. No fim, o Grande Mal nasce da filosofia que você escolheu. O visor mostra qual sombra está à espreita.",
 q:{t:"A fé deve guiar o rei, ou o rei deve guiar a fé?",a:[["A fé guia o rei",{daniel:1,jean:-1},{raz:-2}],["O rei guia a fé",{danilo:1,daniel:-1},{for:1,raz:1}]]}},
{n:"Razão e Vapor",ic:"⚙️",d:"Livros impressos, máquinas e mapas novos. O mundo cabe cada vez menos nas velhas respostas.",nova:"Última era. O Grande Mal se aproxima e vai exigir comida, gente, território e a confiança de um eterno.",
 q:{t:"O progresso deve servir a todos, ou a quem o criou?",a:[["A todos",{big:1,angelo:-1},{amb:-1,eng:-1}],["A quem o criou",{angelo:1,big:-1},{amb:1,eng:1}]]}}];

/* Escolha: e=eterno, l=rótulo, f=[comida,gente,território], m=humor, p=filosofia, b=construção no mapa,
   w=resultado, h=dica, fl/pend=consequência futura, alt=versão "voltou do passado", req/x=escolha secreta */
const EV=[
/* ===== ERA 1: ORIGENS ===== */
{era:0,t:"O inverno chega cedo",d:"A neve cobre as trilhas e o estoque de carne mal dura uma lua.",c:[
 {e:"danilo",l:"Caçada em grupo",f:[3,-1,0],m:{danilo:1,daniel:-1},p:{for:1,amb:1},b:"🍖",w:"A caçada trouxe muita carne, mas um caçador não voltou.",h:"muita comida, com risco"},
 {e:"big",l:"Defumar e conservar",f:[2,0,0],m:{big:1,gust:-1},p:{raz:1,eng:1},w:"Big salvou a carne com fumaça e sal. Ninguém passou fome, mas ninguém cantou.",h:"comida segura"},
 {e:"daniel",l:"Ritual ao espírito da neve",f:[0,1,0],m:{daniel:2,jean:-1},p:{raz:-1,amb:-1},fl:"espirito",pend:"Os espíritos da neve observam o ritual",w:"O ritual uniu o grupo e atraiu uma família, mas a despensa continua curta. O povo vai lembrar disso.",h:"gente, sem comida… e talvez depois"}]},
{era:0,t:"Estranhos na fronteira",d:"Um grupo desconhecido observa o acampamento de longe.",c:[
 {e:"danilo",l:"Patrulhar a fronteira",f:[0,0,1],m:{danilo:1,daniel:-1},p:{for:1},w:"A patrulha marcou limites e ganhou terreno, sob olhares desconfiados.",h:"território"},
 {e:"gust",l:"Oferecer música e festa",f:[-1,2,0],m:{gust:1,danilo:-1},p:{for:-1,amb:-1},b:"🎪",w:"Os estranhos dançaram e ficaram. A festa gastou comida, mas vieram 2 pessoas.",h:"gente, custa comida"},
 {e:"jean",l:"Observar e aprender a língua",f:[0,0,0],m:{jean:1,gust:-1},p:{raz:1,for:-1},fl:"lingua",pend:"Jean estuda a língua dos estranhos",w:"Nada mudou hoje. Jean anotou palavras e sinais. Isso pode voltar mais tarde.",h:"nada agora… talvez depois"}]},
{era:0,t:"Disputa pelo melhor trecho do rio",d:"Dois clãs do próprio grupo brigam pelo lugar onde a pesca é melhor.",c:[
 {e:"jean",l:"Fixar turnos e regras",f:[0,0,0],m:{jean:1,gust:-1},p:{raz:1,amb:-1},fl:"regras",pend:"Jean ensinou turnos e regras de partilha",w:"Ninguém brigou hoje. Jean ensinou turnos de pesca. Isso pode voltar mais tarde.",h:"nada agora… talvez depois"},
 {e:"danilo",l:"Expulsar o clã rival",f:[1,-1,1],m:{danilo:1,daniel:-1},p:{for:2},w:"O rio ficou só seu, e uma família rival foi embora.",h:"comida e território, perde gente"},
 {e:"gust",l:"Banquete de reconciliação",f:[-1,1,0],m:{gust:1,danilo:-1},p:{for:-1,amb:-1},w:"Os clãs comeram juntos e se misturaram. O banquete custou comida.",h:"gente, custa comida"}]},
{era:0,t:"Primeiras sementes",d:"Alguém notou que grãos caídos brotam onde o grupo acampa.",c:[
 {e:"angelo",l:"Cercar um campo",f:[-1,0,1],m:{angelo:1,danilo:-1},p:{eng:1,amb:1},b:"🌾",w:"A cerca abriu um campo, mas a colheita só vem depois.",h:"território, custa comida"},
 {e:"jean",l:"Selecionar as melhores sementes",f:[2,0,0],m:{jean:1,daniel:-1},p:{raz:1,eng:1},b:"🌱",w:"As melhores sementes dobraram a colheita. Daniel acha que mexer nelas ofende os espíritos.",h:"comida"},
 {e:"big",l:"Cultivar ervas de cura",f:[0,2,0],m:{big:2,angelo:-1},p:{eng:-1,amb:-1},b:"🌿",w:"As ervas curaram doentes e a tribo cresceu.",h:"gente"}]},
{era:0,t:"O filhote de lobo",d:"As crianças trouxeram um filhote ferido para o acampamento. Os adultos discutem o que fazer.",c:[
 {e:"danilo",l:"Treinar como parceiro de caça",f:[2,0,0],m:{danilo:1,daniel:-1},p:{for:1,eng:1},w:"O lobo cresceu leal e a caça melhorou muito.",h:"comida"},
 {e:"daniel",l:"Honrá-lo como espírito",f:[0,1,0],m:{daniel:1,danilo:-1},p:{raz:-1,eng:-1},w:"O lobo virou símbolo da tribo e atraiu uma família curiosa.",h:"gente"},
 {e:"gust",l:"Fazer dele mascote da festa",f:[-1,1,0],m:{gust:1,big:-1},p:{amb:-1},w:"O filhote encantou todos, mas comeu mais que o esperado.",h:"gente, custa comida"}]},
{era:0,t:"As pinturas da caverna",d:"Alguém desenhou animais na parede de uma caverna e o grupo se reúne ao redor.",c:[
 {e:"gust",l:"Cantar diante das pinturas",f:[0,1,0],m:{gust:2,jean:-1},p:{raz:-1},b:"🎨",w:"As pinturas viraram festa e memória. Mais gente chegou atraída.",h:"gente"},
 {e:"jean",l:"Copiar os sinais para ensinar",f:[1,0,0],m:{jean:1,daniel:-1},p:{raz:1},w:"Os desenhos de caça ensinaram os jovens. A caça melhorou.",h:"comida"},
 {e:"daniel",l:"Fazer da caverna lugar sagrado",f:[-1,1,1],m:{daniel:1,angelo:-1},p:{raz:-1,amb:-1},w:"A caverna virou santuário. Peregrinos vieram, mas ninguém pode caçar por perto.",h:"gente e território, custa comida"}]},

/* ===== ERA 2: IDADE DOS METAIS ===== */
{era:1,t:"Veio de cobre na montanha",d:"Pedras verdes brilham numa encosta. Dizem que derretem e ganham forma.",c:[
 {e:"angelo",l:"Abrir uma mina",f:[-1,0,1],m:{angelo:1,big:-1},p:{eng:1,amb:1},b:"⛏️",w:"A mina avançou o território. A fumaça preocupou Big.",h:"território, custa comida"},
 {e:"jean",l:"Estudar a liga de bronze",f:[0,0,0],m:{jean:2,angelo:-1},p:{raz:1},fl:"bronze",pend:"Jean registra por escrito as receitas do bronze",w:"Sem ganho hoje, mas Jean anotou o método em sinais: o primeiro registro escrito.",h:"nada agora… talvez depois"},
 {e:"danilo",l:"Forjar lanças de bronze",f:[-1,0,1],m:{danilo:2,daniel:-1},p:{for:2,eng:1},b:"🗡️",w:"Armas melhores afastaram invasores e abriram terreno.",h:"território e defesa"}]},
{era:1,t:"Mensageiros da tribo vizinha",d:"Os estranhos voltam, agora em dezenas, trazendo presentes ou ameaças.",c:[
 {e:"jean",l:"Negociar na língua deles",f:[0,1,0],m:{jean:1},p:{raz:1,for:-1},alt:{k:"lingua",f:[2,3,1],m:{jean:2},w:"Voltou do passado: Jean entendeu cada palavra graças ao que estudou antes. Aliança com ganhos grandes."},w:"Sem entender bem a língua, o acordo foi curto: só uma família ficou.",h:"depende do que você aprendeu"},
 {e:"danilo",l:"Mostrar força",f:[0,-1,1],m:{danilo:1,gust:-1},p:{for:1},w:"Eles recuaram, mas o medo custou uma família e abriu território.",h:"território, perde gente"},
 {e:"gust",l:"Cantar a paz",f:[-1,2,0],m:{gust:2,danilo:-1},p:{for:-1},b:"🎶",w:"A canção fez todos baixarem as armas. O banquete gastou comida.",h:"gente, custa comida"},
 {e:"danilo",x:1,req:{ax:"for",s:1,min:4},l:"Absorver a tribo pela força",f:[1,3,2],m:{danilo:2,jean:-1},p:{for:2},w:"Sua fama de guerreiros os precedeu: a tribo se rendeu sem lutar e entregou terras e gente.",h:"muito de tudo"}]},
{era:1,t:"Disputa pelo cobre",d:"Dois grupos reivindicam a mesma mina. Já voaram pedras.",c:[
 {e:"jean",l:"Julgar com as regras do rio",f:[0,1,0],m:{jean:1,danilo:-1},p:{raz:1,amb:-1},alt:{k:"regras",f:[1,2,0],m:{jean:2},w:"Voltou do passado: os turnos que Jean ensinou viraram lei de partilha. Os clãs aceitaram sem sangue."},w:"Sem regras prévias, Jean improvisou e metade ficou insatisfeita. Só uma família ficou.",h:"depende do que você ensinou"},
 {e:"danilo",l:"Tomar a mina à força",f:[0,-1,2],m:{danilo:2,big:-1},p:{for:2},w:"A mina é sua, mas a vizinhança jura vingança.",h:"muito território, perde gente"},
 {e:"angelo",l:"Abrir duas minas, uma para cada",f:[-1,0,1],m:{angelo:1,danilo:-1},p:{eng:1,amb:1},b:"⛏️",w:"Duas minas, duas fumaças. Ninguém brigou, mas ninguém ficou feliz com a vizinhança.",h:"território, custa comida"}]},
{era:1,t:"Fogo na aldeia",d:"Uma faísca do forno de bronze incendeia as cabanas.",c:[
 {e:"big",l:"Curar os queimados",f:[-1,1,0],m:{big:2,angelo:-1},p:{eng:-1,amb:-1},w:"Big salvou todos, mas parte da comida queimou.",h:"gente"},
 {e:"angelo",l:"Refazer com pedra e barro",f:[-2,0,1],m:{angelo:2,gust:-1},p:{eng:1},b:"🏠",w:"Casas de pedra deixam a aldeia mais forte, e o estoque ficou curto.",h:"território, custa comida"},
 {e:"daniel",l:"Ler um presságio no fogo",f:[1,-1,0],m:{daniel:1,big:-1},p:{raz:-1},w:"O grupo mudou de lugar e achou comida, mas uma família sumiu no caminho.",h:"comida, risco"}]},
{era:1,t:"Os rios transbordam",d:"As chuvas fortes levam as margens e ameaçam as casas e os campos.",c:[
 {e:"angelo",l:"Cavar canais",f:[1,0,1],m:{angelo:2,daniel:-1},p:{eng:2},b:"🚰",w:"Os canais desviaram a cheia e irrigaram os campos.",h:"comida e território"},
 {e:"daniel",l:"Oferecer presentes ao rio",f:[-1,1,0],m:{daniel:1,angelo:-1},p:{eng:-1,raz:-1},w:"O rio baixou e o povo atribuiu o milagre à oferenda. Os presentes custaram comida.",h:"gente, custa comida"},
 {e:"big",l:"Mudar a aldeia para a colina",f:[0,0,1],m:{big:1,gust:-1},p:{eng:-1},w:"Todos se salvaram e a aldeia nova ficou sem o cheiro de lama.",h:"território"}]},
{era:1,t:"O artesão que ninguém entende",d:"Um forasteiro fabrica engenhocas estranhas e pede um lugar para trabalhar.",c:[
 {e:"angelo",l:"Dar-lhe uma oficina",f:[-1,0,0],m:{angelo:1,daniel:-1},p:{eng:1,amb:1},b:"🔨",fl:"oficina",pend:"A oficina do artesão trabalha em algo novo",w:"Sem resultado hoje, mas ruídos de martelo vêm da oficina. Isso pode voltar mais tarde.",h:"nada agora… talvez depois"},
 {e:"gust",l:"Fazer dele um contador de lendas",f:[0,1,0],m:{gust:1,angelo:-1},p:{raz:-1,amb:-1},w:"Ele contou histórias de terras distantes e atraiu uma família.",h:"gente"},
 {e:"danilo",l:"Pô-lo a serviço da guarda",f:[0,0,1],m:{danilo:1,gust:-1},p:{for:1,eng:1},w:"As armadilhas dele protegeram a fronteira.",h:"território"}]},

/* ===== ERA 3: IMPÉRIOS CLÁSSICOS ===== */
{era:2,t:"A cidade pede leis",d:"Disputas por terra e comida viram brigas. Alguém precisa decidir quem tem razão.",c:[
 {e:"jean",l:"Escrever um código de leis",f:[0,1,0],m:{jean:1,gust:-1},p:{raz:1,amb:1},b:"📜",alt:{k:"bronze",f:[1,3,1],m:{jean:2},w:"Voltou do passado: as receitas escritas do bronze deram a base do código. Leis claras e uma cidade maior."},w:"O código acalmou as disputas, mas o povo ainda não sabe ler direito.",h:"depende do que você registrou"},
 {e:"gust",l:"Cantar as histórias dos antepassados",f:[0,1,0],m:{gust:2,jean:-1},p:{raz:-1,amb:-1},w:"As leis viraram canção e todos as sabem de cor, mas mudam a cada versão.",h:"gente"},
 {e:"danilo",l:"Criar uma guarda",f:[-1,0,1],m:{danilo:1,gust:-1},p:{for:1},b:"🛡️",w:"A guarda impôs a ordem. Custa comida e assusta quem discordava.",h:"território, custa comida"},
 {e:"daniel",x:1,req:{ax:"raz",s:-1,min:4},l:"Declarar as leis reveladas pelos deuses",f:[0,2,1],m:{daniel:2,jean:-2},p:{raz:-2},w:"O povo aceitou as leis como sagradas. Ninguém ousa quebrá-las.",h:"gente e território"}]},
{era:2,t:"Mercadores de longe",d:"Caravanas chegam carregadas de sal, tecido e metal, e pedem lugar para negociar.",c:[
 {e:"gust",l:"Abrir uma feira em festa",f:[1,1,0],m:{gust:1,danilo:-1},p:{amb:1,for:-1},b:"🏪",w:"A feira atraiu mercadores e famílias. O cheiro de pão e especiarias encheu a cidade.",h:"comida e gente"},
 {e:"jean",l:"Registrar e taxar o comércio",f:[1,0,1],m:{jean:1,gust:-1},p:{raz:1,amb:1},w:"O registro encheu os celeiros e deu ao mercado um mapa de rotas.",h:"comida e território"},
 {e:"danilo",l:"Escoltar as caravanas",f:[0,0,2],m:{danilo:1,big:-1},p:{for:1,amb:1},w:"As rotas protegidas empurraram sua influência para longe.",h:"território"}]},
{era:2,t:"Estradas ou muralhas?",d:"A cidade cresce e precisa se ligar ao mundo ou se proteger dele.",c:[
 {e:"angelo",l:"Construir estradas",f:[2,0,2],m:{angelo:1,danilo:-1},p:{eng:1,amb:1},b:"🛣️",alt:{k:"oficina",f:[3,0,3],m:{angelo:2},w:"Voltou do passado: as rodas e carroças saídas da oficina do artesão fizeram as estradas rodarem. Comércio e território explodem."},w:"As estradas trouxeram comércio e terreno, mas deixaram a cidade aberta.",h:"comida e território, talvez mais"},
 {e:"danilo",l:"Erguer muralhas",f:[-1,1,1],m:{danilo:2,angelo:-1},p:{for:2},b:"🏰",w:"As muralhas seguraram saqueadores e deram segurança, mas sobrou menos comida.",h:"gente e território"},
 {e:"gust",l:"Festival dos povos",f:[-1,2,0],m:{gust:2,danilo:-1},p:{for:-1,amb:-1},b:"🎭",w:"Viajantes chegaram para a festa e muitos ficaram.",h:"gente, custa comida"},
 {e:"angelo",x:1,req:{ax:"eng",s:1,min:4},l:"Aquedutos e pontes de pedra",f:[2,1,2],m:{angelo:2,big:-1},p:{eng:1},b:"🌉",w:"Pedra sobre pedra: a água correu, o comércio também e a cidade ganhou fama de maravilha.",h:"comida, gente e território"}]},
{era:2,t:"Peste nos bairros",d:"Uma febre se espalha entre as casas amontoadas. Os doentes se contam às dezenas.",c:[
 {e:"big",l:"Quarentena e ervas",f:[-1,0,0],m:{big:2,gust:-1},p:{raz:1,eng:-1},b:"⚕️",w:"Poucos morreram, mas a cidade ficou parada por semanas.",h:"salva gente, custa comida"},
 {e:"daniel",l:"Procissão de súplica",f:[0,-2,0],m:{daniel:1,big:-1},p:{raz:-1},w:"A procissão juntou multidões e espalhou ainda mais a doença.",h:"perde gente"},
 {e:"angelo",l:"Cavar esgotos",f:[-1,1,0],m:{angelo:1,daniel:-1},p:{eng:1},b:"🕳️",w:"A água suja deixou de correr entre as casas e a doença recuou.",h:"gente, custa comida"}]},
{era:2,t:"A herança do general",d:"O general que defendia a cidade morreu. Os soldados querem escolher o sucessor.",c:[
 {e:"danilo",l:"Aclamar um novo general",f:[0,0,1],m:{danilo:2,jean:-1},p:{for:2,amb:1},w:"O exército jurou lealdade ao novo comandante. A cidade ganhou terreno e medo.",h:"território"},
 {e:"jean",l:"Eleger por conselho de cidadãos",f:[0,1,0],m:{jean:1,danilo:-1},p:{raz:1,amb:-1},w:"O conselho escolheu devagar e muitos se sentiram ouvidos.",h:"gente"},
 {e:"gust",l:"Coroar o mais amado pelo povo",f:[0,1,0],m:{gust:1,jean:-1},p:{amb:1,raz:-1},w:"O povo ovacionou o escolhido. Ninguém perguntou se ele sabia governar.",h:"gente"}]},
{era:2,t:"A cidade cresce demais",d:"Há gente demais e comida de menos. Algo precisa ceder.",c:[
 {e:"big",l:"Hortas comunitárias e higiene",f:[2,0,0],m:{big:2,jean:-1},p:{amb:-1,eng:-1},b:"🥬",w:"As hortas alimentaram os bairros e as doenças recuaram.",h:"comida"},
 {e:"daniel",l:"Fundar um templo e um calendário",f:[1,1,0],m:{daniel:2,angelo:-1},p:{raz:-1},b:"🛕",alt:{k:"espirito",f:[2,3,1],m:{daniel:2},w:"Voltou do passado: o antigo ritual da neve virou o primeiro calendário sagrado. O templo atraiu multidões."},w:"O calendário organizou plantio e festas. O templo atraiu fiéis.",h:"comida e gente, talvez mais"},
 {e:"jean",l:"Enviar colonos a novas terras",f:[-1,-2,2],m:{jean:1,big:-1},p:{amb:1,for:1},w:"Os colonos levaram comida e gente, mas abriram terreno novo.",h:"muito território, perde gente"}]},

/* ===== ERA 4: ERA DAS FÉS ===== */
{era:3,t:"Um profeta nas montanhas",d:"Um homem desce das montanhas dizendo ter ouvido a voz do céu. Multidões o seguem.",c:[
 {e:"daniel",l:"Acolher o profeta",f:[-1,2,0],m:{daniel:2,jean:-1},p:{raz:-1,amb:-1},b:"🛐",w:"Os peregrinos chegaram em ondas. A cidade ganhou fiéis e perdeu parte do estoque.",h:"gente, custa comida"},
 {e:"jean",l:"Debater suas ideias em praça pública",f:[0,1,0],m:{jean:1,daniel:-1},p:{raz:1},w:"O debate dividiu o povo, mas ensinou muita gente a pensar. Uma família juntou-se.",h:"gente"},
 {e:"danilo",l:"Prender o profeta",f:[0,-1,1],m:{danilo:1,daniel:-2},p:{for:2},w:"A ordem foi mantida, mas os seguidores murmuram nas ruas.",h:"território, perde gente"},
 {e:"jean",x:1,req:{ax:"raz",s:1,min:4},l:"Transformar o debate em academia",f:[0,2,0],m:{jean:2,daniel:-1},p:{raz:1},b:"🎓",w:"O hábito de debater virou instituição. Estudiosos de longe vieram morar na cidade.",h:"gente"}]},
{era:3,t:"Cruzada ou peregrinação?",d:"Fiéis pedem para levar a fé às terras vizinhas. O modo de fazer isso diz muito sobre vocês.",c:[
 {e:"danilo",l:"Marchar em cruzada",f:[-2,-1,3],m:{danilo:2,big:-1},p:{for:2,raz:-1},w:"Os estandartes avançaram e conquistaram terras, mas deixaram viúvas e despensas vazias.",h:"muito território, custa comida e gente"},
 {e:"daniel",l:"Organizar uma peregrinação pacífica",f:[-1,2,0],m:{daniel:2,danilo:-1},p:{for:-1,raz:-1},w:"Os peregrinos cantaram pelas estradas. Muitos decidiram ficar.",h:"gente, custa comida"},
 {e:"gust",l:"Enviar trovadores pelas estradas",f:[0,1,1],m:{gust:2,jean:-1},p:{amb:1,for:-1},w:"As canções chegaram antes dos exércitos e abriram caminhos.",h:"gente e território"}]},
{era:3,t:"A grande catedral",d:"O povo quer um templo à altura da fé, mas ele será caro e vai durar uma geração.",c:[
 {e:"angelo",l:"Erguer a catedral",f:[-2,1,1],m:{angelo:2,gust:-1},p:{eng:1,raz:-1},b:"⛪",w:"As torres subiram e o povo se sente parte de algo maior. A despensa pagou o preço.",h:"gente e território, custa comida"},
 {e:"jean",l:"Fundar uma escola de monges",f:[0,0,0],m:{jean:2,danilo:-1},p:{raz:1},b:"📚",fl:"escola",pend:"Monges copiam livros na nova escola",w:"Sem ganho hoje, mas as penas já riscam o pergaminho. Isso pode voltar mais tarde.",h:"nada agora… talvez depois"},
 {e:"big",l:"Erguer um hospital de peregrinos",f:[-1,2,0],m:{big:2,angelo:-1},p:{eng:-1,amb:-1},b:"🏥",w:"Os doentes foram cuidados e muitos ficaram como ajudantes.",h:"gente, custa comida"}]},
{era:3,t:"Os anos magros",d:"Três colheitas ruins seguidas. Os celeiros estão vazios e a paciência também.",c:[
 {e:"big",l:"Rotação de culturas",f:[3,0,0],m:{big:1,daniel:-1},p:{raz:1,eng:-1},w:"O campo descansou e voltou a dar. Ninguém acreditou até ver.",h:"muita comida"},
 {e:"daniel",l:"Jejum e orações",f:[2,-1,0],m:{daniel:2,big:-1},p:{raz:-1},w:"O jejum poupou o estoque, mas enfraqueceu os velhos.",h:"comida, perde gente"},
 {e:"danilo",l:"Saquear o vizinho",f:[3,-1,1],m:{danilo:1,daniel:-1},p:{for:2},w:"O saque encheu os celeiros e abriu feridas que não vão fechar.",h:"comida e território, perde gente"}]},
{era:3,t:"Os cavaleiros exigem terra",d:"Os homens de armas querem terras em troca de lealdade, e já falam alto.",c:[
 {e:"danilo",l:"Dar feudos aos cavaleiros",f:[1,0,2],m:{danilo:2,jean:-1},p:{for:1,amb:1,eng:-1},w:"Os cavaleiros juraram lealdade. O campo rendeu, mas o povo agora trabalha para eles.",h:"comida e território"},
 {e:"jean",l:"Pagar com impostos, não com terra",f:[-1,0,0],m:{jean:1,danilo:-2},p:{raz:1,amb:1},w:"Os cofres seguraram os cavaleiros por ora. Eles não esqueceram.",h:"custa comida, irrita Danilo"},
 {e:"gust",l:"Torneios para canalizar a ambição",f:[-1,1,0],m:{gust:2,angelo:-1},p:{for:-1,amb:-1},w:"A rivalidade virou espetáculo. O povo se divertiu e ninguém morreu... muito.",h:"gente, custa comida"}]},
{era:3,t:"A língua dos livros",d:"Escribas discutem em que língua escrever as leis e as histórias: a do povo ou a sagrada.",c:[
 {e:"jean",l:"Escrever na língua do povo",f:[0,2,0],m:{jean:2,daniel:-1},p:{raz:1,amb:-1},alt:{k:"escola",f:[1,3,0],m:{jean:2},w:"Voltou do passado: os monges da escola copiaram centenas de livros. O saber se espalhou depressa."},w:"Os livros passaram a ser lidos nas tavernas, e o saber começou a circular.",h:"gente, talvez mais"},
 {e:"daniel",l:"Manter a língua sagrada",f:[1,0,0],m:{daniel:2,jean:-1},p:{raz:-1},w:"O saber ficou nas mãos dos sacerdotes, e os fiéis pagaram tributo.",h:"comida"},
 {e:"gust",l:"Cantar os épicos nas tavernas",f:[0,1,0],m:{gust:1,jean:-1},p:{amb:-1},w:"Os épicos viraram canções de beber. Todos conhecem os heróis, e ninguém sabe ler.",h:"gente"}]},

/* ===== ERA 5: RAZÃO E VAPOR ===== */
{era:4,t:"A prensa de tipos",d:"Uma máquina de imprimir copia mil livros no tempo que um monge copiava um.",c:[
 {e:"jean",l:"Imprimir livros e panfletos",f:[0,2,0],m:{jean:2,daniel:-1},p:{raz:2},b:"📰",w:"As ideias correram pela cidade mais rápido que os boatos.",h:"gente"},
 {e:"daniel",l:"Licenciar só livros sagrados",f:[1,0,0],m:{daniel:1,jean:-2},p:{raz:-2},w:"A ordem se manteve, os fiéis pagaram e os estudiosos murmuraram.",h:"comida, irrita Jean"},
 {e:"gust",l:"Imprimir canções e peças",f:[0,1,0],m:{gust:2,danilo:-1},p:{raz:1,amb:-1},w:"Cantigas viajaram de cidade em cidade e atraíram público.",h:"gente"}]},
{era:4,t:"O motor a vapor",d:"Uma caldeira move bombas, moinhos e carroças. Quem a controlar, controla a produção.",c:[
 {e:"angelo",l:"Abrir uma fábrica de vapor",f:[3,-1,1],m:{angelo:2,big:-2},p:{eng:2,amb:1},b:"🏭",w:"Produção em escala, mas a fumaça adoece os bairros.",h:"muita comida, perde gente"},
 {e:"big",l:"Regular a fumaça e as águas",f:[1,1,0],m:{big:2,angelo:-1},p:{eng:-1,raz:1},b:"🌳",w:"As máquinas funcionam com limites. Ganhou-se menos, mas ninguém tosse.",h:"comida e gente"},
 {e:"danilo",l:"Construir canhões a vapor",f:[-1,0,2],m:{danilo:2,big:-1},p:{for:2,eng:1},w:"O metal rugiu e as fronteiras recuaram.",h:"território, custa comida"}]},
{era:4,t:"Cidades de operários",d:"Milhares de pessoas trabalham em turnos, moram em cortiços e mal veem o sol.",c:[
 {e:"jean",l:"Abrir escolas para os operários",f:[0,1,0],m:{jean:2,angelo:-1},p:{raz:1,amb:-1},w:"Os filhos dos operários aprenderam a ler e a fazer contas.",h:"gente"},
 {e:"angelo",l:"Mais turnos nas fábricas",f:[3,-1,0],m:{angelo:1,gust:-2},p:{eng:1,amb:1},w:"A produção disparou, assim como o cansaço e as revoltas.",h:"muita comida, perde gente"},
 {e:"gust",l:"Teatros e bailes populares",f:[-1,2,0],m:{gust:2,angelo:-1},p:{amb:-1},b:"🎭",w:"O povo trabalhou e dançou. A cidade respira.",h:"gente, custa comida"}]},
{era:4,t:"O mapa do mundo",d:"Navios de longo curso voltam com especiarias, ouro e histórias sobre terras desconhecidas.",c:[
 {e:"danilo",l:"Montar uma frota de conquista",f:[-1,-1,3],m:{danilo:2,daniel:-1},p:{for:2,amb:2},b:"⚓",w:"Os navios plantaram bandeiras e trouxeram riquezas.",h:"muito território, custa comida e gente"},
 {e:"jean",l:"Enviar uma expedição científica",f:[0,0,2],m:{jean:2,danilo:-1},p:{raz:2},w:"Mapas, plantas e animais novos chegaram. O mundo ficou mais conhecido.",h:"território"},
 {e:"gust",l:"Enviar uma embaixada cultural",f:[0,2,1],m:{gust:2,angelo:-1},p:{for:-1},w:"Músicos e poetas tornaram sua cidade querida em portos distantes.",h:"gente e território"},
 {e:"gust",x:1,req:{ax:"for",s:-1,min:4},l:"Criar uma rede de amizade entre povos",f:[2,3,1],m:{gust:2,danilo:-1},p:{for:-1,amb:-1},w:"Sua fama de povo pacífico abriu portos: trocas justas, aliados e casa cheia.",h:"comida, gente e território"}]},
{era:4,t:"Revoltas por pão",d:"A multidão cerca os celeiros. O preço do pão dobrou e a paciência acabou.",c:[
 {e:"danilo",l:"Reprimir a multidão",f:[0,-2,0],m:{danilo:1,gust:-2},p:{for:2},w:"A ordem voltou a ferro e fogo. A cidade ficou em silêncio e com menos gente.",h:"perde gente"},
 {e:"big",l:"Distribuir grãos do celeiro",f:[-2,1,0],m:{big:2,angelo:-1},p:{amb:-1},w:"A multidão se dispersou satisfeita e o celeiro ficou vazio.",h:"gente, custa comida"},
 {e:"jean",l:"Convocar um parlamento de representantes",f:[0,1,0],m:{jean:2,danilo:-1},p:{raz:1,amb:-1},b:"🏛️",w:"Pela primeira vez, o povo foi ouvido na mesa do governo.",h:"gente"},
 {e:"big",x:1,req:{ax:"amb",s:-1,min:4},l:"Criar celeiros comuns e cooperativas",f:[2,2,0],m:{big:2,angelo:-1},p:{amb:-1},b:"🌾",w:"Os bairros se organizaram, dividiram o estoque e ninguém passou fome.",h:"comida e gente"}]},
{era:4,t:"A dúvida sobre os céus",d:"Estudiosos afirmam que a terra gira em torno do sol. Os sacerdotes protestam.",c:[
 {e:"jean",l:"Apoiar os astrônomos",f:[0,1,0],m:{jean:2,daniel:-2},p:{raz:2},w:"O debate abriu novos caminhos e escandalizou os devotos.",h:"gente, irrita Daniel"},
 {e:"daniel",l:"Defender a tradição",f:[1,0,0],m:{daniel:2,jean:-2},p:{raz:-2},w:"A fé ficou firme e as dúvidas, escondidas. Os fiéis ofertaram pão.",h:"comida, irrita Jean"},
 {e:"angelo",l:"Construir um observatório",f:[-1,0,1],m:{angelo:1,daniel:-1},p:{raz:1,eng:1},b:"🔭",w:"A torre de observação virou orgulho da cidade.",h:"território, custa comida"}]}];

/* Acasos: eventos extras sorteados 1 por era, dentro da faixa ea=[eraMin,eraMax] */
const ACASOS=[
{ea:[0,4],t:"Um cometa no céu",d:"Uma estrela de cauda longa cruza a noite. Ninguém dorme.",c:[
 {e:"daniel",l:"Ler o cometa como presságio",f:[0,1,0],m:{daniel:1,jean:-1},p:{raz:-1},w:"O povo se reuniu para rezar sob o cometa. Mais gente apareceu para ouvir.",h:"gente"},
 {e:"jean",l:"Registrar a trajetória",f:[0,0,0],m:{jean:1,daniel:-1},p:{raz:1},w:"Nada mudou hoje, mas o céu agora tem anotações e o povo tem menos medo.",h:"só filosofia e humor"},
 {e:"gust",l:"Compor uma canção do cometa",f:[0,1,0],m:{gust:1,danilo:-1},p:{amb:-1},w:"A canção correu de aldeia em aldeia e trouxe curiosos.",h:"gente"}]},
{ea:[0,4],t:"Colheita farta",d:"O ano foi generoso e os celeiros estão cheios. Há sobra.",c:[
 {e:"big",l:"Estocar o excedente",f:[3,0,0],m:{big:1,gust:-1},p:{raz:1,amb:-1},w:"Os celeiros fecharam cheios e ninguém teme o próximo inverno.",h:"muita comida"},
 {e:"gust",l:"Grande festa da colheita",f:[1,2,0],m:{gust:2,big:-1},p:{amb:-1},w:"Dança, vinho e riso. Famílias vizinhas pediram para ficar.",h:"gente e um pouco de comida"},
 {e:"angelo",l:"Trocar o excesso por terras",f:[-1,0,2],m:{angelo:1,danilo:-1},p:{amb:1,eng:1},w:"Os vizinhos cederam terra em troca de grãos.",h:"território, custa comida"}]},
{ea:[0,4],t:"O viajante ferido",d:"Um estranho chega à aldeia sangrando e pede abrigo.",c:[
 {e:"big",l:"Curar o viajante",f:[-1,1,0],m:{big:1,danilo:-1},p:{for:-1,amb:-1},w:"Ele sobreviveu e trouxe a família para viver na aldeia.",h:"gente, custa comida"},
 {e:"danilo",l:"Interrogá-lo sobre as estradas",f:[0,0,1],m:{danilo:1,big:-1},p:{for:1},w:"Ele contou o que sabia sobre rotas e vizinhos. Você ganhou um mapa na cabeça.",h:"território"},
 {e:"jean",l:"Aprender suas histórias",f:[0,0,0],m:{jean:1,danilo:-1},p:{raz:1},w:"Nada mudou hoje, mas Jean aprendeu muito sobre o mundo além da fronteira.",h:"só filosofia e humor"}]},
{ea:[0,3],t:"Tempestade de granizo",d:"Pedras de gelo despencam sobre os campos em plena maturação.",c:[
 {e:"angelo",l:"Cobrir os campos com telhados",f:[1,0,0],m:{angelo:1,daniel:-1},p:{eng:1},w:"Os telhados improvisados salvaram metade da safra.",h:"comida"},
 {e:"daniel",l:"Rezar pelo perdão dos céus",f:[-1,1,0],m:{daniel:1,angelo:-1},p:{raz:-1},w:"O povo se uniu em oração. A colheita perdida custou caro, mas os fiéis cresceram.",h:"gente, custa comida"},
 {e:"big",l:"Replantar variedades resistentes",f:[0,0,0],m:{big:1,gust:-1},p:{raz:1,eng:-1},w:"Big escolheu as plantas mais fortes. A próxima safra será melhor, mas hoje ninguém ganhou nada.",h:"só filosofia e humor"}]},
{ea:[1,4],t:"A grande seca",d:"Faz meses que não chove. Os poços secam e o gado morre.",c:[
 {e:"angelo",l:"Cavar poços profundos",f:[-1,0,1],m:{angelo:2,daniel:-1},p:{eng:2},w:"A água voltou nas profundezas e a cidade ganhou um novo bairro junto ao poço.",h:"território, custa comida"},
 {e:"daniel",l:"Fazer a procissão da chuva",f:[0,1,0],m:{daniel:1,jean:-1},p:{raz:-1},w:"A chuva veio no sétimo dia, e o povo creu.",h:"gente"},
 {e:"big",l:"Racionar a água e a comida",f:[1,-1,0],m:{big:1,gust:-1},p:{raz:1,amb:-1},w:"Ninguém passou sede, mas os mais fracos não aguentaram.",h:"comida, perde gente"}]},
{ea:[1,4],t:"Bandidos nas estradas",d:"Viajantes e mercadores chegam assustados: grupos armados controlam as passagens.",c:[
 {e:"danilo",l:"Perseguir os bandidos",f:[0,-1,1],m:{danilo:1,gust:-1},p:{for:1},w:"A estrada ficou segura, mas houve baixas.",h:"território, perde gente"},
 {e:"gust",l:"Recrutar os bandidos como músicos",f:[-1,1,0],m:{gust:2,danilo:-1},p:{for:-1,amb:-1},w:"Os bandidos viraram uma trupe barulhenta. Há quem diga que roubam menos.",h:"gente, custa comida"},
 {e:"jean",l:"Pagar um pedágio justo",f:[-1,0,1],m:{jean:1,danilo:-1},p:{raz:1,amb:1},w:"O pedágio comprou paz e as estradas se abriram.",h:"território, custa comida"}]},
{ea:[1,4],t:"Duas aldeias pedem proteção",d:"Aldeias vizinhas aceitam se unir a você, mas disputam entre si.",c:[
 {e:"danilo",l:"Proteger só a mais forte",f:[0,1,2],m:{danilo:1,big:-1},p:{for:1,amb:1},w:"A aldeia forte se juntou a você e a outra ficou para trás.",h:"território e gente"},
 {e:"big",l:"Aceitar as duas e dividir recursos",f:[-2,3,0],m:{big:1,danilo:-1},p:{amb:-1},w:"Há mais bocas na mesa e mais braços nos campos.",h:"muita gente, custa comida"},
 {e:"jean",l:"Mediar um acordo entre elas",f:[0,0,1],m:{jean:1,gust:-1},p:{raz:1,amb:-1},w:"O acordo foi escrito e respeitado. Seu nome ficou para a história.",h:"território"}]}];

/* O Grande Mal nasce do polo dominante da filosofia no fim do jogo.
   Cada resposta exige um recurso (r: 0 comida, 1 gente, 2 território) em quantidade min
   e que o eterno responsável (e) tenha humor >= 3. */
const MAL={
"for+":{n:"O Senhor da Guerra",ic:"⚔️",d:"O general mais bem-sucedido já não obedece a ninguém. Os exércitos vivem de guerra e a guerra precisa de novos inimigos.",c:[
 {e:"danilo",l:"Derrotá-lo numa batalha final",r:1,min:18,ok:"Seu exército, leal até o fim, esmagou o usurpador. A guerra acabou onde começou."},
 {e:"jean",l:"Impor uma constituição ao general",r:2,min:17,ok:"O general aceitou limites escritos: as terras que ele cobiçava já estavam presas a leis."},
 {e:"gust",l:"Cantar a paz diante dos exércitos",r:0,min:11,ok:"Os soldados largaram as lanças ao ouvir canções de casa. O general ficou sozinho."}],
 ko:"A guerra devorou o que havia. Faltou o necessário para pará-la."},
"for-":{n:"A Inércia Mansa",ic:"🕊️",d:"Tanto tempo de paz desacostumou a sociedade a se defender. Um vizinho faminto percebeu e começou a marchar.",c:[
 {e:"danilo",l:"Armar às pressas uma milícia",r:1,min:18,ok:"A milícia improvisada surpreendeu os invasores e a paz sobreviveu com cicatrizes."},
 {e:"gust",l:"Receber os invasores com festa",r:0,min:12,ok:"Os invasores, famintos, comeram à sua mesa e acabaram ficando como vizinhos."},
 {e:"jean",l:"Propor uma aliança por escrito",r:2,min:17,ok:"A aliança foi firmada: os invasores aceitaram trocar a espada por tratados."}],
 ko:"Faltou força para defender a paz que vocês tanto amavam."},
"raz+":{n:"A Razão Fria",ic:"📚",d:"A burocracia cresceu tanto que trata as pessoas como números. As planilhas decidem quem come e quem espera.",c:[
 {e:"gust",l:"Devolver a voz ao povo com festa e canto",r:1,min:18,ok:"O povo voltou às ruas e lembrou a todos que as contas existem para servir gente."},
 {e:"daniel",l:"Reabrir os templos e os ritos antigos",r:0,min:11,ok:"Os rituais devolveram um sentido que a razão sozinha não dava."},
 {e:"big",l:"Colocar o cuidado acima dos números",r:2,min:17,ok:"Big reorganizou as cidades em torno de quem vive nelas, e não de quem as mede."}],
 ko:"A máquina de contar continuou contando enquanto a sociedade se apagava."},
"raz-":{n:"O Dogma",ic:"🔮",d:"A tradição virou lei de ferro. Quem pergunta é calado e livros ficam queimando nas praças.",c:[
 {e:"jean",l:"Esconder e copiar os livros proibidos",r:2,min:17,ok:"Os livros sobreviveram nas paredes das casas. Quando o dogma caiu, o saber voltou."},
 {e:"gust",l:"Satirizar o dogma nas ruas",r:1,min:18,ok:"O riso é difícil de prender: o dogma perdeu a seriedade e depois o poder."},
 {e:"angelo",l:"Construir universidades longe do alcance dos sacerdotes",r:0,min:12,ok:"As universidades nasceram do outro lado das montanhas. O dogma ficou olhando."}],
 ko:"O dogma venceu e o pensamento foi calado para sempre."},
"amb+":{n:"A Ganância",ic:"🏛️",d:"Poucos acumulam tudo. A elite compra a cidade casa por casa, enquanto o povo trabalha por migalhas.",c:[
 {e:"big",l:"Distribuir celeiros e terras ao povo",r:0,min:12,ok:"A partilha desarmou a elite: com o povo bem alimentado, a ganância perdeu força."},
 {e:"jean",l:"Criar leis contra os monopólios",r:2,min:17,ok:"As novas leis dividiram o poder. Ricos e pobres voltaram a se olhar nos olhos."},
 {e:"danilo",l:"Prender os maiores acumuladores",r:1,min:18,ok:"A guarda tomou os cofres e devolveu o povo ao trabalho com a cabeça erguida."}],
 ko:"A ganância engoliu tudo. Sobrou ouro, e ninguém."},
"amb-":{n:"A Estagnação",ic:"🤝",d:"Ninguém ousa mudar nada para não ferir ninguém. A sociedade cobre o próprio futuro com cobertor.",c:[
 {e:"angelo",l:"Construir algo grande que ninguém ousava",r:2,min:17,ok:"A grande obra acordou o povo: mudar era possível, e útil."},
 {e:"jean",l:"Estimular a invenção com prêmios",r:0,min:11,ok:"As ideias brotaram em oficinas e a sociedade respirou novamente."},
 {e:"danilo",l:"Abrir as fronteiras a novos povos",r:1,min:18,ok:"Novos rostos trouxeram ideias novas e a estagnação acabou."}],
 ko:"A sociedade ficou como estava até o dia em que não havia mais nada para conservar."},
"eng+":{n:"O Fumo Eterno",ic:"⚙️",d:"As máquinas nunca param. O ar escureceu, os rios mudaram de cor e as chaminés pedem mais carvão.",c:[
 {e:"big",l:"Desligar as máquinas e limpar a cidade",r:1,min:18,ok:"O ar clareou. Big mostrou que máquina boa é a que serve a quem respira."},
 {e:"angelo",l:"Inventar máquinas limpas",r:2,min:17,ok:"O engenho que causou o mal também o resolveu, com muito suor e boas ideias."},
 {e:"daniel",l:"Chamar o povo a repensar o que é suficiente",r:0,min:11,ok:"Um grande rito coletivo moderou o apetite das chaminés e devolveu o céu."}],
 ko:"O fumo cobriu tudo. As máquinas seguem funcionando sozinhas, sem quem as ouça."},
"eng-":{n:"A Terra Cobra",ic:"🌿",d:"Uma sociedade tão devota da natureza esqueceu como se defender dela. Uma seca, uma enchente e uma praga chegam juntas.",c:[
 {e:"angelo",l:"Construir diques, canais e silos às pressas",r:2,min:17,ok:"As obras improvisadas seguraram a cheia e salvaram o que importava."},
 {e:"jean",l:"Estudar as pragas e responder com método",r:1,min:18,ok:"O método venceu o medo: a praga foi entendida e contida."},
 {e:"danilo",l:"Organizar o povo em brigadas de emergência",r:0,min:12,ok:"As brigadas agiram com disciplina e a catástrofe foi contida."}],
 ko:"A terra cobrou tudo de uma vez, e vocês não tinham o que oferecer."}};

/* ===== v3: situações levantadas por um Eterno =====
   by  = eterno que levanta a questão (ele "fala" na tela)
   say = fala dele, em primeira pessoa
   all = índices das alternativas que beneficiam a sociedade como um todo
   Quem é beneficiado nas outras alternativas é o eterno em `e` (se for o mesmo de `by`, é ele mesmo). */
ERAS[0].nova="Só três coisas importam: 🍞 comida, 👥 gente e 🗺️ território. Os eternos com ❗ querem falar com você: escute um, entenda o problema dele e decida. Cada escolha também molda a 🧭 filosofia da sociedade.";
const VOZ={
"O inverno chega cedo":{by:"big",all:[0],say:"A neve cobriu as trilhas e o estoque de carne mal dura uma lua. Se faltar comida, nem as minhas ervas seguram o grupo. O que fazemos?"},
"Estranhos na fronteira":{by:"danilo",all:[1],say:"Um grupo desconhecido nos observa da mata há dias. Não sei se vieram em paz. Preciso saber o que fazer com eles."},
"Disputa pelo melhor trecho do rio":{by:"gust",all:[0],say:"Dois clãs do nosso próprio grupo quase se pegaram na beira do rio. Detesto ver a gente brigando. Alguém tem que resolver isso."},
"Primeiras sementes":{by:"angelo",all:[2],say:"Grãos caídos brotam onde acampamos. Eu consigo cercar um pedaço e fazer um campo, mas vai custar. O que você acha?"},
"O filhote de lobo":{by:"daniel",all:[0],say:"As crianças trouxeram um filhote de lobo ferido. Os espíritos não mandam sinais à toa. Precisamos decidir o que ele será para nós."},
"As pinturas da caverna":{by:"jean",all:[0],say:"Alguém desenhou animais na parede da caverna e o grupo se reuniu ao redor. Isso é uma forma de guardar o que sabemos. Como usamos?"},
"Veio de cobre na montanha":{by:"angelo",all:[1],say:"Achei pedras verdes brilhando na encosta. Derretidas, viram ferramentas. Posso abrir uma mina, mas o que fazemos com isso?"},
"Mensageiros da tribo vizinha":{by:"jean",all:[2],say:"Os estranhos voltaram, agora em dezenas. Se eu entendesse a língua deles, saberíamos o que querem. Como recebê-los?"},
"Disputa pelo cobre":{by:"danilo",all:[0],say:"Dois grupos reivindicam a mesma mina e já voaram pedras. Se não impusermos uma solução, vão se matar."},
"Fogo na aldeia":{by:"big",all:[1],say:"Uma faísca do forno incendiou as cabanas! Há queimados chorando e a fumaça ainda sobe. Preciso de uma decisão agora."},
"Os rios transbordam":{by:"daniel",all:[2],say:"O rio está subindo e leva as margens. Sinto que ele está zangado conosco. O que fazemos?"},
"O artesão que ninguém entende":{by:"gust",all:[0],say:"Um forasteiro faz engenhocas esquisitas e fala sozinho. Ele me fascina! Mas o povo tem medo. O que fazemos com ele?"},
"A cidade pede leis":{by:"jean",all:[1],say:"As brigas por terra e comida aumentam. Sem regras, ninguém sabe quem tem razão. Como organizamos a cidade?"},
"Mercadores de longe":{by:"gust",all:[1],say:"Caravanas chegaram carregadas de sal e tecidos! Pedem lugar para negociar. Que festa pode sair disso!"},
"Estradas ou muralhas?":{by:"angelo",all:[2],say:"A cidade cresce e eu vejo duas saídas: ligar tudo com estradas ou fechar tudo com muros. Qual é o nosso caminho?"},
"Peste nos bairros":{by:"big",all:[2],say:"Uma febre corre pelas casas amontoadas e os doentes já passam de dezenas. Preciso de apoio para conter isso."},
"A herança do general":{by:"danilo",all:[1],say:"Nosso general morreu e os soldados querem escolher o sucessor. Se isso sair do controle, vem guerra civil."},
"A cidade cresce demais":{by:"daniel",all:[0],say:"Há gente demais e comida de menos. Os fiéis rezam, mas a barriga fala mais alto. Como organizamos isso?"},
"Um profeta nas montanhas":{by:"daniel",all:[1],say:"Um homem desceu das montanhas dizendo ter ouvido o céu, e multidões o seguem. Sinto que ele fala de algo verdadeiro... ou perigoso."},
"Cruzada ou peregrinação?":{by:"danilo",all:[1],say:"Os fiéis querem levar a fé às terras vizinhas. Isso pode ser feito com espadas ou com sandálias. Você decide."},
"A grande catedral":{by:"angelo",all:[2],say:"O povo quer um templo à altura da fé. Posso projetá-lo, mas vai levar uma geração e custar caro."},
"Os anos magros":{by:"big",all:[1],say:"Três colheitas ruins seguidas! Os celeiros estão vazios e o povo desconfia. Preciso de ajuda."},
"Os cavaleiros exigem terra":{by:"danilo",all:[2],say:"Meus cavaleiros exigem terra em troca de lealdade, e já falam alto. Preciso de uma resposta para eles."},
"A língua dos livros":{by:"jean",all:[2],say:"Os escribas discutem em que língua escrever as leis: a do povo ou a sagrada. Isso decide quem poderá aprender."},
"A prensa de tipos":{by:"jean",all:[2],say:"Uma máquina agora copia mil livros no tempo em que um monge copiava um! Isso muda tudo. O que fazemos com ela?"},
"O motor a vapor":{by:"angelo",all:[1],say:"Minha caldeira move bombas, moinhos e carroças. Quem a controlar, controla a produção. O que fazemos com ela?"},
"Cidades de operários":{by:"angelo",all:[0],say:"Milhares trabalham em turnos nas minhas fábricas e moram em cortiços. Rende muito, mas já tem gente reclamando."},
"O mapa do mundo":{by:"danilo",all:[1],say:"Os navios voltam com ouro e histórias de terras desconhecidas. Eu posso conquistá-las. Mas há outras formas."},
"Revoltas por pão":{by:"big",all:[2],say:"A multidão cerca os celeiros porque o pão dobrou de preço. Se não agirmos agora, a cidade pega fogo."},
"A dúvida sobre os céus":{by:"daniel",all:[2],say:"Estudiosos dizem que a terra gira em volta do sol. Se isso é verdade, como fica o que ensinamos aos fiéis?"},
"Um cometa no céu":{by:"daniel",all:[2],say:"Uma estrela de cauda longa cruzou o céu e ninguém dorme. Os espíritos querem nos dizer algo."},
"Colheita farta":{by:"big",all:[1],say:"O ano foi generoso e os celeiros estão cheios. Mas sobra comida, e o que sobra precisa de destino."},
"O viajante ferido":{by:"big",all:[2],say:"Um estranho chegou sangrando à aldeia e pede abrigo. Posso curá-lo, mas há quem desconfie dele."},
"Tempestade de granizo":{by:"angelo",all:[2],say:"Pedras de gelo despencam sobre os campos em plena maturação! Precisamos salvar o que der."},
"A grande seca":{by:"angelo",all:[2],say:"Faz meses que não chove, os poços estão secos e o gado morre. Preciso de uma decisão."},
"Bandidos nas estradas":{by:"danilo",all:[2],say:"Viajantes chegam aterrorizados: grupos armados controlam as passagens. Meus homens podem agir, mas há outros caminhos."},
"Duas aldeias pedem proteção":{by:"big",all:[2],say:"Duas aldeias vizinhas aceitam se unir a nós, mas se odeiam. Muita gente, pouca comida. O que você decide?"}};
EV.concat(ACASOS).forEach(ev=>{const v=VOZ[ev.t];if(!v){console.warn("sem VOZ:",ev.t);return}
 ev.by=v.by;ev.say=v.say;v.all.forEach(i=>{ev.c[i].all=true})});
