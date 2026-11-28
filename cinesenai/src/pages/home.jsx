import { useState } from "react";
import "./Home.css";
import { FilmeCard } from "../components/FilmeCard";

const GENERO_LABELS = {
  ACAO: "Ação",
  COMEDIA: "Comédia",
  DRAMA: "Drama",
  TERROR: "Terror",
  ROMANCE: "Romance",
  FICCAO_CIENTIFICA: "Ficção Científica",
  ANIMACAO: "Animação",
  DOCUMENTARIO: "Documentário",
  SUSPENSE: "Suspense",
  DORAMA: "Dorama",
  ESPORTE: "Esporte",
  CULT: "Cult",
  AVENTURA: "Aventura",
  MUSICAL: "Musical",
};

const filmes = [
  {
    id: 1,
    titulo: "Duna: Parte Dois",
    genero: "FICCAO_CIENTIFICA",
    duracaoMinutos: 166,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    descricao: "Paul Atreides une-se aos Fremen em busca de vingança.",
  },
  {
    id: 2,
    titulo: "Divertida Mente 2",
    genero: "ANIMACAO",
    duracaoMinutos: 96,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg",
    descricao: "Riley entra na adolescência e novas emoções chegam.",
  },
  {
    id: 3,
    titulo: "Oppenheimer",
    genero: "DRAMA",
    duracaoMinutos: 180,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    descricao: "A história do pai da bomba atômica.",
  },
  {
    id: 4,
    titulo: "Interestelar",
    genero: "FICCAO_CIENTIFICA",
    duracaoMinutos: 169,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    descricao:
      "Exploradores viajam através de um buraco de minhoca para salvar a humanidade.",
  },
  {
    id: 5,
    titulo: "Batman",
    genero: "ACAO",
    duracaoMinutos: 176,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    descricao:
      "Bruce Wayne investiga uma série de crimes cometidos pelo Charada em Gotham.",
  },
  {
    id: 6,
    titulo: "Parasita",
    genero: "SUSPENSE",
    duracaoMinutos: 132,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    descricao:
      "Uma família desempregada infiltra-se gradualmente na rotina de uma casa rica.",
  },
  {
    id: 7,
    titulo: "Homem-Aranha: Através do Aranhaverso",
    genero: "ANIMACAO",
    duracaoMinutos: 140,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg",
    descricao:
      "Miles Morales viaja pelo multiverso e enfrenta uma equipe de Pessoas-Aranha.",
  },
  {
    id: 8,
    titulo: "John Wick 4: Baba Yaga",
    genero: "ACAO",
    duracaoMinutos: 169,
    urlPoster: "https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg",
    descricao:
      "John Wick enfrenta a Alta Cúpula em busca de sua liberdade definitiva.",
  },
  {
    id: 9,
    titulo: "Coringa",
    genero: "DRAMA",
    duracaoMinutos: 122,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    descricao:
      "Um comediante fracassado mergulha na loucura e inicia uma revolução em Gotham.",
  },
  {
    id: 10,
    titulo: "Vingadores: Ultimato",
    genero: "ACAO",
    duracaoMinutos: 181,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    descricao:
      "Os heróis restantes se reúnem para reverter as ações de Thanos.",
  },
  {
    id: 11,
    titulo: "O Poderoso Chefão",
    genero: "CRIME",
    duracaoMinutos: 175,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
    descricao:
      "O patriarca de uma dinastia do crime transfere o controle de seu império ao filho.",
  },
  {
    id: 12,
    titulo: "A Origem",
    genero: "FICCAO_CIENTIFICA",
    duracaoMinutos: 148,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    descricao:
      "Um ladrão especializado em extrair segredos do subconsciente recebe uma missão inversa.",
  },
  {
    id: 13,
    titulo: "Deadpool & Wolverine",
    genero: "COMEDIA",
    duracaoMinutos: 128,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg",
    descricao:
      "Wade Wilson se une a um relutante Wolverine para salvar seu universo.",
  },
  {
    id: 14,
    titulo: "Top Gun: Maverick",
    genero: "ACAO",
    duracaoMinutos: 131,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg",
    descricao:
      "Pete Mitchell treina uma nova geração de pilotos para uma missão arriscada.",
  },
  {
    id: 15,
    titulo: "Um Lugar Silencioso",
    genero: "TERROR",
    duracaoMinutos: 90,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/nAU74GmpUk7t5iklEp3bufwDq4n.jpg",
    descricao:
      "Uma família precisa viver em silêncio absoluto para escapar de criaturas que caçam pelo som.",
  },
  {
    id: 16,
    titulo: "La La Land: Cantando Estações",
    genero: "ROMANCE",
    duracaoMinutos: 128,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg",
    descricao:
      "Um pianista de jazz e uma aspirante a atriz se apaixonam enquanto perseguem seus sonhos em Los Angeles.",
  },
  {
    id: 17,
    titulo: "A Viagem de Chihiro",
    genero: "ANIMACAO",
    duracaoMinutos: 125,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
    descricao:
      "Uma garota entra em um mundo mágico governado por espíritos e precisa salvar seus pais.",
  },
  {
    id: 18,
    titulo: "Corra!",
    genero: "TERROR",
    duracaoMinutos: 104,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/tFXcEccSQMf3lfhfXKSU9iRBpa3.jpg",
    descricao:
      "Um jovem descobre segredos perturbadores ao conhecer a família de sua namorada.",
  },
  {
    id: 19,
    titulo: "O Senhor dos Anéis: O Retorno do Rei",
    genero: "FANTASIA",
    duracaoMinutos: 201,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg",
    descricao:
      "Gandalf e Aragorn lideram o mundo dos homens contra o exército de Sauron.",
  },
  {
    id: 20,
    titulo: "Pulp Fiction: Tempo de Violência",
    genero: "CRIME",
    duracaoMinutos: 154,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
    descricao:
      "As vidas de dois assassinos de aluguel, um boxeador e um gângster se entrelaçam em Los Angeles.",
  },
  {
    id: 21,
    titulo: "Um Sonho de Liberdade",
    genero: "DRAMA",
    duracaoMinutos: 142,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
    descricao:
      "Dois homens presos criam um laço forte ao longo de vários anos, encontrando consolo e redenção.",
  },
  {
    id: 22,
    titulo: "Batman: O Cavaleiro das Trevas",
    genero: "ACAO",
    duracaoMinutos: 152,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    descricao:
      "Batman enfrenta o caos instalado em Gotham pelo criminoso conhecido como Coringa.",
  },
  {
    id: 23,
    titulo: "Matrix",
    genero: "FICCAO_CIENTIFICA",
    duracaoMinutos: 136,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    descricao:
      "Um hacker descobre a verdadeira natureza de sua realidade e seu papel na guerra contra seus controladores.",
  },
  {
    id: 24,
    titulo: "Clube da Luta",
    genero: "DRAMA",
    duracaoMinutos: 139,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
    descricao:
      "Um trabalhador de escritório insone e um fabricante de sabão formam um clube de luta clandestino.",
  },
  {
    id: 25,
    titulo: "Forrest Gump: O Contador de Histórias",
    genero: "DRAMA",
    duracaoMinutos: 142,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg",
    descricao:
      "As décadas de vida de um homem simples do Alabama que testemunha momentos históricos dos EUA.",
  },
  {
    id: 26,
    titulo: "O Senhor dos Anéis: A Sociedade do Anel",
    genero: "FANTASIA",
    duracaoMinutos: 178,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg",
    descricao:
      "Um jovem hobbit recebe a missão de destruir um anel poderoso antes que caia nas mãos do Senhor do Escuro.",
  },
  {
    id: 27,
    titulo: "O Senhor dos Anéis: As Duas Torres",
    genero: "FANTASIA",
    duracaoMinutos: 179,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/5VTN0pR8gcqV3EPUHHfMGnJYN9L.jpg",
    descricao:
      "Enquanto Frodo e Sam seguem rumo a Mordor, a Sociedade dividida enfrenta os exércitos de Saruman.",
  },
  {
    id: 28,
    titulo: "Star Wars: Episódio V - O Império Contra-Ataca",
    genero: "FICCAO_CIENTIFICA",
    duracaoMinutos: 124,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/nNAeTmF4CtdSgMDplXTDPOpYzsX.jpg",
    descricao:
      "Após a destruição da Estrela da Morte, as forças imperiais perseguem a Aliança Rebelde pela galáxia.",
  },
  {
    id: 29,
    titulo: "Gladiador",
    genero: "ACAO",
    duracaoMinutos: 155,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
    descricao:
      "Um ex-general romano busca vingança contra o imperador corrupto que assassinou sua família.",
  },
  {
    id: 30,
    titulo: "O Silêncio dos Inocentes",
    genero: "SUSPENSE",
    duracaoMinutos: 118,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/uS9m8OBk1A8eM9I042bx8XXpqAq.jpg",
    descricao:
      "Uma jovem agente do FBI busca a ajuda de um brilhante assassino canibal preso para capturar outro serial killer.",
  },
  {
    id: 31,
    titulo: "Seven: Os Sete Crimes Capitais",
    genero: "CRIME",
    duracaoMinutos: 127,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/6yoghtyTpznpBik8EngEmJskVUO.jpg",
    descricao:
      "Dois detetives caçam um assassino em série que usa os sete pecados capitais como motivação.",
  },
  {
    id: 32,
    titulo: "Cidade de Deus",
    genero: "CRIME",
    duracaoMinutos: 130,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/k7eYdWvhYQyRQoU2TB2A2Xu2TfD.jpg",
    descricao:
      "Nas favelas do Rio de Janeiro, os caminhos de dois jovens divergem entre a fotografia e o crime organizado.",
  },
  {
    id: 33,
    titulo: "O Rei Leão",
    genero: "ANIMACAO",
    duracaoMinutos: 88,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg",
    descricao:
      "O jovem príncipe leão Simba foge de seu reino após a morte de seu pai, mas retorna para reivindicar o trono.",
  },
  {
    id: 34,
    titulo: "De Volta para o Futuro",
    genero: "FICCAO_CIENTIFICA",
    duracaoMinutos: 116,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/fNOH9f1aA7XRTzl1sAOx9iF553Q.jpg",
    descricao:
      "Um adolescente viaja acidentalmente para o ano de 1955 em um DeLorean modificado e precisa garantir o encontro de seus pais.",
  },
  {
    id: 35,
    titulo: "Whiplash: Em Busca da Perfeição",
    genero: "DRAMA",
    duracaoMinutos: 107,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/7fn624j5lj3xTme2SgiLCeuedmO.jpg",
    descricao:
      "Um jovem baterista de jazz enfrenta os métodos abusivos de um implacável maestro de conservatório.",
  },
  {
    id: 36,
    titulo: "Os Infiltrados",
    genero: "CRIME",
    duracaoMinutos: 151,
    urlPoster: "https://image.tmdb.org/t/p/w500/nT97ifVT2J1yMQmeq20Qblg61T.jpg",
    descricao:
      "Um policial disfarçado e um informante da máfia tentam identificar um ao outro dentro da polícia de Boston.",
  },
  {
    id: 37,
    titulo: "O Grande Truque",
    genero: "SUSPENSE",
    duracaoMinutos: 130,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/tRNlZbgNCNOpLpbPEz5L8G8A0JN.jpg",
    descricao:
      "Após um acidente trágico, dois mágicos rivais em Londres entram em uma obsessiva batalha para criar a ilusão suprema.",
  },
  {
    id: 38,
    titulo: "Django Livre",
    genero: "ACAO",
    duracaoMinutos: 165,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/7oWY8VDWW7thTzWh3OKYRkWUlD5.jpg",
    descricao:
      "Com a ajuda de um caçador de recompensas alemão, um escravo liberto parte para resgatar sua esposa.",
  },
  {
    id: 39,
    titulo: "Bastardos Inglórios",
    genero: "ACAO",
    duracaoMinutos: 153,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/7sfbEnaARXDDhKm0CZ7D7uc2sbo.jpg",
    descricao:
      "Na França ocupada pelos nazistas, um grupo de soldados judeus-americanos planeja assassinar líderes do Terceiro Reich.",
  },
  {
    id: 40,
    titulo: "O Lobo de Wall Street",
    genero: "COMEDIA",
    duracaoMinutos: 180,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/34m2tygAYBGqA9MXKhRDtzYd4MR.jpg",
    descricao:
      "A ascensão e queda de Jordan Belfort, um corretor da bolsa de Nova York envolvido em fraudes e excessos.",
  },
  {
    id: 41,
    titulo: "Mad Max: Estrada da Fúria",
    genero: "ACAO",
    duracaoMinutos: 120,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg",
    descricao:
      "Em um deserto pós-apocalíptico, Max se une a Imperatriz Furiosa para fugir de um tirano e seu exército.",
  },
  {
    id: 42,
    titulo: "Blade Runner 2049",
    genero: "FICCAO_CIENTIFICA",
    duracaoMinutos: 164,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg",
    descricao:
      "Um jovem blade runner desenterra um segredo enterrado há muito tempo que pode mergulhar a sociedade no caos.",
  },
  {
    id: 43,
    titulo: "A Chegada",
    genero: "FICCAO_CIENTIFICA",
    duracaoMinutos: 116,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/x2FJsf1ElAgr63Y3PNPtJrcmpoe.jpg",
    descricao:
      "Uma linguista é recrutada pelos militares para se comunicar com formas de vida alienígenas que pousaram na Terra.",
  },
  {
    id: 44,
    titulo: "Duna",
    genero: "FICCAO_CIENTIFICA",
    duracaoMinutos: 155,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
    descricao:
      "O jovem Paul Atreides viaja para o planeta mais perigoso do universo para garantir o futuro de seu povo.",
  },
  {
    id: 45,
    titulo: "Vingadores: Guerra Infinita",
    genero: "ACAO",
    duracaoMinutos: 149,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg",
    descricao:
      "Os Vingadores e seus aliados devem sacrificar tudo para tentar derrotar o poderoso Thanos.",
  },
  {
    id: 46,
    titulo: "Homem-Aranha no Aranhaverso",
    genero: "ANIMACAO",
    duracaoMinutos: 117,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg",
    descricao:
      "O adolescente Miles Morales torna-se o Homem-Aranha de sua realidade e cruza caminhos com variantes de outras dimensões.",
  },
  {
    id: 47,
    titulo: "Viva: A Vida é uma Festa",
    genero: "ANIMACAO",
    duracaoMinutos: 105,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg",
    descricao:
      "O aspirante a músico Miguel entra na Terra dos Mortos para encontrar seu tataravô, um cantor lendário.",
  },
  {
    id: 48,
    titulo: "Toy Story",
    genero: "ANIMACAO",
    duracaoMinutos: 81,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg",
    descricao:
      "Um boneco cowboy sente-se ameaçado quando um novo brinquedo astronauta torna-se o favorito de seu dono.",
  },
  {
    id: 49,
    titulo: "WALL·E",
    genero: "ANIMACAO",
    duracaoMinutos: 98,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/hbhFnRzzg6ZDmm8YAmxBnQpQIPh.jpg",
    descricao:
      "Em um futuro distante, um pequeno robô coletor de lixo embarca em uma jornada espacial que decidirá o destino da humanidade.",
  },
  {
    id: 50,
    titulo: "Up: Altas Aventuras",
    genero: "ANIMACAO",
    duracaoMinutos: 96,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/vpbaStTMt8qqXaEgnOR2EE4DNJk.jpg",
    descricao:
      "Um vendedor de balões viúvo de 78 anos realiza seu sonho de voar amarrando milhares de balões à sua casa.",
  },
  {
    id: 51,
    titulo: "O Iluminado",
    genero: "TERROR",
    duracaoMinutos: 146,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/b6ko0IKC8MdYBBPkkA1aBPLe2yz.jpg",
    descricao:
      "Uma família se muda para um hotel isolado durante o inverno, onde uma presença sinistra influencia o pai à violência.",
  },
  {
    id: 52,
    titulo: "Alien, o Oitavo Passageiro",
    genero: "TERROR",
    duracaoMinutos: 117,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/vfrQk5IPloGg1v9Rzbh2Eg3VGyM.jpg",
    descricao:
      "A tripulação de uma nave espacial comercial encontra uma forma de vida extraterrestre mortal.",
  },
  {
    id: 53,
    titulo: "Psicose",
    genero: "TERROR",
    duracaoMinutos: 109,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/yz4QVqPx3h1hD1DfqqQkCq3rmxW.jpg",
    descricao:
      "Uma secretária foge com dinheiro roubado e se hospeda em um motel isolado administrado por Norman Bates.",
  },
  {
    id: 54,
    titulo: "O Exorcista",
    genero: "TERROR",
    duracaoMinutos: 122,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/4ucLGcXVVSVnsfkGtbLY4XAius8.jpg",
    descricao:
      "Quando uma menina de 12 anos é possuída por uma entidade misteriosa, sua mãe busca a ajuda de dois padres.",
  },
  {
    id: 55,
    titulo: "Hereditário",
    genero: "TERROR",
    duracaoMinutos: 127,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/p9fmuz2Oj3HtEJEqbIwkFGUhVXD.jpg",
    descricao:
      "Após a morte da matriarca, uma família começa a desvendar segredos aterrorizantes sobre sua ancestralidade.",
  },
  {
    id: 56,
    titulo: "Invocação do Mal",
    genero: "TERROR",
    duracaoMinutos: 112,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/wVYREutTvI2tmxr6ujrHT704wGF.jpg",
    descricao:
      "Os investigadores paranormais Ed e Lorraine Warren trabalham para ajudar uma família aterrorizada por uma presença sombria.",
  },
  {
    id: 57,
    titulo: "It: A Coisa",
    genero: "TERROR",
    duracaoMinutos: 135,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/9E2y5Q7WlCVNEhP5GiVTjhEhx1o.jpg",
    descricao:
      "Um grupo de crianças enfrenta seus maiores medos ao confrontar um palhaço maligno chamado Pennywise.",
  },
  {
    id: 58,
    titulo: "Titanic",
    genero: "ROMANCE",
    duracaoMinutos: 194,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
    descricao:
      "Uma aristocrata de dezessete anos se apaixona por um artista pobre a bordo do luxuoso navio Titanic.",
  },
  {
    id: 59,
    titulo: "Brilho Eterno de uma Mente sem Lembranças",
    genero: "ROMANCE",
    duracaoMinutos: 108,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/5MwkWH9tYHv3mV9OdYTMR5qreIz.jpg",
    descricao:
      "Quando seu relacionamento termina, um casal passa por um procedimento médico para apagar um ao outro de suas memórias.",
  },
  {
    id: 60,
    titulo: "Orgulho e Preconceito",
    genero: "ROMANCE",
    duracaoMinutos: 129,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/sGjIvtVvTlWnia2zfJfHz81pZ9Q.jpg",
    descricao:
      "Faíscas voam quando a espirituosa Elizabeth Bennet conhece o orgulhoso Sr. Darcy na Inglaterra do século XIX.",
  },
  {
    id: 61,
    titulo: "Antes do Amanhecer",
    genero: "ROMANCE",
    duracaoMinutos: 101,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/kf1Jb1c2JAOqjuzA3H4oDM263uB.jpg",
    descricao:
      "Um jovem americano e uma estudante francesa se conhecem em um trem e passam uma noite caminhando por Viena.",
  },
  {
    id: 62,
    titulo: "Your Name",
    genero: "ANIMACAO",
    duracaoMinutos: 106,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/q719jXXEzOoYaps6babgKnONONX.jpg",
    descricao:
      "Dois adolescentes compartilham uma conexão mágica ao descobrirem que estão trocando de corpos.",
  },
  {
    id: 63,
    titulo: "Diário de uma Paixão",
    genero: "ROMANCE",
    duracaoMinutos: 123,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/rNzQyW4f8B8cQeg7Dgj3n6eT5k9.jpg",
    descricao:
      "Um homem idoso lê para uma mulher com demência a história de dois jovens amantes separados pelas diferenças sociais.",
  },
  {
    id: 64,
    titulo: "Se Beber, Não Case!",
    genero: "COMEDIA",
    duracaoMinutos: 100,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/uluhlXubGu1VxU63X9VHCLWDAYP.jpg",
    descricao:
      "Três amigos acordam de uma despedida de solteiro em Las Vegas sem memória da noite anterior e com o noivo desaparecido.",
  },
  {
    id: 65,
    titulo: "Superbad: É Hoje",
    genero: "COMEDIA",
    duracaoMinutos: 113,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/ek8e8txUyUwd2BNqj6lFEerJfbq.jpg",
    descricao:
      "Dois estudantes inseparáveis tentam comprar bebidas para uma festa antes de irem para faculdades diferentes.",
  },
  {
    id: 66,
    titulo: "O Grande Hotel Budapeste",
    genero: "COMEDIA",
    duracaoMinutos: 99,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg",
    descricao:
      "As aventuras de Gustave H, um lendário concierge de um famoso hotel europeu, e seu jovem protegido.",
  },
  {
    id: 67,
    titulo: "Barbie",
    genero: "COMEDIA",
    duracaoMinutos: 114,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg",
    descricao:
      "Barbie e Ken deixam o mundo colorido da Barbielândia para descobrir as alegrias e perigos do mundo real.",
  },
  {
    id: 68,
    titulo: "Entre Facas e Segredos",
    genero: "SUSPENSE",
    duracaoMinutos: 130,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/pThyQovXQrw2m0s9x82twj48Jq4.jpg",
    descricao:
      "Um detetive investiga a morte de um patriarca de uma excêntrica e combativa família.",
  },
  {
    id: 69,
    titulo: "Ilha do Medo",
    genero: "SUSPENSE",
    duracaoMinutos: 138,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/4GDy0PHYX3VRXUtwK5ysFbg3kEx.jpg",
    descricao:
      "Em 1954, um agente federal investiga o desaparecimento de uma assassina que fugiu de um hospital psiquiátrico.",
  },
  {
    id: 70,
    titulo: "Garota Exemplar",
    genero: "SUSPENSE",
    duracaoMinutos: 149,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/lv5xShBIDPe7m4ufdlV0IAc7Avk.jpg",
    descricao:
      "Com o desaparecimento de sua esposa sob intensa atenção da mídia, os holofotes se voltam para o marido.",
  },
  {
    id: 71,
    titulo: "Os Suspeitos",
    genero: "SUSPENSE",
    duracaoMinutos: 153,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/tuZhZ6biFMr5n9YSVuHOJnNL1uU.jpg",
    descricao:
      "Quando sua filha e uma amiga desaparecem, um pai faz justiça com as próprias mãos enquanto a polícia investiga.",
  },
  {
    id: 72,
    titulo: "Zodíaco",
    genero: "SUSPENSE",
    duracaoMinutos: 157,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/6YmeO4pB7XTh8P8F960O1uA14JO.jpg",
    descricao:
      "Um cartunista e repórteres ficam obcecados em rastrear o assassino em série que aterrorizou São Francisco.",
  },
  {
    id: 73,
    titulo: "Onde os Fracos Não Têm Vez",
    genero: "CRIME",
    duracaoMinutos: 122,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/6d5XOczc226jECq0LIX0siKtgHR.jpg",
    descricao:
      "Violência e caos irrompem depois que um caçador encontra o local de uma negociação de drogas fracassada e uma mala de dinheiro.",
  },
  {
    id: 74,
    titulo: "Os Bons Companheiros",
    genero: "CRIME",
    duracaoMinutos: 145,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg",
    descricao:
      "A história de Henry Hill e sua vida na máfia, abrangendo seu relacionamento com sua esposa e seus parceiros.",
  },
  {
    id: 75,
    titulo: "Scarface",
    genero: "CRIME",
    duracaoMinutos: 170,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/iQ5ztdjvteGeboxtmRdXEChJOHh.jpg",
    descricao:
      "Em 1980, um determinado imigrante cubano assume o controle de um cartel de drogas em Miami.",
  },
  {
    id: 76,
    titulo: "Taxi Driver: Motorista de Táxi",
    genero: "DRAMA",
    duracaoMinutos: 114,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/ekstpH614fwDX8DUln1a2Opz0N8.jpg",
    descricao:
      "Um veterano da Guerra do Vietnã mentalmente instável trabalha como taxista noturno em Nova York.",
  },
  {
    id: 77,
    titulo: "Harry Potter e a Pedra Filosofal",
    genero: "FANTASIA",
    duracaoMinutos: 152,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg",
    descricao:
      "Um garoto órfão descobre em seu décimo primeiro aniversário que é um bruxo e ingressa na Escola de Magia de Hogwarts.",
  },
  {
    id: 78,
    titulo: "Harry Potter e o Prisioneiro de Azkaban",
    genero: "FANTASIA",
    duracaoMinutos: 141,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/aWxwnYoe8p2d2fcxOqtvAtJ72Rw.jpg",
    descricao:
      "Harry e seus amigos enfrentam o terceiro ano em Hogwarts enquanto um perigoso prisioneiro foge de Azkaban.",
  },
  {
    id: 79,
    titulo: "O Labirinto do Fauno",
    genero: "FANTASIA",
    duracaoMinutos: 118,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/96TKe8Xzhkw1zhWxQz1aQ5muNDH.jpg",
    descricao:
      "Na Espanha falangista de 1944, a enteada de um oficial sádico escapa para um mundo de fantasia misterioso.",
  },
  {
    id: 80,
    titulo: "Piratas do Caribe: A Maldição do Pérola Negra",
    genero: "FANTASIA",
    duracaoMinutos: 143,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/z8onk7LV9Mmw6zKz4hT6pzzvmvl.jpg",
    descricao:
      "O ferreiro Will Turner une-se ao excêntrico pirata Capitão Jack Sparrow para salvar seu amor.",
  },
  {
    id: 81,
    titulo: "Avatar",
    genero: "FICCAO_CIENTIFICA",
    duracaoMinutos: 162,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg",
    descricao:
      "Um fuzileiro paraplégico enviado à lua Pandora fica dividido entre seguir suas ordens e proteger o mundo que sente ser seu lar.",
  },
  {
    id: 82,
    titulo: "Avatar: O Caminho da Água",
    genero: "FICCAO_CIENTIFICA",
    duracaoMinutos: 192,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
    descricao:
      "Jake Sully vive com sua nova família em Pandora até que uma ameaça familiar retorna para terminar o que começou.",
  },
  {
    id: 83,
    titulo: "Perdido em Marte",
    genero: "FICCAO_CIENTIFICA",
    duracaoMinutos: 141,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/5BHuvQ6p9kfc091Z8RiFNhCwL4b.jpg",
    descricao:
      "Um astronauta fica preso em Marte após sua equipe presumir que ele morreu, precisando usar sua engenhosidade para sobreviver.",
  },
  {
    id: 84,
    titulo: "Ex Machina: Instinto Artificial",
    genero: "FICCAO_CIENTIFICA",
    duracaoMinutos: 108,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/ow3wq89wM8qd5X7hWKxiRfsFf9C.jpg",
    descricao:
      "Um jovem programador é selecionado para participar de um experimento inovador avaliando uma inteligência artificial humanoide.",
  },
  {
    id: 85,
    titulo: "O Exterminador do Futuro 2: O Julgamento Final",
    genero: "ACAO",
    duracaoMinutos: 137,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/5M0j0B18abtBI5gi2RhfjjurTqb.jpg",
    descricao:
      "Um ciborgue idêntico ao que falhou em matar Sarah Connor deve agora proteger seu filho adolescente de um modelo mais avançado.",
  },
  {
    id: 86,
    titulo: "Jurassic Park: O Parque dos Dinossauros",
    genero: "FICCAO_CIENTIFICA",
    duracaoMinutos: 127,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/oU7Oq2kFAAlGqbU4VoAE36g4hoI.jpg",
    descricao:
      "Um paleontólogo visita um parque temático quase concluído repleto de dinossauros clonados que escapam do controle.",
  },
  {
    id: 87,
    titulo: "Indiana Jones e os Caçadores da Arca Perdida",
    genero: "ACAO",
    duracaoMinutos: 115,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/ceG9VzoRAVGwivFU403Wc3AHRys.jpg",
    descricao:
      "Em 1936, o arqueólogo Indiana Jones é contratado pelo governo dos EUA para encontrar a Arca da Aliança antes dos nazistas.",
  },
  {
    id: 88,
    titulo: "Duro de Matar",
    genero: "ACAO",
    duracaoMinutos: 132,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/yFihWxQcmqcaBR31QM6Y8gT6aYV.jpg",
    descricao:
      "Um policial de Nova York tenta salvar sua esposa e outras pessoas feitas reféns por terroristas em um arranha-céu.",
  },
  {
    id: 89,
    titulo: "Kill Bill: Volume 1",
    genero: "ACAO",
    duracaoMinutos: 111,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/v7TaX8kXMXs5yFFGR41guUDNcnB.jpg",
    descricao:
      "Após despertar de um coma de quatro anos, uma ex-assassina busca vingança contra a equipe que a traiu.",
  },
  {
    id: 90,
    titulo: "Missão: Impossível - Efeito Fallout",
    genero: "ACAO",
    duracaoMinutos: 147,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/AkJQpZp9WoNdj7pLYSj1L0RcMMN.jpg",
    descricao:
      "Ethan Hunt e sua equipe correm contra o tempo após uma missão dar errado.",
  },
  {
    id: 91,
    titulo: "Guardiões da Galáxia",
    genero: "FICCAO_CIENTIFICA",
    duracaoMinutos: 121,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg",
    descricao:
      "Um grupo de criminosos intergalácticos precisa se unir para deter um guerreiro fanático com planos de destruir o universo.",
  },
  {
    id: 92,
    titulo: "Logan",
    genero: "ACAO",
    duracaoMinutos: 137,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/fnbjcRDYn6YviCcePDnGdyAkYsB.jpg",
    descricao:
      "Em um futuro próximo, um cansado Logan cuida do doente Professor X e protege uma jovem mutante perseguida.",
  },
  {
    id: 93,
    titulo: "Ratatouille",
    genero: "ANIMACAO",
    duracaoMinutos: 111,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/npHNjldbeTHdKKw28bJKs7lzqzj.jpg",
    descricao:
      "Um rato que sabe cozinhar faz uma aliança incomum com um jovem trabalhador de cozinha em um famoso restaurante de Paris.",
  },
  {
    id: 94,
    titulo: "Os Incríveis",
    genero: "ANIMACAO",
    duracaoMinutos: 115,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/2LqaLgk4Z226KkgPJuiOQ58wvrm.jpg",
    descricao:
      "Uma família de super-heróis disfarçados é forçada a voltar à ação para salvar o mundo.",
  },
  {
    id: 95,
    titulo: "Shrek",
    genero: "ANIMACAO",
    duracaoMinutos: 90,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/iB64vpL3dIObOtMZgX3RqdVdQDc.jpg",
    descricao:
      "Um ogro rabugento embarca em uma jornada para resgatar uma princesa e recuperar a paz de seu pântano.",
  },
  {
    id: 96,
    titulo: "O Regresso",
    genero: "DRAMA",
    duracaoMinutos: 156,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/ji3ecJphATlVgWNY0B0RVXZizdf.jpg",
    descricao:
      "Um explorador luta pela sobrevivência após ser atacado por um urso e abandonado por membros de sua expedição.",
  },
  {
    id: 97,
    titulo: "1917",
    genero: "DRAMA",
    duracaoMinutos: 119,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/iZf0KyrE25z1sage4SYFLCCrMi9.jpg",
    descricao:
      "Dois soldados britânicos recebem a missão impossível de atravessar território inimigo para entregar uma mensagem vital.",
  },
  {
    id: 98,
    titulo: "A Lista de Schindler",
    genero: "DRAMA",
    duracaoMinutos: 195,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg",
    descricao:
      "Na Polônia ocupada pelos alemães, o industrial Oskar Schindler passa a se preocupar com seus trabalhadores judeus.",
  },
  {
    id: 99,
    titulo: "O Pianista",
    genero: "DRAMA",
    duracaoMinutos: 150,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/2hFvxCCWrTmCYwfy7yum0GKRi3Y.jpg",
    descricao:
      "Um músico judeu polonês luta para sobreviver à destruição do gueto de Varsóvia durante a Segunda Guerra Mundial.",
  },
  {
    id: 100,
    titulo: "O Show de Truman",
    genero: "DRAMA",
    duracaoMinutos: 103,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/vuza0WqY239yBXOadKlGwJsZJFE.jpg",
    descricao:
      "Um vendedor de seguros descobre que toda a sua vida é, na verdade, um reality show transmitido 24 horas por dia.",
  },
];

export const Home = () => {
  const [search, setSearch] = useState("");
  const [selectedGenre, SetSelectedGenre] = useState("");
  const [activeIndex, SetActiveIndex] = useState(0);

  const featuredMovies = filmes.slice(0, 5);
  const featuredMovie = featuredMovies[activeIndex];

  const filteredFilmes = filmes.filter((filme) => {
    const matchesSearch =
      filme.titulo.toLowerCase().includes(search.toLowerCase()) ||
      (filme.descricao &&
        filme.descricao.toLowerCase().includes(search.toLowerCase()));

    const matchesGenre = selectedGenre === "" || filme.genero === selectedGenre;

    return matchesSearch && matchesGenre;
  });

  return (
    <div className="container">
      {featuredMovie && (
        <div
          className="featured-banner"
          key={featuredMovie.id}
          style={{
            backgroundImage: featuredMovie.urlPoster
              ? `url(${featuredMovie.urlPoster})`
              : "none",
          }}
        >
          <div className="featured-content">
            <span className="badge badge-primary featured-badge">
              Em Destaque
            </span>
            <h1 className="featured-title">{featuredMovie.titulo}</h1>
            <p className="featured-desc">
              {featuredMovie.descricao
                ? featuredMovie.descricao.substring(0, 180) + "..."
                : "Sem descrição disponível."}
            </p>
            <div className="featured-actions">
              <span className="featured-meta">
                <strong>Duração: </strong>
                {featuredMovie.duracaoMinutos} min
              </span>

              <span className="badge badge-success">
                {GENERO_LABELS[featuredMovie.genero] || featuredMovie.genero}
              </span>
              <a href={`/sessoes?filmeId=${featuredMovie.id}`} className="btn btn-primary featured-cta">Ver Sessões</a>
            </div>
          </div>

         {featuredMovies.length > 1 && (
         <div className="featured-dots"> 
             {featuredMovies.map((filme, index) => (
              <button
               key={filme.id}
               type="button"
               className={'featured-dot' + (index === activeIndex ? 'featured-dot--active' : '')}
                 aria-label={`Mostrar destaque ${filme.titulo}`}
                 onClick={() => SetActiveIndex(index)}
              />
             ))}
         </div>
         )}
        </div>
      )}

      <div className="page-header catalog-header">
        <h2 className="catalog-title">Nosso Catálogo</h2>

        <div className="catalog-filters">
          <div className="filter-search">
            <input
              type="text"
              className="form-control"
              placeholder="pesquisar filmes por títutlo ou descrição..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="filter-genre">
            <select
              className="form-control"
              value={selectedGenre}
              onChange={(e) => SetSelectedGenre(e.target.value)}
            >
              <option value="">Todos os Gêneros</option>
              {Object.entries(GENERO_LABELS).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>


Crie um botão "Limpar" que volta search para texto vazio e selectedGenre para texto vazio. Mostre o botão só quando existir algum filtro ativo.

            {(search !== "" || selectedGenre !== "") && (
              <button className="btn btn-secondary" onClick={() => {setSearch(""); SetSelectedGenre("");}}> 
              limpar
              </button>
            )}
          </div>
        </div>
      </div>

      {/* <div className="movie-grid">
        {filmes.map((filme) => (
          <FilmeCard
            key={filme.id}
            titulo={filme.titulo}
            genero={GENERO_LABELS[filme.genero] || filme.genero}
            duracaoMinutos={filme.duracaoMinutos}
            urlPoster={filme.urlPoster}
            descricao={filme.descricao}
          />
        ))}
      </div> */}

      <p>
        {filmes.length} {filmes.length === 1 ? "filme" : "filmes"} em cartaz
      </p>

      {filteredFilmes.length > 0 ? (
        <div className="movie-grid">
          {filteredFilmes.map((filme) => (
            <FilmeCard
              key={filme.id}
              titulo={filme.titulo}
              genero={GENERO_LABELS[filme.genero] || filme.genero}
              duracaoMinutos={filme.duracaoMinutos}
              urlPoster={filme.urlPoster}
              descricao={filme.descricao}
            />
          ))}
        </div>
      ) : (
        <div className="glass home-empty">
          <svg
            className="home-empty-icon"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
            />
          </svg>
          <h3 className="home-empty-title">Nenhum filme encontrado</h3>
          <p className="home-empty-text">
            Tente alterar os termos da busca ou selecionar outro gênero.
          </p>
        </div>
      )}
    </div>
  );
};


