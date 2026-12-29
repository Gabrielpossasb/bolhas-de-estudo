// 21. Negação, Equivalências e Implicações
window.TOPICOS.t21 = [
 {
  "id": "t21-simples",
  "nome": "Negar uma proposição simples e a dupla negação",
  "importancia": 8,
  "prioridade": "alta",
  "frase": "Negar é dizer o que falta para a frase ser falsa. O valor sempre troca: V vira F, F vira V.",
  "tabela": {
   "titulo": "Negando sinais de comparação",
   "colunas": [
    "Frase",
    "Negação",
    "Erro comum"
   ],
   "linhas": [
    [
     "x = 5",
     "x ≠ 5",
     "x > 5"
    ],
    [
     "x > 5",
     "x ≤ 5",
     "x < 5"
    ],
    [
     "x < 5",
     "x ≥ 5",
     "x > 5"
    ],
    [
     "x ≥ 5",
     "x < 5",
     "x ≤ 5"
    ],
    [
     "x ≤ 5",
     "x > 5",
     "x ≥ 5"
    ]
   ]
  },
  "exemplo": "<p>Negue: \"É falso que o backup não foi feito\".</p><p>Chame de p: \"o backup foi feito\". A frase é ~(~p), que equivale a p. A negação dela é <b>~p: o backup não foi feito</b>.</p>",
  "decorar": [
   "~p tem sempre o valor contrário de p.",
   "Se já tem não, tire o não.",
   "Antônimo nem sempre nega: venceu e perdeu deixam o empate de fora.",
   "Negação de maior é menor ou igual.",
   "Negações em número par se cancelam."
  ],
  "pegadinhas": [
   "Trocar por antônimo: alto por baixo, quente por frio, venceu por perdeu.",
   "Esquecer o igual ao negar maior ou menor.",
   "Negar o verbo de dentro, e não o principal, em frases longas.",
   "Não perceber que \"é falso que não\" são duas negações."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>O teste da negação</figcaption><table class=\"regra\"><tr><th>p</th><th>~p</th><th>~(~p)</th></tr><tr><td>V</td><td>F</td><td class=\"x\">V</td></tr><tr><td>F</td><td>V</td><td class=\"x\">F</td></tr></table><p class=\"leg\">p e ~p nunca combinam. ~(~p) volta a ser p.</p></figure>"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Cuidado com o antônimo</figcaption><div class=\"cards\"><div class=\"cd \"><b>O time venceu</b>Negação: o time não venceu. Pode ter perdido ou empatado</div><div class=\"cd rx\"><b>O time perdeu</b>Não é a negação. Se empatou, as duas frases são falsas</div><div class=\"cd am\"><b>O café está quente</b>Negação: não está quente. Pode estar morno, não só frio</div></div><p class=\"leg\">O antônimo só serve quando existem apenas duas possibilidades.</p></figure>"
   ],
   [
    3,
    "tab"
   ]
  ],
  "explicacao": "<p>A <b>negação</b> de p, escrita <b>~p</b>, tem sempre o <b>valor contrário</b> de p. Pense em um interruptor: as duas posições nunca acontecem juntas, e uma delas sempre acontece. Se a sua \"negação\" pode ser falsa <b>ao mesmo tempo</b> que a frase original, ela está errada.</p>\n<p>Em uma frase simples, o caminho seguro é colocar ou tirar o <b>não</b> do verbo principal. \"O servidor está ligado\" vira \"o servidor <b>não</b> está ligado\". Se a frase já tem \"não\", a negação <b>tira</b>: \"Ana não é técnica\" vira \"Ana é técnica\".</p>\n<p>A banca também usa outras fórmulas para negar: \"<b>não é verdade que</b> p\" e \"<b>é falso que</b> p\". Elas negam <b>tudo</b> o que vem depois.</p>\n<p>Com números acontece igual. A negação de \"x é <b>maior</b> que 5\" não é \"x é menor que 5\", porque sobra o próprio 5. É \"x é <b>menor ou igual</b> a 5\".</p>\n<p>Na <b>dupla negação</b>, uma cancela a outra: ~(~p) equivale a p. Para uma fila de negações, conte: quantidade <b>par</b>, volta a frase original; quantidade <b>ímpar</b>, sobra uma negação.</p>\n<p>Aqui a lógica se separa da conversa. No dia a dia, \"não vou comer nada\" quer dizer que a pessoa não come. Na lógica, os dois \"não\" se cancelariam. Na prova, siga a lógica.</p>",
  "nomeCurto": "Negar a simples",
  "fontes": [
   [
    "concurso",
    "Estratégia Concursos, resumo de estruturas lógicas",
    "https://gratis.estrategiaconcursos.com.br/wp-content/uploads/2021/03/Resumo-Estruturas-Logicas-e-Equivalencias.pdf"
   ],
   [
    "concurso",
    "Gran Concursos, equivalência lógica",
    "https://blog.grancursosonline.com.br/equivalencia-logica/"
   ],
   [
    "educação",
    "Unicamp, Matemática Discreta, tautologias e contradições",
    "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
   ],
   [
    "concurso",
    "Estratégia Concursos, negação de proposições",
    "https://www.estrategiaconcursos.com.br/blog/negacao-proposicoes/"
   ]
  ],
  "conferido": "28/12/2026",
  "videos": [
   {
    "id": "4QK69EOKHOo",
    "titulo": "Negações lógicas, aula 1",
    "canal": "Felippe Loureiro",
    "tempo": "15 min",
    "ano": 2023,
    "topicos": [
     "t21-simples"
    ],
    "mostra": "Como negar uma frase sem cair em pegadinha."
   }
  ],
  "jaCaiu": [],
  "criados": [
   {
    "resumo": "Negação de frase com não",
    "pergunta": "A negação da proposição \"O roteador não está ligado\" é:",
    "opcoes": [
     "O roteador está ligado",
     "O roteador está desligado",
     "O roteador está com defeito",
     "O roteador nunca esteve ligado",
     "Nenhum roteador está ligado"
    ],
    "resposta": 0,
    "porque": "A frase já tem o não. Negar é tirar esse não: o roteador está ligado.",
    "fonte": [
     "concurso",
     "Estratégia Concursos, resumo de estruturas lógicas",
     "https://gratis.estrategiaconcursos.com.br/wp-content/uploads/2021/03/Resumo-Estruturas-Logicas-e-Equivalencias.pdf"
    ]
   },
   {
    "resumo": "Antônimo que não nega",
    "pergunta": "Sobre a proposição \"O time de Dourados venceu o jogo\", é correto afirmar que a sua negação é:",
    "opcoes": [
     "O time de Dourados perdeu o jogo",
     "O time de Dourados empatou o jogo",
     "O time de Dourados não venceu o jogo",
     "O adversário venceu o jogo",
     "O time de Dourados não jogou"
    ],
    "resposta": 2,
    "porque": "Não vencer inclui perder e empatar. \"Perdeu\" não é a negação, porque em um empate as duas frases seriam falsas ao mesmo tempo.",
    "fonte": [
     "concurso",
     "Estratégia Concursos, resumo de estruturas lógicas",
     "https://gratis.estrategiaconcursos.com.br/wp-content/uploads/2021/03/Resumo-Estruturas-Logicas-e-Equivalencias.pdf"
    ]
   },
   {
    "resumo": "Negar uma comparação",
    "pergunta": "A negação de \"O pacote tem mais de 64 bytes\" é dizer que o pacote tem:",
    "opcoes": [
     "menos de 64 bytes",
     "exatamente 64 bytes",
     "mais de 65 bytes",
     "um tamanho desconhecido",
     "64 bytes ou menos"
    ],
    "resposta": 4,
    "porque": "A negação de maior que é menor ou igual. Quem responde \"menos de 64\" esquece o caso de exatamente 64.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Contar negações",
    "pergunta": "A proposição ~(~(~p)) é logicamente equivalente a:",
    "opcoes": [
     "p",
     "~p",
     "p ∨ ~p",
     "p ∧ ~p",
     "~(~p)"
    ],
    "resposta": 1,
    "porque": "São três negações, número ímpar. Duas se cancelam e sobra uma: ~p.",
    "fonte": [
     "concurso",
     "Gran Concursos, equivalência lógica",
     "https://blog.grancursosonline.com.br/equivalencia-logica/"
    ]
   },
   {
    "resumo": "É falso que não",
    "pergunta": "A frase \"É falso que o técnico não concluiu o chamado\" equivale a:",
    "opcoes": [
     "O técnico não concluiu o chamado",
     "O técnico nem abriu o chamado",
     "Talvez o técnico tenha concluído o chamado",
     "O técnico concluiu o chamado",
     "O técnico abandonou o chamado"
    ],
    "resposta": 3,
    "porque": "\"É falso que\" é uma negação e o \"não\" é outra. As duas se cancelam.",
    "fonte": [
     "concurso",
     "Gran Concursos, equivalência lógica",
     "https://blog.grancursosonline.com.br/equivalencia-logica/"
    ]
   }
  ]
 },
 {
  "id": "t21-equiv",
  "nome": "Equivalência lógica e propriedades do \"e\" e do \"ou\"",
  "importancia": 8,
  "prioridade": "alta",
  "frase": "Duas proposições são equivalentes quando a última coluna da tabela é igual, linha por linha.",
  "tabela": {
   "titulo": "Propriedades",
   "colunas": [
    "Nome",
    "Com ∧",
    "Com ∨"
   ],
   "linhas": [
    [
     "Comutativa",
     "p ∧ q ⇔ q ∧ p",
     "p ∨ q ⇔ q ∨ p"
    ],
    [
     "Associativa",
     "(p ∧ q) ∧ r ⇔ p ∧ (q ∧ r)",
     "(p ∨ q) ∨ r ⇔ p ∨ (q ∨ r)"
    ],
    [
     "Distributiva",
     "p ∧ (q ∨ r) ⇔ (p ∧ q) ∨ (p ∧ r)",
     "p ∨ (q ∧ r) ⇔ (p ∨ q) ∧ (p ∨ r)"
    ],
    [
     "Idempotente",
     "p ∧ p ⇔ p",
     "p ∨ p ⇔ p"
    ],
    [
     "Com tautologia",
     "p ∧ V ⇔ p",
     "p ∨ V ⇔ V"
    ],
    [
     "Com contradição",
     "p ∧ F ⇔ F",
     "p ∨ F ⇔ p"
    ]
   ]
  },
  "exemplo": "<p>p ∧ q e p ↔ q são equivalentes?</p><p>As duas são V em V V, e isso engana. Mas em F F o \"e\" dá F e o bicondicional dá V. Uma linha diferente basta: <b>não são equivalentes</b>.</p>",
  "decorar": [
   "Equivalentes: mesma última coluna.",
   "P ⇔ Q quando P ↔ Q é tautologia.",
   "Só o condicional não aceita trocar a ordem.",
   "Uma linha diferente derruba a equivalência.",
   "Na distributiva, o de fora entra em cada parte."
  ],
  "pegadinhas": [
   "Responder a negação quando pediram equivalência, e o contrário.",
   "Concluir que são equivalentes porque uma linha bateu.",
   "Distribuir e esquecer de repetir o p nas duas partes.",
   "Misturar parênteses de conectivos diferentes: (p ∧ q) ∨ r não é p ∧ (q ∨ r)."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Equivalência não é negação</figcaption><div class=\"cards\"><div class=\"cd vd\"><b>Equivalência</b>Última coluna igual em todas as linhas. Mesmo sentido</div><div class=\"cd rx\"><b>Negação</b>Última coluna trocada em todas as linhas. Sentido contrário</div></div><p class=\"leg\">Leia o comando duas vezes. As alternativas costumam trazer as duas.</p></figure>"
   ],
   [
    2,
    "tab"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Distribuindo</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>p ∧ (q ∨ r)</b><span>estudo, e reviso ou treino</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>(p ∧ q) ∨ (p ∧ r)</b><span>estudo e reviso, ou estudo e treino</span></div></div></div><p class=\"leg\">O conectivo de fora entra em cada parte, e o de dentro fica no meio.</p></figure>"
   ]
  ],
  "explicacao": "<p><b>Equivalência</b> é dizer a <b>mesma coisa com outras palavras</b>, como trocar uma nota de 20 por duas de 10: muda a aparência, o valor é o mesmo. Se uma é V, a outra também é. Se uma é F, a outra também.</p>\n<p>O sinal é <b>⇔</b> ou <b>≡</b>. Ele não é o mesmo que <b>↔</b>. O ↔ é um conectivo, monta uma frase que pode ser V ou F. O ⇔ é uma <b>conclusão</b> sobre duas frases. A ligação entre eles é esta: P ⇔ Q quando P ↔ Q é uma <b>tautologia</b>.</p>\n<p>As propriedades mais simples lembram as contas da escola. Dá para trocar a <b>ordem</b>, mudar os <b>parênteses</b> de lugar e <b>distribuir</b>, como em 2 × (3 + 4).</p>\n<p>O condicional é a exceção: ele <b>não aceita trocar a ordem</b>. p → q e q → p são diferentes. Os outros conectivos aceitam: e, ou, ou exclusivo e bicondicional.</p>\n<p>Para <b>conferir</b> uma alternativa sem montar tudo, tente achar <b>uma linha</b> em que as duas discordem. Achou, não são equivalentes. Funciona muito bem começar pela linha em que uma delas é o caso raro, como o único F do condicional.</p>",
  "nomeCurto": "O que é equivalência",
  "fontes": [
   [
    "educação",
    "Unicamp, Matemática Discreta, tautologias e contradições",
    "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
   ],
   [
    "educação",
    "UFCA, guia de raciocínio lógico (eduCAPES)",
    "https://educapes.capes.gov.br/bitstream/capes/918554/3/PRODUTO%20EDUCACIONAL%20GUIA%20DE%20RACIOC%c3%8dNIO%20L%c3%93GICO%20COM%20QUEST%c3%95ES%20RESOLVIDAS.pdf"
   ],
   [
    "concurso",
    "Estratégia Concursos, equivalências lógicas",
    "https://www.estrategiaconcursos.com.br/blog/equivalencias-logicas/"
   ],
   [
    "concurso",
    "Estratégia Concursos, resumo de estruturas lógicas",
    "https://gratis.estrategiaconcursos.com.br/wp-content/uploads/2021/03/Resumo-Estruturas-Logicas-e-Equivalencias.pdf"
   ],
   [
    "concurso",
    "Gran Concursos, equivalência lógica",
    "https://blog.grancursosonline.com.br/equivalencia-logica/"
   ]
  ],
  "conferido": "28/12/2026",
  "videos": [
   {
    "id": "hy9IpY2c6l0",
    "titulo": "Negações e equivalências",
    "canal": "Wagner Aguiar",
    "tempo": "29 min",
    "ano": 2020,
    "topicos": [
     "t21-equiv",
     "t21-outras"
    ],
    "mostra": "As negações e as equivalências em uma aula só, com o bicondicional."
   },
   {
    "id": "GcfbBQYaals",
    "titulo": "Equivalências lógicas para concursos",
    "canal": "Felippe Loureiro",
    "tempo": "30 min",
    "ano": 2022,
    "topicos": [
     "t21-equiv",
     "t21-contra"
    ],
    "mostra": "As equivalências do \"se, então\", com questões."
   }
  ],
  "jaCaiu": [],
  "criados": [
   {
    "resumo": "Definição de equivalência",
    "pergunta": "Duas proposições compostas, formadas pelas mesmas proposições simples, são logicamente equivalentes quando:",
    "opcoes": [
     "têm o mesmo valor lógico em todas as linhas da tabela-verdade",
     "têm o mesmo valor lógico em pelo menos uma linha da tabela-verdade",
     "têm valores lógicos opostos em todas as linhas da tabela-verdade",
     "são as duas contingências",
     "usam os mesmos conectivos"
    ],
    "resposta": 0,
    "porque": "Equivaler é coincidir sempre. Coincidir em uma linha só não basta, e valores opostos em todas as linhas indicam negação.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, tautologias e contradições",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
    ]
   },
   {
    "resumo": "Equivalência e tautologia",
    "pergunta": "As proposições compostas P e Q são logicamente equivalentes se, e somente se:",
    "opcoes": [
     "P ↔ Q é uma contingência",
     "P → Q é uma tautologia",
     "P ↔ Q é uma tautologia",
     "P ∧ Q é uma tautologia",
     "P ∨ Q é uma tautologia"
    ],
    "resposta": 2,
    "porque": "P ↔ Q é V quando os valores são iguais. Se for V em todas as linhas, as duas colunas são iguais. Só P → Q garante a ida, não a volta.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, tautologias e contradições",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
    ]
   },
   {
    "resumo": "Ordem das partes",
    "pergunta": "Trocar a ordem das duas partes pode mudar o valor lógico da proposição quando o conectivo é:",
    "opcoes": [
     "a conjunção",
     "a disjunção inclusiva",
     "a disjunção exclusiva",
     "o bicondicional",
     "o condicional"
    ],
    "resposta": 4,
    "porque": "p → q e q → p têm tabelas diferentes. Os outros quatro aceitam a troca.",
    "fonte": [
     "concurso",
     "Estratégia Concursos, resumo de estruturas lógicas",
     "https://gratis.estrategiaconcursos.com.br/wp-content/uploads/2021/03/Resumo-Estruturas-Logicas-e-Equivalencias.pdf"
    ]
   },
   {
    "resumo": "Distributiva",
    "pergunta": "A proposição p ∨ (q ∧ r) é logicamente equivalente a:",
    "opcoes": [
     "(p ∧ q) ∨ (p ∧ r)",
     "(p ∨ q) ∧ (p ∨ r)",
     "(p ∨ q) ∧ r",
     "(p ∧ q) ∨ r",
     "(p ∨ q) ∨ (p ∨ r)"
    ],
    "resposta": 1,
    "porque": "O p ∨ entra em cada parte, e o ∧ fica no meio.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, tautologias e contradições",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
    ]
   },
   {
    "resumo": "Linha que derruba",
    "pergunta": "Um candidato afirmou que p ∨ q e p ⊻ q são equivalentes. A linha da tabela que mostra o erro é a que tem:",
    "opcoes": [
     "p verdadeira e q falsa",
     "p falsa e q verdadeira",
     "p falsa e q falsa",
     "p verdadeira e q verdadeira",
     "nenhuma, porque a afirmação está correta"
    ],
    "resposta": 3,
    "porque": "Com as duas verdadeiras, p ∨ q é V e p ⊻ q é F. Nas outras três linhas elas coincidem.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   }
  ]
 },
 {
  "id": "t21-morgan",
  "nome": "Negar o \"e\" e o \"ou\": leis de De Morgan",
  "importancia": 10,
  "prioridade": "alta",
  "frase": "Negue as duas partes e troque o conectivo: o \"e\" vira \"ou\", o \"ou\" vira \"e\".",
  "tabela": {
   "titulo": "Frases e negações",
   "colunas": [
    "Frase",
    "Negação"
   ],
   "linhas": [
    [
     "Chove e faz frio",
     "Não chove ou não faz frio"
    ],
    [
     "Chove ou faz frio",
     "Não chove e não faz frio"
    ],
    [
     "Ana estuda e não trabalha",
     "Ana não estuda ou trabalha"
    ],
    [
     "O cabo não está solto ou a porta está fechada",
     "O cabo está solto e a porta não está fechada"
    ],
    [
     "Não chove nem venta",
     "Chove ou venta"
    ]
   ]
  },
  "exemplo": "<p>Negue: \"O micro liga, mas não acessa a rede\".</p><p>O \"mas\" vale como \"e\": p ∧ ~q. Negando as partes: ~p e q. Trocando o conectivo: <b>o micro não liga ou acessa a rede</b>.</p>",
  "decorar": [
   "~(p ∧ q) equivale a ~p ∨ ~q.",
   "~(p ∨ q) equivale a ~p ∧ ~q.",
   "Três ações: negar, negar, trocar.",
   "Nem = e não.",
   "Parte que já tem não, perde o não."
  ],
  "pegadinhas": [
   "Negar as duas partes e manter o mesmo conectivo. É o erro número um.",
   "Trocar o conectivo e esquecer de negar uma das partes.",
   "Colocar outro não em quem já tinha um.",
   "Escolher a alternativa com nem para negar um e. Nem é a negação do ou."
  ],
  "figuras": [
   [
    1,
    "<figure class=\"fig\"><figcaption>As duas leis de De Morgan</figcaption><div class=\"cards\"><div class=\"cd \"><b>~(p ∧ q) ⇔ ~p ∨ ~q</b>Nega as duas e troca o e por ou</div><div class=\"cd vd\"><b>~(p ∨ q) ⇔ ~p ∧ ~q</b>Nega as duas e troca o ou por e</div></div><p class=\"leg\">O sinal ⇔ se lê \"equivale a\". Alguns livros usam ≡.</p></figure>"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>A prova pela tabela</figcaption><div class=\"rolar\"><table class=\"regra\"><tr><th>p</th><th>q</th><th>p ∧ q</th><th>~(p ∧ q)</th><th>~p ∨ ~q</th></tr><tr><td>V</td><td>V</td><td>V</td><td class=\"x\">F</td><td class=\"x\">F</td></tr><tr><td>V</td><td>F</td><td>F</td><td class=\"x\">V</td><td class=\"x\">V</td></tr><tr><td>F</td><td>V</td><td>F</td><td class=\"x\">V</td><td class=\"x\">V</td></tr><tr><td>F</td><td>F</td><td>F</td><td class=\"x\">V</td><td class=\"x\">V</td></tr></table></div><p class=\"leg\">As duas últimas colunas são iguais, então uma pode substituir a outra.</p></figure>"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Passo a passo</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>Separar</b><span>ache o conectivo e as duas partes</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>Negar cada parte</b><span>quem já tem não, perde o não</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>Trocar o conectivo</b><span>e por ou, ou por e</span></div></div></div></figure>"
   ],
   [
    3,
    "tab"
   ]
  ],
  "explicacao": "<p>Alguém diz: \"fiz o backup <b>e</b> atualizei o sistema\". Para provar que é mentira, você não precisa mostrar que as duas coisas falharam. <b>Basta uma</b>. Por isso a negação do \"e\" é com \"ou\": \"não fiz o backup <b>ou</b> não atualizei o sistema\".</p>\n<p>Agora a frase é \"vou de ônibus <b>ou</b> de bicicleta\". Aqui, para ser mentira, as <b>duas</b> precisam falhar: \"não vou de ônibus <b>e</b> não vou de bicicleta\".</p>\n<p>São <b>três ações</b>, e a banca monta as alternativas erradas pulando uma delas: nega só a primeira parte, nega as duas e esquece de trocar o conectivo, ou troca o conectivo e não nega nada.</p>\n<p>Duas palavras merecem atenção. O <b>\"nem\"</b> quer dizer \"e não\": \"não chove <b>nem</b> venta\" é ~p ∧ ~q. É a negação de \"chove <b>ou</b> venta\". E o <b>\"mas\"</b> funciona como \"e\", então, ao negar, também vira \"ou\".</p>\n<p>Com três partes, a regra continua: ~(p ∧ q ∧ r) equivale a ~p ∨ ~q ∨ ~r. Quando os conectivos se misturam, comece pelo <b>principal</b>, o de fora: ~(p ∧ (q ∨ r)) vira ~p ∨ ~(q ∨ r), que vira ~p ∨ (~q ∧ ~r).</p>",
  "nomeCurto": "Negar e, ou",
  "fontes": [
   [
    "educação",
    "Unicamp, Matemática Discreta, tautologias e contradições",
    "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
   ],
   [
    "educação",
    "UFCA, guia de raciocínio lógico (eduCAPES)",
    "https://educapes.capes.gov.br/bitstream/capes/918554/3/PRODUTO%20EDUCACIONAL%20GUIA%20DE%20RACIOC%c3%8dNIO%20L%c3%93GICO%20COM%20QUEST%c3%95ES%20RESOLVIDAS.pdf"
   ],
   [
    "concurso",
    "Estratégia Concursos, negação de proposições",
    "https://www.estrategiaconcursos.com.br/blog/negacao-proposicoes/"
   ],
   [
    "concurso",
    "Gran Concursos, equivalência lógica",
    "https://blog.grancursosonline.com.br/equivalencia-logica/"
   ]
  ],
  "conferido": "28/12/2026",
  "videos": [
   {
    "id": "R5RN50vMUv0",
    "titulo": "Leis de De Morgan",
    "canal": "Prof. Cláudio Teodista",
    "tempo": "12 min",
    "ano": 2018,
    "topicos": [
     "t21-morgan",
     "t21-cond"
    ],
    "mostra": "Negar o \"e\", o \"ou\" e o \"se, então\"."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2018, Técnico de TI",
    "numero": 23,
    "resumo": "negação de uma conjunção",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Negar uma conjunção",
    "pergunta": "A negação de \"O servidor está lento e a rede está instável\" é:",
    "opcoes": [
     "O servidor não está lento e a rede não está instável",
     "O servidor não está lento ou a rede não está instável",
     "O servidor está lento ou a rede está instável",
     "O servidor não está lento e a rede está instável",
     "Se o servidor não está lento, então a rede não está instável"
    ],
    "resposta": 1,
    "porque": "Nega as duas partes e troca o e por ou. A alternativa que nega tudo e mantém o e é o erro mais comum.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, tautologias e contradições",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
    ]
   },
   {
    "resumo": "Negar uma disjunção",
    "pergunta": "A negação de \"Bruno usa Linux ou Carla usa Windows\" é:",
    "opcoes": [
     "Bruno não usa Linux ou Carla não usa Windows",
     "Bruno usa Linux e Carla usa Windows",
     "Bruno não usa Linux ou Carla usa Windows",
     "Bruno não usa Linux e Carla não usa Windows",
     "Se Bruno usa Linux, então Carla não usa Windows"
    ],
    "resposta": 3,
    "porque": "Para o ou ser falso, as duas partes precisam falhar. Nega as duas e troca o ou por e.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, tautologias e contradições",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
    ]
   },
   {
    "resumo": "Parte que já tem não",
    "pergunta": "A negação de \"A impressora não tem papel ou o toner acabou\" é:",
    "opcoes": [
     "A impressora tem papel e o toner não acabou",
     "A impressora tem papel ou o toner não acabou",
     "A impressora não tem papel e o toner acabou",
     "A impressora tem papel e o toner acabou",
     "A impressora não tem papel e o toner não acabou"
    ],
    "resposta": 0,
    "porque": "A primeira parte perde o não, a segunda ganha, e o ou vira e: ~(~p ∨ q) equivale a p ∧ ~q.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, tautologias e contradições",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
    ]
   },
   {
    "resumo": "Reconhecer o nem",
    "pergunta": "A proposição \"O sistema não travou nem perdeu dados\" é a negação de:",
    "opcoes": [
     "O sistema travou e perdeu dados",
     "O sistema não travou ou não perdeu dados",
     "O sistema travou ou perdeu dados",
     "O sistema travou e não perdeu dados",
     "Se o sistema travou, então perdeu dados"
    ],
    "resposta": 2,
    "porque": "\"Não travou nem perdeu\" é ~p ∧ ~q. Por De Morgan, essa é a negação de p ∨ q.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, tautologias e contradições",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
    ]
   },
   {
    "resumo": "De Morgan com três letras",
    "pergunta": "A negação de p ∧ (q ∨ r) é logicamente equivalente a:",
    "opcoes": [
     "~p ∧ (~q ∨ ~r)",
     "~p ∨ (~q ∨ ~r)",
     "~p ∧ (~q ∧ ~r)",
     "p ∨ (q ∧ r)",
     "~p ∨ (~q ∧ ~r)"
    ],
    "resposta": 4,
    "porque": "Comece pelo conectivo principal, o ∧, que vira ∨. Depois negue o parêntese: q ∨ r vira ~q ∧ ~r.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, tautologias e contradições",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
    ]
   }
  ]
 },
 {
  "id": "t21-cond",
  "nome": "Negar o \"se, então\"",
  "importancia": 10,
  "prioridade": "alta",
  "frase": "A negação do \"se p, então q\" é \"p e não q\": mantém a primeira, nega a segunda, e o \"se\" some.",
  "tabela": {
   "titulo": "Negando condicionais",
   "colunas": [
    "Fórmula",
    "Negação"
   ],
   "linhas": [
    [
     "p → q",
     "p ∧ ~q"
    ],
    [
     "p → ~q",
     "p ∧ q"
    ],
    [
     "~p → q",
     "~p ∧ ~q"
    ],
    [
     "p → (q ∧ r)",
     "p ∧ (~q ∨ ~r)"
    ],
    [
     "p → (q ∨ r)",
     "p ∧ ~q ∧ ~r"
    ],
    [
     "(p ∧ q) → r",
     "p ∧ q ∧ ~r"
    ]
   ]
  },
  "exemplo": "<p>Negue: \"Se o disco falhar, então o sistema não inicia\".</p><p>Mantém a primeira: o disco falha. Nega a segunda, que já tem não: o sistema inicia. Junta com e: <b>o disco falha e o sistema inicia</b>.</p>",
  "decorar": [
   "~(p → q) equivale a p ∧ ~q.",
   "MANÉ: mantém a primeira e nega a segunda.",
   "Negação de condicional nunca é outro condicional.",
   "Segunda parte composta: use De Morgan nela.",
   "Reescreva quando, caso e q, se p antes de negar."
  ],
  "pegadinhas": [
   "Responder \"se não p, então não q\". Isso nem nega, nem equivale.",
   "Responder com a contrapositiva, que é equivalência, e não negação.",
   "Negar a primeira parte também.",
   "Usar ou no lugar do e: ~p ∨ q é o próprio condicional escrito de outro jeito."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>A negação do condicional</figcaption><div class=\"partes\"><div class=\"\"><code>Se passar</code><span>p, mantém</span></div><div class=\"am\"><code>então</code><span>vira e, ∧</span></div><div class=\"vd\"><code>pago o almoço</code><span>q, vira não pago</span></div></div><p class=\"leg\">~(p → q) ⇔ p ∧ ~q</p></figure>"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>Conferindo na tabela</figcaption><div class=\"rolar\"><table class=\"regra\"><tr><th>p</th><th>q</th><th>p → q</th><th>~(p → q)</th><th>p ∧ ~q</th></tr><tr><td>V</td><td>V</td><td>V</td><td class=\"x\">F</td><td class=\"x\">F</td></tr><tr><td>V</td><td>F</td><td>F</td><td class=\"x\">V</td><td class=\"x\">V</td></tr><tr><td>F</td><td>V</td><td>V</td><td class=\"x\">F</td><td class=\"x\">F</td></tr><tr><td>F</td><td>F</td><td>V</td><td class=\"x\">F</td><td class=\"x\">F</td></tr></table></div><p class=\"leg\">O condicional tem um F só. A negação tem um V só, na mesma linha.</p></figure>"
   ],
   [
    3,
    "tab"
   ]
  ],
  "explicacao": "<p>Lembre da promessa do tema 20: \"se você passar, então eu pago o almoço\". Quando ela é <b>quebrada</b>? Só em um caso: você <b>passou</b> e a pessoa <b>não pagou</b>. A negação é a descrição desse caso, e mais nada.</p>\n<p>O resultado <b>não é</b> um \"se, então\". Quem nega um condicional chega sempre em um \"<b>e</b>\". Só isso já elimina boa parte das alternativas.</p>\n<p>Um jeito de guardar é <b>MANÉ</b>: <b>MA</b>ntém a primeira <b>e</b> <b>NE</b>ga a segunda.</p>\n<p>As formas disfarçadas do condicional seguem a mesma regra. Primeiro reescreva como \"se p, então q\", depois negue. \"<b>Quando</b> chove, a rua alaga\" vira \"chove <b>e</b> a rua não alaga\". Em \"a rua alaga, <b>se</b> chove\", o p continua sendo \"chove\".</p>\n<p>Se a segunda parte for <b>composta</b>, a negação entra nela com De Morgan. Para \"se chove, então levo capa <b>e</b> bota\": chove e (não levo capa <b>ou</b> não levo bota). Se a composta for a <b>primeira</b> parte, ela fica inteira, sem mexer.</p>",
  "nomeCurto": "Negar o se, então",
  "fontes": [
   [
    "educação",
    "Unicamp, Matemática Discreta, tautologias e contradições",
    "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
   ],
   [
    "educação",
    "UFCA, guia de raciocínio lógico (eduCAPES)",
    "https://educapes.capes.gov.br/bitstream/capes/918554/3/PRODUTO%20EDUCACIONAL%20GUIA%20DE%20RACIOC%c3%8dNIO%20L%c3%93GICO%20COM%20QUEST%c3%95ES%20RESOLVIDAS.pdf"
   ],
   [
    "concurso",
    "Estratégia Concursos, negação de proposições",
    "https://www.estrategiaconcursos.com.br/blog/negacao-proposicoes/"
   ],
   [
    "concurso",
    "Estratégia Concursos, equivalências lógicas",
    "https://www.estrategiaconcursos.com.br/blog/equivalencias-logicas/"
   ]
  ],
  "conferido": "28/12/2026",
  "videos": [
   {
    "id": "R5RN50vMUv0",
    "titulo": "Leis de De Morgan",
    "canal": "Prof. Cláudio Teodista",
    "tempo": "12 min",
    "ano": 2018,
    "topicos": [
     "t21-morgan",
     "t21-cond"
    ],
    "mostra": "Negar o \"e\", o \"ou\" e o \"se, então\"."
   },
   {
    "id": "-TnPfPJQUUY",
    "titulo": "Negação da condicional",
    "canal": "Central dos Números",
    "tempo": "11 min",
    "ano": 2020,
    "topicos": [
     "t21-cond"
    ],
    "mostra": "Manter a primeira e negar a segunda, com exercícios."
   }
  ],
  "jaCaiu": [],
  "criados": [
   {
    "resumo": "Negar um condicional",
    "pergunta": "A negação de \"Se a energia cair, então o nobreak assume\" é:",
    "opcoes": [
     "Se a energia não cair, então o nobreak não assume",
     "Se o nobreak não assume, então a energia não cai",
     "A energia cai e o nobreak não assume",
     "A energia não cai ou o nobreak assume",
     "A energia não cai e o nobreak não assume"
    ],
    "resposta": 2,
    "porque": "Mantém a primeira e nega a segunda. As que começam com se não servem, porque a negação de um condicional é um e.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, tautologias e contradições",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
    ]
   },
   {
    "resumo": "Consequente com não",
    "pergunta": "A negação de \"Se Paulo estuda à noite, então ele não vê televisão\" é:",
    "opcoes": [
     "Paulo estuda à noite e não vê televisão",
     "Paulo não estuda à noite e vê televisão",
     "Se Paulo não estuda à noite, então ele vê televisão",
     "Paulo não estuda à noite ou não vê televisão",
     "Paulo estuda à noite e vê televisão"
    ],
    "resposta": 4,
    "porque": "A fórmula é p → ~q. Mantém p e nega ~q, que vira q: p ∧ q.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, tautologias e contradições",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
    ]
   },
   {
    "resumo": "Condicional com a ordem trocada",
    "pergunta": "A negação de \"O alarme dispara, se a porta for aberta\" é:",
    "opcoes": [
     "O alarme dispara e a porta não é aberta",
     "A porta é aberta e o alarme não dispara",
     "Se a porta não for aberta, então o alarme não dispara",
     "O alarme não dispara e a porta não é aberta",
     "A porta é aberta ou o alarme não dispara"
    ],
    "resposta": 1,
    "porque": "O p é o que vem depois do se: a porta é aberta. Mantém p, nega q, que é o alarme disparar.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, tautologias e contradições",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
    ]
   },
   {
    "resumo": "Consequente composto",
    "pergunta": "A negação de \"Se o edital sair, então Rita estuda e tira férias\" é:",
    "opcoes": [
     "O edital sai e Rita não estuda e não tira férias",
     "O edital não sai e Rita estuda e tira férias",
     "Se o edital sair, então Rita não estuda ou não tira férias",
     "O edital sai e Rita não estuda ou não tira férias",
     "O edital não sai ou Rita estuda e tira férias"
    ],
    "resposta": 3,
    "porque": "Fórmula: p → (q ∧ r). Mantém p e nega o parêntese com De Morgan: p ∧ (~q ∨ ~r).",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, tautologias e contradições",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
    ]
   },
   {
    "resumo": "Antecedente composto",
    "pergunta": "A negação de (p ∧ q) → r é logicamente equivalente a:",
    "opcoes": [
     "p ∧ q ∧ ~r",
     "(~p ∨ ~q) ∧ ~r",
     "(~p ∨ ~q) → ~r",
     "(p ∨ q) ∧ ~r",
     "~p ∧ ~q ∧ r"
    ],
    "resposta": 0,
    "porque": "A primeira parte inteira, p ∧ q, é mantida sem mexer. Só o r é negado.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, tautologias e contradições",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
    ]
   }
  ]
 },
 {
  "id": "t21-bic",
  "nome": "Negar o \"se, e somente se\" e o \"ou, ou\"",
  "importancia": 6,
  "prioridade": "média",
  "frase": "Um é a negação do outro: negar \"iguais\" dá \"diferentes\", e negar \"diferentes\" dá \"iguais\".",
  "tabela": {
   "titulo": "Negação de todos os conectivos",
   "colunas": [
    "Frase",
    "Fórmula",
    "Negação"
   ],
   "linhas": [
    [
     "p e q",
     "p ∧ q",
     "~p ∨ ~q"
    ],
    [
     "p ou q",
     "p ∨ q",
     "~p ∧ ~q"
    ],
    [
     "se p, então q",
     "p → q",
     "p ∧ ~q"
    ],
    [
     "p se, e somente se, q",
     "p ↔ q",
     "p ⊻ q"
    ],
    [
     "ou p, ou q",
     "p ⊻ q",
     "p ↔ q"
    ]
   ]
  },
  "exemplo": "<p>Negue: \"Ou Bia viaja, ou Bia trabalha\".</p><p>A frase diz que só uma acontece. Negar é dizer que as duas andam juntas: <b>Bia viaja se, e somente se, Bia trabalha</b>. Isso cobre os dois casos, ela faz as duas coisas ou nenhuma.</p>",
  "decorar": [
   "~(p ↔ q) equivale a p ⊻ q.",
   "~(p ⊻ q) equivale a p ↔ q.",
   "Por extenso: (p ∧ ~q) ∨ (~p ∧ q).",
   "Negar um lado do bicondicional nega tudo.",
   "Negar os dois lados não muda nada."
  ],
  "pegadinhas": [
   "Marcar ~p ↔ ~q como negação de p ↔ q. É equivalência.",
   "Negar o ou, ou com De Morgan.",
   "Negar o bicondicional com p ∧ ~q. Falta o outro caso, ~p ∧ q.",
   "Ler um ou simples como exclusivo."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Espelho perfeito</figcaption><table class=\"regra\"><tr><th>p</th><th>q</th><th>p ↔ q</th><th>p ⊻ q</th></tr><tr><td>V</td><td>V</td><td class=\"x\">V</td><td>F</td></tr><tr><td>V</td><td>F</td><td>F</td><td class=\"x\">V</td></tr><tr><td>F</td><td>V</td><td>F</td><td class=\"x\">V</td></tr><tr><td>F</td><td>F</td><td class=\"x\">V</td><td>F</td></tr></table><p class=\"leg\">Em toda linha, onde um é V, o outro é F.</p></figure>"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Quatro formas de negar p ↔ q</figcaption><div class=\"cards\"><div class=\"cd \"><b>p ⊻ q</b>Troca pelo ou exclusivo</div><div class=\"cd am\"><b>(p ∧ ~q) ∨ (~p ∧ q)</b>Os dois casos em que discordam</div><div class=\"cd vd\"><b>~p ↔ q</b>Nega só o primeiro lado</div><div class=\"cd vd\"><b>p ↔ ~q</b>Nega só o segundo lado</div></div></figure>"
   ],
   [
    3,
    "tab"
   ]
  ],
  "explicacao": "<p>O bicondicional <b>p ↔ q</b> diz que os dois lados têm o <b>mesmo</b> valor. O \"ou, ou\", <b>p ⊻ q</b>, diz que têm valores <b>diferentes</b>. Não existe terceira opção, então cada um é a negação do outro.</p>\n<p>Exemplo: \"o alarme toca se, e somente se, a porta abre\". A negação é \"<b>ou</b> o alarme toca, <b>ou</b> a porta abre\", ou seja, acontece uma coisa <b>sem</b> a outra.</p>\n<p>A banca pode escrever essa negação por extenso, com os <b>dois casos</b> em que os lados discordam.</p>\n<p>Repare nas duas últimas: no bicondicional, negar <b>um lado só</b> já nega a frase inteira. Se negar <b>os dois</b>, volta ao começo, porque os valores continuam iguais entre si. É como virar as duas luvas do avesso: elas continuam formando par.</p>\n<p>E o \"ou\" comum? A negação de \"p ou q\" <b>inclusivo</b> continua sendo De Morgan, ~p ∧ ~q. Só o \"ou\" <b>repetido</b> usa a regra deste tópico.</p>",
  "nomeCurto": "Negar bicondicional",
  "fontes": [
   [
    "concurso",
    "Estratégia Concursos, negação de proposições",
    "https://www.estrategiaconcursos.com.br/blog/negacao-proposicoes/"
   ],
   [
    "concurso",
    "Estratégia Concursos, resumo de estruturas lógicas",
    "https://gratis.estrategiaconcursos.com.br/wp-content/uploads/2021/03/Resumo-Estruturas-Logicas-e-Equivalencias.pdf"
   ],
   [
    "educação",
    "Unicamp, Matemática Discreta, tautologias e contradições",
    "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
   ]
  ],
  "conferido": "28/12/2026",
  "videos": [
   {
    "id": "RkH9yAONGYo",
    "titulo": "Negação do \"se, e somente se\"",
    "canal": "Central dos Números",
    "tempo": "19 min",
    "ano": 2020,
    "topicos": [
     "t21-bic"
    ],
    "mostra": "As formas de negar, com exercícios."
   },
   {
    "id": "GcdtVhNsNq0",
    "titulo": "Negação do \"ou, ou\"",
    "canal": "Central dos Números",
    "tempo": "9 min",
    "ano": 2020,
    "topicos": [
     "t21-bic"
    ],
    "mostra": "Teoria e questões da disjunção exclusiva."
   }
  ],
  "jaCaiu": [],
  "criados": [
   {
    "resumo": "Negar um bicondicional",
    "pergunta": "A negação de p ↔ q é logicamente equivalente a:",
    "opcoes": [
     "~p ↔ ~q",
     "p ∧ ~q",
     "~p ∧ ~q",
     "p ⊻ q",
     "q ↔ p"
    ],
    "resposta": 3,
    "porque": "O bicondicional é V com valores iguais. A negação precisa ser V com valores diferentes, que é o ou exclusivo.",
    "fonte": [
     "concurso",
     "Estratégia Concursos, resumo de estruturas lógicas",
     "https://gratis.estrategiaconcursos.com.br/wp-content/uploads/2021/03/Resumo-Estruturas-Logicas-e-Equivalencias.pdf"
    ]
   },
   {
    "resumo": "Negar um ou, ou",
    "pergunta": "A negação de \"Ou Lia viaja, ou Lia trabalha\" é:",
    "opcoes": [
     "Lia viaja se, e somente se, Lia trabalha",
     "Lia não viaja e não trabalha",
     "Lia não viaja ou não trabalha",
     "Se Lia viaja, então Lia não trabalha",
     "Lia viaja e não trabalha"
    ],
    "resposta": 0,
    "porque": "O ou repetido é exclusivo, e a negação dele é o bicondicional: as duas coisas acontecem ou nenhuma acontece.",
    "fonte": [
     "concurso",
     "Estratégia Concursos, resumo de estruturas lógicas",
     "https://gratis.estrategiaconcursos.com.br/wp-content/uploads/2021/03/Resumo-Estruturas-Logicas-e-Equivalencias.pdf"
    ]
   },
   {
    "resumo": "Negação por extenso",
    "pergunta": "A negação de \"O acesso é liberado se, e somente se, a senha está correta\" pode ser escrita assim:",
    "opcoes": [
     "O acesso não é liberado se, e somente se, a senha não está correta",
     "O acesso é liberado e a senha está correta, ou o acesso não é liberado e a senha não está correta",
     "O acesso é liberado e a senha não está correta, ou o acesso não é liberado e a senha está correta",
     "O acesso é liberado e a senha não está correta",
     "O acesso não é liberado e a senha não está correta"
    ],
    "resposta": 2,
    "porque": "São os dois casos em que os lados discordam: (p ∧ ~q) ∨ (~p ∧ q). Uma das erradas traz só um dos casos.",
    "fonte": [
     "concurso",
     "Estratégia Concursos, negação de proposições",
     "https://www.estrategiaconcursos.com.br/blog/negacao-proposicoes/"
    ]
   },
   {
    "resumo": "Negar um lado só",
    "pergunta": "Das proposições abaixo, a que é equivalente à negação de p ↔ q é:",
    "opcoes": [
     "~p ↔ ~q",
     "p → ~q",
     "~q → ~p",
     "~p ∨ ~q",
     "~p ↔ q"
    ],
    "resposta": 4,
    "porque": "Negar um lado só do bicondicional nega a frase inteira. Negar os dois lados não muda nada.",
    "fonte": [
     "concurso",
     "Estratégia Concursos, resumo de estruturas lógicas",
     "https://gratis.estrategiaconcursos.com.br/wp-content/uploads/2021/03/Resumo-Estruturas-Logicas-e-Equivalencias.pdf"
    ]
   },
   {
    "resumo": "Relacionar as negações",
    "pergunta": "Considere as afirmações: I. ~(p ∨ q) equivale a ~p ∧ ~q. II. ~(p ⊻ q) equivale a ~p ∧ ~q. III. ~(p ⊻ q) equivale a p ↔ q. Está correto o que se afirma apenas em:",
    "opcoes": [
     "I",
     "I e III",
     "II",
     "I e II",
     "II e III"
    ],
    "resposta": 1,
    "porque": "De Morgan vale para o ou comum, item I. O ou exclusivo tem outra negação, o bicondicional, item III. O item II mistura as duas regras.",
    "fonte": [
     "concurso",
     "Estratégia Concursos, resumo de estruturas lógicas",
     "https://gratis.estrategiaconcursos.com.br/wp-content/uploads/2021/03/Resumo-Estruturas-Logicas-e-Equivalencias.pdf"
    ]
   }
  ]
 },
 {
  "id": "t21-quant",
  "nome": "Negar todo, algum e nenhum",
  "importancia": 9,
  "prioridade": "alta",
  "frase": "Negar \"todo\" é achar um que falhe. Negar \"algum\" é dizer nenhum. Negar \"nenhum\" é dizer algum.",
  "tabela": {
   "titulo": "Frases de prova",
   "colunas": [
    "Frase",
    "Negação",
    "Resposta errada típica"
   ],
   "linhas": [
    [
     "Todos os alunos passaram",
     "Algum aluno não passou",
     "Nenhum aluno passou"
    ],
    [
     "Existe servidor com falha",
     "Nenhum servidor tem falha",
     "Existe servidor sem falha"
    ],
    [
     "Nenhum técnico faltou",
     "Algum técnico faltou",
     "Todos os técnicos faltaram"
    ],
    [
     "Alguém não assinou",
     "Todos assinaram",
     "Ninguém assinou"
    ],
    [
     "(∀x) (x > 0)",
     "(∃x) (x ≤ 0)",
     "(∀x) (x ≤ 0)"
    ]
   ]
  },
  "exemplo": "<p>Negue: \"Todo sistema seguro tem senha forte\".</p><p>Procure o caso que desmente: um sistema seguro que falhe na segunda parte. Resposta: <b>existe pelo menos um sistema seguro que não tem senha forte</b>. O \"seguro\" não é negado, porque ele só diz de quem se está falando.</p>",
  "decorar": [
   "Todo é: algum não é.",
   "Algum é: nenhum é.",
   "Nenhum é: algum é.",
   "Algum não é: todo é.",
   "Algum = pelo menos um."
  ],
  "pegadinhas": [
   "Negar todo com nenhum. É a mais cobrada.",
   "Negar nenhum com todo.",
   "Negar algum é com algum não é. As duas podem ser verdadeiras juntas.",
   "Negar também o grupo: \"algum sistema não seguro\"."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>As três trocas</figcaption><table class=\"regra\"><tr><th>Frase</th><th>Negação</th></tr><tr><td>Todo A é B</td><td class=\"x\">Algum A não é B</td></tr><tr><td>Algum A é B</td><td class=\"x\">Nenhum A é B</td></tr><tr><td>Nenhum A é B</td><td class=\"x\">Algum A é B</td></tr><tr><td>Algum A não é B</td><td class=\"x\">Todo A é B</td></tr></table><p class=\"leg\">Vale nos dois sentidos: cada linha pode ser lida da direita para a esquerda.</p></figure>"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>Por que nenhum não nega todo</figcaption><div class=\"cards\"><div class=\"cd \"><b>Todos ligam</b>Com 10 micros, 7 ligados: falso</div><div class=\"cd rx\"><b>Nenhum liga</b>Na mesma sala: falso também</div><div class=\"cd vd\"><b>Algum não liga</b>Na mesma sala: verdadeiro</div></div><p class=\"leg\">Uma frase e a negação dela nunca podem ser falsas juntas. Todo e nenhum podem.</p></figure>"
   ],
   [
    3,
    "tab"
   ]
  ],
  "explicacao": "<p>Alguém afirma: \"<b>todos</b> os computadores do laboratório ligam\". Para desmentir, você precisa testar até achar <b>um</b> que não ligue. Não precisa que todos estejam quebrados. Por isso a negação de \"todo\" é \"<b>algum não</b>\", e não \"nenhum\".</p>\n<p>Repare que a <b>quantidade</b> sempre muda de lado: quem fala de todos passa a falar de pelo menos um, e quem fala de pelo menos um passa a falar de todos. O \"nenhum\" conta como \"todos não\".</p>\n<p>Em símbolos, a negação <b>atravessa</b> o quantificador e troca o sinal: ~(∀x) P(x) equivale a (∃x) ~P(x), e ~(∃x) P(x) equivale a (∀x) ~P(x).</p>\n<p>\"Algum\" e \"existe\" significam <b>pelo menos um</b>. Pode ser um, vários ou até todos. \"Pelo menos um\", \"existe\", \"há\" e \"alguém\" são a mesma coisa; \"ninguém\" é \"nenhuma pessoa\".</p>\n<p>Quando o quantificador está dentro de uma <b>composta</b>, faça uma regra por vez. \"Todos estudaram <b>e</b> alguém passou\": troque o e por ou e negue cada parte, \"alguém não estudou <b>ou</b> ninguém passou\".</p>",
  "nomeCurto": "Negar todo, algum",
  "fontes": [
   [
    "educação",
    "Unicamp, Matemática Discreta, tautologias e contradições",
    "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
   ],
   [
    "concurso",
    "Estratégia Concursos, negação de proposições",
    "https://www.estrategiaconcursos.com.br/blog/negacao-proposicoes/"
   ],
   [
    "concurso",
    "Estratégia Concursos, quantificadores lógicos",
    "https://www.estrategiaconcursos.com.br/blog/quantificadores-logicos/"
   ],
   [
    "educação",
    "Unicamp, Matemática Discreta, proposições abertas e quantificadores",
    "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod05-handout.pdf"
   ]
  ],
  "conferido": "28/12/2026",
  "videos": [
   {
    "id": "VwrfMXvr-A4",
    "titulo": "Negação de todo, algum e nenhum",
    "canal": "Wagner Aguiar",
    "tempo": "10 min",
    "ano": 2020,
    "topicos": [
     "t21-quant"
    ],
    "mostra": "A frase certa para negar cada um."
   }
  ],
  "jaCaiu": [],
  "criados": [
   {
    "resumo": "Negar todo",
    "pergunta": "A negação de \"Todos os notebooks do setor têm antivírus\" é:",
    "opcoes": [
     "Nenhum notebook do setor tem antivírus",
     "Todos os notebooks do setor estão sem antivírus",
     "Pelo menos um notebook do setor tem antivírus",
     "Apenas um notebook do setor não tem antivírus",
     "Pelo menos um notebook do setor não tem antivírus"
    ],
    "resposta": 4,
    "porque": "Para desmentir o todo, basta um caso que falhe. \"Apenas um\" exige exatamente um, e isso é mais do que a negação pede.",
    "fonte": [
     "concurso",
     "Estratégia Concursos, quantificadores lógicos",
     "https://www.estrategiaconcursos.com.br/blog/quantificadores-logicos/"
    ]
   },
   {
    "resumo": "Negar algum",
    "pergunta": "A negação de \"Algum chamado está atrasado\" é:",
    "opcoes": [
     "Algum chamado não está atrasado",
     "Nenhum chamado está atrasado",
     "Todos os chamados estão atrasados",
     "Nem todos os chamados estão atrasados",
     "Apenas um chamado está atrasado"
    ],
    "resposta": 1,
    "porque": "Algum quer dizer pelo menos um. Negar é dizer que não há nenhum. \"Algum não está\" pode ser verdade junto com a frase original.",
    "fonte": [
     "concurso",
     "Estratégia Concursos, quantificadores lógicos",
     "https://www.estrategiaconcursos.com.br/blog/quantificadores-logicos/"
    ]
   },
   {
    "resumo": "Negar nenhum",
    "pergunta": "A negação de \"Nenhum candidato zerou a prova\" é:",
    "opcoes": [
     "Todos os candidatos zeraram a prova",
     "Nenhum candidato deixou de zerar a prova",
     "Pelo menos um candidato não zerou a prova",
     "Pelo menos um candidato zerou a prova",
     "Todos os candidatos não zeraram a prova"
    ],
    "resposta": 3,
    "porque": "Nenhum cai quando aparece um caso. Não é preciso que todos tenham zerado.",
    "fonte": [
     "concurso",
     "Estratégia Concursos, negação de proposições",
     "https://www.estrategiaconcursos.com.br/blog/negacao-proposicoes/"
    ]
   },
   {
    "resumo": "Quantificador em símbolos",
    "pergunta": "A negação de (∃x) (x² = 7), com x inteiro, é:",
    "opcoes": [
     "(∀x) (x² ≠ 7)",
     "(∃x) (x² ≠ 7)",
     "(∀x) (x² = 7)",
     "(∃!x) (x² = 7)",
     "(∀x) (x² &gt; 7)"
    ],
    "resposta": 0,
    "porque": "O ∃ vira ∀ e a parte de dentro é negada: = vira ≠.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, proposições abertas e quantificadores",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod05-handout.pdf"
    ]
   },
   {
    "resumo": "Todo dentro de um condicional",
    "pergunta": "A negação de \"Se todos chegam cedo, então a reunião começa às 8h\" é:",
    "opcoes": [
     "Alguém não chega cedo e a reunião não começa às 8h",
     "Se alguém não chega cedo, então a reunião não começa às 8h",
     "Todos chegam cedo e a reunião não começa às 8h",
     "Ninguém chega cedo e a reunião não começa às 8h",
     "Todos chegam cedo ou a reunião não começa às 8h"
    ],
    "resposta": 2,
    "porque": "A regra que manda é a do conectivo principal, o se, então: mantém a primeira parte, com o todos intacto, e nega a segunda.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, tautologias e contradições",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
    ]
   }
  ]
 },
 {
  "id": "t21-contra",
  "nome": "Equivalências do \"se, então\": contrapositiva e forma com \"ou\"",
  "importancia": 10,
  "prioridade": "alta",
  "frase": "Duas formas para decorar: inverte e nega tudo, ou nega a primeira, põe \"ou\" e mantém a segunda.",
  "tabela": {
   "titulo": "Se chove, então o chão molha",
   "colunas": [
    "Nome",
    "Frase",
    "Equivale?"
   ],
   "linhas": [
    [
     "Contrapositiva, ~q → ~p",
     "Se o chão não molha, então não chove",
     "Sim"
    ],
    [
     "Forma com ou, ~p ∨ q",
     "Não chove ou o chão molha",
     "Sim"
    ],
    [
     "Recíproca, q → p",
     "Se o chão molha, então chove",
     "Não"
    ],
    [
     "Inversa, ~p → ~q",
     "Se não chove, então o chão não molha",
     "Não"
    ],
    [
     "Negação, p ∧ ~q",
     "Chove e o chão não molha",
     "Não, é o contrário"
    ]
   ]
  },
  "exemplo": "<p>Ache as duas equivalentes de \"Se o cabo está solto, então não há rede\".</p><p>p: o cabo está solto. A segunda parte já tem não. Contrapositiva: <b>se há rede, então o cabo não está solto</b>. Com ou: <b>o cabo não está solto ou não há rede</b>.</p>",
  "decorar": [
   "p → q ⇔ ~q → ~p: inverte e nega.",
   "p → q ⇔ ~p ∨ q: NEYMA.",
   "Recíproca q → p não equivale.",
   "Inversa ~p → ~q não equivale.",
   "Com ou é equivalência, com e é negação."
  ],
  "pegadinhas": [
   "Marcar a que só nega, sem inverter.",
   "Marcar a que só inverte, sem negar.",
   "Confundir ~p ∨ q, equivalência, com p ∧ ~q, negação.",
   "Esquecer que a ordem no ou pode vir trocada: q ∨ ~p também serve."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>As duas equivalências</figcaption><div class=\"cards\"><div class=\"cd vd\"><b>p → q ⇔ ~q → ~p</b>Contrapositiva: inverte a ordem e nega as duas. Continua com se, então</div><div class=\"cd am\"><b>p → q ⇔ ~p ∨ q</b>Forma com ou: nega a primeira, troca por ou, mantém a segunda</div></div></figure>"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>Conferindo</figcaption><div class=\"rolar\"><table class=\"regra\"><tr><th>p</th><th>q</th><th>p → q</th><th>~q → ~p</th><th>~p ∨ q</th></tr><tr><td>V</td><td>V</td><td class=\"x\">V</td><td class=\"x\">V</td><td class=\"x\">V</td></tr><tr><td>V</td><td>F</td><td class=\"x\">F</td><td class=\"x\">F</td><td class=\"x\">F</td></tr><tr><td>F</td><td>V</td><td class=\"x\">V</td><td class=\"x\">V</td><td class=\"x\">V</td></tr><tr><td>F</td><td>F</td><td class=\"x\">V</td><td class=\"x\">V</td><td class=\"x\">V</td></tr></table></div><p class=\"leg\">As três colunas são iguais.</p></figure>"
   ],
   [
    2,
    "tab"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Qual forma procurar</figcaption><div class=\"dec\"><div class=\"pg\"><b>1. As alternativas têm se, então?</b></div><div class=\"nao\"><span>não</span>procure a forma com ou: ~p ∨ q</div><div class=\"sim\">sim</div><div class=\"pg\"><b>2. Alguma inverteu a ordem?</b></div><div class=\"nao\"><span>não</span>descarte, só negar não basta</div><div class=\"sim\">sim</div><div class=\"pg\"><b>3. Ela negou as duas partes?</b></div><div class=\"nao\"><span>não</span>é a recíproca, descarte</div><div class=\"sim\">sim</div><div class=\"fim\">É a contrapositiva</div></div></figure>"
   ]
  ],
  "explicacao": "<p>\"Se chove, então o chão molha.\" Você olha pela janela e o chão está seco. Conclusão: <b>não choveu</b>. Você acabou de usar a <b>contrapositiva</b>: \"se o chão não molha, então não chove\". Ela diz exatamente a mesma coisa que a frase original.</p>\n<p>A segunda também sai da vida real. \"Se Leo bebe, então não dirige\" é o mesmo que \"Leo não bebe <b>ou</b> não dirige\": pelo menos uma das duas coisas tem que valer. O apelido é <b>NEYMA</b>: <b>NE</b>ga a primeira, o <b>Y</b> lembra o ou, <b>MA</b>ntém a segunda.</p>\n<p>Existem duas imitações, e elas são as alternativas erradas preferidas. A <b>recíproca</b> só inverte, q → p. A <b>inversa</b> só nega, ~p → ~q. Nenhuma das duas equivale à original. O chão pode estar molhado porque alguém lavou a calçada.</p>\n<p>Curiosidade útil: a recíproca e a inversa são equivalentes <b>entre si</b>, porque uma é a contrapositiva da outra.</p>",
  "nomeCurto": "Contrapositiva",
  "fontes": [
   [
    "educação",
    "Unicamp, Matemática Discreta, tautologias e contradições",
    "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
   ],
   [
    "educação",
    "UFCA, guia de raciocínio lógico (eduCAPES)",
    "https://educapes.capes.gov.br/bitstream/capes/918554/3/PRODUTO%20EDUCACIONAL%20GUIA%20DE%20RACIOC%c3%8dNIO%20L%c3%93GICO%20COM%20QUEST%c3%95ES%20RESOLVIDAS.pdf"
   ],
   [
    "concurso",
    "Gran Concursos, equivalência lógica",
    "https://blog.grancursosonline.com.br/equivalencia-logica/"
   ],
   [
    "educação",
    "Unicamp, Matemática Discreta, lógica proposicional",
    "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod03-handout.pdf"
   ]
  ],
  "conferido": "28/12/2026",
  "videos": [
   {
    "id": "GcfbBQYaals",
    "titulo": "Equivalências lógicas para concursos",
    "canal": "Felippe Loureiro",
    "tempo": "30 min",
    "ano": 2022,
    "topicos": [
     "t21-equiv",
     "t21-contra"
    ],
    "mostra": "As equivalências do \"se, então\", com questões."
   }
  ],
  "jaCaiu": [],
  "criados": [
   {
    "resumo": "Contrapositiva",
    "pergunta": "É logicamente equivalente a \"Se o firewall está ativo, então a porta 23 está bloqueada\":",
    "opcoes": [
     "Se o firewall não está ativo, então a porta 23 não está bloqueada",
     "Se a porta 23 não está bloqueada, então o firewall não está ativo",
     "Se a porta 23 está bloqueada, então o firewall está ativo",
     "O firewall está ativo e a porta 23 não está bloqueada",
     "O firewall está ativo ou a porta 23 está bloqueada"
    ],
    "resposta": 1,
    "porque": "A contrapositiva inverte a ordem e nega as duas. As erradas são a inversa, a recíproca, a negação e uma troca sem negar.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, tautologias e contradições",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
    ]
   },
   {
    "resumo": "Forma com ou",
    "pergunta": "É logicamente equivalente a \"Se Marcos é servidor, então ele tem matrícula\":",
    "opcoes": [
     "Marcos é servidor ou tem matrícula",
     "Marcos não é servidor e tem matrícula",
     "Marcos é servidor e não tem matrícula",
     "Marcos não é servidor ou tem matrícula",
     "Marcos não é servidor ou não tem matrícula"
    ],
    "resposta": 3,
    "porque": "Nega a primeira, troca por ou, mantém a segunda: ~p ∨ q.",
    "fonte": [
     "educação",
     "UFCA, guia de raciocínio lógico (eduCAPES)",
     "https://educapes.capes.gov.br/bitstream/capes/918554/3/PRODUTO%20EDUCACIONAL%20GUIA%20DE%20RACIOC%c3%8dNIO%20L%c3%93GICO%20COM%20QUEST%c3%95ES%20RESOLVIDAS.pdf"
    ]
   },
   {
    "resumo": "Contrapositiva com não na frase",
    "pergunta": "A contrapositiva de \"Se não há internet, então o sistema não abre\" é:",
    "opcoes": [
     "Se o sistema abre, então há internet",
     "Se há internet, então o sistema abre",
     "Se o sistema não abre, então não há internet",
     "Se o sistema abre, então não há internet",
     "Se há internet, então o sistema não abre"
    ],
    "resposta": 0,
    "porque": "Inverte e nega as duas. Como as duas já têm não, elas perdem o não.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, tautologias e contradições",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
    ]
   },
   {
    "resumo": "Recíproca",
    "pergunta": "Sobre a proposição p → q e a sua recíproca, q → p, é correto afirmar que elas:",
    "opcoes": [
     "são equivalentes em qualquer caso",
     "são a negação uma da outra",
     "não são equivalentes, pois diferem quando p e q têm valores diferentes",
     "são equivalentes, porque uma é a contrapositiva da outra",
     "diferem apenas quando p e q são falsas"
    ],
    "resposta": 2,
    "porque": "Com p V e q F, p → q é F e q → p é V. Com p F e q V, troca. Quando os valores são iguais, as duas são V.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, lógica proposicional",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod03-handout.pdf"
    ]
   },
   {
    "resumo": "Ou com a ordem trocada",
    "pergunta": "A proposição \"A cópia terminou ou o disco não está cheio\" é logicamente equivalente a:",
    "opcoes": [
     "Se a cópia terminou, então o disco está cheio",
     "Se o disco não está cheio, então a cópia terminou",
     "Se a cópia terminou, então o disco não está cheio",
     "Se o disco está cheio, então a cópia não terminou",
     "Se o disco está cheio, então a cópia terminou"
    ],
    "resposta": 4,
    "porque": "Chame de p \"o disco está cheio\" e de q \"a cópia terminou\". A frase é q ∨ ~p, a forma com ou de p → q com a ordem trocada.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, tautologias e contradições",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
    ]
   }
  ]
 },
 {
  "id": "t21-outras",
  "nome": "Outras equivalências: do \"ou\", do \"não (p e q)\" e do bicondicional",
  "importancia": 7,
  "prioridade": "média",
  "frase": "O caminho também volta: um \"ou\" pode virar \"se, então\", e o bicondicional pode virar dois condicionais.",
  "tabela": {
   "titulo": "Lista para revisar na véspera",
   "colunas": [
    "Proposição",
    "Equivale a"
   ],
   "linhas": [
    [
     "p → q",
     "~q → ~p"
    ],
    [
     "p → q",
     "~p ∨ q"
    ],
    [
     "p ∨ q",
     "~p → q"
    ],
    [
     "~(p ∧ q)",
     "p → ~q"
    ],
    [
     "p ↔ q",
     "(p → q) ∧ (q → p)"
    ],
    [
     "p ↔ q",
     "~p ↔ ~q"
    ],
    [
     "p ⊻ q",
     "~(p ↔ q)"
    ]
   ]
  },
  "exemplo": "<p>\"O arquivo está no servidor ou no pendrive\" equivale a qual condicional?</p><p>Nega a primeira e mantém a segunda: <b>se o arquivo não está no servidor, então está no pendrive</b>. A contrapositiva também serve: se não está no pendrive, então está no servidor.</p>",
  "decorar": [
   "p ∨ q ⇔ ~p → q.",
   "~(p ∧ q) ⇔ p → ~q.",
   "p ↔ q ⇔ (p → q) ∧ (q → p).",
   "p ↔ q ⇔ ~p ↔ ~q.",
   "Travou? Traduza tudo para e, ou e não."
  ],
  "pegadinhas": [
   "Passar ou para se, então sem negar a primeira parte.",
   "Negar as duas partes ao sair do ou: ~p → ~q está errado.",
   "Achar que p ↔ q equivale só a p → q. Falta a volta.",
   "Usar no condicional a regra de negar os dois lados, que é do bicondicional."
  ],
  "figuras": [
   [
    1,
    "<figure class=\"fig\"><figcaption>Indo e voltando</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>p ∨ q</b><span>pelo menos uma</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>~p → q</b><span>faltou a primeira, vale a segunda</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>~q → p</b><span>faltou a segunda, vale a primeira</span></div></div></div><p class=\"leg\">As três são equivalentes. Como o ou aceita trocar a ordem, dá para começar por qualquer lado.</p></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Três formas de p ↔ q</figcaption><div class=\"cards\"><div class=\"cd \"><b>(p → q) ∧ (q → p)</b>Ida e volta</div><div class=\"cd am\"><b>(p ∧ q) ∨ (~p ∧ ~q)</b>As duas, ou nenhuma</div><div class=\"cd vd\"><b>~p ↔ ~q</b>Nega os dois lados, sem inverter nada</div></div></figure>"
   ],
   [
    4,
    "tab"
   ]
  ],
  "explicacao": "<p>No tópico anterior, o \"se, então\" virou \"ou\". Aqui é o <b>caminho de volta</b>. \"Ou\" vira \"se, então\" assim: <b>nega a primeira</b> e mantém a segunda. \"Estudo ou trabalho\" equivale a \"se <b>não</b> estudo, então trabalho\".</p>\n<p>Faz sentido: a frase garante pelo menos uma das duas. Se uma falhou, a outra tem que estar valendo. É o carro com estepe: se o pneu não serve, então o estepe serve.</p>\n<p>O \"<b>não é verdade que p e q</b>\" também vira condicional. Se as duas não podem acontecer juntas, então <b>acontecendo uma, a outra não acontece</b>: ~(p ∧ q) equivale a p → ~q, e também a q → ~p.</p>\n<p>O <b>bicondicional</b> tem três formas equivalentes. A primeira é a definição dele, a ida e a volta. A segunda lista os casos em que ele é V. A terceira nega os dois lados.</p>\n<p>Compare com o condicional: em p → q, negar os dois lados <b>sem</b> inverter dá errado. No bicondicional dá certo, porque ele já vale nos dois sentidos.</p>\n<p>Quando nada da lista encaixar, <b>traduza para e, ou e não</b>. Troque cada → por ~p ∨ q, aplique De Morgan e compare. Essas três operações bastam para escrever qualquer proposição composta.</p>",
  "nomeCurto": "Outras equivalências",
  "fontes": [
   [
    "concurso",
    "Estratégia Concursos, equivalências lógicas",
    "https://www.estrategiaconcursos.com.br/blog/equivalencias-logicas/"
   ],
   [
    "concurso",
    "Estratégia Concursos, resumo de estruturas lógicas",
    "https://gratis.estrategiaconcursos.com.br/wp-content/uploads/2021/03/Resumo-Estruturas-Logicas-e-Equivalencias.pdf"
   ],
   [
    "educação",
    "UFCA, guia de raciocínio lógico (eduCAPES)",
    "https://educapes.capes.gov.br/bitstream/capes/918554/3/PRODUTO%20EDUCACIONAL%20GUIA%20DE%20RACIOC%c3%8dNIO%20L%c3%93GICO%20COM%20QUEST%c3%95ES%20RESOLVIDAS.pdf"
   ],
   [
    "educação",
    "Unicamp, Matemática Discreta, tautologias e contradições",
    "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
   ]
  ],
  "conferido": "28/12/2026",
  "videos": [
   {
    "id": "hy9IpY2c6l0",
    "titulo": "Negações e equivalências",
    "canal": "Wagner Aguiar",
    "tempo": "29 min",
    "ano": 2020,
    "topicos": [
     "t21-equiv",
     "t21-outras"
    ],
    "mostra": "As negações e as equivalências em uma aula só, com o bicondicional."
   }
  ],
  "jaCaiu": [],
  "criados": [
   {
    "resumo": "De ou para se, então",
    "pergunta": "É logicamente equivalente a \"Ana faz o curso presencial ou o curso a distância\", com ou inclusivo:",
    "opcoes": [
     "Se Ana faz o curso presencial, então não faz o curso a distância",
     "Se Ana faz o curso presencial, então faz o curso a distância",
     "Se Ana não faz o curso presencial, então faz o curso a distância",
     "Se Ana não faz o curso presencial, então não faz o curso a distância",
     "Se Ana faz o curso a distância, então não faz o curso presencial"
    ],
    "resposta": 2,
    "porque": "Nega a primeira e mantém a segunda: ~p → q. As que proíbem fazer os dois só valeriam para o ou exclusivo.",
    "fonte": [
     "concurso",
     "Estratégia Concursos, resumo de estruturas lógicas",
     "https://gratis.estrategiaconcursos.com.br/wp-content/uploads/2021/03/Resumo-Estruturas-Logicas-e-Equivalencias.pdf"
    ]
   },
   {
    "resumo": "Não é verdade que p e q",
    "pergunta": "\"Não é verdade que o setor tem verba e está sem equipe\" equivale a:",
    "opcoes": [
     "Se o setor não tem verba, então está sem equipe",
     "O setor não tem verba e não está sem equipe",
     "Se o setor está sem equipe, então tem verba",
     "O setor tem verba ou está sem equipe",
     "Se o setor tem verba, então não está sem equipe"
    ],
    "resposta": 4,
    "porque": "~(p ∧ q) equivale a p → ~q: acontecendo uma, a outra não acontece.",
    "fonte": [
     "concurso",
     "Estratégia Concursos, equivalências lógicas",
     "https://www.estrategiaconcursos.com.br/blog/equivalencias-logicas/"
    ]
   },
   {
    "resumo": "Bicondicional em dois condicionais",
    "pergunta": "A proposição \"O chamado é encerrado se, e somente se, o usuário confirma\" equivale a:",
    "opcoes": [
     "Se o usuário confirma, então o chamado é encerrado",
     "Se o chamado é encerrado, então o usuário confirma, e se o usuário confirma, então o chamado é encerrado",
     "Se o chamado é encerrado, então o usuário confirma",
     "O chamado é encerrado e o usuário confirma",
     "Ou o chamado é encerrado, ou o usuário confirma"
    ],
    "resposta": 1,
    "porque": "O bicondicional é a ida e a volta juntas. Um condicional sozinho garante só um sentido.",
    "fonte": [
     "concurso",
     "Estratégia Concursos, equivalências lógicas",
     "https://www.estrategiaconcursos.com.br/blog/equivalencias-logicas/"
    ]
   },
   {
    "resumo": "Negar os dois lados",
    "pergunta": "A proposição p ↔ q é logicamente equivalente a:",
    "opcoes": [
     "~p ↔ q",
     "p ⊻ q",
     "~p → ~q",
     "~p ↔ ~q",
     "p ∧ q"
    ],
    "resposta": 3,
    "porque": "Se p e q têm valores iguais, as negações também têm. Negar um lado só daria a negação da frase.",
    "fonte": [
     "concurso",
     "Estratégia Concursos, resumo de estruturas lógicas",
     "https://gratis.estrategiaconcursos.com.br/wp-content/uploads/2021/03/Resumo-Estruturas-Logicas-e-Equivalencias.pdf"
    ]
   },
   {
    "resumo": "Traduzir para e, ou e não",
    "pergunta": "A proposição p → (q → r) é logicamente equivalente a:",
    "opcoes": [
     "~p ∨ ~q ∨ r",
     "~p ∨ q ∨ r",
     "p ∧ q ∧ ~r",
     "~p ∧ ~q ∧ r",
     "p ∨ ~q ∨ r"
    ],
    "resposta": 0,
    "porque": "Troque cada seta: q → r vira ~q ∨ r, e p → (...) vira ~p ∨ (...). A opção p ∧ q ∧ ~r é a negação.",
    "fonte": [
     "concurso",
     "Estratégia Concursos, equivalências lógicas",
     "https://www.estrategiaconcursos.com.br/blog/equivalencias-logicas/"
    ]
   }
  ]
 },
 {
  "id": "t21-impl",
  "nome": "Implicação lógica",
  "importancia": 7,
  "prioridade": "média",
  "frase": "P implica logicamente Q quando, em toda linha em que P é V, Q também é V.",
  "tabela": {
   "titulo": "Implicações com nome",
   "colunas": [
    "Nome",
    "Sabendo que",
    "Conclui-se"
   ],
   "linhas": [
    [
     "Simplificação",
     "p ∧ q",
     "p"
    ],
    [
     "Adição",
     "p",
     "p ∨ q"
    ],
    [
     "Modus ponens",
     "p → q e p",
     "q"
    ],
    [
     "Modus tollens",
     "p → q e ~q",
     "~p"
    ],
    [
     "Silogismo disjuntivo",
     "p ∨ q e ~p",
     "q"
    ],
    [
     "Silogismo hipotético",
     "p → q e q → r",
     "p → r"
    ]
   ]
  },
  "exemplo": "<p>p → q implica logicamente q?</p><p>Suponha p → q = V e tente deixar q = F. Dá certo com p = F, porque F → F é V. Existe uma linha com a primeira V e a segunda F, então <b>não implica</b>. Saber a promessa não garante o almoço.</p>",
  "decorar": [
   "P ⇒ Q quando P → Q é tautologia.",
   "→ é conectivo, ⇒ é conclusão.",
   "Implicação nos dois sentidos é equivalência.",
   "p ∧ q ⇒ p, e p ⇒ p ∨ q.",
   "Uma linha com V na primeira e F na segunda derruba."
  ],
  "pegadinhas": [
   "Tratar → e ⇒ como iguais.",
   "Inverter: p ∨ q não implica p.",
   "Achar que toda implicação é equivalência.",
   "Concluir p a partir de p → q e q. Essa volta não vale."
  ],
  "figuras": [
   [
    1,
    "<figure class=\"fig\"><figcaption>p ∧ q implica p ∨ q</figcaption><div class=\"rolar\"><table class=\"regra\"><tr><th>p</th><th>q</th><th>p ∧ q</th><th>p ∨ q</th><th>(p ∧ q) → (p ∨ q)</th></tr><tr><td>V</td><td>V</td><td>V</td><td>V</td><td class=\"x\">V</td></tr><tr><td>V</td><td>F</td><td>F</td><td>V</td><td class=\"x\">V</td></tr><tr><td>F</td><td>V</td><td>F</td><td>V</td><td class=\"x\">V</td></tr><tr><td>F</td><td>F</td><td>F</td><td>F</td><td class=\"x\">V</td></tr></table></div><p class=\"leg\">Última coluna toda V, então p ∧ q ⇒ p ∨ q.</p></figure>"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Os quatro sinais</figcaption><table class=\"regra\"><tr><th>Sinal</th><th>O que é</th><th>Quando usar</th></tr><tr><td>→</td><td>conectivo</td><td>se p, então q, pode ser V ou F</td></tr><tr><td>↔</td><td>conectivo</td><td>p se, e somente se, q, pode ser V ou F</td></tr><tr><td>⇒</td><td>conclusão</td><td>P → Q é tautologia</td></tr><tr><td>⇔</td><td>conclusão</td><td>P ↔ Q é tautologia</td></tr></table></figure>"
   ],
   [
    3,
    "tab"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Como testar uma implicação</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>Supor P = V</b><span>a primeira verdadeira</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>Ver o que isso obriga</b><span>preencha p, q, r</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>Q pode ser F?</b><span>pode, não implica. Não pode, implica</span></div></div></div></figure>"
   ]
  ],
  "explicacao": "<p>O edital pede \"equivalências e <b>implicações</b> lógicas\". Implicação lógica é uma <b>garantia</b>: se P é verdadeira, Q é verdadeira <b>com certeza</b>, por causa da forma das frases. Quem sabe que \"Ana é técnica <b>e</b> mora em Dourados\" já sabe, sem perguntar mais nada, que \"Ana é técnica\".</p>\n<p>O sinal é <b>⇒</b>, com traço duplo. Ele não é o mesmo que <b>→</b>. A seta simples é um conectivo, monta uma frase que pode ser V ou F. A dupla é uma conclusão: P ⇒ Q quando P → Q é uma <b>tautologia</b>, ou seja, quando nunca aparece V na primeira e F na segunda.</p>\n<p>A implicação tem <b>mão única</b>. p ∧ q ⇒ p, mas p não implica p ∧ q: saber que Ana é técnica não diz onde ela mora. Quando vale <b>nos dois sentidos</b>, vira equivalência.</p>\n<p>Algumas implicações têm nome próprio. Elas são as regras que o tema 22 usa para montar argumentos, então vale conhecer agora.</p>",
  "nomeCurto": "Implicação",
  "fontes": [
   [
    "educação",
    "Unicamp, Matemática Discreta, tautologias e contradições",
    "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
   ],
   [
    "educação",
    "UFCA, guia de raciocínio lógico (eduCAPES)",
    "https://educapes.capes.gov.br/bitstream/capes/918554/3/PRODUTO%20EDUCACIONAL%20GUIA%20DE%20RACIOC%c3%8dNIO%20L%c3%93GICO%20COM%20QUEST%c3%95ES%20RESOLVIDAS.pdf"
   ]
  ],
  "conferido": "28/12/2026",
  "videos": [
   {
    "id": "9h59T8-zW2o",
    "titulo": "Implicações lógicas",
    "canal": "Tiago Gomes",
    "tempo": "13 min",
    "ano": 2021,
    "topicos": [
     "t21-impl"
    ],
    "mostra": "O que é implicação e como conferir na tabela."
   }
  ],
  "jaCaiu": [],
  "criados": [
   {
    "resumo": "Definição de implicação",
    "pergunta": "Dizer que a proposição P implica logicamente a proposição Q significa que:",
    "opcoes": [
     "sempre que Q é verdadeira, P também é verdadeira",
     "P e Q têm o mesmo valor em todas as linhas",
     "P e Q são tautologias",
     "sempre que P é verdadeira, Q também é verdadeira",
     "P é verdadeira e Q é falsa em pelo menos uma linha"
    ],
    "resposta": 3,
    "porque": "A implicação garante a ida, de P para Q. Valores iguais em todas as linhas é mais do que isso: é equivalência.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, tautologias e contradições",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
    ]
   },
   {
    "resumo": "Implicação e tautologia",
    "pergunta": "A relação P ⇒ Q, com traço duplo, é verificada quando:",
    "opcoes": [
     "P → Q é uma tautologia",
     "P → Q é uma contingência",
     "Q → P é uma tautologia",
     "P ∧ Q é uma contradição",
     "P ↔ Q é uma contradição"
    ],
    "resposta": 0,
    "porque": "Se P → Q é sempre V, nunca aparece P verdadeira com Q falsa. É essa a garantia que o ⇒ anuncia.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, tautologias e contradições",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
    ]
   },
   {
    "resumo": "Qual implica",
    "pergunta": "Assinale a implicação lógica correta:",
    "opcoes": [
     "p ∨ q ⇒ p",
     "p ⇒ p ∧ q",
     "p ∧ q ⇒ p",
     "p → q ⇒ q",
     "p → q ⇒ p"
    ],
    "resposta": 2,
    "porque": "Se p ∧ q é V, p é V com certeza. Nas outras existe uma linha com a primeira V e a segunda F.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, tautologias e contradições",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
    ]
   },
   {
    "resumo": "Conclusão garantida",
    "pergunta": "São verdadeiras as proposições \"Se o cabo rompe, então a rede cai\" e \"A rede não caiu\". Elas implicam logicamente que:",
    "opcoes": [
     "o cabo rompeu",
     "o cabo pode ter rompido",
     "a rede vai cair",
     "a rede só cai se o cabo romper",
     "o cabo não rompeu"
    ],
    "resposta": 4,
    "porque": "É o modus tollens: p → q e ~q garantem ~p. Se o cabo tivesse rompido, a rede teria caído.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, tautologias e contradições",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
    ]
   },
   {
    "resumo": "Implicação nos dois sentidos",
    "pergunta": "Se P ⇒ Q e Q ⇒ P, então é correto concluir que P e Q são:",
    "opcoes": [
     "uma a negação da outra",
     "logicamente equivalentes",
     "contradições",
     "tautologias",
     "contingências, obrigatoriamente"
    ],
    "resposta": 1,
    "porque": "Com a garantia nos dois sentidos, uma é V exatamente quando a outra é V. Isso é equivalência. O tipo de cada uma não fica definido.",
    "fonte": [
     "educação",
     "Unicamp, Matemática Discreta, tautologias e contradições",
     "https://ic.unicamp.br/~ra063658/disciplinas/mat017_2022s1/mod04-handout.pdf"
    ]
   }
  ]
 }
];
