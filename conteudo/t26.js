// 26. Probabilidade, Proporção e Porcentagem
window.TOPICOS.t26 = [
 {
  "id": "t26-razao",
  "nome": "Razão, escala e razão entre áreas",
  "nomeCurto": "Razão e escala",
  "importancia": 7,
  "prioridade": "alta",
  "frase": "Razão é uma divisão que compara duas quantidades, e quando a comparação é de área o número entra ao quadrado.",
  "explicacao": "\n<p><b>Razão</b> entre a e b é a divisão a/b, também escrita a:b. Ela responde \"quantas vezes um cabe no outro\". A <b>ordem importa</b>: a razão de 10 para 5 é 2, e a de 5 para 10 é 1/2. Antes de dividir, deixe as duas medidas na mesma unidade.</p>\n\n<p>A <b>escala</b> é uma razão especial: o tamanho no desenho dividido pelo tamanho real, na mesma unidade. Escala 1:200 quer dizer que 1 cm no papel representa 200 cm de verdade, ou seja, 2 metros. Se a escala vier como 2:500, <b>simplifique</b> primeiro: dividindo os dois por 2, fica 1:250.</p>\n\n<p>Para comprimentos, basta multiplicar pelo número da escala. Já para <b>áreas</b>, a escala entra <b>ao quadrado</b>, porque a área tem duas dimensões e as duas aumentam. Pense em um quadradinho de 1 por 1: se cada lado fica 3 vezes maior, ele vira 3 por 3 e cabem 9 quadradinhos dentro. Para <b>volumes</b>, a escala entra ao cubo.</p>\n<p><b>Densidade demográfica</b> = habitantes ÷ área. <b>Densidade</b> = massa ÷ volume. <b>Renda per capita</b> = renda ÷ pessoas. Escala maior mostra mais detalhe: 1:100 é maior que 1:1000.</p>\n\n<p>A mesma regra vale para <b>figuras semelhantes</b>, que têm a mesma forma e tamanhos diferentes. Se a razão entre os lados é k, a razão entre as áreas é k². Dois triângulos com lados na razão 3 têm áreas na razão 9. Não é preciso saber a fórmula da área para responder.</p>\n\n<p>Cuidado com a troca de unidade no final. Um metro tem 100 centímetros, mas um metro quadrado tem 100 × 100 = <b>10.000 centímetros quadrados</b>. Para passar de cm² para m², divida por 10.000, e não por 100.</p>",
  "exemplo": "\n<p><b>Uma planta está na escala 1:200. Uma parede mede 4 cm e a sala ocupa 12 cm² no papel. Quais são as medidas reais?</b></p>\n<p>Parede: 4 × 200 = 800 cm = <b>8 m</b>.</p>\n<p>Sala: 12 × 200² = 12 × 40.000 = 480.000 cm². Dividindo por 10.000: <b>48 m²</b>.</p>",
  "decorar": [
   "Escala = desenho ÷ real, na mesma unidade.",
   "Comprimento: multiplica por E. Área: multiplica por E ao quadrado. Volume: E ao cubo.",
   "1 m = 100 cm. 1 m² = 10.000 cm². 1 m³ = 1.000.000 cm³.",
   "Lados na razão k, áreas na razão k².",
   "Simplifique a escala antes de usar: 2:500 é 1:250."
  ],
  "pegadinhas": [
   "Usar a escala sem elevar ao quadrado quando a pergunta é de área.",
   "Passar de cm² para m² dividindo por 100.",
   "Inverter a razão: maior em relação ao menor é 9, menor em relação ao maior é 1/9. As duas costumam aparecer nas alternativas.",
   "Comparar medidas em unidades diferentes."
  ],
  "figuras": [
   [
    1,
    "<figure class=\"fig\"><figcaption>Lendo a escala 1:200</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>1 cm</b><span>no papel</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>200 cm</b><span>na realidade</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>2 m</b><span>dividindo por 100</span></div></div></div><p class=\"leg\">Escala 2:500 é a mesma coisa que 1:250.</p></figure>"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Lado 3 vezes maior, área 9 vezes maior</figcaption><div class=\"quads\"><div><div class=\"grade\" style=\"--n:1;width:34px\"><i></i></div><span>lado 1, área <b>1</b></span></div><div><div class=\"grade\" style=\"--n:2;width:68px\"><i></i><i></i><i></i><i></i></div><span>lado 2, área <b>4</b></span></div><div><div class=\"grade\" style=\"--n:3;width:102px\"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><span>lado 3, área <b>9</b></span></div></div><p class=\"leg\">A área cresce com o <b>quadrado</b> do lado.</p></figure>"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>O que fazer com a escala E</figcaption><div class=\"pilha\"><div class=\"\"><b>Comprimento</b><span><em>× E</em></span></div><div class=\"am\"><b>Área</b><span><em>× E × E</em></span></div><div class=\"vm\"><b>Volume</b><span><em>× E × E × E</em></span></div></div></figure>"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>A questão 21 da UFGD 2021</figcaption><svg class=\"geo\" viewBox=\"0 0 240 212\" role=\"img\" aria-label=\"Triângulo grande dividido em 9 triângulos pequenos iguais, 3 em cada lado\"><path class=\"ch\" d=\"M120 6 156 68H84z\"/><path d=\"M120 6 228 192H12zM84 68H156M48 130H192M84 68 156 192M48 130 84 192M156 68 84 192M192 130 156 192\"/></svg><p class=\"leg\">O lado do grande mede 3 pequenos, e cabem <b>9</b> pequenos dentro dele.</p></figure>"
   ],
   [
    5,
    "<figure class=\"fig\"><figcaption>Um metro quadrado por dentro</figcaption><div class=\"cards\"><div class=\"cd \"><b>Comprimento</b>1 m = <b>100</b> cm</div><div class=\"cd am\"><b>Área</b>1 m² = 100 × 100 = <b>10.000</b> cm²</div></div></figure>"
   ],
   [
    5,
    "<figure class=\"fig\"><figcaption>A questão 17 da UFMS 2018, com cuidado</figcaption><div class=\"cards\"><div class=\"cd vm\"><b>O que o gabarito fez</b>250 × 250 = 62.500 cm²<br>= <b>6,25 m²</b></div><div class=\"cd vd\"><b>O que a matemática pede</b>250 × 250² = 15.625.000 cm²<br>= <b>1.562,5 m²</b></div></div><p class=\"leg\">O valor certo não estava nas alternativas. Guarde a conta em verde.</p></figure>"
   ]
  ],
  "fontes": [
   [
    "educação",
    "OBMEP, razões",
    "https://portaldaobmep.impa.br/uploads/material_teorico/bzl4vx6dr7s4c.pdf"
   ],
   [
    "concurso",
    "Estratégia Concursos, razão e proporção",
    "https://www.estrategiaconcursos.com.br/blog/razao-proporcao-resumo-completo/"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "Kf_YzZ0CnIs",
    "titulo": "Razão e proporção",
    "canal": "Gis com Giz",
    "tempo": "18 min",
    "ano": 2020,
    "topicos": [
     "t26-razao",
     "t26-prop"
    ],
    "mostra": "O que é razão, com exemplos, e a ideia de proporção."
   },
   {
    "id": "iSsgUabYmXQ",
    "titulo": "Escala em 12 minutos",
    "canal": "Sandro Curió",
    "tempo": "12 min",
    "ano": 2025,
    "topicos": [
     "t26-razao"
    ],
    "mostra": "Como calcular distâncias em mapas e plantas."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2018, Técnico de TI",
    "numero": 17,
    "resumo": "área real a partir de maquete na escala 2:500",
    "fapec": true
   },
   {
    "origem": "UFGD 2021 (CPTA-2021, prova em 2022), Técnico de TI",
    "numero": 21,
    "resumo": "razão entre as áreas de dois triângulos regulares",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Escala maior",
    "pergunta": "Entre as escalas de mapa a seguir, a que mostra MAIS detalhes de um terreno é:",
    "opcoes": [
     "1:50.000",
     "1:5.000",
     "1:500",
     "1:1.000.000",
     "1:500.000"
    ],
    "resposta": 2,
    "porque": "Quanto menor o denominador, maior a escala e mais detalhe aparece.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Densidade demográfica",
    "pergunta": "Uma cidade tem 180.000 habitantes e área de 450 km². A densidade demográfica é de:",
    "opcoes": [
     "4.000 habitantes por km²",
     "40 habitantes por km²",
     "810 habitantes por km²",
     "250 habitantes por km²",
     "400 habitantes por km²"
    ],
    "resposta": 4,
    "porque": "180.000 / 450 = 400.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Distância no mapa",
    "pergunta": "Em um mapa na escala 1:50.000, dois campi estão a 6 cm um do outro. A distância real é de:",
    "opcoes": [
     "300 m",
     "3 km",
     "30 km",
     "8,3 km",
     "0,3 km"
    ],
    "resposta": 1,
    "porque": "6 x 50.000 = 300.000 cm. Como 1 km tem 100.000 cm, são 3 km.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   }
  ]
 },
 {
  "id": "t26-prop",
  "nome": "Proporção e divisão em partes proporcionais",
  "nomeCurto": "Proporção",
  "importancia": 6,
  "prioridade": "média",
  "frase": "Proporção é a igualdade entre duas razões, e dividir em partes proporcionais é descobrir quanto vale cada pedaço igual.",
  "explicacao": "\n<p>Quando duas razões dão o mesmo resultado, elas formam uma <b>proporção</b>. Por exemplo, 2/3 = 10/15. Lê-se \"2 está para 3 assim como 10 está para 15\". Os números das pontas (2 e 15) são os <b>extremos</b> e os do meio (3 e 10) são os <b>meios</b>.</p>\n\n<p>A propriedade principal é que o <b>produto dos meios é igual ao produto dos extremos</b>: 3 × 10 = 2 × 15 = 30. É daí que vem a famosa multiplicação em cruz, e é ela que permite achar um termo que falta. Se x/8 = 15/20, então 20x = 120 e x = 6.</p>\n\n<p>Para <b>dividir em partes diretamente proporcionais</b>, pense em cotas iguais. Dividir R$ 600,00 em partes proporcionais a 1, 2 e 3 é cortar o dinheiro em 1 + 2 + 3 = 6 cotas. Cada cota vale 600 ÷ 6 = 100. Esse valor é a <b>constante de proporcionalidade</b>, chamada de k. As partes são 100, 200 e 300.</p>\n\n<p>Para <b>dividir em partes inversamente proporcionais</b>, quem tem o número maior recebe menos. Troque cada número pelo seu inverso e depois divida como antes. Inversamente a 2, 3 e 6 é o mesmo que diretamente a 1/2, 1/3 e 1/6. Para fugir das frações, multiplique tudo pelo MMC (o menor múltiplo comum), que é 6: fica 3, 2 e 1.</p>\n\n<p>Às vezes o enunciado não dá o total, e sim a <b>diferença</b> entre duas partes. O raciocínio é igual: se as cotas são 3 e 2, a diferença é de 1 cota. Se essa diferença vale R$ 50,00, cada cota vale R$ 50,00, e o resto sai por multiplicação.</p>\n<p><b>Regra de sociedade</b>: o lucro se divide pelo capital x tempo. 1000 por 6 meses e 2000 por 3 meses recebem igual. Direta a um e inversa a outro: a cota é o primeiro dividido pelo segundo.</p>\n<p>Se a/b = c/d, então (a + c)/(b + d) dá o mesmo valor.</p>",
  "exemplo": "\n<p><b>Uma gratificação de R$ 1.100,00 será dividida entre três técnicos em partes inversamente proporcionais às faltas: 1, 2 e 3. Quanto cada um recebe?</b></p>\n<p>Inversos: 1/1, 1/2 e 1/3. O MMC de 1, 2 e 3 é 6. Multiplicando por 6: 6, 3 e 2 cotas, em um total de 11.</p>\n<p>Cada cota: 1.100 ÷ 11 = 100. As partes são <b>R$ 600,00, R$ 300,00 e R$ 200,00</b>. Confira: soma 1.100, e quem faltou menos recebeu mais.</p>",
  "decorar": [
   "Produto dos meios = produto dos extremos.",
   "k = total ÷ soma das cotas.",
   "Inversamente proporcional: use os inversos e multiplique pelo MMC.",
   "Se der a diferença, divida pela diferença de cotas.",
   "Confira sempre se a soma das partes dá o total."
  ],
  "pegadinhas": [
   "Na divisão inversa, dar a maior parte para o maior número.",
   "Na inversa com 1, 2 e 3, apenas trocar a ordem para 3, 2 e 1. O certo é 6, 3 e 2.",
   "Dividir o total pelo número de pessoas, e não pela soma das cotas.",
   "Confundir razão com quantidade: homens e mulheres na razão 2 para 3 não significa 2 homens e 3 mulheres, e sim 2 cotas e 3 cotas."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Meios e extremos</figcaption><div class=\"partes\"><div class=\"vd\"><code>2</code><span>extremo</span></div><div class=\"cz\"><code>:</code><span> </span></div><div class=\"am\"><code>3</code><span>meio</span></div><div class=\"cz\"><code>=</code><span> </span></div><div class=\"am\"><code>10</code><span>meio</span></div><div class=\"cz\"><code>:</code><span> </span></div><div class=\"vd\"><code>15</code><span>extremo</span></div></div><p class=\"leg\">Extremos: 2 × 15 = 30. Meios: 3 × 10 = 30.</p></figure>"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>R$ 600,00 proporcionais a 1, 2 e 3</figcaption><div class=\"grade rot\" style=\"--n:6\"><i class=\"\">100</i><i class=\"vd\">100</i><i class=\"vd\">100</i><i class=\"am\">100</i><i class=\"am\">100</i><i class=\"am\">100</i></div><p class=\"leg\">Seis cotas de 100. Partes: <b>100</b>, <b>200</b> e <b>300</b>.</p></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Inversamente a 2, 3 e 6</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>2, 3 e 6</b><span>os números dados</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>½, ⅓ e ⅙</b><span>os inversos</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>3, 2 e 1</b><span>vezes o MMC, que é 6</span></div></div></div><p class=\"leg\">O 2, que é o menor, ficou com a maior parte.</p></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>R$ 600,00 nos dois jeitos</figcaption><table class=\"regra\"><tr><th>Número</th><th>Direta</th><th>Inversa</th></tr><tr><td>1</td><td>R$ 100,00</td><td>R$ 327,27</td></tr><tr><td>2</td><td>R$ 200,00</td><td>R$ 163,64</td></tr><tr><td>3</td><td>R$ 300,00</td><td>R$ 109,09</td></tr></table><p class=\"leg\">Na inversa com 1, 2 e 3 as cotas são 6, 3 e 2, total 11. Não basta virar a lista ao contrário.</p></figure>"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>Quando só dão a diferença</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>3 e 2 cotas</b><span>diferença de 1 cota</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>1 cota = R$ 50</b><span>o enunciado disse a diferença</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>R$ 150 e R$ 100</b><span>3 × 50 e 2 × 50</span></div></div></div></figure>"
   ]
  ],
  "fontes": [
   [
    "educação",
    "OBMEP, grandezas proporcionais",
    "https://portaldaobmep.impa.br/uploads/material_teorico/c89peh6e6vc44.pdf"
   ],
   [
    "concurso",
    "Estratégia Concursos, razão e proporção",
    "https://www.estrategiaconcursos.com.br/blog/razao-proporcao-resumo-completo/"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "Kf_YzZ0CnIs",
    "titulo": "Razão e proporção",
    "canal": "Gis com Giz",
    "tempo": "18 min",
    "ano": 2020,
    "topicos": [
     "t26-razao",
     "t26-prop"
    ],
    "mostra": "O que é razão, com exemplos, e a ideia de proporção."
   },
   {
    "id": "6Dsta1eZ1BA",
    "titulo": "Divisões proporcionais",
    "canal": "Professor Ferretto",
    "tempo": "27 min",
    "ano": 2019,
    "topicos": [
     "t26-prop"
    ],
    "mostra": "Divisão direta e inversamente proporcional."
   }
  ],
  "jaCaiu": [],
  "criados": [
   {
    "resumo": "Divisão de lucro",
    "pergunta": "Ana investiu R$ 3.000,00 por 8 meses e Bruno investiu R$ 4.000,00 por 3 meses no mesmo negócio. O lucro de R$ 1.800,00 foi dividido em proporção ao capital e ao tempo. Ana recebeu:",
    "opcoes": [
     "R$ 900,00",
     "R$ 1.350,00",
     "R$ 600,00",
     "R$ 1.200,00",
     "R$ 1.000,00"
    ],
    "resposta": 3,
    "porque": "Ana: 3000 x 8 = 24.000. Bruno: 4000 x 3 = 12.000. Proporção 2 para 1: Ana fica com 2/3 de 1.800.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Direta e inversamente proporcional",
    "pergunta": "Um bônus de R$ 1.100,00 será dividido entre dois técnicos, em proporção direta aos chamados resolvidos e inversa às faltas. X resolveu 40 e teve 2 faltas. Y resolveu 70 e teve 2 faltas. X recebe:",
    "opcoes": [
     "R$ 700,00",
     "R$ 550,00",
     "R$ 440,00",
     "R$ 400,00",
     "R$ 500,00"
    ],
    "resposta": 3,
    "porque": "X: 40/2 = 20. Y: 70/2 = 35. X recebe 20/55 de 1.100 = 400.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Divisão proporcional",
    "pergunta": "Um total de 180 chamados será dividido entre três equipes em partes diretamente proporcionais a 2, 3 e 4. A maior parte é de:",
    "opcoes": [
     "80",
     "60",
     "40",
     "90",
     "72"
    ],
    "resposta": 0,
    "porque": "2 + 3 + 4 = 9 partes, e 180 / 9 = 20. A maior é 4 x 20 = 80.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Divisão inversa",
    "pergunta": "Divide-se 210 em duas partes inversamente proporcionais a 3 e 4. A parte que corresponde ao 3 é:",
    "opcoes": [
     "90",
     "105",
     "70",
     "120",
     "140"
    ],
    "resposta": 3,
    "porque": "Os pesos são 1/3 e 1/4, o mesmo que 4 e 3. 210 / 7 = 30, então o 3 recebe 4 x 30 = 120.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Direta ou inversa",
    "pergunta": "São grandezas INVERSAMENTE proporcionais:",
    "opcoes": [
     "litros abastecidos e valor pago",
     "páginas impressas e folhas usadas",
     "velocidade e tempo para percorrer a mesma distância",
     "horas trabalhadas e salário por hora fixo recebido",
     "lado e perímetro de um quadrado"
    ],
    "resposta": 2,
    "porque": "Dobrando a velocidade, o tempo cai pela metade. Nas outras, quando uma dobra, a outra também dobra.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   }
  ]
 },
 {
  "id": "t26-regra",
  "nome": "Regra de três simples e composta",
  "nomeCurto": "Regra de três",
  "importancia": 8,
  "prioridade": "alta",
  "frase": "Antes de fazer a conta, descubra se cada grandeza anda junto ou ao contrário da que você procura.",
  "explicacao": "\n<p><b>Grandeza</b> é tudo que se pode medir ou contar: horas, operários, carros, quilômetros. Duas grandezas são <b>diretamente proporcionais</b> quando dobrar uma faz a outra dobrar. Exemplo: mais horas de impressão, mais páginas impressas. São <b>inversamente proporcionais</b> quando dobrar uma faz a outra cair pela metade. Exemplo: mais técnicos no mesmo serviço, menos dias para terminar.</p>\n\n<p>A <b>regra de três simples</b> envolve duas grandezas: você tem três valores e procura o quarto. Monte uma tabela com cada grandeza em sua coluna. Se forem <b>diretas</b>, multiplique em cruz. Se forem <b>inversas</b>, multiplique em linha reta, porque o que se mantém igual é o <b>produto</b>, e não a divisão.</p>\n\n<p>Para decidir, faça sempre a mesma pergunta: \"se esta aumenta, a outra precisa aumentar ou diminuir, com o resto parado?\". Não confie na aparência dos números, confie na situação. Se a resposta final não fizer sentido (mais gente demorando mais), você inverteu alguma coisa.</p>\n\n<p>A <b>regra de três composta</b> tem três ou mais grandezas, como operários, dias e carros. O jeito tradicional é comparar cada coluna, sozinha, com a coluna do x, e inverter a fração das que forem inversas. O valor procurado é o valor conhecido multiplicado por todas essas frações.</p>\n\n<p>Existe um atalho mais seguro: descubra quanto rende <b>uma unidade</b>. Se 15 operários fazem 105 carros em 3 dias, então são 15 × 3 = 45 diárias de trabalho para 105 carros, ou 105 ÷ 45 = 7/3 de carro por diária. Daí em diante é só ver quantas diárias o novo serviço pede e dividir pelos dias. Esse caminho dispensa pensar em direta e inversa.</p>\n<p><b>Torneiras</b>: uma enche em 3 h e outra em 6 h. Juntas: 1/3 + 1/6 = 1/2 por hora, então 2 horas. Um ralo entra subtraindo. <b>Consumo</b>: litros, pessoas e dias. Mais pessoas, menos dias com a mesma água.</p>",
  "tabela": {
   "titulo": "Direta ou inversa?",
   "colunas": [
    "Situação",
    "Se uma dobra, a outra",
    "Tipo"
   ],
   "linhas": [
    [
     "Produtos e preço total",
     "dobra",
     "direta"
    ],
    [
     "Tempo e distância, mesma velocidade",
     "dobra",
     "direta"
    ],
    [
     "Velocidade e tempo, mesmo percurso",
     "cai pela metade",
     "inversa"
    ],
    [
     "Trabalhadores e dias, mesmo serviço",
     "cai pela metade",
     "inversa"
    ],
    [
     "Trabalhadores e produção, mesmos dias",
     "dobra",
     "direta"
    ],
    [
     "Taxa de download e tempo, mesmo arquivo",
     "cai pela metade",
     "inversa"
    ]
   ]
  },
  "exemplo": "\n<p><b>4 técnicos formatam 60 computadores em 5 dias. Quantos dias 6 técnicos levam para formatar 108 computadores?</b></p>\n<p>Diárias da primeira situação: 4 × 5 = 20 diárias para 60 computadores, ou 3 computadores por diária.</p>\n<p>O novo serviço pede 108 ÷ 3 = 36 diárias. Com 6 técnicos: 36 ÷ 6 = <b>6 dias</b>.</p>\n<p>Pelo método das frações: 5 × (4/6) × (108/60) = 6. Técnicos entrou invertido, porque é inverso aos dias.</p>",
  "decorar": [
   "Direta: multiplica em cruz. Inversa: multiplica em linha.",
   "Na direta a divisão é constante, na inversa o produto é constante.",
   "Na composta, compare cada coluna somente com a do x.",
   "Atalho: calcule a produção de 1 pessoa em 1 dia.",
   "Trabalhadores e dias são inversos. Trabalho e dias são diretos."
  ],
  "pegadinhas": [
   "Multiplicar em cruz sem checar se é inversa.",
   "Na composta, comparar duas colunas que não são a do x.",
   "Ignorar que os dias também mudaram. Na questão 25 de 2018 os dias dobram, e isso corta os operários pela metade.",
   "Achar que mais carros sempre pede mais operários. Se os dias também aumentam, pode pedir menos.",
   "\"Mesma eficiência\" só avisa que o rendimento por pessoa não muda."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Andam juntas ou ao contrário</figcaption><div class=\"cards\"><div class=\"cd \"><b>Direta</b><div class=\"barras\"><div class=\"\"><span>1 hora</span><div><i style=\"width:25%\"></i></div><b>20 páginas</b></div><div class=\"\"><span>2 horas</span><div><i style=\"width:50%\"></i></div><b>40 páginas</b></div><div class=\"\"><span>4 horas</span><div><i style=\"width:100%\"></i></div><b>80 páginas</b></div></div>a divisão é sempre igual: 20 por hora</div><div class=\"cd am\"><b>Inversa</b><div class=\"barras\"><div class=\"am\"><span>1 técnico</span><div><i style=\"width:100%\"></i></div><b>12 dias</b></div><div class=\"am\"><span>2 técnicos</span><div><i style=\"width:50%\"></i></div><b>6 dias</b></div><div class=\"am\"><span>4 técnicos</span><div><i style=\"width:25%\"></i></div><b>3 dias</b></div></div>o produto é sempre igual: 12</div></div></figure>"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>Como multiplicar</figcaption><div class=\"cards\"><div class=\"cd \"><b>Direta: em cruz</b><table class=\"regra\"><tr><th>Horas</th><th>Páginas</th></tr><tr><td>2</td><td>40</td></tr><tr><td>5</td><td class=\"x\">x</td></tr></table>2 × x = 5 × 40<br>x = <b>100 páginas</b></div><div class=\"cd am\"><b>Inversa: em linha</b><table class=\"regra\"><tr><th>Técnicos</th><th>Dias</th></tr><tr><td>2</td><td>6</td></tr><tr><td>3</td><td class=\"x\">x</td></tr></table>2 × 6 = 3 × x<br>x = <b>4 dias</b></div></div></figure>"
   ],
   [
    2,
    "tab"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Questão 25 da UFMS 2018, pelas frações</figcaption><table class=\"regra\"><tr><th>Operários</th><th>Dias</th><th>Carros</th></tr><tr><td>15</td><td>3</td><td>105</td></tr><tr><td class=\"x\">x</td><td>6</td><td>182</td></tr><tr><td>é o que procuro</td><td>inversa</td><td>direta</td></tr></table><p class=\"leg\">x = 15 × <b>3/6</b> (invertida) × <b>182/105</b> (normal) = <b>13</b></p></figure>"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>A mesma questão pelo atalho</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>45 diárias</b><span>15 operários × 3 dias</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>7/3 de carro</b><span>105 ÷ 45, por diária</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx \"><div><b>78 diárias</b><span>182 ÷ 7/3</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>13 operários</b><span>78 ÷ 6 dias</span></div></div></div></figure>"
   ]
  ],
  "fontes": [
   [
    "educação",
    "OBMEP, regra de três",
    "https://portaldaobmep.impa.br/uploads/material_teorico/816ggqhcjg0s0.pdf"
   ],
   [
    "concurso",
    "Estratégia Concursos, regra de três",
    "https://concursos.estrategia.com/portal/regra-tres-simples-composta/"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "xuQgQTiD3mw",
    "titulo": "Regra de três simples e composta",
    "canal": "Sandro Curió",
    "tempo": "12 min",
    "ano": 2024,
    "topicos": [
     "t26-regra"
    ],
    "mostra": "Grandezas diretas e inversas, com exemplos."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2018, Técnico de TI",
    "numero": 25,
    "resumo": "operários, dias e carros (regra de três composta)",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Duas torneiras",
    "pergunta": "Uma torneira enche um tanque em 4 horas e outra enche o mesmo tanque em 12 horas. Abertas juntas, elas enchem o tanque em:",
    "opcoes": [
     "3 horas",
     "4 horas",
     "16 horas",
     "8 horas",
     "2 horas"
    ],
    "resposta": 0,
    "porque": "Por hora: 1/4 + 1/12 = 4/12 = 1/3 do tanque. Logo, 3 horas.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Torneira e ralo",
    "pergunta": "Uma torneira enche um tanque em 3 horas, e um ralo aberto esvazia o tanque cheio em 6 horas. Com os dois abertos e o tanque vazio, ele ficará cheio em:",
    "opcoes": [
     "4 horas e 30 minutos",
     "3 horas",
     "6 horas",
     "2 horas",
     "9 horas"
    ],
    "resposta": 2,
    "porque": "Por hora: 1/3 - 1/6 = 1/6 do tanque. Logo, 6 horas.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Impressoras trabalhando juntas",
    "pergunta": "Se 4 impressoras iguais imprimem um lote em 6 horas, 3 dessas impressoras imprimem o mesmo lote em:",
    "opcoes": [
     "4,5 horas",
     "8 horas",
     "7 horas",
     "9 horas",
     "12 horas"
    ],
    "resposta": 1,
    "porque": "Menos impressoras, mais tempo: grandezas inversas. 4 x 6 = 24 e 24 / 3 = 8 horas.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Técnicos, dias e computadores",
    "pergunta": "Em 5 dias, 3 técnicos formatam 60 computadores. Mantido o ritmo, 4 técnicos formatam, em 6 dias:",
    "opcoes": [
     "72 computadores",
     "80 computadores",
     "90 computadores",
     "120 computadores",
     "96 computadores"
    ],
    "resposta": 4,
    "porque": "Cada técnico faz 60 / (3 x 5) = 4 por dia. Então 4 técnicos x 6 dias x 4 = 96.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   }
  ]
 },
 {
  "id": "t26-unid",
  "nome": "Unidades, tempo e velocidade média",
  "nomeCurto": "Unidades e tempo",
  "importancia": 6,
  "prioridade": "média",
  "frase": "Velocidade é a razão entre distância e tempo, e a conta só funciona com todas as unidades combinando.",
  "explicacao": "\n<p><b>Velocidade média</b> é a distância percorrida dividida pelo tempo gasto. Se a velocidade é de 5 metros por segundo, a cada segundo são 5 metros. Então a <b>distância é a velocidade vezes o tempo</b>, e o <b>tempo é a distância dividida pela velocidade</b>.</p>\n<p><b>Velocidade média</b> de ida e volta não é a média das duas. Ida a 60 e volta a 40, mesma distância: 48 km/h.</p>\n\n<p>O cuidado é a <b>unidade</b>. Se a velocidade está em metros por <b>segundo</b>, o tempo tem que entrar em segundos. Uma hora tem 60 minutos, e cada minuto tem 60 segundos, logo uma hora tem <b>3.600 segundos</b>.</p>\n\n<p>Para trocar entre metros por segundo e quilômetros por hora, use <b>3,6</b>. De m/s para km/h, multiplique. De km/h para m/s, divida. Vem de 3.600 segundos divididos por 1.000 metros. Assim, 5 m/s são 18 km/h.</p>\n\n<p>Tempo <b>não é decimal</b>. 2,5 horas são 2 horas e 30 minutos, e 2 horas e 20 minutos não são 2,20 horas, são 2 mais 20/60, que dá 2,333. Para não errar, passe tudo para <b>minutos</b>, some, e só no fim converta.</p>\n\n<p>Em problemas de calendário, lembre que <b>28 dias são exatamente 4 semanas</b>. Portanto, fevereiro de um ano comum sempre tem 20 dias de segunda a sexta e 8 dias de fim de semana, não importa em que dia ele começa.</p>\n<p><b>Encontro</b>: em sentidos opostos, somam-se as velocidades. No mesmo sentido, subtraem-se. 1 hectare = 10.000 m². 1 litro = 1 dm³ = 1.000 cm³. 1 tonelada = 1.000 kg.</p>",
  "tabela": {
   "titulo": "Conversões úteis",
   "colunas": [
    "De",
    "Para",
    "Conta"
   ],
   "linhas": [
    [
     "horas",
     "minutos",
     "× 60"
    ],
    [
     "horas",
     "segundos",
     "× 3.600"
    ],
    [
     "m/s",
     "km/h",
     "× 3,6"
    ],
    [
     "km/h",
     "m/s",
     "÷ 3,6"
    ],
    [
     "km",
     "m",
     "× 1.000"
    ],
    [
     "m²",
     "cm²",
     "× 10.000"
    ],
    [
     "m³",
     "litros",
     "× 1.000"
    ]
   ]
  },
  "exemplo": "\n<p><b>Correndo a 18 km/h durante 2 horas e 20 minutos, qual é a distância?</b></p>\n<p>Em metros por segundo: 18 ÷ 3,6 = 5 m/s. Tempo: 140 minutos × 60 = 8.400 segundos. Distância: 5 × 8.400 = 42.000 m = <b>42 km</b>.</p>\n<p>Em horas dá igual: 18 × 140/60 = 42 km. O que não pode é fazer 18 × 2,20.</p>",
  "decorar": [
   "Distância = velocidade × tempo.",
   "1 hora = 60 minutos = 3.600 segundos.",
   "m/s para km/h: multiplica por 3,6.",
   "Fevereiro com 28 dias: 20 dias úteis de calendário e 8 de fim de semana.",
   "Minutos para horas: divide por 60, não por 100."
  ],
  "pegadinhas": [
   "Escrever 2h20 como 2,20 horas.",
   "Multiplicar metros por segundo por minutos, sem converter.",
   "Parar antes do fim: a alternativa costuma trazer só a distância dos dias de semana, ou só a do fim de semana.",
   "Usar 30 dias para fevereiro."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>As três contas da velocidade</figcaption><div class=\"cards\"><div class=\"cd \"><b>Distância</b>velocidade × tempo</div><div class=\"cd vd\"><b>Velocidade</b>distância ÷ tempo</div><div class=\"cd am\"><b>Tempo</b>distância ÷ velocidade</div></div></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Trocar de m/s para km/h</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>5 m/s</b><span>metros por segundo</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>× 3,6</b><span>para voltar, divida</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>18 km/h</b><span>quilômetros por hora</span></div></div></div></figure>"
   ],
   [
    3,
    "tab"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>2 horas e 20 minutos não são 2,20 horas</figcaption><div class=\"cards\"><div class=\"cd vm\"><b>Errado</b>2,20 h seriam 2 h e <b>12</b> min</div><div class=\"cd vd\"><b>Certo</b>2 h 20 min = <b>140 min</b> = 2,333 h</div></div></figure>"
   ],
   [
    5,
    "<figure class=\"fig\"><figcaption>Fevereiro de 28 dias</figcaption><div class=\"grade rot\" style=\"--n:7\"><i class=\"\">140</i><i class=\"\">140</i><i class=\"\">140</i><i class=\"\">140</i><i class=\"\">140</i><i class=\"am\">190</i><i class=\"am\">190</i><i class=\"\">140</i><i class=\"\">140</i><i class=\"\">140</i><i class=\"\">140</i><i class=\"\">140</i><i class=\"am\">190</i><i class=\"am\">190</i><i class=\"\">140</i><i class=\"\">140</i><i class=\"\">140</i><i class=\"\">140</i><i class=\"\">140</i><i class=\"am\">190</i><i class=\"am\">190</i><i class=\"\">140</i><i class=\"\">140</i><i class=\"\">140</i><i class=\"\">140</i><i class=\"\">140</i><i class=\"am\">190</i><i class=\"am\">190</i></div><p class=\"leg\">4 semanas completas. Roxo: 20 dias de 140 minutos. Amarelo: 8 dias de 190 minutos.</p></figure>"
   ],
   [
    5,
    "<figure class=\"fig\"><figcaption>A questão 16 da UFMS 2018</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>4.320 min</b><span>2.800 + 1.520</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>259.200 s</b><span>× 60</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx \"><div><b>1.296.000 m</b><span>× 5 m/s</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>1.296 km</b><span>÷ 1.000</span></div></div></div></figure>"
   ]
  ],
  "fontes": [
   [
    "educação",
    "Wikipédia, velocidade média",
    "https://pt.wikipedia.org/wiki/Velocidade_m%C3%A9dia"
   ],
   [
    "oficial",
    "NIST, unidades do SI",
    "https://physics.nist.gov/cuu/Units/index.html"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "7Xb7LxrL1Ws",
    "titulo": "Medidas de tempo",
    "canal": "Gis com Giz",
    "tempo": "16 min",
    "ano": 2020,
    "topicos": [
     "t26-unid"
    ],
    "mostra": "Converter horas, minutos e segundos."
   },
   {
    "id": "0RyV6qUoG3g",
    "titulo": "Velocidade média em 12 minutos",
    "canal": "Sandro Curió",
    "tempo": "12 min",
    "ano": 2025,
    "topicos": [
     "t26-unid"
    ],
    "mostra": "Distância, tempo e velocidade."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2018, Técnico de TI",
    "numero": 16,
    "resumo": "distância percorrida por um atleta em fevereiro de 2017",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Velocidade média de ida e volta",
    "pergunta": "Um servidor foi de um campus a outro a 80 km/h e voltou pelo mesmo caminho a 120 km/h. A velocidade média do percurso total foi de:",
    "opcoes": [
     "96 km/h",
     "98 km/h",
     "90 km/h",
     "110 km/h",
     "100 km/h"
    ],
    "resposta": 0,
    "porque": "2 x 80 x 120 / (80 + 120) = 96. Ele passa mais tempo na velocidade menor, por isso não é 100.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Encontro de veículos",
    "pergunta": "Dois carros saem ao mesmo tempo de cidades distantes 360 km, um em direção ao outro, a 80 km/h e 100 km/h. Eles se encontram após:",
    "opcoes": [
     "4 horas e 30 minutos",
     "2 horas",
     "18 horas",
     "1 hora e 30 minutos",
     "3 horas e 36 minutos"
    ],
    "resposta": 1,
    "porque": "Em sentidos opostos, somam-se as velocidades: 360 / 180 = 2 horas.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Volume em litros",
    "pergunta": "Um reservatório em forma de caixa mede 2 m por 1,5 m por 80 cm. Sua capacidade é de:",
    "opcoes": [
     "240 litros",
     "24.000 litros",
     "2.400 litros",
     "4.300 litros",
     "2.400.000 litros"
    ],
    "resposta": 2,
    "porque": "2 x 1,5 x 0,8 = 2,4 m³. Cada metro cúbico tem 1.000 litros, então são 2.400 litros.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "De m/s para km/h",
    "pergunta": "Um veículo a 25 m/s está a:",
    "opcoes": [
     "6,9 km/h",
     "25 km/h",
     "60 km/h",
     "90 km/h",
     "250 km/h"
    ],
    "resposta": 3,
    "porque": "Para passar de m/s para km/h, multiplica-se por 3,6: 25 x 3,6 = 90.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   }
  ]
 },
 {
  "id": "t26-porc",
  "nome": "Porcentagem: parte, todo e taxa",
  "nomeCurto": "Porcentagem",
  "importancia": 9,
  "prioridade": "alta",
  "frase": "Porcentagem é uma fração de denominador 100, e quase todo erro vem de não perguntar: por cento de quê?",
  "explicacao": "\n<p><b>Por cento</b> quer dizer \"a cada cem\". Então 35% é o mesmo que 35/100, que é o mesmo que 0,35. As três formas são o mesmo número com roupas diferentes, e na conta a mais prática é a <b>decimal</b>. Para passar de porcentagem para decimal, ande duas casas com a vírgula para a esquerda: 7% vira 0,07 e 150% vira 1,5.</p>\n\n<p>Todo problema tem três peças: o <b>todo</b> (a referência, que vale 100%), a <b>parte</b> e a <b>taxa</b> (a porcentagem). Sabendo duas, você acha a terceira. Para achar a parte, multiplique: 35% de 200 é 0,35 × 200 = 70. Para achar a taxa, divida a parte pelo todo: 70 ÷ 200 = 0,35 = 35%. Para achar o todo, divida a parte pela taxa: 70 ÷ 0,35 = 200.</p>\n\n<p>O ponto mais importante é descobrir <b>quem é o todo</b>. A dica está no texto: o que vem depois do \"de\" ou do \"em relação a\" costuma ser o todo, e vai <b>embaixo</b> na fração. Trocar os dois gera um número que normalmente está entre as alternativas, colocado ali de propósito.</p>\n\n<p>Quando aparece <b>porcentagem de porcentagem</b>, multiplique as formas decimais. Se 40% das pessoas são mulheres e 65% das mulheres nasceram no estado, as mulheres nascidas no estado são 0,40 × 0,65 = 0,26, ou 26% do grupo inteiro. Não se soma, porque os 65% são contados sobre as mulheres, e não sobre todos.</p>\n\n<p>Se o enunciado só dá porcentagens e nenhum valor, <b>finja que o total é 100</b>. Aí cada porcentagem vira uma quantidade de pessoas e o problema passa a ser de somar e subtrair. Quando há duas classificações ao mesmo tempo (homem ou mulher, do estado ou de fora), monte uma tabelinha e complete as casas que faltam.</p>\n\n<p>Por último, a diferença entre <b>por cento</b> e <b>ponto percentual</b>. Se uma taxa sai de 10% para 12%, ela subiu 2 <b>pontos percentuais</b> (12 menos 10), mas aumentou 20 <b>por cento</b>, porque 2 é 20% de 10.</p>\n<p><b>Mistura</b>: 200 ml com 10% de sal e 300 ml com 20%. Sal: 20 + 60 = 80 em 500 ml, ou seja, 16%. Não é a média 15%. <b>A melancia</b>: 100 kg com 99% de água perde água até ficar com 98%. A parte seca é 1 kg e agora vale 2%, então o total é 50 kg.</p>",
  "tabela": {
   "titulo": "Porcentagens que valem a pena saber de cor",
   "colunas": [
    "Porcentagem",
    "Fração",
    "Atalho"
   ],
   "linhas": [
    [
     "1%",
     "1/100",
     "divide por 100"
    ],
    [
     "5%",
     "1/20",
     "metade de 10%"
    ],
    [
     "10%",
     "1/10",
     "divide por 10"
    ],
    [
     "12,5%",
     "1/8",
     "metade de 25%"
    ],
    [
     "20%",
     "1/5",
     "divide por 5"
    ],
    [
     "25%",
     "1/4",
     "divide por 4"
    ],
    [
     "33,3%",
     "1/3",
     "divide por 3"
    ],
    [
     "50%",
     "1/2",
     "metade"
    ],
    [
     "75%",
     "3/4",
     "total menos um quarto"
    ]
   ]
  },
  "exemplo": "\n<p><b>Uma sala tem 40 computadores e 14 estão com defeito. Qual é a porcentagem com defeito?</b></p>\n<p>O todo é 40 e a parte é 14. Então 14 ÷ 40 = 0,35 = <b>35%</b>.</p>\n<p>E qual é a relação entre os com defeito e os bons? Agora a referência mudou: 14 ÷ 26 = 0,538, ou <b>53,8%</b>. É a mesma sala, com outra pergunta. A questão 37 da UFMS 2022 é exatamente esse segundo tipo.</p>",
  "decorar": [
   "Parte = taxa × todo. Taxa = parte ÷ todo. Todo = parte ÷ taxa.",
   "O que vem depois de \"em relação a\" vai embaixo na fração.",
   "Porcentagem de porcentagem se multiplica: 20% de 30% é 6%.",
   "Sem valores no enunciado, use total 100.",
   "De 10% para 12% são 2 pontos percentuais, mas 20% de aumento.",
   "Cálculo de cabeça: ache 10% e monte o resto. 35% é 3 vezes os 10%, mais a metade de 10%."
  ],
  "pegadinhas": [
   "Inverter parte e todo. Na questão 37 de 2022, a alternativa A é justamente a fração invertida.",
   "Usar o total quando o enunciado pede em relação a uma parte.",
   "Somar porcentagens calculadas sobre bases diferentes.",
   "Uma fração certa com porcentagem errada ao lado. Confira os dois números da alternativa.",
   "Escrever 5% como 0,5. O certo é 0,05."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>35% são 35 quadradinhos em cada 100</figcaption><div class=\"grade\" style=\"--n:20\"><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i></div><p class=\"leg\">35% = 35/100 = 0,35</p></figure>"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>As três contas</figcaption><div class=\"cards\"><div class=\"cd \"><b>Quero a parte</b>taxa × todo<br>0,35 × 200 = <b>70</b></div><div class=\"cd vd\"><b>Quero a taxa</b>parte ÷ todo<br>70 ÷ 200 = <b>35%</b></div><div class=\"cd am\"><b>Quero o todo</b>parte ÷ taxa<br>70 ÷ 0,35 = <b>200</b></div></div></figure>"
   ],
   [
    1,
    "tab"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>A referência muda o resultado</figcaption><div class=\"cards\"><div class=\"cd \"><b>14 com defeito em relação ao total de 40</b>14 ÷ 40 = <b>35%</b></div><div class=\"cd am\"><b>14 com defeito em relação aos 26 bons</b>14 ÷ 26 = <b>53,8%</b></div></div><p class=\"leg\">Mesma sala, mesmos defeitos. Só mudou o número de baixo.</p></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>65% de 40%</figcaption><div class=\"grade\" style=\"--n:20\"><i class=\"vd\"></i><i class=\"vd\"></i><i class=\"vd\"></i><i class=\"vd\"></i><i class=\"vd\"></i><i class=\"vd\"></i><i class=\"vd\"></i><i class=\"vd\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"vd\"></i><i class=\"vd\"></i><i class=\"vd\"></i><i class=\"vd\"></i><i class=\"vd\"></i><i class=\"vd\"></i><i class=\"vd\"></i><i class=\"vd\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"vd\"></i><i class=\"vd\"></i><i class=\"vd\"></i><i class=\"vd\"></i><i class=\"vd\"></i><i class=\"vd\"></i><i class=\"vd\"></i><i class=\"vd\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"vd\"></i><i class=\"vd\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i><i class=\"cz\"></i></div><p class=\"leg\">Coloridas: 40 mulheres em 100 pessoas. Verdes: as 26 que nasceram no estado. 0,40 × 0,65 = <b>26%</b>.</p></figure>"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>Finja 100 pessoas e complete a tabela</figcaption><table class=\"regra\"><tr><th></th><th>Do estado</th><th>De fora</th><th>Total</th></tr><tr><td>Mulheres</td><td>26</td><td>14</td><td>40</td></tr><tr><td>Homens</td><td>4</td><td class=\"x\">56</td><td>60</td></tr><tr><td>Total</td><td>30</td><td>70</td><td>100</td></tr></table><p class=\"leg\">Preencha o que foi dado e ache o resto por subtração: 70 - 14 = <b>56</b>. É a questão 15 da UFES 2023.</p></figure>"
   ],
   [
    5,
    "<figure class=\"fig\"><figcaption>De 10% para 12%</figcaption><div class=\"cards\"><div class=\"cd \"><b>Pontos percentuais</b>12 - 10 = <b>2 pontos</b></div><div class=\"cd am\"><b>Por cento</b>2 ÷ 10 = <b>20%</b> de aumento</div></div></figure>"
   ]
  ],
  "fontes": [
   [
    "educação",
    "OBMEP, porcentagem",
    "https://portaldaobmep.impa.br/uploads/material_teorico/gg1tu0jgh48os.pdf"
   ],
   [
    "concurso",
    "Gran Concursos, porcentagem",
    "https://blog.grancursosonline.com.br/porcentagem/"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "azedx0uou64",
    "titulo": "Porcentagem em 8 minutos",
    "canal": "Sandro Curió",
    "tempo": "8 min",
    "ano": 2020,
    "topicos": [
     "t26-porc"
    ],
    "mostra": "Como calcular de forma rápida."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2022, Técnico de TI",
    "numero": 37,
    "resumo": "áreas em branco em relação às coloridas de um quadrado",
    "fapec": true
   },
   {
    "origem": "UFES 2023, Técnico em TI",
    "numero": 15,
    "resumo": "porcentagem de homens que não são capixabas",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Mistura de soluções",
    "pergunta": "Misturam-se 300 ml de uma solução com 10% de sal e 100 ml de outra com 30% de sal. A concentração de sal da mistura é de:",
    "opcoes": [
     "20%",
     "40%",
     "25%",
     "15%",
     "12%"
    ],
    "resposta": 3,
    "porque": "Sal: 30 + 30 = 60 ml em 400 ml. 60 / 400 = 15%. Não é a média simples, 20%.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Água que evapora",
    "pergunta": "Um lote de 200 kg de frutas tem 90% de água. Após secar, a água passa a ser 80% do peso. O novo peso do lote é:",
    "opcoes": [
     "160 kg",
     "100 kg",
     "190 kg",
     "180 kg",
     "120 kg"
    ],
    "resposta": 1,
    "porque": "A parte seca é 10% de 200 = 20 kg e não muda. Agora ela é 20% do total: 20 / 0,2 = 100 kg.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Aumento seguido de desconto",
    "pergunta": "Um equipamento de R$ 2.000,00 teve aumento de 20% e, depois, desconto de 20%. O preço final é:",
    "opcoes": [
     "R$ 2.000,00",
     "R$ 1.980,00",
     "R$ 1.920,00",
     "R$ 2.080,00",
     "R$ 1.600,00"
    ],
    "resposta": 2,
    "porque": "2.000 x 1,20 x 0,80 = 1.920. O desconto incide sobre o valor já aumentado, por isso não volta aos 2.000.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   }
  ]
 },
 {
  "id": "t26-var",
  "nome": "Aumentos, descontos e variações sucessivas",
  "nomeCurto": "Aumento e desconto",
  "importancia": 10,
  "prioridade": "alta",
  "frase": "Aumentar ou descontar é multiplicar por um fator, e variações seguidas se multiplicam, nunca se somam.",
  "explicacao": "\n<p>Quando um preço sobe 20%, você continua pagando os 100% de antes e mais 20%. Ou seja, passa a pagar 120% do valor, que é <b>1,20</b> vezes o preço. Quando ele cai 20%, sobram 80%, que é <b>0,80</b> vezes o preço. Esse número que multiplica se chama <b>fator de variação</b>: 1 mais a taxa no aumento, 1 menos a taxa no desconto.</p>\n\n<p>O fator resolve a conta em um passo só. Um serviço de R$ 40,00 com reajuste de 90% passa a custar 40 × 1,90 = R$ 76,00. E ele também funciona de trás para a frente: se o preço <b>depois</b> de um aumento de 25% é R$ 150,00, o preço antigo é 150 ÷ 1,25 = R$ 120,00. Tirar 25% de 150 daria 112,50, que está errado, porque os 25% foram calculados sobre o preço antigo.</p>\n\n<p>Em variações <b>sucessivas</b>, cada porcentagem incide sobre o valor que já mudou. Por isso os fatores se <b>multiplicam</b>. Três descontos seguidos de 10% dão 0,9 × 0,9 × 0,9 = 0,729. Você paga 72,9% do valor, então o desconto total é de 27,1%, e não de 30%. Pense em cortar um bolo: a segunda fatia de 10% é tirada de um bolo que já ficou menor.</p>\n\n<p>Pelo mesmo motivo, subir 20% e depois cair 20% <b>não volta ao começo</b>: 1,2 × 0,8 = 0,96, uma perda de 4%. A queda foi calculada sobre um valor maior do que o aumento.</p>\n\n<p>Para <b>recuperar uma perda</b>, a porcentagem precisa ser maior do que a da queda, porque agora a base é menor. Quem perde 50% precisa subir 100% para voltar. A conta é sempre valor desejado dividido pelo valor atual. Se algo caiu 93,75%, sobraram 6,25%, que é 1/16. Para voltar, o valor precisa ser multiplicado por 16.</p>\n<p>Aumento e desconto na mesma taxa sempre dão perda: +20% e -20% resultam em 0,96, queda de 4%.</p>\n\n<p>Aqui mora uma diferença de linguagem que decide questão. Multiplicar por 16 significa chegar a <b>1600% do</b> valor, mas o <b>aumento</b> é de 1500%, porque 100% já existia. \"Subiu 570%\" multiplica por 6,7, e \"chegou a 570% do valor\" multiplica por 5,7. Leia o verbo com calma.</p>\n<p><b>Lucro sobre o custo</b> e <b>sobre a venda</b> são diferentes. Custo 80, venda 100: 25% sobre o custo e 20% sobre a venda. Aumentar os dois lados de um retângulo em 10% aumenta a área em 21%.</p>",
  "tabela": {
   "titulo": "Quanto precisa subir para recuperar a queda",
   "colunas": [
    "Caiu",
    "Sobrou",
    "Multiplicar por",
    "Aumento necessário"
   ],
   "linhas": [
    [
     "10%",
     "90%",
     "1,111",
     "11,1%"
    ],
    [
     "20%",
     "80%",
     "1,25",
     "25%"
    ],
    [
     "25%",
     "75%",
     "1,333",
     "33,3%"
    ],
    [
     "50%",
     "50%",
     "2",
     "100%"
    ],
    [
     "75%",
     "25%",
     "4",
     "300%"
    ],
    [
     "93,75%",
     "6,25%",
     "16",
     "1500%"
    ]
   ]
  },
  "exemplo": "\n<p><b>Um notebook de R$ 3.000,00 sobe 10% e depois entra em promoção com 15% de desconto. Quanto custa no fim e qual foi a variação total?</b></p>\n<p>Fatores: 1,10 e 0,85. Multiplicando: 1,10 × 0,85 = 0,935.</p>\n<p>Preço final: 3.000 × 0,935 = <b>R$ 2.805,00</b>. Como 0,935 é 1 menos 0,065, a variação total foi uma <b>queda de 6,5%</b>, e não de 5% como a soma sugeriria.</p>",
  "decorar": [
   "Aumento de i: multiplica por 1 + i. Desconto de i: multiplica por 1 - i.",
   "Variações sucessivas: multiplica os fatores.",
   "Valor antigo = valor novo ÷ fator.",
   "Fator 1,35 é aumento de 35%. Fator 0,65 é desconto de 35%.",
   "Chegar a 300% do valor é triplicar. Aumentar 300% é quadruplicar.",
   "Dois descontos de 10% dão 19%. Três dão 27,1%."
  ],
  "pegadinhas": [
   "Somar descontos sucessivos: três de 10% não dão 30%.",
   "Símbolo escondido na taxa. Na questão 18 de 2018 o reajuste é a raiz de 81%, que vale 90%, e não 9% nem 81%.",
   "Raiz de porcentagem: a raiz de 81% é a raiz de 0,81, que dá 0,9, ou 90%.",
   "Achar que a mesma porcentagem de queda e de alta se anulam.",
   "Descontar a porcentagem do preço novo para achar o antigo. O certo é dividir pelo fator.",
   "Confundir \"aumentou 570%\" com \"chegou a 570% do valor\"."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>O fator é o que você passa a pagar</figcaption><div class=\"barras\"><div class=\"cz\"><span>Preço original</span><div><i style=\"width:83.33333333333334%\"></i></div><b>100%</b></div><div class=\"vm\"><span>Sobe 20%</span><div><i style=\"width:100%\"></i></div><b>120% = × 1,20</b></div><div class=\"vd\"><span>Cai 20%</span><div><i style=\"width:66.66666666666666%\"></i></div><b>80% = × 0,80</b></div></div></figure>"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>Ida e volta com o mesmo fator</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>R$ 120,00</b><span>preço antigo</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>× 1,25</b><span>aumento de 25%</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>R$ 150,00</b><span>preço novo</span></div></div></div><p class=\"leg\">Para voltar, <b>divida</b> por 1,25. Tirar 25% de 150 daria R$ 112,50, que está errado.</p></figure>"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Três descontos de 10%</figcaption><div class=\"barras\"><div class=\"cz\"><span>Início</span><div><i style=\"width:100%\"></i></div><b>100</b></div><div class=\"\"><span>1º desconto</span><div><i style=\"width:90%\"></i></div><b>90, tirou 10</b></div><div class=\"\"><span>2º desconto</span><div><i style=\"width:81%\"></i></div><b>81, tirou 9</b></div><div class=\"vd\"><span>3º desconto</span><div><i style=\"width:72.9%\"></i></div><b>72,9, tirou 8,1</b></div></div><p class=\"leg\">O desconto encolhe junto com o preço. Total: <b>27,1%</b>, não 30%. É a questão 24 da UFGD 2021.</p></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Sobe 20% e cai 20%</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>R$ 100</b><span>começo</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>R$ 120</b><span>+20% de 100</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vm\"><div><b>R$ 96</b><span>-20% de 120</span></div></div></div><p class=\"leg\">A queda tirou 24, mais do que os 20 que tinham entrado.</p></figure>"
   ],
   [
    4,
    "tab"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>A questão 40 da UFMS 2022</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>R$ 6.400</b><span>valor inicial</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vm\"><div><b>R$ 400</b><span>sobraram 6,25%</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>R$ 2.280</b><span>570% de 400</span></div></div></div><p class=\"leg\">Para ir de 400 a 6.400: 6.400 ÷ 400 = <b>16 vezes</b>, ou 1600% de X.</p></figure>"
   ],
   [
    6,
    "<figure class=\"fig\"><figcaption>Uma palavra muda a conta</figcaption><div class=\"cards\"><div class=\"cd \"><b>Chegou a 300% do valor</b>100 vira <b>300</b><br>× 3</div><div class=\"cd am\"><b>Aumentou 300%</b>100 vira <b>400</b><br>× 4</div></div></figure>"
   ]
  ],
  "fontes": [
   [
    "educação",
    "OBMEP, porcentagem",
    "https://portaldaobmep.impa.br/uploads/material_teorico/gg1tu0jgh48os.pdf"
   ],
   [
    "concurso",
    "Gran Concursos, porcentagem",
    "https://blog.grancursosonline.com.br/porcentagem/"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "vzvmEdHuJj0",
    "titulo": "Aumentos e descontos sucessivos",
    "canal": "Matemática no Papel",
    "tempo": "7 min",
    "ano": 2017,
    "topicos": [
     "t26-var"
    ],
    "mostra": "Por que não basta somar as porcentagens."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2018, Técnico de TI",
    "numero": 18,
    "resumo": "reajuste de raiz de 81% sobre R$ 40,00",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2022, Técnico de TI",
    "numero": 40,
    "resumo": "criptoativo que caiu 93,75% e depois chegou a 570%",
    "fapec": true
   },
   {
    "origem": "UFGD 2021 (CPTA-2021, prova em 2022), Técnico de TI",
    "numero": 24,
    "resumo": "descontos sucessivos de 10% na compra de 4 panettones",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Lucro sobre custo e sobre venda",
    "pergunta": "Um equipamento comprado por R$ 400,00 foi vendido por R$ 500,00. O lucro percentual sobre o custo e sobre a venda é, respectivamente:",
    "opcoes": [
     "20% e 25%",
     "25% e 25%",
     "100% e 80%",
     "20% e 20%",
     "25% e 20%"
    ],
    "resposta": 4,
    "porque": "Lucro de 100. Sobre o custo: 100/400 = 25%. Sobre a venda: 100/500 = 20%.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Aumento e desconto iguais",
    "pergunta": "Um produto teve aumento de 30% e, depois, desconto de 30%. Em relação ao preço inicial, o preço final:",
    "opcoes": [
     "ficou igual",
     "caiu 9%",
     "subiu 9%",
     "caiu 30%",
     "caiu 3%"
    ],
    "resposta": 1,
    "porque": "1,3 x 0,7 = 0,91, ou seja, 9% a menos.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   }
  ]
 },
 {
  "id": "t26-juros",
  "nome": "Juros simples e juros compostos",
  "nomeCurto": "Juros",
  "importancia": 7,
  "prioridade": "alta",
  "frase": "Juros simples crescem sempre a mesma quantia, juros compostos crescem sobre o que já cresceu.",
  "explicacao": "\n<p><b>Juro</b> é o aluguel do dinheiro. O valor emprestado ou aplicado é o <b>capital</b> (C). A porcentagem cobrada por período é a <b>taxa</b> (i). O tempo é o número de períodos (t). No fim, capital mais juros formam o <b>montante</b> (M). Então M = C + J, sempre.</p>\n\n<p>Nos <b>juros simples</b>, a porcentagem é calculada sempre sobre o capital inicial. R$ 1.000,00 a 10% ao mês rendem R$ 100,00 todo mês, sem mudar. A fórmula é <b>J = C × i × t</b>.</p>\n\n<p>Nos <b>juros compostos</b>, a porcentagem incide sobre o montante do mês anterior: é o \"juro sobre juro\". São aumentos sucessivos iguais, então o fator se repete e vira potência: <b>M = C × (1 + i)<sup>t</sup></b>. Os R$ 1.000,00 viram 1.100, depois 1.210, depois 1.331.</p>\n<p>Com t menor que 1 período, o juro simples rende <b>mais</b> que o composto. Com t igual a 1, são iguais.</p>\n\n<p>No primeiro período os dois dão o mesmo resultado. Depois disso, com a <b>mesma taxa</b>, o composto passa na frente e a diferença só aumenta. Por isso, em uma pergunta de juros compostos, a resposta é um pouco <b>maior</b> que a multiplicação simples. Três meses a 5% dão mais que 15%: dão 15,76%.</p>\n\n<p><b>Taxa e tempo precisam da mesma unidade.</b> Se a taxa é ao mês, o tempo entra em meses. Nos juros simples dá para dividir a taxa: 24% ao ano equivale a 2% ao mês. Nos compostos <b>não dá</b>: 2% ao mês em 12 meses resultam em cerca de 26,8% no ano.</p>\n<p>Taxas <b>proporcionais</b> (simples): 2% ao mês e 24% ao ano. Taxas <b>equivalentes</b> (compostas): 2% ao mês dá cerca de 26,8% ao ano.</p>\n\n<p>Em compras parceladas, dinheiro de datas diferentes não se compara direto. Para trazer uma parcela futura ao <b>valor de hoje</b>, divida pelo fator uma vez para cada mês. A soma das parcelas trazidas para hoje tem que dar o preço à vista. A parcela paga no ato já está no valor de hoje. Em prova de múltipla escolha, o mais rápido é <b>testar as alternativas</b>.</p>\n<p><b>Taxa real</b>: (1 + ganho) ÷ (1 + inflação) - 1. Ganho de 10% e inflação de 5% dão cerca de 4,76%, e não 5%.</p>",
  "tabela": {
   "titulo": "Simples e composto lado a lado",
   "colunas": [
    "",
    "Simples",
    "Composto"
   ],
   "linhas": [
    [
     "Base da taxa",
     "capital inicial",
     "montante anterior"
    ],
    [
     "Crescimento",
     "igual todo mês",
     "cada vez maior"
    ],
    [
     "Montante",
     "C × (1 + i × t)",
     "C × (1 + i) elevado a t"
    ],
    [
     "Lembra",
     "progressão aritmética",
     "progressão geométrica"
    ],
    [
     "3 meses a 10%",
     "30%",
     "33,1%"
    ]
   ]
  },
  "exemplo": "\n<p><b>R$ 2.000,00 aplicados por 3 meses a 5% ao mês.</b></p>\n<p>Simples: J = 2.000 × 0,05 × 3 = 300. Montante de <b>R$ 2.300,00</b>.</p>\n<p>Composto: 1,05³ = 1,157625. Montante de 2.000 × 1,157625 = <b>R$ 2.315,25</b>. Os juros acumulados são de 15,76%.</p>\n<p>Para calcular 1,05³ na mão: 1,05 × 1,05 = 1,1025, e 1,1025 × 1,05 = 1,157625.</p>",
  "decorar": [
   "Simples: J = C × i × t.",
   "Composto: M = C × (1 + i) elevado a t.",
   "Juros = montante menos capital.",
   "1,1² = 1,21 e 1,1³ = 1,331. 1,05² = 1,1025. 1,2² = 1,44.",
   "Dobrar o capital: (1 + i) elevado a t = 2.",
   "Valor de hoje = valor futuro ÷ (1 + i) elevado aos meses."
  ],
  "pegadinhas": [
   "Usar juros simples quando o enunciado diz compostos. Na questão 21 de 2018, 15% é a alternativa C.",
   "Responder o montante quando pedem só os juros: 115% no lugar de 15%.",
   "Taxa ao ano com tempo em meses.",
   "Contar a entrada como se ela tivesse juros. O que é pago no ato não rende.",
   "Colocar a taxa sem dividir por 100 dentro da fórmula."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>As peças do problema</figcaption><div class=\"partes\"><div class=\"\"><code>1.000</code><span>capital</span></div><div class=\"cz\"><code>+</code><span> </span></div><div class=\"am\"><code>300</code><span>juros</span></div><div class=\"cz\"><code>=</code><span> </span></div><div class=\"vd\"><code>1.300</code><span>montante</span></div></div></figure>"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>R$ 1.000,00 a 10% ao mês</figcaption><div class=\"cards\"><div class=\"cd \"><b>Juros simples</b><div class=\"barras\"><div class=\"\"><span>mês 1</span><div><i style=\"width:75.1%\"></i></div><b>1.100</b></div><div class=\"\"><span>mês 2</span><div><i style=\"width:82%\"></i></div><b>1.200</b></div><div class=\"\"><span>mês 3</span><div><i style=\"width:88.8%\"></i></div><b>1.300</b></div><div class=\"\"><span>mês 4</span><div><i style=\"width:95.6%\"></i></div><b>1.400</b></div></div>sobe sempre 100</div><div class=\"cd am\"><b>Juros compostos</b><div class=\"barras\"><div class=\"am\"><span>mês 1</span><div><i style=\"width:75.1%\"></i></div><b>1.100</b></div><div class=\"am\"><span>mês 2</span><div><i style=\"width:82.6%\"></i></div><b>1.210</b></div><div class=\"am\"><span>mês 3</span><div><i style=\"width:90.9%\"></i></div><b>1.331</b></div><div class=\"am\"><span>mês 4</span><div><i style=\"width:100%\"></i></div><b>1.464,10</b></div></div>sobe 100, 110, 121, 133,10</div></div></figure>"
   ],
   [
    2,
    "tab"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>A questão 21 da UFMS 2018</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>100%</b><span>a dívida</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx \"><div><b>105%</b><span>1º mês</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>110,25%</b><span>2º mês</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>115,76%</b><span>3º mês</span></div></div></div><p class=\"leg\">Os juros são o que passou de 100: <b>15,76%</b>.</p></figure>"
   ],
   [
    5,
    "<figure class=\"fig\"><figcaption>Posso dividir a taxa anual por 12?</figcaption><div class=\"cards\"><div class=\"cd vd\"><b>Simples: sim</b>24% ao ano = 2% ao mês</div><div class=\"cd vm\"><b>Compostos: não</b>2% ao mês dão cerca de 26,8% ao ano</div></div></figure>"
   ],
   [
    7,
    "<figure class=\"fig\"><figcaption>Trazendo as parcelas para hoje, a 20% ao mês</figcaption><div class=\"pilha\"><div class=\"vd\"><b>No ato</b><span><em>360</em><em>vale 360 hoje</em></span></div><div class=\"\"><b>Em 1 mês</b><span><em>360 ÷ 1,2</em><em>vale 300 hoje</em></span></div><div class=\"am\"><b>Em 2 meses</b><span><em>360 ÷ 1,44</em><em>vale 250 hoje</em></span></div></div><p class=\"leg\">360 + 300 + 250 = <b>910</b>, o preço à vista. É a questão 8 da UFES 2022.</p></figure>"
   ]
  ],
  "fontes": [
   [
    "concurso",
    "Gran Concursos, juros simples e compostos",
    "https://blog.grancursosonline.com.br/juros-simples-e-compostos/"
   ],
   [
    "concurso",
    "Estratégia Concursos, matemática financeira",
    "https://concursos.estrategia.com/portal/tcu-resumo-matematica-financeira/"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "RNVgJHpOUrA",
    "titulo": "Juros simples e compostos",
    "canal": "Felippe Loureiro",
    "tempo": "20 min",
    "ano": 2022,
    "topicos": [
     "t26-juros"
    ],
    "mostra": "A diferença entre os dois e o cálculo do montante."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2018, Técnico de TI",
    "numero": 21,
    "resumo": "juros compostos de 5% ao mês por três meses",
    "fapec": true
   },
   {
    "origem": "UFES 2023, Técnico em TI",
    "numero": 13,
    "resumo": "razão entre montantes de juros compostos e simples",
    "fapec": false
   },
   {
    "origem": "UFES 2022, Técnico de TI",
    "numero": 8,
    "resumo": "taxa de juros em compra com 3 prestações",
    "fapec": false
   },
   {
    "origem": "UFES 2024, Técnico de TI",
    "numero": 16,
    "resumo": "taxa que dobra o capital em 5 meses",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Taxa real",
    "pergunta": "Uma aplicação rendeu 21% em um ano em que a inflação foi de 10%. O ganho real foi de:",
    "opcoes": [
     "11%",
     "31%",
     "2,1%",
     "10%",
     "12%"
    ],
    "resposta": 3,
    "porque": "1,21 / 1,10 = 1,10. Ganho real de 10%, e não a diferença de 11%.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Taxas equivalentes",
    "pergunta": "Em juros compostos, a taxa de 10% ao mês equivale, em dois meses, a:",
    "opcoes": [
     "20%",
     "22%",
     "11%",
     "100%",
     "21%"
    ],
    "resposta": 4,
    "porque": "1,1 x 1,1 = 1,21. Os 20% seriam a taxa proporcional, de juros simples.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   }
  ]
 },
 {
  "id": "t26-prob",
  "nome": "Probabilidade: casos favoráveis e possíveis",
  "nomeCurto": "Probabilidade",
  "importancia": 8,
  "prioridade": "alta",
  "frase": "Probabilidade é a quantidade de casos que interessam dividida pela quantidade total de casos possíveis.",
  "explicacao": "\n<p>Um <b>experimento aleatório</b> é algo que você pode repetir sem saber o resultado antes, como lançar um dado ou sortear um nome. O conjunto de todos os resultados possíveis é o <b>espaço amostral</b>. O que você quer que aconteça é o <b>evento</b>.</p>\n\n<p>Se todos os resultados têm a mesma chance, a probabilidade é uma razão: <b>casos favoráveis ÷ casos possíveis</b>. A chance de tirar um número par em um dado é 3/6, porque 2, 4 e 6 são favoráveis e existem 6 faces. Dá 1/2, 0,5 ou 50%.</p>\n\n<p>O resultado fica <b>sempre entre 0 e 1</b>. Zero é impossível, 1 é certo. Se sua conta deu mais que 1, os números foram invertidos. E a soma das probabilidades de todos os resultados é 1.</p>\n\n<p>Daí vem o <b>complementar</b>: a chance de algo não acontecer é 1 menos a chance de acontecer. Se chove com 30%, não chove com 70%. Ele economiza muito trabalho em perguntas com \"pelo menos um\", como você verá no próximo tópico.</p>\n\n<p>Em questões com pesquisa, o difícil é a <b>contagem</b> dos favoráveis. Quando as pessoas podem escolher mais de uma opção, os grupos se sobrepõem. Desenhe os círculos e preencha <b>de dentro para fora</b>: primeiro quem está nos três, depois quem está em dois (tirando os três), e por último quem está em <b>somente um</b>.</p>\n\n<p>Por fim, confira o <b>denominador</b>. Sorteando entre todos os 8.000 alunos, o total é 8.000, mesmo que só uma parte tenha respondido à pesquisa. Usar o total errado leva direto a uma alternativa armadilha.</p>\n<p><b>Geométrica</b>: em um alvo, a chance é área favorável ÷ área total. <b>Chance</b> de 3 para 1 a favor equivale a probabilidade 3/4.</p>\n<p><b>Frequência</b>: quando não há como contar casos, usa-se o histórico. 5 falhas em 200 dá 2,5%.</p>",
  "exemplo": "\n<p><b>Uma gaveta tem 5 cabos bons e 3 com defeito. Pegando um ao acaso, qual é a chance de ele ser bom?</b></p>\n<p>Favoráveis: 5. Possíveis: 5 + 3 = 8. A probabilidade é 5/8 = 0,625 = <b>62,5%</b>.</p>\n<p>O erro clássico é responder 5/3, comparando bons com ruins. Isso é uma razão entre partes, e não uma probabilidade: passa de 1.</p>",
  "decorar": [
   "P = favoráveis ÷ possíveis.",
   "Sempre entre 0 e 1, ou entre 0% e 100%.",
   "P(não acontecer) = 1 - P(acontecer).",
   "Dado: 6 resultados. Dois dados: 36. Três dados: 216. Moeda n vezes: 2 elevado a n.",
   "Baralho comum: 52 cartas, 4 naipes de 13.",
   "Conjuntos: preencha de dentro para fora."
  ],
  "pegadinhas": [
   "\"Somente um\" não é o mesmo que \"pelo menos um\". Somente exclui quem está em mais de um grupo.",
   "Usar como total só quem respondeu, quando o sorteio é entre todos.",
   "Dividir favoráveis por desfavoráveis.",
   "Esquecer de tirar os três quando calcula quem está em exatamente dois grupos.",
   "Dois dados: a soma 7 é mais provável que a soma 2. Os resultados da soma não têm a mesma chance."
  ],
  "figuras": [
   [
    1,
    "<figure class=\"fig\"><figcaption>Número par em um dado</figcaption><div class=\"grade rot\" style=\"--n:6\"><i class=\"cz\">1</i><i class=\"\">2</i><i class=\"cz\">3</i><i class=\"\">4</i><i class=\"cz\">5</i><i class=\"\">6</i></div><p class=\"leg\">3 favoráveis em 6 possíveis: 3/6 = <b>50%</b>.</p></figure>"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>A régua da probabilidade</figcaption><div class=\"faixa\"><div class=\"vm\" style=\"flex-grow:1\"><b>0</b><span>impossível</span></div><div class=\"am\" style=\"flex-grow:1\"><b>0,5</b><span>metade das vezes</span></div><div class=\"vd\" style=\"flex-grow:1\"><b>1</b><span>certo</span></div></div><p class=\"leg\">Deu mais que 1 ou negativo? Refaça a conta.</p></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Complementar</figcaption><div class=\"faixa\"><div class=\"\" style=\"flex-grow:3\"><b>30%</b><span>chove</span></div><div class=\"cz\" style=\"flex-grow:7\"><b>70%</b><span>não chove</span></div></div><p class=\"leg\">Juntos sempre somam 100%.</p></figure>"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>A questão 39 da UFMS 2022</figcaption><svg class=\"venn\" viewBox=\"0 0 340 300\" role=\"img\" aria-label=\"Três conjuntos sobrepostos\"><circle cx=\"125\" cy=\"112\" r=\"82\"/><circle cx=\"215\" cy=\"112\" r=\"82\"/><circle cx=\"170\" cy=\"188\" r=\"82\"/><text class=\"so\" x=\"88\" y=\"96\" text-anchor=\"middle\">100</text><text class=\"so\" x=\"252\" y=\"96\" text-anchor=\"middle\">50</text><text class=\"so\" x=\"170\" y=\"238\" text-anchor=\"middle\">100</text><text class=\"\" x=\"170\" y=\"88\" text-anchor=\"middle\">650</text><text class=\"\" x=\"116\" y=\"168\" text-anchor=\"middle\">400</text><text class=\"\" x=\"224\" y=\"168\" text-anchor=\"middle\">50</text><text class=\"\" x=\"170\" y=\"143\" text-anchor=\"middle\">50</text><text class=\"nm\" x=\"46\" y=\"40\" text-anchor=\"middle\">A</text><text class=\"nm\" x=\"294\" y=\"40\" text-anchor=\"middle\">B</text><text class=\"nm\" x=\"268\" y=\"262\" text-anchor=\"middle\">C</text></svg><p class=\"leg\">Comece pelos 50 do centro. A e B: 700 - 50 = 650. A e C: 450 - 50 = 400. B e C: 100 - 50 = 50. Só um turno: 100 + 50 + 100 = <b>250</b>.</p></figure>"
   ],
   [
    5,
    "<figure class=\"fig\"><figcaption>Qual é o total?</figcaption><div class=\"cards\"><div class=\"cd vd\"><b>Sorteio entre todos os alunos</b>250 ÷ 8.000 = <b>3,1%</b></div><div class=\"cd vm\"><b>Só entre quem respondeu</b>250 ÷ 1.400 = <b>17,9%</b>, outra pergunta</div></div><p class=\"leg\">1.400 é a soma de todas as regiões do desenho.</p></figure>"
   ],
   [
    5,
    "<figure class=\"fig\"><figcaption>Dois dados: de quantas formas sai cada soma</figcaption><div class=\"grade rot\" style=\"--n:6\"><i class=\"cz\">2</i><i class=\"cz\">3</i><i class=\"cz\">4</i><i class=\"cz\">5</i><i class=\"cz\">6</i><i class=\"\">7</i><i class=\"cz\">3</i><i class=\"cz\">4</i><i class=\"cz\">5</i><i class=\"cz\">6</i><i class=\"\">7</i><i class=\"cz\">8</i><i class=\"cz\">4</i><i class=\"cz\">5</i><i class=\"cz\">6</i><i class=\"\">7</i><i class=\"cz\">8</i><i class=\"cz\">9</i><i class=\"cz\">5</i><i class=\"cz\">6</i><i class=\"\">7</i><i class=\"cz\">8</i><i class=\"cz\">9</i><i class=\"cz\">10</i><i class=\"cz\">6</i><i class=\"\">7</i><i class=\"cz\">8</i><i class=\"cz\">9</i><i class=\"cz\">10</i><i class=\"cz\">11</i><i class=\"\">7</i><i class=\"cz\">8</i><i class=\"cz\">9</i><i class=\"cz\">10</i><i class=\"cz\">11</i><i class=\"cz\">12</i></div><p class=\"leg\">São 36 resultados. A soma 7 aparece 6 vezes, e a soma 2 só uma.</p></figure>"
   ]
  ],
  "fontes": [
   [
    "educação",
    "OBMEP, probabilidade básica",
    "https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/c2fd8cb3r7woo.pdf"
   ],
   [
    "educação",
    "OBMEP, evento complementar",
    "https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/de1pxkmftm8sc.pdf"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "iNCkGogNtKI",
    "titulo": "Probabilidade em 13 minutos",
    "canal": "Sandro Curió",
    "tempo": "13 min",
    "ano": 2020,
    "topicos": [
     "t26-prob"
    ],
    "mostra": "Casos favoráveis divididos pelos possíveis."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2022, Técnico de TI",
    "numero": 39,
    "resumo": "probabilidade de um acadêmico preferir somente um turno",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Probabilidade geométrica",
    "pergunta": "Um alvo quadrado tem lado de 20 cm e, dentro dele, há um quadrado menor de lado 10 cm. Um dardo atinge o alvo em um ponto ao acaso. A probabilidade de cair no quadrado menor é:",
    "opcoes": [
     "1/4",
     "1/2",
     "1/10",
     "3/4",
     "1/3"
    ],
    "resposta": 0,
    "porque": "Área favorável dividida pela total: 100 / 400 = 1/4.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Probabilidade por frequência",
    "pergunta": "Em 400 impressões testadas, 12 saíram com defeito. Com base nesse histórico, a probabilidade de uma impressão NÃO ter defeito é de:",
    "opcoes": [
     "3%",
     "95%",
     "97%",
     "88%",
     "99,7%"
    ],
    "resposta": 2,
    "porque": "Defeito: 12 / 400 = 3%. Sem defeito: 100% - 3% = 97%.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Pelo menos uma cara",
    "pergunta": "Uma moeda honesta é lançada 3 vezes. A probabilidade de sair PELO MENOS uma cara é:",
    "opcoes": [
     "1/8",
     "3/8",
     "1/2",
     "3/4",
     "7/8"
    ],
    "resposta": 4,
    "porque": "É mais fácil pelo contrário: nenhuma cara tem chance 1/8. Então 1 - 1/8 = 7/8.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Soma de dois dados",
    "pergunta": "Dois dados comuns são lançados. A probabilidade de a soma ser 7 é:",
    "opcoes": [
     "1/6",
     "1/12",
     "7/36",
     "1/36",
     "7/12"
    ],
    "resposta": 0,
    "porque": "São 36 resultados e 6 deles somam 7: (1,6), (2,5), (3,4), (4,3), (5,2) e (6,1). 6/36 = 1/6.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   }
  ]
 },
 {
  "id": "t26-eou",
  "nome": "Probabilidade com E, OU, complementar e condicional",
  "nomeCurto": "Regras do E e do OU",
  "importancia": 7,
  "prioridade": "alta",
  "frase": "Na probabilidade, \"e\" costuma multiplicar, \"ou\" costuma somar, e \"pelo menos um\" pede o complementar.",
  "explicacao": "\n<p>Quando duas coisas precisam acontecer <b>juntas ou em sequência</b>, multiplique. É a <b>regra do E</b>. A chance de sair cara <b>e</b> depois cara é 1/2 × 1/2 = 1/4. Faz sentido: exigir mais coisas torna o resultado mais difícil, e multiplicar frações diminui o número.</p>\n\n<p>Mas atenção se o primeiro acontecimento <b>muda</b> o segundo. Lançamentos de moeda são <b>independentes</b>: um não afeta o outro. Já tirar duas bolas de uma urna <b>sem devolver</b> a primeira é <b>dependente</b>: no segundo sorteio há uma bola a menos. Com 3 vermelhas e 2 azuis, a chance de duas vermelhas é 3/5 × 2/4 = 3/10.</p>\n\n<p>Quando serve <b>um ou outro</b> resultado, some. É a <b>regra do OU</b>. Só que, se os dois podem acontecer ao mesmo tempo, a parte em comum foi contada duas vezes e precisa ser <b>descontada uma vez</b>: P(A ou B) = P(A) + P(B) - P(A e B). Se eles não podem acontecer juntos, são <b>mutuamente exclusivos</b> e basta somar.</p>\n\n<p>Para <b>\"pelo menos um\"</b>, quase sempre é mais fácil calcular o contrário, que é \"nenhum\", e fazer 1 menos isso. Em três moedas, a chance de pelo menos uma cara é 1 menos a chance de três coroas: 1 - 1/8 = 7/8.</p>\n\n<p>A <b>probabilidade condicional</b> é a chance de A <b>sabendo que</b> B já aconteceu. A informação encolhe o total: agora só importam os casos de B. A fórmula é P(A dado B) = P(A e B) ÷ P(B). Exemplo: sabendo que o dado deu par, a chance de ser 6 é 1/3, e não 1/6, porque só restaram 2, 4 e 6.</p>\n\n<p>Em perguntas sobre <b>posições em uma fila</b>, trate como sorteio sem devolver. Uma pessoa ocupa um lugar qualquer, e a próxima escolhe entre os que sobraram. Não é preciso contar todas as filas possíveis.</p>\n<p><b>Bayes na prática</b>: monte uma tabela com 1000 pessoas. É mais seguro que decorar a fórmula. <b>Valor esperado</b>: soma de cada valor x sua chance. No dado, 3,5.</p>",
  "tabela": {
   "titulo": "A palavra do enunciado e a conta",
   "colunas": [
    "Aparece",
    "Faça",
    "Cuidado"
   ],
   "linhas": [
    [
     "e, ambos, em seguida",
     "multiplique",
     "sem reposição, o segundo muda"
    ],
    [
     "ou",
     "some",
     "desconte o que é comum"
    ],
    [
     "pelo menos um",
     "1 - nenhum",
     "não some as chances"
    ],
    [
     "nenhum",
     "multiplique os \"não\"",
     "todos precisam falhar"
    ],
    [
     "sabendo que, dado que",
     "reduza o total",
     "o denominador é o que já se sabe"
    ]
   ]
  },
  "exemplo": "\n<p><b>Dois servidores independentes ficam fora do ar com chance de 10% e 20%. Qual é a chance de pelo menos um estar funcionando?</b></p>\n<p>O contrário é os dois caírem juntos: 0,10 × 0,20 = 0,02.</p>\n<p>Então, 1 - 0,02 = <b>98%</b>. É por isso que redundância aumenta a disponibilidade.</p>",
  "decorar": [
   "E: multiplica. OU: soma e desconta o comum.",
   "Pelo menos um = 1 - nenhum.",
   "Sem reposição: diminui 1 no total e, se for o caso, nos favoráveis.",
   "Condicional: P(A e B) ÷ P(B).",
   "Independentes: um não muda a chance do outro. Exclusivos: não acontecem juntos."
  ],
  "pegadinhas": [
   "Confundir independentes com exclusivos. São ideias diferentes.",
   "Somar chances em \"pelo menos um\": três moedas dariam 3/2, que é impossível.",
   "Usar o mesmo denominador em sorteio sem reposição.",
   "Achar que, depois de 5 caras, a coroa está \"atrasada\". A moeda não tem memória: continua 1/2.",
   "Esquecer as várias ordens em que o resultado pode aparecer."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Duas moedas</figcaption><svg class=\"arv\" viewBox=\"0 0 420 196\" role=\"img\" aria-label=\"Árvore: , 1ª, 2ª\"><path class=\"s\" d=\"M235 42C235 64 145 62 145 84\"/><path class=\"\" d=\"M235 42C235 64 325 62 325 84\"/><path class=\"s\" d=\"M145 116C145 138 100 136 100 158\"/><path class=\"\" d=\"M145 116C145 138 190 136 190 158\"/><path class=\"\" d=\"M325 116C325 138 280 136 280 158\"/><path class=\"\" d=\"M325 116C325 138 370 136 370 158\"/><text class=\"nv\" x=\"0\" y=\"31\"></text><g class=\"s\"><rect x=\"199\" y=\"10\" width=\"72\" height=\"32\" rx=\"7\"/><text x=\"235\" y=\"31\" text-anchor=\"middle\">início</text></g><text class=\"nv\" x=\"0\" y=\"105\">1ª</text><g class=\"s\"><rect x=\"118\" y=\"84\" width=\"54\" height=\"32\" rx=\"7\"/><text x=\"145\" y=\"105\" text-anchor=\"middle\">cara</text></g><g class=\"\"><rect x=\"293.5\" y=\"84\" width=\"63\" height=\"32\" rx=\"7\"/><text x=\"325\" y=\"105\" text-anchor=\"middle\">coroa</text></g><text class=\"nv\" x=\"0\" y=\"179\">2ª</text><g class=\"s\"><rect x=\"73\" y=\"158\" width=\"54\" height=\"32\" rx=\"7\"/><text x=\"100\" y=\"179\" text-anchor=\"middle\">cara</text></g><g class=\"\"><rect x=\"158.5\" y=\"158\" width=\"63\" height=\"32\" rx=\"7\"/><text x=\"190\" y=\"179\" text-anchor=\"middle\">coroa</text></g><g class=\"\"><rect x=\"253\" y=\"158\" width=\"54\" height=\"32\" rx=\"7\"/><text x=\"280\" y=\"179\" text-anchor=\"middle\">cara</text></g><g class=\"\"><rect x=\"338.5\" y=\"158\" width=\"63\" height=\"32\" rx=\"7\"/><text x=\"370\" y=\"179\" text-anchor=\"middle\">coroa</text></g></svg><p class=\"leg\">Só 1 dos 4 caminhos é cara e cara: ½ × ½ = <b>¼</b>.</p></figure>"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>Tirar duas vermelhas sem devolver</figcaption><div class=\"cards\"><div class=\"cd vm\"><b>1º sorteio</b><div class=\"grade\" style=\"--n:5\"><i class=\"vm\"></i><i class=\"vm\"></i><i class=\"vm\"></i><i class=\"rx\"></i><i class=\"rx\"></i></div>3 em 5</div><div class=\"cd vm\"><b>2º sorteio</b><div class=\"grade\" style=\"--n:4\"><i class=\"vm\"></i><i class=\"vm\"></i><i class=\"rx\"></i><i class=\"rx\"></i></div>2 em 4, saiu uma</div></div><p class=\"leg\">3/5 × 2/4 = 6/20 = <b>3/10</b>. Se devolvesse a bola, seria 3/5 × 3/5 = 9/25.</p></figure>"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Dado: par OU maior que 4</figcaption><div class=\"grade rot\" style=\"--n:6\"><i class=\"cz\">1</i><i class=\"\">2</i><i class=\"cz\">3</i><i class=\"\">4</i><i class=\"am\">5</i><i class=\"vd\">6</i></div><p class=\"leg\">Pares: 2, 4 e 6. Maiores que 4: 5 e 6. O 6 está nos dois, então desconte uma vez: 3/6 + 2/6 - 1/6 = <b>4/6</b>.</p></figure>"
   ],
   [
    2,
    "tab"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Pelo menos uma cara em três moedas</figcaption><div class=\"grade rot\" style=\"--n:4\"><i class=\"vd\">CCC</i><i class=\"vd\">CCK</i><i class=\"vd\">CKC</i><i class=\"vd\">CKK</i><i class=\"vd\">KCC</i><i class=\"vd\">KCK</i><i class=\"vd\">KKC</i><i class=\"vm\">KKK</i></div><p class=\"leg\">C é cara, K é coroa. Só KKK não serve: 1 - 1/8 = <b>7/8</b>.</p></figure>"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>Chance de ser 6, sabendo que deu par</figcaption><div class=\"cards\"><div class=\"cd \"><b>Sem informação</b><div class=\"grade rot\" style=\"--n:6\"><i class=\"\">1</i><i class=\"\">2</i><i class=\"\">3</i><i class=\"\">4</i><i class=\"\">5</i><i class=\"vd\">6</i></div>1 em 6</div><div class=\"cd am\"><b>Sabendo que é par</b><div class=\"grade rot\" style=\"--n:3\"><i class=\"am\">2</i><i class=\"am\">4</i><i class=\"vd\">6</i></div>1 em 3</div></div></figure>"
   ],
   [
    5,
    "<figure class=\"fig\"><figcaption>A questão 7 da UFES 2022</figcaption><div class=\"grade rot\" style=\"--n:7\"><i class=\"vm\">1º</i><i class=\"vd\">2º</i><i class=\"vd\">3º</i><i class=\"vd\">4º</i><i class=\"vd\">5º</i><i class=\"vd\">6º</i><i class=\"vm\">7º</i></div><p class=\"leg\">Alberto: 5 lugares verdes em 7. Joana: 4 em 6. 5/7 × 4/6 = 20/42 = <b>0,476</b>.</p></figure>"
   ]
  ],
  "fontes": [
   [
    "educação",
    "OBMEP, união e interseção de eventos",
    "https://cdnportaldaobmep.impa.br/portaldaobmep/uploads/material_teorico/zjl3d8fq528g4.pdf"
   ],
   [
    "educação",
    "Wikipédia, valor esperado",
    "https://pt.wikipedia.org/wiki/Valor_esperado"
   ],
   [
    "educação",
    "Wikipédia, teorema de Bayes",
    "https://pt.wikipedia.org/wiki/Teorema_de_Bayes"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "rmexMgoGT-o",
    "titulo": "Probabilidade: regra do E e do OU",
    "canal": "Prof. Caio, Matemática do ENEM",
    "tempo": "6 min",
    "ano": 2021,
    "topicos": [
     "t26-eou"
    ],
    "mostra": "Quando multiplicar e quando somar."
   },
   {
    "id": "DSx5f0O1lF4",
    "titulo": "Probabilidade da união de eventos",
    "canal": "Matemática no Papel",
    "tempo": "10 min",
    "ano": 2022,
    "topicos": [
     "t26-eou"
    ],
    "mostra": "Por que descontar a interseção."
   },
   {
    "id": "Fk8IfLvx7g0",
    "titulo": "Evento complementar",
    "canal": "Equaciona com Paulo Pereira",
    "tempo": "8 min",
    "ano": 2016,
    "topicos": [
     "t26-eou"
    ],
    "mostra": "Calcular pelo que não acontece."
   },
   {
    "id": "WlUgwydaLcw",
    "titulo": "Probabilidade condicional",
    "canal": "Sandro Curió",
    "tempo": "10 min",
    "ano": 2020,
    "topicos": [
     "t26-eou"
    ],
    "mostra": "Quando já se sabe parte do resultado."
   }
  ],
  "jaCaiu": [
   {
    "origem": "UFES 2022, Técnico de TI",
    "numero": 7,
    "resumo": "duas pessoas fora das pontas de uma fila",
    "fapec": false
   },
   {
    "origem": "UFES 2023, Técnico em TI",
    "numero": 11,
    "resumo": "três dados com o maior valor igual ao dobro do menor",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Valor esperado",
    "pergunta": "Em uma rifa com 100 números, um único número ganha R$ 500,00 e os outros não ganham nada. O valor esperado do prêmio para quem tem um número é:",
    "opcoes": [
     "R$ 0,50",
     "R$ 5,00",
     "R$ 50,00",
     "R$ 1,00",
     "R$ 500,00"
    ],
    "resposta": 1,
    "porque": "500 x 1/100 + 0 x 99/100 = 5.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Probabilidade com tabela",
    "pergunta": "Em um sistema, 10% dos arquivos têm vírus. O antivírus acusa 90% dos infectados e também acusa, por engano, 10% dos limpos. Um arquivo foi acusado. A probabilidade de estar mesmo infectado é de:",
    "opcoes": [
     "50%",
     "10%",
     "90%",
     "100%",
     "81%"
    ],
    "resposta": 0,
    "porque": "Em 1000 arquivos: 100 infectados (90 acusados) e 900 limpos (90 acusados). 90 em 180 = 50%.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Duas retiradas sem reposição",
    "pergunta": "Uma caixa tem 6 cabos bons e 4 com defeito. Retiram-se 2, sem devolver o primeiro. A probabilidade de os dois serem bons é:",
    "opcoes": [
     "9/25",
     "1/3",
     "3/5",
     "2/15",
     "1/2"
    ],
    "resposta": 1,
    "porque": "6/10 x 5/9 = 30/90 = 1/3. Sem reposição, o total e os bons diminuem na segunda retirada.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   }
  ]
 },
 {
  "id": "t26-comb",
  "nome": "Probabilidade com combinações",
  "nomeCurto": "Com combinações",
  "importancia": 5,
  "prioridade": "média",
  "frase": "Quando há casos demais para listar, use a combinação para contar os favoráveis e os possíveis.",
  "explicacao": "\n<p>A ideia continua sendo favoráveis divididos por possíveis. O que muda é a contagem: ninguém lista os mais de 50 milhões de resultados da Mega Sena. Usamos a <b>combinação</b>, que conta de quantas formas dá para escolher um grupo <b>sem ligar para a ordem</b>.</p>\n\n<p>C(n, p) lê-se \"combinação de n elementos, p a p\". Na prática: em cima, multiplique p números decrescentes a partir de n; embaixo, multiplique de p até 1. Assim, C(5, 2) = (5 × 4) ÷ (2 × 1) = 10. Escolher Ana e Bia é o mesmo grupo que Bia e Ana, e a divisão elimina essas repetições.</p>\n\n<p>Em um sorteio de grupo, os <b>possíveis</b> são as combinações do total, e os <b>favoráveis</b> são as combinações dentro do que interessa. Quem marca 15 números na Mega Sena concorre com todos os grupos de 6 que cabem nesses 15, isto é, C(15, 6), contra C(60, 6) no total.</p>\n\n<p>Com <b>moedas</b>, cada lançamento tem 2 resultados, então n lançamentos têm 2<sup>n</sup> sequências. O número de sequências com exatamente k caras é C(n, k), porque basta escolher <b>em quais posições</b> as caras caem. Em 4 lançamentos: 1, 4, 6, 4 e 1 sequências, para 0, 1, 2, 3 e 4 caras. A soma é 16.</p>\n\n<p>Há um atalho sem combinação: multiplicar as chances uma por uma, como na regra do E. Para as 6 dezenas da Mega Sena com 15 marcadas: 15/60 × 14/59 × 13/58 × 12/57 × 11/56 × 10/55. O resultado é o mesmo, e simplificar as frações antes de multiplicar poupa contas grandes.</p>\n\n<p>A fórmula da combinação com mais detalhes faz parte do tema 25. Aqui basta saber usar.</p>\n<p><b>Binomial</b>: C(n, k) x p elevado a k x (1 - p) elevado a (n - k). Acertar 2 de 3 questões de 5 alternativas no chute: 3 x 1/25 x 4/5 = 12/125. Se a ordem importa (senha, pódio), use <b>arranjo</b>, e não combinação.</p>",
  "exemplo": "\n<p><b>De 6 técnicos, sendo 4 de redes e 2 de suporte, sorteiam-se 2. Qual é a chance de os dois serem de redes?</b></p>\n<p>Possíveis: C(6, 2) = (6 × 5) ÷ 2 = 15. Favoráveis: C(4, 2) = (4 × 3) ÷ 2 = 6. Probabilidade: 6/15 = 2/5 = <b>40%</b>.</p>\n<p>Pelo outro caminho: 4/6 × 3/5 = 12/30 = 2/5. Igual.</p>",
  "decorar": [
   "C(n, p): p fatores descendo a partir de n, dividido por p fatorial.",
   "C(n, 1) = n, C(n, n) = 1 e C(n, 0) = 1.",
   "C(n, p) = C(n, n - p): C(10, 8) é igual a C(10, 2) = 45.",
   "Exatamente k caras em n moedas: C(n, k) ÷ 2 elevado a n.",
   "Linha do 4: 1, 4, 6, 4, 1."
  ],
  "pegadinhas": [
   "Contar com ordem em cima e sem ordem embaixo. Use o mesmo critério nos dois.",
   "Achar que marcar 15 números em vez de 6 multiplica a chance por 2,5. Multiplica por 5.005.",
   "Esquecer que caras e coroas podem se distribuir em várias posições.",
   "Fazer todas as multiplicações antes de simplificar. Corte os fatores comuns primeiro."
  ],
  "figuras": [
   [
    1,
    "<figure class=\"fig\"><figcaption>C(5, 2) passo a passo</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>5 × 4 = 20</b><span>2 fatores, com ordem</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>÷ (2 × 1)</b><span>tira as repetições</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>10 grupos</b><span>sem ordem</span></div></div></div></figure>"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Mega Sena com 15 números</figcaption><div class=\"cards\"><div class=\"cd vd\"><b>Favoráveis</b>C(15, 6) = <b>5.005</b></div><div class=\"cd \"><b>Possíveis</b>C(60, 6) = <b>50.063.860</b></div></div><p class=\"leg\">Uma chance em cerca de <b>10.003</b>. É a questão 23 da UFGD 2021.</p></figure>"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>A aposta simples é bem mais difícil</figcaption><div class=\"pilha\"><div class=\"vm\"><b>6 números</b><span><em>1 jogo</em><em>1 em 50.063.860</em></span></div><div class=\"am\"><b>7 números</b><span><em>7 jogos</em><em>1 em 7.151.980</em></span></div><div class=\"vd\"><b>15 números</b><span><em>5.005 jogos</em><em>1 em 10.003</em></span></div></div></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Quatro moedas: quantas sequências para cada número de caras</figcaption><div class=\"barras\"><div class=\"\"><span>0 caras</span><div><i style=\"width:16.7%\"></i></div><b>1</b></div><div class=\"\"><span>1 cara</span><div><i style=\"width:66.7%\"></i></div><b>4</b></div><div class=\"vd\"><span>2 caras</span><div><i style=\"width:100%\"></i></div><b>6</b></div><div class=\"\"><span>3 caras</span><div><i style=\"width:66.7%\"></i></div><b>4</b></div><div class=\"\"><span>4 caras</span><div><i style=\"width:16.7%\"></i></div><b>1</b></div></div><p class=\"leg\">Total: 1 + 4 + 6 + 4 + 1 = 16 = 2 × 2 × 2 × 2.</p></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>A questão 17 da UFES 2024</figcaption><table class=\"regra\"><tr><th>Caras no 1º bloco</th><th>Coroas no 2º bloco</th><th>Formas</th></tr><tr><td>0</td><td>0</td><td>1 × 1 = 1</td></tr><tr><td>1</td><td>1</td><td>4 × 4 = 16</td></tr><tr><td>2</td><td>2</td><td>6 × 6 = 36</td></tr><tr><td>3</td><td>3</td><td>4 × 4 = 16</td></tr><tr><td>4</td><td>4</td><td>1 × 1 = 1</td></tr></table><p class=\"leg\">Soma 70, em 256 sequências: 70/256 = <b>35/128</b>.</p></figure>"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>Dois caminhos, mesmo resultado</figcaption><div class=\"cards\"><div class=\"cd \"><b>Combinação</b>C(4, 2) ÷ C(6, 2)<br>6 ÷ 15 = <b>2/5</b></div><div class=\"cd vd\"><b>Um por um</b>4/6 × 3/5<br>12 ÷ 30 = <b>2/5</b></div></div><p class=\"leg\">Sortear 2 técnicos de redes em um grupo de 4 de redes e 2 de suporte.</p></figure>"
   ]
  ],
  "fontes": [
   [
    "educação",
    "Portal da OBMEP, contagem",
    "https://portaldaobmep.impa.br/index.php/modulo/ver?modulo=15"
   ],
   [
    "educação",
    "Wikipédia, distribuição binomial",
    "https://pt.wikipedia.org/wiki/Distribui%C3%A7%C3%A3o_binomial"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "_8mZOSXCRp8",
    "titulo": "Permutação, arranjo e combinação",
    "canal": "Sandro Curió",
    "tempo": "28 min",
    "ano": 2024,
    "topicos": [
     "t26-comb"
    ],
    "mostra": "A base da contagem e quando usar cada uma."
   },
   {
    "id": "TQIfSAi7B-8",
    "titulo": "10 questões de combinatória e probabilidade",
    "canal": "Matemática com Douglas de Souza",
    "tempo": "34 min",
    "ano": 2026,
    "topicos": [
     "t26-comb"
    ],
    "mostra": "Questões resolvidas, com comissões e probabilidade."
   }
  ],
  "jaCaiu": [
   {
    "origem": "UFGD 2021 (CPTA-2021, prova em 2022), Técnico de TI",
    "numero": 23,
    "resumo": "chance de acertar a Mega Sena com 15 números",
    "fapec": false
   },
   {
    "origem": "UFES 2024, Técnico de TI",
    "numero": 17,
    "resumo": "caras nos 4 primeiros iguais a coroas nos 4 últimos lançamentos",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Acertos no chute",
    "pergunta": "Em uma prova com 3 questões de verdadeiro ou falso respondidas ao acaso, a probabilidade de acertar EXATAMENTE 2 é:",
    "opcoes": [
     "1/8",
     "3/8",
     "1/2",
     "2/3",
     "1/4"
    ],
    "resposta": 1,
    "porque": "C(3, 2) = 3 formas, cada uma com chance (1/2)³ = 1/8. Total: 3/8.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Ordem importa",
    "pergunta": "Entre 6 técnicos, serão escolhidos um coordenador e um vice, em cargos diferentes. O número de escolhas possíveis é:",
    "opcoes": [
     "15",
     "720",
     "36",
     "12",
     "30"
    ],
    "resposta": 4,
    "porque": "A ordem importa, é arranjo: 6 x 5 = 30. A combinação, 15, valeria para dois cargos iguais.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Comissão com sorteio",
    "pergunta": "De um grupo com 4 mulheres e 3 homens, sorteiam-se 2 pessoas. A probabilidade de as duas serem mulheres é:",
    "opcoes": [
     "4/7",
     "16/49",
     "1/2",
     "2/7",
     "3/7"
    ],
    "resposta": 3,
    "porque": "C(4,2) / C(7,2) = 6 / 21 = 2/7. A ordem não importa, por isso se usa combinação.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   }
  ]
 }
];
