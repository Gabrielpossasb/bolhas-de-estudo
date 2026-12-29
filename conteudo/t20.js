// 20. Lógica Proposicional e Tabelas-Verdade
window.TOPICOS.t20 = [
 {
  "id": "t20-prop",
  "nome": "Proposição e valor lógico",
  "importancia": 9,
  "prioridade": "alta",
  "frase": "Proposição é uma frase declarativa que só pode ser verdadeira ou falsa, nunca as duas coisas.",
  "tabela": {
   "titulo": "É proposição ou não?",
   "colunas": [
    "Frase",
    "É proposição?",
    "Por quê"
   ],
   "linhas": [
    [
     "O DNS usa a porta 53.",
     "Sim, V",
     "Declara e tem valor"
    ],
    [
     "Sete é um número par.",
     "Sim, F",
     "Ser falsa não atrapalha"
    ],
    [
     "Qual é o seu nome?",
     "Não",
     "Interrogativa"
    ],
    [
     "Reinicie o servidor.",
     "Não",
     "Imperativa"
    ],
    [
     "Que prova difícil!",
     "Não",
     "Exclamativa"
    ],
    [
     "Que você passe no concurso.",
     "Não",
     "Optativa, um desejo"
    ],
    [
     "Esta frase é falsa.",
     "Não",
     "Paradoxo"
    ],
    [
     "Parabéns",
     "Não",
     "Não declara nada"
    ]
   ]
  },
  "exemplo": "<p>Quantas são proposições: \"Feche a porta.\", \"2 + 2 = 5.\", \"Você estudou?\", \"Marte é um planeta.\"?</p><p>A primeira é ordem e a terceira é pergunta, então saem. A segunda é falsa e a quarta é verdadeira, mas as duas têm valor lógico. Resposta: <b>duas</b>.</p>",
  "decorar": [
   "Proposição: declarativa, com valor V ou F.",
   "Frase falsa também é proposição.",
   "Não são: pergunta, ordem, exclamação, desejo, paradoxo e sentença aberta.",
   "Não contradição: nunca V e F juntos.",
   "Terceiro excluído: não há outro valor além de V e F."
  ],
  "pegadinhas": [
   "Descartar uma frase só porque ela é falsa.",
   "Descartar uma frase porque você não sabe se é verdadeira. Basta ela ter um valor.",
   "Contar uma ordem como proposição porque ela tem verbo.",
   "Trocar os nomes: não contradição proíbe as duas coisas juntas, terceiro excluído proíbe uma terceira opção."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Teste da proposição</figcaption><div class=\"dec\"><div class=\"pg\"><b>1. Tem verbo e sentido completo?</b></div><div class=\"nao\"><span>não</span>não é proposição</div><div class=\"sim\">sim</div><div class=\"pg\"><b>2. Declara algo?</b></div><div class=\"nao\"><span>não</span>pergunta, ordem, exclamação ou desejo</div><div class=\"sim\">sim</div><div class=\"pg\"><b>3. Dá para dizer V ou F, sem depender de um valor escondido?</b></div><div class=\"nao\"><span>não</span>sentença aberta ou paradoxo</div><div class=\"sim\">sim</div><div class=\"fim\">É proposição</div></div></figure>"
   ],
   [
    2,
    "tab"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>Princípios da lógica clássica</figcaption><div class=\"cards\"><div class=\"cd \"><b>Identidade</b>O que é verdadeiro é verdadeiro, o que é falso é falso</div><div class=\"cd am\"><b>Não contradição</b>Nenhuma proposição é V e F ao mesmo tempo</div><div class=\"cd vd\"><b>Terceiro excluído</b>Ou é V, ou é F. Não existe talvez</div></div></figure>"
   ]
  ],
  "explicacao": "<p>Toda a lógica do edital parte de uma peça só: a <b>proposição</b>. É uma frase que <b>declara</b> algo e que pode receber um <b>valor lógico</b>: verdadeiro (V) ou falso (F). O teste rápido é perguntar: \"faz sentido responder isso é verdade ou isso é mentira?\".</p>\n<p>Não precisa ser <b>verdade</b> para ser proposição. \"O Brasil fica na Europa\" é uma proposição, e o valor dela é F. Também não precisa que <b>você saiba</b> a resposta. \"Amanhã vai chover em Campo Grande\" é proposição: ela é V ou F, mesmo que ninguém saiba ainda.</p>\n<p>Ficam de fora quatro tipos de frase, porque não faz sentido dizer que são verdadeiras ou falsas: <b>interrogativas</b>, <b>imperativas</b> (ordem ou pedido), <b>exclamativas</b> e <b>optativas</b> (desejo).</p>\n<p>Também fica de fora o <b>paradoxo</b>, a frase que fala de si mesma e se contradiz. \"Esta frase é falsa\": se for verdadeira, é falsa; se for falsa, é verdadeira. Não cabe em V nem em F.</p>\n<p>Três regras sustentam tudo isso. Pense em um interruptor de luz, que só tem ligado e desligado.</p>",
  "nomeCurto": "Proposição",
  "fontes": [
   [
    "educação",
    "Unicamp, Matemática Discreta, lógica proposicional",
    "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod03-handout.pdf"
   ],
   [
    "concurso",
    "Estratégia Concursos, resumo de estruturas lógicas",
    "https://gratis.estrategiaconcursos.com.br/wp-content/uploads/2021/03/Resumo-Estruturas-Logicas-e-Equivalencias.pdf"
   ],
   [
    "concurso",
    "Estratégia Concursos, proposições lógicas",
    "https://www.estrategiaconcursos.com.br/blog/proposicoes-logicas-concursos/"
   ],
   [
    "concurso",
    "Gran Concursos, proposições lógicas",
    "https://blog.grancursosonline.com.br/proposicoes-logicas/"
   ]
  ],
  "conferido": "28/12/2026",
  "videos": [
   {
    "id": "_yMyiFxJ10U",
    "titulo": "Proposições lógicas, aula 1",
    "canal": "Felippe Loureiro",
    "tempo": "17 min",
    "ano": 2024,
    "topicos": [
     "t20-prop"
    ],
    "mostra": "O que é e o que não é proposição."
   },
   {
    "id": "3EiBsJuPrKc",
    "titulo": "Proposição e sentença aberta",
    "canal": "Bote Fé na Matemática",
    "tempo": "14 min",
    "ano": 2023,
    "topicos": [
     "t20-prop",
     "t20-aberta"
    ],
    "mostra": "Como reconhecer uma sentença aberta."
   }
  ],
  "jaCaiu": [],
  "criados": [
   {
    "resumo": "O que é proposição",
    "pergunta": "Em lógica, é uma proposição a frase:",
    "opcoes": [
     "Qual é a capital de Mato Grosso do Sul?",
     "Campo Grande é a capital de Mato Grosso.",
     "Visite Campo Grande.",
     "Que cidade bonita!",
     "Tomara que chova em Campo Grande."
    ],
    "resposta": 1,
    "porque": "A frase declara algo e tem valor lógico. Ela é falsa, porque a capital de Mato Grosso é Cuiabá, mas ser falsa não impede de ser proposição.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, lógica proposicional",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod03-handout.pdf"
    ]
   },
   {
    "resumo": "Contar proposições",
    "pergunta": "Considere as frases: I. Salve o arquivo. II. 7 é maior que 10. III. Você já fez o backup? IV. O Linux é um sistema operacional. São proposições apenas:",
    "opcoes": [
     "I e III",
     "IV",
     "I, II e IV",
     "II e IV",
     "II, III e IV"
    ],
    "resposta": 3,
    "porque": "I é uma ordem e III é uma pergunta. II é declarativa e falsa, IV é declarativa e verdadeira, e as duas têm valor lógico.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, lógica proposicional",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod03-handout.pdf"
    ]
   },
   {
    "resumo": "Paradoxo",
    "pergunta": "A frase \"Esta sentença é falsa\" não é considerada uma proposição porque:",
    "opcoes": [
     "não é possível atribuir a ela, sem contradição, o valor verdadeiro nem o falso",
     "é uma frase falsa",
     "é uma frase interrogativa",
     "não possui verbo",
     "depende do valor de uma variável numérica"
    ],
    "resposta": 0,
    "porque": "A frase fala de si mesma. Supor que ela é verdadeira leva a dizer que é falsa, e supor que é falsa leva a dizer que é verdadeira.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, lógica proposicional",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod03-handout.pdf"
    ]
   },
   {
    "resumo": "Princípio do terceiro excluído",
    "pergunta": "Na lógica clássica, o princípio que afirma que uma proposição é verdadeira ou é falsa, sem existir outra possibilidade, é o:",
    "opcoes": [
     "da não contradição",
     "da identidade",
     "do terceiro excluído",
     "da causalidade",
     "da reciprocidade"
    ],
    "resposta": 2,
    "porque": "O terceiro excluído elimina o talvez. A não contradição diz outra coisa: a mesma proposição não pode ser verdadeira e falsa ao mesmo tempo.",
    "fonte": [
     "concurso",
     "Estratégia Concursos, resumo de estruturas lógicas",
     "https://gratis.estrategiaconcursos.com.br/wp-content/uploads/2021/03/Resumo-Estruturas-Logicas-e-Equivalencias.pdf"
    ]
   },
   {
    "resumo": "Valor desconhecido",
    "pergunta": "Sobre a frase \"Existe vida em outro planeta da nossa galáxia\", é correto afirmar que ela:",
    "opcoes": [
     "não é proposição, porque ninguém sabe a resposta",
     "não é proposição, porque exprime um desejo",
     "é uma sentença aberta",
     "é um paradoxo",
     "é uma proposição, mesmo que hoje não se saiba o seu valor lógico"
    ],
    "resposta": 4,
    "porque": "A frase declara algo que é verdadeiro ou falso. Não é preciso conhecer o valor para que ela seja uma proposição.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, lógica proposicional",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod03-handout.pdf"
    ]
   }
  ]
 },
 {
  "id": "t20-aberta",
  "nome": "Sentenças abertas e quantificadores",
  "importancia": 9,
  "prioridade": "alta",
  "frase": "Sentença aberta tem uma lacuna, como o x. Ela vira proposição quando você dá um valor ou usa todo, existe ou nenhum.",
  "tabela": {
   "titulo": "Julgando com x nos números reais",
   "colunas": [
    "Frase",
    "Valor",
    "Como decidir"
   ],
   "linhas": [
    [
     "(∀x) (x + 1 > x)",
     "V",
     "Somar 1 sempre aumenta"
    ],
    [
     "(∀x) (x² > 0)",
     "F",
     "Contraexemplo: x = 0"
    ],
    [
     "(∃x) (x² = 9)",
     "V",
     "Exemplo: x = 3"
    ],
    [
     "(∃!x) (x² = 9)",
     "F",
     "São dois: 3 e -3"
    ],
    [
     "(∃!x) (x + 4 = 10)",
     "V",
     "Só x = 6"
    ],
    [
     "(∃x) (x² = -1)",
     "F",
     "Nenhum real tem quadrado negativo"
    ]
   ]
  },
  "exemplo": "<p>Julgue (∃!x) (x² - 16 = 0), com x real.</p><p>Resolvendo: x² = 16, então x = 4 ou x = -4. São <b>duas</b> soluções, e o ∃! pede uma só. A frase é <b>F</b>. Se fosse apenas ∃, seria V.</p><p>E se a questão pedir o valor da <b>negação</b>, faça isso no fim: a negação de uma frase F é V.</p>",
  "decorar": [
   "Sentença aberta não é proposição.",
   "Pronome sem dono (ele, aquela) também abre a frase.",
   "∀ todo, ∃ existe, ∃! existe um único.",
   "∀ cai com um contraexemplo. ∃ se prova com um exemplo.",
   "∃! exige exatamente uma solução."
  ],
  "pegadinhas": [
   "Ler ∃! como ∃. Duas soluções tornam o ∃! falso.",
   "Dizer que x + 3 = 8 é proposição porque tem solução.",
   "Esquecer o zero e os negativos ao julgar um ∀.",
   "Achar o valor certo e esquecer que a questão pediu o da negação."
  ],
  "figuras": [
   [
    1,
    "<figure class=\"fig\"><figcaption>Dois jeitos de fechar uma sentença aberta</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>x + 3 = 8</b><span>aberta, sem valor</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>Trocar x por 5</b><span>5 + 3 = 8, verdadeira</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>Ou quantificar</b><span>Existe x tal que x + 3 = 8, verdadeira</span></div></div></div></figure>"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Os três quantificadores</figcaption><div class=\"cards\"><div class=\"cd \"><b>∀ para todo</b>V só se funcionar com todos. Um caso que falha já derruba</div><div class=\"cd vd\"><b>∃ existe</b>V se funcionar com pelo menos um. Pode ser mais de um</div><div class=\"cd am\"><b>∃! existe um único</b>V só se funcionar com exatamente um. Nem zero, nem dois</div></div></figure>"
   ],
   [
    2,
    "tab"
   ]
  ],
  "explicacao": "<p>Olhe para \"x + 3 = 8\". É verdade ou mentira? <b>Depende do x</b>. Com x = 5 é V, com x = 1 é F. Uma frase assim, com uma lacuna a preencher, é uma <b>sentença aberta</b>, e sentença aberta <b>não é proposição</b>. É como um formulário em branco: só dá para conferir depois de preenchido.</p>\n<p>A lacuna nem sempre é uma letra. \"<b>Ele</b> é técnico de TI\" também é aberta, porque não se sabe quem é \"ele\". O mesmo vale para \"aquela cidade é bonita\" quando nada diz qual é a cidade.</p>\n<p>O segundo jeito usa os <b>quantificadores</b>, palavras que dizem <b>para quantos</b> valores a frase vale. São três símbolos, e a FAPEC já cobrou os três na mesma questão.</p>\n<p>Para julgar um <b>∀</b>, procure um <b>contraexemplo</b>: basta um valor que não funcione e a frase é F. Para julgar um <b>∃</b>, procure um <b>exemplo</b>: basta um valor que funcione e a frase é V.</p>\n<p>Preste atenção ao conjunto de onde o x pode sair, o <b>domínio</b>. \"Existe x tal que 2x = 1\" é V nos números reais, com x = ½, mas é F nos inteiros.</p>",
  "nomeCurto": "Sentença aberta",
  "fontes": [
   [
    "educação",
    "Unicamp, Matemática Discreta, proposições abertas e quantificadores",
    "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod05-handout.pdf"
   ],
   [
    "concurso",
    "Estratégia Concursos, resumo de estruturas lógicas",
    "https://gratis.estrategiaconcursos.com.br/wp-content/uploads/2021/03/Resumo-Estruturas-Logicas-e-Equivalencias.pdf"
   ],
   [
    "concurso",
    "Estratégia Concursos, proposições lógicas",
    "https://www.estrategiaconcursos.com.br/blog/proposicoes-logicas-concursos/"
   ],
   [
    "concurso",
    "Gran Concursos, proposições lógicas",
    "https://blog.grancursosonline.com.br/proposicoes-logicas/"
   ]
  ],
  "conferido": "28/12/2026",
  "videos": [
   {
    "id": "3EiBsJuPrKc",
    "titulo": "Proposição e sentença aberta",
    "canal": "Bote Fé na Matemática",
    "tempo": "14 min",
    "ano": 2023,
    "topicos": [
     "t20-prop",
     "t20-aberta"
    ],
    "mostra": "Como reconhecer uma sentença aberta."
   },
   {
    "id": "zr7vjCc6o3Y",
    "titulo": "Quantificadores lógicos",
    "canal": "Matemática Rio, Rafael Procopio",
    "tempo": "14 min",
    "ano": 2020,
    "topicos": [
     "t20-aberta"
    ],
    "mostra": "Todo, nenhum, existe e algum."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2022, Técnico de TI",
    "numero": 32,
    "resumo": "negação de proposições com quantificadores",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Reconhecer sentença aberta",
    "pergunta": "É uma sentença aberta:",
    "opcoes": [
     "5 + 7 = 15",
     "Todo número inteiro é par",
     "x + 7 = 15",
     "Existe um número inteiro maior que 100",
     "3 é menor que 2"
    ],
    "resposta": 2,
    "porque": "Sem saber quem é x, não há como dizer se é verdadeira ou falsa. As demais já têm valor lógico, inclusive as falsas.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, proposições abertas e quantificadores",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod05-handout.pdf"
    ]
   },
   {
    "resumo": "Pronome sem dono",
    "pergunta": "A frase \"Ela foi aprovada no concurso da UFMS em 2022\", dita sem indicar quem é \"ela\", é:",
    "opcoes": [
     "uma proposição verdadeira",
     "uma proposição falsa",
     "uma sentença imperativa",
     "um paradoxo",
     "uma sentença aberta, porque o valor depende de quem é \"ela\""
    ],
    "resposta": 4,
    "porque": "O pronome funciona como uma variável. Só depois de saber quem é a pessoa a frase passa a ter valor lógico.",
    "fonte": [
     "concurso",
     "Estratégia Concursos, resumo de estruturas lógicas",
     "https://gratis.estrategiaconcursos.com.br/wp-content/uploads/2021/03/Resumo-Estruturas-Logicas-e-Equivalencias.pdf"
    ]
   },
   {
    "resumo": "Contraexemplo",
    "pergunta": "Para mostrar que a proposição \"(∀x) (x² &gt; x)\", com x inteiro, é falsa, basta apresentar:",
    "opcoes": [
     "x = 2",
     "x = 1",
     "x = 3",
     "x = -1",
     "x = 5"
    ],
    "resposta": 1,
    "porque": "Com x = 1, x² = 1, que não é maior que 1. Um único contraexemplo derruba o para todo. Com 2, 3, 5 e -1 a frase funciona.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Existe um único",
    "pergunta": "Considerando x um número real, é verdadeira a proposição:",
    "opcoes": [
     "(∃!x) (x² = 25)",
     "(∀x) (x² = 25)",
     "(∃x) (x² = -4)",
     "(∃!x) (x - 9 = 0)",
     "(∀x) (x &gt; 0)"
    ],
    "resposta": 3,
    "porque": "Só x = 9 resolve a primeira. x² = 25 tem duas soluções, 5 e -5, então o ∃! falha. Nenhum quadrado real é negativo, e nem todo real é positivo.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Transformar em proposição",
    "pergunta": "A sentença aberta \"x é divisível por 3\" passa a ser uma proposição quando se escreve:",
    "opcoes": [
     "Existe um número inteiro x que é divisível por 3",
     "x + 1 é divisível por 3",
     "y é divisível por 3",
     "x é divisível por 3 ou por 5",
     "x não é divisível por 3"
    ],
    "resposta": 0,
    "porque": "O quantificador \"existe\" fecha a frase, que fica verdadeira. Nas outras ainda há uma letra livre, então o valor continua indefinido.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, proposições abertas e quantificadores",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod05-handout.pdf"
    ]
   }
  ]
 },
 {
  "id": "t20-simples",
  "nome": "Proposição simples, composta e tradução para símbolos",
  "importancia": 8,
  "prioridade": "alta",
  "frase": "Proposição simples diz uma coisa só. A composta junta duas ou mais com conectivos, e cada conectivo tem um símbolo.",
  "tabela": {
   "titulo": "Conectivos e símbolos",
   "colunas": [
    "Nome",
    "Lê-se",
    "Símbolo"
   ],
   "linhas": [
    [
     "Negação",
     "não p",
     "~p ou ¬p"
    ],
    [
     "Conjunção",
     "p e q",
     "p ∧ q"
    ],
    [
     "Disjunção inclusiva",
     "p ou q",
     "p ∨ q"
    ],
    [
     "Disjunção exclusiva",
     "ou p, ou q",
     "p ⊻ q ou p ⊕ q"
    ],
    [
     "Condicional",
     "se p, então q",
     "p → q"
    ],
    [
     "Bicondicional",
     "p se, e somente se, q",
     "p ↔ q"
    ]
   ]
  },
  "exemplo": "<p>Sejam p: \"o backup foi feito\" e q: \"o disco falhou\". Traduza: \"O disco falhou, mas o backup foi feito\".</p><p>O \"mas\" soma as duas informações, então é conjunção: <b>q ∧ p</b>. E \"se o backup não foi feito, então o disco falhou\" fica <b>~p → q</b>.</p>",
  "decorar": [
   "Simples: uma ideia. Composta: simples ligadas por conectivos.",
   "∧ é e, ∨ é ou, → é se então, ↔ é se e somente se.",
   "O bico do ∧ para cima lembra um A de and. O ∨ é o ou.",
   "~ e ¬ são a mesma negação.",
   "\"Mas\" funciona como e."
  ],
  "pegadinhas": [
   "Trocar ∧ por ∨ na pressa.",
   "Ler o \"mas\" como negação. Em lógica ele só soma as duas partes.",
   "Inverter a ordem em \"q, se p\": quem vem depois do se é o primeiro, então é p → q.",
   "Contar como composta uma frase como \"Ana e Bia são irmãs\"."
  ],
  "figuras": [
   [
    1,
    "tab"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Traduzindo por partes</figcaption><div class=\"partes\"><div class=\"\"><code>Se</code><span>avisa o condicional</span></div><div class=\"vd\"><code>chove</code><span>p</span></div><div class=\"am\"><code>então</code><span>→</span></div><div class=\"vd\"><code>a rua molha</code><span>q</span></div><div class=\"am\"><code>e</code><span>∧</span></div><div class=\"vd\"><code>o trânsito para</code><span>r</span></div></div><p class=\"leg\">Fica p → (q ∧ r).</p></figure>"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>Outras palavras, mesmo conectivo</figcaption><div class=\"cards\"><div class=\"cd \"><b>Conjunção ∧</b>p e q; p, mas q; tanto p como q</div><div class=\"cd am\"><b>Condicional →</b>se p, q; quando p, q; caso p, q; p implica q; q, se p</div><div class=\"cd vd\"><b>Bicondicional ↔</b>p se, e somente se, q; p é equivalente a q</div></div></figure>"
   ]
  ],
  "explicacao": "<p>Uma proposição <b>simples</b> não pode ser quebrada em proposições menores: \"o servidor está ligado\". Uma <b>composta</b> junta simples com um <b>conectivo</b>: \"o servidor está ligado <b>e</b> a rede está lenta\". Pense em peças de montar: as simples são os blocos, os conectivos são os encaixes.</p>\n<p>Cada proposição simples ganha uma letra minúscula, normalmente <b>p, q, r</b>. Cada conectivo ganha um símbolo. Vale decorar esta lista, porque a prova usa tanto o nome quanto o sinal.</p>\n<p>A <b>negação</b> aparece como <b>~</b> nas provas da FAPEC e como <b>¬</b> em muitos livros. É a mesma coisa. Ela trabalha com uma proposição só, por isso parte dos autores nem a chama de conectivo.</p>\n<p>Para traduzir uma frase, siga três passos: marque os <b>conectivos</b>, dê uma <b>letra</b> a cada proposição simples e troque tudo por símbolos. Se a mesma ideia aparecer duas vezes, use a mesma letra. Se aparecer negada, use a letra com ~.</p>\n<p>Cuidado com o \"e\" que não liga duas proposições. \"Ana e Bia são irmãs\" é <b>simples</b>, porque o parentesco é uma informação só. Já \"Ana e Bia são técnicas\" pode ser lida como \"Ana é técnica e Bia é técnica\", que é <b>composta</b>.</p>",
  "nomeCurto": "Simples e composta",
  "fontes": [
   [
    "educação",
    "Unicamp, Matemática Discreta, lógica proposicional",
    "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod03-handout.pdf"
   ],
   [
    "concurso",
    "Estratégia Concursos, resumo de estruturas lógicas",
    "https://gratis.estrategiaconcursos.com.br/wp-content/uploads/2021/03/Resumo-Estruturas-Logicas-e-Equivalencias.pdf"
   ],
   [
    "concurso",
    "Estratégia Concursos, proposições lógicas",
    "https://www.estrategiaconcursos.com.br/blog/proposicoes-logicas-concursos/"
   ],
   [
    "concurso",
    "Estratégia Concursos, operadores lógicos fundamentais",
    "https://www.estrategiaconcursos.com.br/blog/operadores-logicos-fundamentais/"
   ]
  ],
  "conferido": "28/12/2026",
  "videos": [
   {
    "id": "xBlLfzrRbHo",
    "titulo": "Proposições simples e compostas",
    "canal": "Felippe Loureiro",
    "tempo": "15 min",
    "ano": 2024,
    "topicos": [
     "t20-simples"
    ],
    "mostra": "A diferença entre as duas e os conectivos."
   }
  ],
  "jaCaiu": [],
  "criados": [
   {
    "resumo": "Símbolo da conjunção",
    "pergunta": "Sendo p: \"o servidor está ligado\" e q: \"a rede está lenta\", a proposição \"o servidor está ligado e a rede está lenta\" é representada por:",
    "opcoes": [
     "p ∨ q",
     "p → q",
     "p ↔ q",
     "p ∧ q",
     "p ⊻ q"
    ],
    "resposta": 3,
    "porque": "O conectivo \"e\" é a conjunção, com símbolo ∧. O ∨ representa o \"ou\".",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, lógica proposicional",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod03-handout.pdf"
    ]
   },
   {
    "resumo": "O mas na lógica",
    "pergunta": "Sendo p: \"Ana estudou\" e q: \"Ana foi aprovada\", a frase \"Ana estudou, mas não foi aprovada\" é representada por:",
    "opcoes": [
     "p ∧ ~q",
     "p ∨ ~q",
     "p → ~q",
     "~p ∧ q",
     "~(p ∧ q)"
    ],
    "resposta": 0,
    "porque": "Em lógica, \"mas\" apenas soma as duas informações, como o \"e\". A segunda parte está negada, então vira ~q.",
    "fonte": [
     "concurso",
     "Estratégia Concursos, operadores lógicos fundamentais",
     "https://www.estrategiaconcursos.com.br/blog/operadores-logicos-fundamentais/"
    ]
   },
   {
    "resumo": "Proposição simples",
    "pergunta": "É uma proposição simples:",
    "opcoes": [
     "Carlos é técnico e Marta é analista.",
     "Se Carlos viajar, então Marta trabalha.",
     "Carlos e Marta são casados um com o outro.",
     "Carlos viaja ou Marta trabalha.",
     "Carlos viaja se, e somente se, Marta trabalha."
    ],
    "resposta": 2,
    "porque": "Aqui o \"e\" apenas junta os nomes: ser casado um com o outro é uma informação só. As outras ligam duas proposições por conectivos.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, lógica proposicional",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod03-handout.pdf"
    ]
   },
   {
    "resumo": "Se no meio da frase",
    "pergunta": "Sendo p: \"o disco falha\" e q: \"o alarme toca\", a frase \"o alarme toca, se o disco falha\" é representada por:",
    "opcoes": [
     "q → p",
     "p ∧ q",
     "p ↔ q",
     "q ∨ p",
     "p → q"
    ],
    "resposta": 4,
    "porque": "Quem acompanha o \"se\" é o antecedente, mesmo quando aparece no fim da frase. É o mesmo que \"se o disco falha, então o alarme toca\".",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, lógica proposicional",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod03-handout.pdf"
    ]
   },
   {
    "resumo": "Tradução com parênteses",
    "pergunta": "Sendo p: \"chove\", q: \"faz frio\" e r: \"a aula é cancelada\", a proposição \"se chove e faz frio, então a aula é cancelada\" é representada por:",
    "opcoes": [
     "p ∧ (q → r)",
     "(p ∧ q) → r",
     "(p ∨ q) → r",
     "p → (q ∧ r)",
     "r → (p ∧ q)"
    ],
    "resposta": 1,
    "porque": "Tudo que está entre o \"se\" e o \"então\" é o antecedente, p ∧ q. O que vem depois do \"então\" é o consequente, r.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, lógica proposicional",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod03-handout.pdf"
    ]
   }
  ]
 },
 {
  "id": "t20-eou",
  "nome": "Negação, conjunção e as duas disjunções",
  "importancia": 9,
  "prioridade": "alta",
  "frase": "O \"e\" exige as duas verdadeiras. O \"ou\" aceita uma só. O \"ou, ou\" exige exatamente uma.",
  "tabela": {
   "titulo": "Regra curta de cada um",
   "colunas": [
    "Conectivo",
    "É V quando",
    "É F quando"
   ],
   "linhas": [
    [
     "~p",
     "p é F",
     "p é V"
    ],
    [
     "p ∧ q",
     "as duas são V",
     "pelo menos uma é F"
    ],
    [
     "p ∨ q",
     "pelo menos uma é V",
     "as duas são F"
    ],
    [
     "p ⊻ q",
     "os valores são diferentes",
     "os valores são iguais"
    ]
   ]
  },
  "exemplo": "<p>p: \"3 é ímpar\" (V). q: \"10 é primo\" (F).</p><p>p ∧ q é F, porque falta uma. p ∨ q é V, porque basta uma. p ⊻ q é V, porque só uma é verdadeira. p ∧ ~q é V, porque ~q vira V.</p>",
  "decorar": [
   "E: só V com V V.",
   "Ou: só F com F F.",
   "Ou, ou: V se forem diferentes.",
   "~(~p) vale o mesmo que p.",
   "∨ e ⊻ só discordam em V V."
  ],
  "pegadinhas": [
   "Dizer que \"p ou q\" é falso quando as duas são verdadeiras. Isso é do exclusivo.",
   "Marcar o exclusivo como V quando as duas são falsas.",
   "Fazer o ∧ ou o ∨ antes de aplicar o ~ da letra.",
   "Usar o ou do dia a dia, que quase sempre é exclusivo, em vez do ou da lógica."
  ],
  "figuras": [
   [
    3,
    "<figure class=\"fig\"><figcaption>As três tabelas juntas</figcaption><table class=\"regra\"><tr><th>p</th><th>q</th><th>p ∧ q</th><th>p ∨ q</th><th>p ⊻ q</th></tr><tr><td>V</td><td>V</td><td class=\"x\">V</td><td>V</td><td>F</td></tr><tr><td>V</td><td>F</td><td>F</td><td>V</td><td>V</td></tr><tr><td>F</td><td>V</td><td>F</td><td>V</td><td>V</td></tr><tr><td>F</td><td>F</td><td>F</td><td class=\"x\">F</td><td>F</td></tr></table><p class=\"leg\">Em destaque, o único V do e, e o único F do ou.</p></figure>"
   ],
   [
    4,
    "tab"
   ]
  ],
  "explicacao": "<p>A <b>negação</b> (~) troca o valor. Se p é V, ~p é F. Negar duas vezes volta ao começo: ~(~p) tem o mesmo valor de p.</p>\n<p>A <b>conjunção</b> (∧) é exigente. Imagine um cofre com duas chaves: só abre com as <b>duas</b>. Então p ∧ q é V apenas quando p e q são V. Uma falsa já derruba.</p>\n<p>A <b>disjunção inclusiva</b> (∨) é tolerante. Imagine uma sala com duas portas: basta <b>uma</b> aberta para entrar, e as duas abertas também servem. Então p ∨ q só é F quando as duas são F.</p>\n<p>A <b>disjunção exclusiva</b> (⊻) é a do prêmio único: \"ou você leva a moto, ou leva o carro\". Uma das duas, <b>nunca ambas</b> e nunca nenhuma. É V quando os valores são <b>diferentes</b>.</p>\n<p>Repare na linha V V: é a única em que ∨ e ⊻ discordam. Toda questão que mistura os dois \"ou\" se resolve ali.</p>\n<p>Na prova, \"p ou q\" sozinho é inclusivo. O exclusivo vem marcado com o <b>\"ou\" repetido</b>, \"ou p, ou q\", ou com um aviso como \"mas não ambos\".</p>",
  "nomeCurto": "Não, e, ou",
  "fontes": [
   [
    "educação",
    "Unicamp, Matemática Discreta, lógica proposicional",
    "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod03-handout.pdf"
   ],
   [
    "concurso",
    "Estratégia Concursos, resumo de estruturas lógicas",
    "https://gratis.estrategiaconcursos.com.br/wp-content/uploads/2021/03/Resumo-Estruturas-Logicas-e-Equivalencias.pdf"
   ],
   [
    "concurso",
    "Estratégia Concursos, conectivos lógicos",
    "https://concursos.estrategia.com/portal/tudo-conectivos-logicos/"
   ],
   [
    "concurso",
    "Estratégia Concursos, operadores lógicos secundários",
    "https://www.estrategiaconcursos.com.br/blog/operadores-logicos-secundarios/"
   ]
  ],
  "conferido": "28/12/2026",
  "videos": [
   {
    "id": "KXm8Hi-I_G0",
    "titulo": "Proposições e tabela-verdade",
    "canal": "Professora Angela Matemática",
    "tempo": "14 min",
    "ano": 2023,
    "topicos": [
     "t20-eou",
     "t20-cond"
    ],
    "mostra": "Os conectivos e a tabela de cada um.",
    "falta": "a negação"
   }
  ],
  "jaCaiu": [],
  "criados": [
   {
    "resumo": "Quando o e é verdadeiro",
    "pergunta": "A proposição p ∧ q é verdadeira:",
    "opcoes": [
     "quando pelo menos uma delas é verdadeira",
     "quando p e q têm valores diferentes",
     "somente quando p e q são falsas",
     "sempre que p é verdadeira",
     "somente quando p e q são verdadeiras"
    ],
    "resposta": 4,
    "porque": "A conjunção exige as duas. Uma parte falsa já torna o conjunto falso.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, lógica proposicional",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod03-handout.pdf"
    ]
   },
   {
    "resumo": "Quando o ou é falso",
    "pergunta": "A proposição p ∨ q é falsa quando:",
    "opcoes": [
     "p é verdadeira e q é falsa",
     "p é falsa e q é falsa",
     "p é falsa e q é verdadeira",
     "p é verdadeira e q é verdadeira",
     "p e q têm valores diferentes"
    ],
    "resposta": 1,
    "porque": "O \"ou\" inclusivo só falha quando nenhuma das partes é verdadeira.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, lógica proposicional",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod03-handout.pdf"
    ]
   },
   {
    "resumo": "Ou exclusivo",
    "pergunta": "Na proposição \"Ou João viaja, ou João trabalha\", entendida como disjunção exclusiva, o valor lógico é verdadeiro quando:",
    "opcoes": [
     "as duas partes são verdadeiras",
     "as duas partes são falsas",
     "pelo menos uma parte é verdadeira, inclusive as duas",
     "exatamente uma das duas partes é verdadeira",
     "a primeira parte é verdadeira, seja qual for a segunda"
    ],
    "resposta": 3,
    "porque": "A disjunção exclusiva não aceita as duas ao mesmo tempo nem as duas falsas. Precisa de valores diferentes.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, lógica proposicional",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod03-handout.pdf"
    ]
   },
   {
    "resumo": "Diferença entre os dois ou",
    "pergunta": "As tabelas-verdade de p ∨ q e p ⊻ q diferem apenas na linha em que:",
    "opcoes": [
     "p é V e q é V",
     "p é V e q é F",
     "p é F e q é V",
     "p é F e q é F",
     "p e q têm valores diferentes"
    ],
    "resposta": 0,
    "porque": "Com as duas verdadeiras, o inclusivo é V e o exclusivo é F. Nas outras três linhas eles coincidem.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Conta com negação",
    "pergunta": "Sendo p verdadeira e q falsa, é verdadeira a proposição:",
    "opcoes": [
     "~p ∨ q",
     "p ∧ q",
     "p ∧ ~q",
     "~p ∧ ~q",
     "~(p ∨ q)"
    ],
    "resposta": 2,
    "porque": "~q é V, então V ∧ V é V. Nas outras: F ∨ F é F, V ∧ F é F, F ∧ V é F, e ~(V ∨ F) é F.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   }
  ]
 },
 {
  "id": "t20-cond",
  "nome": "Condicional, condição suficiente e necessária",
  "importancia": 10,
  "prioridade": "alta",
  "frase": "O \"se p, então q\" só é falso em um caso: p verdadeiro e q falso.",
  "tabela": {
   "titulo": "Várias formas de dizer p → q",
   "colunas": [
    "Frase",
    "Observação"
   ],
   "linhas": [
    [
     "Se p, então q",
     "A forma básica"
    ],
    [
     "Quando p, q. Caso p, q",
     "Troca o se"
    ],
    [
     "q, se p",
     "O se vem no meio, o antecedente continua sendo p"
    ],
    [
     "p somente se q",
     "Cuidado: q é o consequente"
    ],
    [
     "p implica q",
     "Mesma ordem"
    ],
    [
     "p é condição suficiente para q",
     "Suficiente fica antes da seta"
    ],
    [
     "q é condição necessária para p",
     "Necessária fica depois da seta"
    ]
   ]
  },
  "exemplo": "<p>\"Se 5 é par, então 7 é primo.\" O antecedente é F, então o condicional é <b>V</b>, e nem precisa olhar o 7.</p><p>\"Se 7 é primo, então 5 é par.\" Agora é V → F, o único caso <b>F</b>. As mesmas frases em ordem trocada deram valores diferentes.</p>",
  "decorar": [
   "p → q só é F em V → F.",
   "Antecedente F: condicional V.",
   "Consequente V: condicional V.",
   "Se = Suficiente, vem antes da seta.",
   "Necessária vem depois da seta.",
   "\"p somente se q\" é p → q."
  ],
  "pegadinhas": [
   "Marcar F → V ou F → F como falso.",
   "Inverter suficiente e necessária.",
   "Ler \"p somente se q\" como q → p.",
   "Ler \"q, se p\" como q → p.",
   "Achar que a recíproca vale sempre que o condicional vale."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Tabela do condicional</figcaption><table class=\"regra\"><tr><th>p</th><th>q</th><th>p → q</th><th>A promessa</th></tr><tr><td>V</td><td>V</td><td>V</td><td>passou e pagou, cumpriu</td></tr><tr><td>V</td><td>F</td><td class=\"x\">F</td><td>passou e não pagou, mentiu</td></tr><tr><td>F</td><td>V</td><td>V</td><td>não passou, pagou mesmo assim</td></tr><tr><td>F</td><td>F</td><td>V</td><td>não passou, não pagou</td></tr></table><p class=\"leg\">Um único F, em V → F. Muita gente decora como \"Vera Fischer é Falsa\".</p></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Quem é suficiente e quem é necessária</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>p, nasceu em Dourados</b><span>condição Suficiente, a do Se</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>q, é sul-mato-grossense</b><span>condição Necessária, a do então</span></div></div></div><p class=\"leg\">Nascer em Dourados basta para ser do estado. Ser do estado é preciso, mas não basta, para ter nascido em Dourados.</p></figure>"
   ],
   [
    3,
    "tab"
   ]
  ],
  "explicacao": "<p>O condicional <b>p → q</b> é uma <b>promessa</b>. \"Se você passar, então eu pago o almoço.\" Quando é que a pessoa mentiu? Só quando você <b>passou</b> e ela <b>não pagou</b>. Se você não passou, ela não quebrou promessa nenhuma, pagando ou não.</p>\n<p>Daí saem dois atalhos ótimos para a prova. Se a <b>primeira parte é F</b>, o condicional é V, sem olhar a segunda. Se a <b>segunda parte é V</b>, o condicional é V, sem olhar a primeira.</p>\n<p>A lógica <b>não exige ligação de causa</b> entre as partes. \"Se 2 é ímpar, então a Lua é de queijo\" é uma proposição <b>verdadeira</b>, porque é F → F. Estranho na conversa, certo na prova.</p>\n<p>A primeira parte se chama <b>antecedente</b> e a segunda, <b>consequente</b>. Elas também recebem os nomes de condição <b>suficiente</b> e condição <b>necessária</b>.</p>\n<p>A ordem importa. Trocar os lados dá a <b>recíproca</b>, q → p, que <b>não</b> tem sempre o mesmo valor. Quem nasceu em Dourados é do estado, mas nem todo mundo do estado nasceu em Dourados.</p>",
  "nomeCurto": "Se, então",
  "fontes": [
   [
    "educação",
    "Unicamp, Matemática Discreta, lógica proposicional",
    "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod03-handout.pdf"
   ],
   [
    "concurso",
    "Estratégia Concursos, resumo de estruturas lógicas",
    "https://gratis.estrategiaconcursos.com.br/wp-content/uploads/2021/03/Resumo-Estruturas-Logicas-e-Equivalencias.pdf"
   ],
   [
    "concurso",
    "Estratégia Concursos, conectivos lógicos",
    "https://concursos.estrategia.com/portal/tudo-conectivos-logicos/"
   ],
   [
    "concurso",
    "Estratégia Concursos, condição necessária e suficiente",
    "https://concursos.estrategia.com/portal/condicao-necessaria-suficiente/"
   ]
  ],
  "conferido": "28/12/2026",
  "videos": [
   {
    "id": "KXm8Hi-I_G0",
    "titulo": "Proposições e tabela-verdade",
    "canal": "Professora Angela Matemática",
    "tempo": "14 min",
    "ano": 2023,
    "topicos": [
     "t20-eou",
     "t20-cond"
    ],
    "mostra": "Os conectivos e a tabela de cada um.",
    "falta": "a negação"
   },
   {
    "id": "N1Xlamd1PpY",
    "titulo": "Condição necessária e suficiente",
    "canal": "Portal da Matemática OBMEP",
    "tempo": "7 min",
    "ano": 2019,
    "topicos": [
     "t20-cond"
    ],
    "mostra": "Como reconhecer cada uma no \"se, então\"."
   },
   {
    "id": "aJKVej57bWE",
    "titulo": "Condicional e bicondicional",
    "canal": "Felippe Loureiro",
    "tempo": "11 min",
    "ano": 2025,
    "topicos": [
     "t20-cond",
     "t20-bic"
    ],
    "mostra": "Quando cada um é verdadeiro ou falso."
   }
  ],
  "jaCaiu": [],
  "criados": [
   {
    "resumo": "Único caso falso",
    "pergunta": "A proposição p → q é falsa somente quando:",
    "opcoes": [
     "p é verdadeira e q é falsa",
     "p é falsa e q é verdadeira",
     "p é falsa e q é falsa",
     "p e q são verdadeiras",
     "p e q têm valores diferentes"
    ],
    "resposta": 0,
    "porque": "É a promessa quebrada: a condição aconteceu e o prometido não. Nos outros três casos o condicional é verdadeiro.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, lógica proposicional",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod03-handout.pdf"
    ]
   },
   {
    "resumo": "Antecedente falso",
    "pergunta": "Sobre a proposição \"Se 4 é ímpar, então 10 é múltiplo de 7\", é correto afirmar que ela é:",
    "opcoes": [
     "falsa, porque as duas partes são falsas",
     "falsa, porque não há relação entre as partes",
     "verdadeira, porque o antecedente é falso",
     "falsa, porque o consequente é falso",
     "uma sentença aberta"
    ],
    "resposta": 2,
    "porque": "4 não é ímpar, então o antecedente é F. Com antecedente F, o condicional é V, seja qual for o consequente.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, lógica proposicional",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod03-handout.pdf"
    ]
   },
   {
    "resumo": "Suficiente e necessária",
    "pergunta": "Na proposição verdadeira \"Se Lia nasceu em Corumbá, então Lia nasceu em Mato Grosso do Sul\", nascer em Mato Grosso do Sul é condição:",
    "opcoes": [
     "suficiente para nascer em Corumbá",
     "necessária e suficiente para nascer em Corumbá",
     "nem necessária nem suficiente para nascer em Corumbá",
     "contrária a nascer em Corumbá",
     "necessária para nascer em Corumbá"
    ],
    "resposta": 4,
    "porque": "O que vem depois do \"então\" é a condição necessária. Não é suficiente, porque há outras cidades no estado.",
    "fonte": [
     "concurso",
     "Estratégia Concursos, condição necessária e suficiente",
     "https://concursos.estrategia.com/portal/condicao-necessaria-suficiente/"
    ]
   },
   {
    "resumo": "Somente se",
    "pergunta": "A frase \"O sistema inicia somente se o disco funciona\" tem a mesma forma lógica de:",
    "opcoes": [
     "Se o disco funciona, então o sistema inicia",
     "Se o sistema inicia, então o disco funciona",
     "O sistema inicia se, e somente se, o disco funciona",
     "O sistema inicia ou o disco funciona",
     "Se o sistema não inicia, então o disco não funciona"
    ],
    "resposta": 1,
    "porque": "\"p somente se q\" é p → q: o disco funcionar é necessário, mas não garante que o sistema inicie.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, lógica proposicional",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod03-handout.pdf"
    ]
   },
   {
    "resumo": "Condicional verdadeiro e antecedente",
    "pergunta": "Sabe-se que \"Se o link cai, então o alerta é enviado\" é verdadeira e que o alerta não foi enviado. Logo:",
    "opcoes": [
     "o link caiu",
     "não é possível saber nada sobre o link",
     "o alerta está com defeito",
     "o link não caiu",
     "o link caiu e voltou"
    ],
    "resposta": 3,
    "porque": "Se o link tivesse caído, teríamos V → F, que é falso. Como a frase é verdadeira, o link não caiu.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   }
  ]
 },
 {
  "id": "t20-bic",
  "nome": "Bicondicional",
  "importancia": 8,
  "prioridade": "alta",
  "frase": "O \"se, e somente se\" é verdadeiro quando os dois lados têm o mesmo valor.",
  "tabela": {
   "titulo": "Não confunda",
   "colunas": [
    "Conectivo",
    "V V",
    "V F",
    "F V",
    "F F"
   ],
   "linhas": [
    [
     "p → q",
     "V",
     "F",
     "V",
     "V"
    ],
    [
     "p ↔ q",
     "V",
     "F",
     "F",
     "V"
    ],
    [
     "p ⊻ q",
     "F",
     "V",
     "V",
     "F"
    ]
   ]
  },
  "exemplo": "<p>p: \"8 é múltiplo de 3\" (F). q: \"o Brasil tem 30 estados\" (F).</p><p>p ↔ q é F ↔ F, valores iguais, então é <b>V</b>. Já ~p ↔ q é V ↔ F, valores diferentes, então é <b>F</b>.</p>",
  "decorar": [
   "Iguais: V. Diferentes: F.",
   "F ↔ F é V.",
   "p ↔ q é o mesmo que (p → q) ∧ (q → p).",
   "Necessária e suficiente é bicondicional.",
   "É o oposto do ou exclusivo."
  ],
  "pegadinhas": [
   "Marcar F ↔ F como falso.",
   "Usar a tabela do condicional: F → V é V, mas F ↔ V é F.",
   "Ler só \"se\" onde está \"se, e somente se\".",
   "Trocar \"somente se\", que é condicional, por \"se, e somente se\"."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Tabela do bicondicional</figcaption><table class=\"regra\"><tr><th>p</th><th>q</th><th>p ↔ q</th></tr><tr><td>V</td><td>V</td><td class=\"x\">V</td></tr><tr><td>V</td><td>F</td><td>F</td></tr><tr><td>F</td><td>V</td><td>F</td></tr><tr><td>F</td><td>F</td><td class=\"x\">V</td></tr></table><p class=\"leg\">Valores iguais, V. Valores diferentes, F.</p></figure>"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Dois condicionais em um</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>p → q</b><span>a ida</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>q → p</b><span>a volta</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>p ↔ q</b><span>ida e volta</span></div></div></div></figure>"
   ],
   [
    3,
    "tab"
   ]
  ],
  "explicacao": "<p>O bicondicional <b>p ↔ q</b> diz que as duas partes <b>andam juntas</b>. \"O alarme toca se, e somente se, a porta abre\": abriu, tocou; não abriu, não tocou. Se uma acontecer sem a outra, a frase é falsa.</p>\n<p>O caso que mais engana é o <b>F ↔ F</b>, que é <b>verdadeiro</b>. As duas partes são falsas, mas concordam, e é só isso que o bicondicional pergunta.</p>\n<p>O nome conta a história: são <b>dois condicionais</b>, um em cada sentido. Dizer p ↔ q é dizer p → q <b>e</b> q → p. Por isso cada lado é condição <b>necessária e suficiente</b> para o outro.</p>\n<p>Ele é o <b>contrário exato</b> da disjunção exclusiva. O ⊻ é V com valores diferentes, o ↔ é V com valores iguais. Onde um dá V, o outro dá F.</p>\n<p>Algumas questões dão a coluna do resultado e pedem a coluna de q. É só ler a regra ao contrário: resultado <b>V</b>, q <b>copia</b> p; resultado <b>F</b>, q é o <b>oposto</b> de p.</p>",
  "nomeCurto": "Se e somente se",
  "fontes": [
   [
    "educação",
    "Unicamp, Matemática Discreta, lógica proposicional",
    "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod03-handout.pdf"
   ],
   [
    "concurso",
    "Estratégia Concursos, resumo de estruturas lógicas",
    "https://gratis.estrategiaconcursos.com.br/wp-content/uploads/2021/03/Resumo-Estruturas-Logicas-e-Equivalencias.pdf"
   ],
   [
    "concurso",
    "Estratégia Concursos, conectivos lógicos",
    "https://concursos.estrategia.com/portal/tudo-conectivos-logicos/"
   ],
   [
    "concurso",
    "Estratégia Concursos, condição necessária e suficiente",
    "https://concursos.estrategia.com/portal/condicao-necessaria-suficiente/"
   ]
  ],
  "conferido": "28/12/2026",
  "videos": [
   {
    "id": "aJKVej57bWE",
    "titulo": "Condicional e bicondicional",
    "canal": "Felippe Loureiro",
    "tempo": "11 min",
    "ano": 2025,
    "topicos": [
     "t20-cond",
     "t20-bic"
    ],
    "mostra": "Quando cada um é verdadeiro ou falso."
   }
  ],
  "jaCaiu": [
   {
    "origem": "Verbena, IFS 2024, Téc. TI Infraestrutura",
    "numero": 14,
    "resumo": "coluna de q em uma tabela de bicondicional",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Quando é verdadeiro",
    "pergunta": "A proposição p ↔ q é verdadeira quando:",
    "opcoes": [
     "p e q têm valores lógicos diferentes",
     "p e q têm o mesmo valor lógico",
     "somente quando p e q são verdadeiras",
     "pelo menos uma das duas é verdadeira",
     "somente quando p e q são falsas"
    ],
    "resposta": 1,
    "porque": "O bicondicional verifica se os dois lados concordam. V com V e F com F dão verdadeiro.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, lógica proposicional",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod03-handout.pdf"
    ]
   },
   {
    "resumo": "Duas partes falsas",
    "pergunta": "O valor lógico de \"9 é primo se, e somente se, 15 é par\" é:",
    "opcoes": [
     "falso, porque as duas partes são falsas",
     "falso, porque 9 não é primo",
     "verdadeiro, porque as duas partes são verdadeiras",
     "verdadeiro, porque as duas partes são falsas",
     "indefinido, porque não há relação entre 9 e 15"
    ],
    "resposta": 3,
    "porque": "9 = 3 × 3 não é primo, e 15 é ímpar. F ↔ F tem valores iguais, então é verdadeiro.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Dois condicionais",
    "pergunta": "A proposição p ↔ q tem a mesma tabela-verdade de:",
    "opcoes": [
     "(p → q) ∧ (q → p)",
     "(p → q) ∨ (q → p)",
     "(p ∧ q) → p",
     "p → q",
     "(p ∨ q) ∧ ~(p ∧ q)"
    ],
    "resposta": 0,
    "porque": "O bicondicional é a ida e a volta ao mesmo tempo. Com o \"ou\" no lugar do \"e\" o resultado seria sempre V.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Necessária e suficiente",
    "pergunta": "\"Ser divisível por 2 é condição necessária e suficiente para um número inteiro ser par.\" O conectivo que representa essa relação é:",
    "opcoes": [
     "o condicional",
     "a conjunção",
     "o bicondicional",
     "a disjunção inclusiva",
     "a disjunção exclusiva"
    ],
    "resposta": 2,
    "porque": "Necessária e suficiente quer dizer que vale nos dois sentidos, ou seja, p se, e somente se, q.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, lógica proposicional",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod03-handout.pdf"
    ]
   },
   {
    "resumo": "Completar a coluna de p",
    "pergunta": "Em uma tabela, a coluna de q é V, F, F, V e a coluna de p ↔ q é F, F, V, V, na mesma ordem. A coluna de p é:",
    "opcoes": [
     "V, F, F, V",
     "F, F, V, V",
     "V, F, V, F",
     "F, V, V, F",
     "F, V, F, V"
    ],
    "resposta": 4,
    "porque": "Resultado V, p é igual a q. Resultado F, p é o oposto de q. Linha a linha: F, V, F, V.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   }
  ]
 },
 {
  "id": "t20-tabela",
  "nome": "Montar a tabela-verdade: linhas e ordem dos conectivos",
  "importancia": 10,
  "prioridade": "alta",
  "frase": "São 2 elevado ao número de letras. Depois é resolver de dentro para fora, uma coluna por vez.",
  "tabela": {
   "titulo": "Preenchimento com três letras",
   "colunas": [
    "Linha",
    "p",
    "q",
    "r"
   ],
   "linhas": [
    [
     "1",
     "V",
     "V",
     "V"
    ],
    [
     "2",
     "V",
     "V",
     "F"
    ],
    [
     "3",
     "V",
     "F",
     "V"
    ],
    [
     "4",
     "V",
     "F",
     "F"
    ],
    [
     "5",
     "F",
     "V",
     "V"
    ],
    [
     "6",
     "F",
     "V",
     "F"
    ],
    [
     "7",
     "F",
     "F",
     "V"
    ],
    [
     "8",
     "F",
     "F",
     "F"
    ]
   ]
  },
  "exemplo": "<p>Monte a última coluna de (p ∨ q) → p.</p><p>Primeiro p ∨ q: V, V, V, F. Agora ligue cada valor ao p da mesma linha, que é V, V, F, F:</p><p>V → V é V. V → V é V. V → F é <b>F</b>. F → F é V. Resposta: <b>V, V, F, V</b>.</p>",
  "decorar": [
   "Linhas = 2ⁿ, com n letras diferentes.",
   "3 letras, 8 linhas. 4 letras, 16.",
   "p de metade em metade, a última letra de um em um.",
   "Ordem: ~, ∧, ∨, → e ↔.",
   "De dentro para fora, uma coluna por operação."
  ],
  "pegadinhas": [
   "Contar letra repetida ou negada como letra nova.",
   "Usar 2 × n: com 3 letras são 8, não 6.",
   "Aplicar o ~ de fora só na primeira letra do parêntese.",
   "Esquecer a negação que fica do lado de fora do colchete e parar uma coluna antes."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Letras e linhas</figcaption><table class=\"regra\"><tr><th>Letras diferentes</th><th>Conta</th><th>Linhas</th></tr><tr><td>1</td><td>2</td><td>2</td></tr><tr><td>2</td><td>2 × 2</td><td>4</td></tr><tr><td>3</td><td>2 × 2 × 2</td><td>8</td></tr><tr><td>4</td><td>2 × 2 × 2 × 2</td><td>16</td></tr><tr><td>5</td><td>2 × 2 × 2 × 2 × 2</td><td>32</td></tr></table><p class=\"leg\">Em (p ∧ q) → ~p só há duas letras, então são 4 linhas. Repetir ou negar uma letra não aumenta a conta.</p></figure>"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Ordem dos conectivos</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>~</b><span>primeiro, na letra ao lado</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>∧</b><span>e</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>∨ e ⊻</b><span>os dois ou</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx rx\"><div><b>→ e ↔</b><span>por último</span></div></div></div><p class=\"leg\">Então p ∨ q ∧ r é o mesmo que p ∨ (q ∧ r). Alguns autores separam ainda mais: ∨ antes de ⊻, e → antes de ↔.</p></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Passo a passo de ~(p → q) ∨ q</figcaption><div class=\"rolar\"><table class=\"regra\"><tr><th>p</th><th>q</th><th>p → q</th><th>~(p → q)</th><th>~(p → q) ∨ q</th></tr><tr><td>V</td><td>V</td><td>V</td><td>F</td><td class=\"x\">V</td></tr><tr><td>V</td><td>F</td><td>F</td><td>V</td><td class=\"x\">V</td></tr><tr><td>F</td><td>V</td><td>V</td><td>F</td><td class=\"x\">V</td></tr><tr><td>F</td><td>F</td><td>V</td><td>F</td><td class=\"x\">F</td></tr></table></div><p class=\"leg\">Uma coluna por operação. A última é a resposta: V, V, V, F.</p></figure>"
   ],
   [
    3,
    "tab"
   ]
  ],
  "explicacao": "<p>A <b>tabela-verdade</b> testa <b>todas as combinações</b> possíveis de V e F. O número de linhas depende só da quantidade de proposições simples <b>diferentes</b>: são <b>2ⁿ linhas</b>. Cada letra nova dobra a tabela.</p>\n<p>Para preencher sem esquecer nenhuma combinação, a primeira letra leva <b>metade V e metade F</b>, a seguinte alterna na metade desse passo, e a última alterna de um em um. Com três letras: p de 4 em 4, q de 2 em 2, r de 1 em 1.</p>\n<p>Na hora de resolver, vá <b>de dentro para fora</b>: primeiro os parênteses mais internos, depois os colchetes, por último o que está do lado de fora. Quando faltam parênteses, vale uma ordem de força, parecida com fazer a multiplicação antes da soma.</p>\n<p>O <b>~</b> pega só o que está <b>grudado</b> nele. Em ~p ∧ q, nega apenas o p. Em ~(p ∧ q), nega o resultado inteiro do parêntese. São proposições diferentes.</p>",
  "nomeCurto": "Montar a tabela",
  "fontes": [
   [
    "educação",
    "Unicamp, Matemática Discreta, lógica proposicional",
    "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod03-handout.pdf"
   ],
   [
    "concurso",
    "Estratégia Concursos, resumo de estruturas lógicas",
    "https://gratis.estrategiaconcursos.com.br/wp-content/uploads/2021/03/Resumo-Estruturas-Logicas-e-Equivalencias.pdf"
   ],
   [
    "concurso",
    "Gran Concursos, proposições lógicas",
    "https://blog.grancursosonline.com.br/proposicoes-logicas/"
   ]
  ],
  "conferido": "28/12/2026",
  "videos": [
   {
    "id": "OnYXZW7q-vQ",
    "titulo": "Número de linhas da tabela-verdade",
    "canal": "Central dos Números",
    "tempo": "8 min",
    "ano": 2022,
    "topicos": [
     "t20-tabela"
    ],
    "mostra": "A conta com potência de 2 e exercícios."
   },
   {
    "id": "LGCQ0HZpTDw",
    "titulo": "Como montar a tabela-verdade",
    "canal": "Prof. Robson Liers",
    "tempo": "6 min",
    "ano": 2023,
    "topicos": [
     "t20-tabela"
    ],
    "mostra": "A montagem passo a passo."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2022, Técnico de TI",
    "numero": 35,
    "resumo": "última coluna de uma tabela-verdade negada",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Linhas com três letras",
    "pergunta": "O número de linhas da tabela-verdade da proposição (p ∧ q) → (r ∨ ~p) é:",
    "opcoes": [
     "4",
     "6",
     "8",
     "12",
     "16"
    ],
    "resposta": 2,
    "porque": "São três letras diferentes, p, q e r, então 2³ = 8. O p repetido e negado não conta de novo.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Quantas proposições simples",
    "pergunta": "A tabela-verdade de uma proposição composta tem 32 linhas. O número de proposições simples diferentes que a formam é:",
    "opcoes": [
     "4",
     "6",
     "8",
     "16",
     "5"
    ],
    "resposta": 4,
    "porque": "2⁵ = 32. Cada proposição simples nova dobra a quantidade de linhas.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Última coluna",
    "pergunta": "Com p em V, V, F, F e q em V, F, V, F, a última coluna da tabela-verdade de ~p ∨ q é:",
    "opcoes": [
     "V, F, F, V",
     "V, F, V, V",
     "F, V, F, F",
     "V, V, V, F",
     "F, F, V, F"
    ],
    "resposta": 1,
    "porque": "~p dá F, F, V, V. Com o \"ou\" e a coluna de q: F ∨ V, F ∨ F, V ∨ V, V ∨ F, ou seja, V, F, V, V.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Ordem dos conectivos",
    "pergunta": "Sem parênteses, e seguindo a ordem usual dos conectivos, a proposição p ∨ q ∧ r deve ser lida como:",
    "opcoes": [
     "(p ∨ q) ∧ r",
     "(p ∨ q) ∧ (p ∨ r) ∧ r",
     "p ∧ (q ∨ r)",
     "p ∨ (q ∧ r)",
     "(p ∧ q) ∨ r"
    ],
    "resposta": 3,
    "porque": "A conjunção é resolvida antes da disjunção, parecido com a multiplicação antes da soma.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, lógica proposicional",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod03-handout.pdf"
    ]
   },
   {
    "resumo": "Negação do parêntese",
    "pergunta": "Com p em V, V, F, F e q em V, F, V, F, a última coluna da tabela-verdade de ~(p ∧ q) → q é:",
    "opcoes": [
     "V, F, V, F",
     "V, V, V, F",
     "F, V, V, V",
     "V, F, F, V",
     "F, V, V, F"
    ],
    "resposta": 0,
    "porque": "p ∧ q dá V, F, F, F, e a negação dá F, V, V, V. Ligando a q: F → V é V, V → F é F, V → V é V, V → F é F.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   }
  ]
 },
 {
  "id": "t20-valor",
  "nome": "Valor de uma proposição composta a partir dos fatos",
  "importancia": 9,
  "prioridade": "alta",
  "frase": "Ache o V ou F de cada proposição simples, troque as letras pelos valores e resolva.",
  "tabela": {
   "titulo": "Fatos de matemática que ajudam",
   "colunas": [
    "Fato",
    "Detalhe"
   ],
   "linhas": [
    [
     "2 é o único primo par",
     "Os outros pares têm o 2 como divisor"
    ],
    [
     "1 não é primo",
     "Tem um divisor positivo só"
    ],
    [
     "Triângulo não tem diagonal",
     "Quadrado tem 2, pentágono tem 5"
    ],
    [
     "Raiz de número primo é irracional",
     "√2, √3, √5"
    ],
    [
     "Zero é par",
     "0 = 2 × 0"
    ],
    [
     "Todo quadrado é retângulo",
     "A volta é falsa"
    ]
   ]
  },
  "exemplo": "<p>p: \"1 é primo\" (F). q: \"zero é par\" (V). Julgue ~p → q e p ↔ ~q.</p><p>~p → q fica V → V, que é <b>V</b>.</p><p>p ↔ ~q fica F ↔ F, valores iguais, que é <b>V</b>.</p>",
  "decorar": [
   "Julgar, trocar, resolver.",
   "Aplique o ~ da letra antes do conectivo.",
   "p → q falso: p é V e q é F.",
   "p ∧ q verdadeiro: as duas são V.",
   "p ∨ q falso: as duas são F."
  ],
  "pegadinhas": [
   "Dizer que todo primo é ímpar. O 2 é par.",
   "Esquecer o triângulo em frases sobre todo polígono.",
   "Trocar a letra por V quando o que vale V é a negação dela.",
   "Achar que p → q verdadeiro obriga p a ser V."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Método em três passos</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>Julgar</b><span>V ou F de cada simples</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>Trocar</b><span>letras pelos valores, com o ~ já aplicado</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>Resolver</b><span>de dentro para fora</span></div></div></div></figure>"
   ],
   [
    1,
    "tab"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Exemplo com p = V e q = F</figcaption><table class=\"regra\"><tr><th>Etapa</th><th>~p ∨ (p → ~q)</th></tr><tr><td>Trocar</td><td>~V ∨ (V → ~F)</td></tr><tr><td>Negações</td><td>F ∨ (V → V)</td></tr><tr><td>Parêntese</td><td>F ∨ V</td></tr><tr><td>Resultado</td><td class=\"x\">V</td></tr></table></figure>"
   ]
  ],
  "explicacao": "<p>Muitas questões não pedem a tabela inteira. Elas dão frases sobre matemática, geografia ou o próprio enunciado, e você precisa de <b>uma linha só</b>: a da realidade. É como preencher uma fórmula de planilha com os números do dia.</p>\n<p>O passo 1 é onde mais se erra, porque depende de um pouco de <b>matemática básica</b>. Alguns fatos aparecem sempre e valem ser guardados.</p>\n<p>Lembre dos quantificadores ao julgar: um \"<b>todo</b>\" cai com um único contraexemplo. \"Todo número primo é ímpar\" é F por causa do 2. \"Todo polígono tem diagonal\" é F por causa do triângulo.</p>\n<p>No passo 2, escreva a <b>linha de valores embaixo da fórmula</b>. Tentar de cabeça é a maior fonte de erro, principalmente com ~ antes de letra que já é F.</p>\n<p>Existe também o caminho de volta: a questão dá o <b>resultado</b> e pede os valores. Procure o caso que só acontece de um jeito. Se p → q é <b>F</b>, então p é V e q é F. Se p ∧ q é <b>V</b>, as duas são V. Se p ∨ q é <b>F</b>, as duas são F.</p>",
  "nomeCurto": "Achar o valor",
  "fontes": [
   [
    "educação",
    "Unicamp, Matemática Discreta, lógica proposicional",
    "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod03-handout.pdf"
   ],
   [
    "concurso",
    "Estratégia Concursos, resumo de estruturas lógicas",
    "https://gratis.estrategiaconcursos.com.br/wp-content/uploads/2021/03/Resumo-Estruturas-Logicas-e-Equivalencias.pdf"
   ],
   [
    "concurso",
    "Gran Concursos, proposições lógicas",
    "https://blog.grancursosonline.com.br/proposicoes-logicas/"
   ]
  ],
  "conferido": "28/12/2026",
  "videos": [
   {
    "id": "pRHp56ajTwI",
    "titulo": "Valor lógico da proposição composta",
    "canal": "Somatize, Profª Edna",
    "tempo": "6 min",
    "ano": 2022,
    "topicos": [
     "t20-valor"
    ],
    "mostra": "Como resolver a partir dos valores das partes."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2022, Técnico de TI",
    "numero": 36,
    "resumo": "valor de quatro compostas a partir de frases de matemática",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Primo e par",
    "pergunta": "Considere p: \"2 é um número primo\" e q: \"todo número primo é ímpar\". É verdadeira a proposição:",
    "opcoes": [
     "p → q",
     "p ∧ q",
     "p ↔ q",
     "p ∧ ~q",
     "~p ∨ q"
    ],
    "resposta": 3,
    "porque": "p é V. q é F, porque o 2 é primo e par. Então ~q é V, e V ∧ V é V. As outras quatro resultam em F.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Três valores em sequência",
    "pergunta": "Sendo p verdadeira, q falsa e r verdadeira, os valores lógicos de p → q, q ↔ ~r e p ∧ r são, respectivamente:",
    "opcoes": [
     "F, V, V",
     "V, V, V",
     "F, F, V",
     "F, V, F",
     "V, F, V"
    ],
    "resposta": 0,
    "porque": "p → q é V → F, F. q ↔ ~r é F ↔ F, V. p ∧ r é V ∧ V, V.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Condicional falso",
    "pergunta": "Sabendo que a proposição (p ∧ q) → r é falsa, os valores lógicos de p, q e r são, respectivamente:",
    "opcoes": [
     "V, F, F",
     "F, F, F",
     "V, V, F",
     "V, V, V",
     "F, V, F"
    ],
    "resposta": 2,
    "porque": "Para o condicional ser F, o antecedente é V e o consequente é F. E p ∧ q só é V com as duas verdadeiras.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Frases de geometria",
    "pergunta": "Considere p: \"todo quadrado é um retângulo\" e q: \"todo triângulo tem pelo menos uma diagonal\". Os valores lógicos de p ∨ q, p → q e q → p são, respectivamente:",
    "opcoes": [
     "V, V, V",
     "F, F, V",
     "V, V, F",
     "V, F, F",
     "V, F, V"
    ],
    "resposta": 4,
    "porque": "p é V, porque o quadrado tem quatro ângulos retos. q é F, triângulo não tem diagonal. V ∨ F é V, V → F é F, F → V é V.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Resolver de dentro para fora",
    "pergunta": "Sendo p falsa e q verdadeira, é falsa a proposição:",
    "opcoes": [
     "p → (p ∧ q)",
     "~p → (p ∧ q)",
     "~(p ∧ q) ∨ p",
     "(p ∨ q) ↔ q",
     "~p ∧ q"
    ],
    "resposta": 1,
    "porque": "~p é V e p ∧ q é F, então fica V → F, que é F. As outras quatro resultam em V.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   }
  ]
 },
 {
  "id": "t20-tauto",
  "nome": "Tautologia, contradição e contingência",
  "importancia": 9,
  "prioridade": "alta",
  "frase": "Olhe a última coluna: tudo V é tautologia, tudo F é contradição, misturado é contingência.",
  "tabela": {
   "titulo": "Formas que se repetem",
   "colunas": [
    "Proposição",
    "Tipo"
   ],
   "linhas": [
    [
     "p ∨ ~p",
     "Tautologia"
    ],
    [
     "p → p",
     "Tautologia"
    ],
    [
     "(p ∧ q) → p",
     "Tautologia"
    ],
    [
     "p → (p ∨ q)",
     "Tautologia"
    ],
    [
     "p ∧ ~p",
     "Contradição"
    ],
    [
     "p ↔ ~p",
     "Contradição"
    ],
    [
     "p → q",
     "Contingência"
    ],
    [
     "p → ~p",
     "Contingência"
    ]
   ]
  },
  "exemplo": "<p>Que tipo é (p → q) ∧ (p ∧ ~q)?</p><p>A segunda parte só é V quando p é V e q é F. Mas é exatamente aí que p → q é F. As duas nunca são V juntas, então o \"e\" é sempre F: <b>contradição</b>.</p>",
  "decorar": [
   "Tautologia: sempre V.",
   "Contradição: sempre F.",
   "Contingência: às vezes V, às vezes F.",
   "Negação de tautologia é contradição, e vice-versa.",
   "p ∨ ~p é tautologia, p ∧ ~p é contradição."
  ],
  "pegadinhas": [
   "Dizer que p → ~p é contradição. Com p falso ela é V, então é contingência.",
   "Concluir tautologia depois de testar só uma ou duas linhas.",
   "Chamar de contradição uma proposição com um F só.",
   "Trocar contingência por contradição, porque os nomes são parecidos."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Os três tipos</figcaption><div class=\"cards\"><div class=\"cd vd\"><b>Tautologia</b>Última coluna toda V. Sempre verdadeira</div><div class=\"cd rx\"><b>Contradição</b>Última coluna toda F. Sempre falsa</div><div class=\"cd am\"><b>Contingência</b>Mistura de V e F. Depende dos valores</div></div></figure>"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>Os exemplos na tabela</figcaption><table class=\"regra\"><tr><th>p</th><th>~p</th><th>p ∨ ~p</th><th>p ∧ ~p</th></tr><tr><td>V</td><td>F</td><td class=\"x\">V</td><td>F</td></tr><tr><td>F</td><td>V</td><td class=\"x\">V</td><td>F</td></tr></table><p class=\"leg\">Uma letra só, então duas linhas.</p></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Tentando derrubar (p ∧ q) → p</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>Para dar F</b><span>precisa ser V → F</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>p ∧ q = V</b><span>obriga p = V</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx rx\"><div><b>p = F</b><span>não cabe, já é V</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>Tautologia</b><span>impossível dar F</span></div></div></div></figure>"
   ],
   [
    3,
    "tab"
   ]
  ],
  "explicacao": "<p>Depois de montar a tabela, a <b>última coluna</b> diz que tipo de proposição você tem. São só três possibilidades, e toda proposição composta cai em uma delas.</p>\n<p>Os exemplos clássicos são curtos. \"<b>Chove ou não chove</b>\" (p ∨ ~p) acerta sempre: é tautologia. \"<b>Chove e não chove</b>\" (p ∧ ~p) nunca acerta: é contradição. \"Chove e faz frio\" (p ∧ q) depende do dia: é contingência.</p>\n<p>As duas primeiras são <b>espelho</b> uma da outra: negar uma tautologia dá uma contradição, e negar uma contradição dá uma tautologia. Negar uma contingência continua dando contingência, só com V e F trocados.</p>\n<p>Para não montar a tabela inteira, use o atalho de <b>tentar derrubar</b>. Quer saber se é tautologia? Procure uma linha que dê F. Achou, não é. Se for impossível dar F, é.</p>\n<p>Para provar que é <b>contingência</b>, bastam duas linhas: uma que dê V e outra que dê F. Não precisa preencher o resto.</p>",
  "nomeCurto": "Tautologia",
  "fontes": [
   [
    "educação",
    "Unicamp, Matemática Discreta, tautologias e contradições",
    "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
   ],
   [
    "concurso",
    "Estratégia Concursos, resumo de estruturas lógicas",
    "https://gratis.estrategiaconcursos.com.br/wp-content/uploads/2021/03/Resumo-Estruturas-Logicas-e-Equivalencias.pdf"
   ],
   [
    "concurso",
    "Estratégia Concursos, tautologia, contradição e contingência",
    "https://concursos.estrategia.com/portal/tautologia-contradicao-contingencia/"
   ]
  ],
  "conferido": "28/12/2026",
  "videos": [
   {
    "id": "3PXQU2Kyw9E",
    "titulo": "Tautologia, contradição e contingência",
    "canal": "Felippe Loureiro",
    "tempo": "28 min",
    "ano": 2022,
    "topicos": [
     "t20-tauto"
    ],
    "mostra": "Como identificar cada uma."
   }
  ],
  "jaCaiu": [],
  "criados": [
   {
    "resumo": "Definição de tautologia",
    "pergunta": "Uma proposição composta é uma tautologia quando:",
    "opcoes": [
     "é falsa para todas as combinações de valores das proposições simples",
     "é verdadeira em pelo menos uma linha da tabela-verdade",
     "tem quantidade igual de V e F na última coluna",
     "é formada apenas por proposições simples verdadeiras",
     "é verdadeira para todas as combinações de valores das proposições simples"
    ],
    "resposta": 4,
    "porque": "Tautologia é a última coluna toda V. Com uma linha F, já deixa de ser.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, tautologias e contradições",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
    ]
   },
   {
    "resumo": "Reconhecer a contradição",
    "pergunta": "É uma contradição a proposição:",
    "opcoes": [
     "p ∨ ~p",
     "p ∧ ~p",
     "p → ~p",
     "p → p",
     "p ∧ q"
    ],
    "resposta": 1,
    "porque": "Uma proposição e a sua negação nunca são verdadeiras juntas. p → ~p engana: com p falsa ela é V, então é contingência.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Classificar pela tabela",
    "pergunta": "A última coluna da tabela-verdade de uma proposição é V, F, V, V. Essa proposição é uma:",
    "opcoes": [
     "tautologia",
     "contradição",
     "equivalência",
     "contingência",
     "sentença aberta"
    ],
    "resposta": 3,
    "porque": "Há V e F na mesma coluna, então o valor depende das proposições simples.",
    "fonte": [
     "concurso",
     "Estratégia Concursos, tautologia, contradição e contingência",
     "https://concursos.estrategia.com/portal/tautologia-contradicao-contingencia/"
    ]
   },
   {
    "resumo": "Encontrar a tautologia",
    "pergunta": "É uma tautologia a proposição:",
    "opcoes": [
     "(p ∧ q) → (p ∨ q)",
     "(p ∨ q) → (p ∧ q)",
     "(p → q) → (q → p)",
     "p ↔ ~q",
     "p ∧ (q ∨ ~q)"
    ],
    "resposta": 0,
    "porque": "Se p ∧ q é V, as duas são V, e aí p ∨ q também é V. Nunca aparece V → F, então a coluna é toda V.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Negação de uma tautologia",
    "pergunta": "Se a proposição composta A é uma tautologia, então ~A é:",
    "opcoes": [
     "uma tautologia",
     "uma contingência",
     "uma contradição",
     "uma sentença aberta",
     "verdadeira em metade das linhas"
    ],
    "resposta": 2,
    "porque": "A negação troca todos os V da última coluna por F, e uma coluna toda F é contradição.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, tautologias e contradições",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
    ]
   }
  ]
 }
];
