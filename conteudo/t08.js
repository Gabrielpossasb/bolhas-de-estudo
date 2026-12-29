// 08. Algoritmos, Estruturas de Dados e Linguagem C
window.TOPICOS.t08 = [
 {
  "id": "t08-logica",
  "nome": "Lógica, algoritmos, pseudocódigo e fluxogramas",
  "importancia": 7,
  "prioridade": "alta",
  "frase": "Algoritmo é uma sequência finita e clara de passos que resolve um problema. Pseudocódigo e fluxograma são formas de escrevê-lo.",
  "tabela": {
   "titulo": "Símbolos do fluxograma",
   "colunas": [
    "Símbolo",
    "Significa"
   ],
   "linhas": [
    [
     "Oval ou cantos redondos",
     "início e fim"
    ],
    [
     "Retângulo",
     "processamento, conta ou atribuição"
    ],
    [
     "Losango",
     "decisão, com saídas sim e não"
    ],
    [
     "Paralelogramo",
     "entrada ou saída de dados"
    ],
    [
     "Círculo pequeno",
     "conector entre partes"
    ],
    [
     "Seta",
     "sentido do fluxo"
    ]
   ]
  },
  "exemplo": "<p>Trocar o valor de duas variáveis: com a = 5 e b = 8, fazer <code>a = b</code> e <code>b = a</code> deixa as duas com 8, porque o 5 se perdeu. É preciso uma terceira: <code>aux = a</code>, <code>a = b</code>, <code>b = aux</code>. É como trocar o conteúdo de dois copos usando um vazio.</p>",
  "decorar": [
   "Algoritmo: finito, bem definido, com saída.",
   "Três estruturas: sequência, seleção, repetição.",
   "Losango é decisão, retângulo é processamento, paralelogramo é entrada e saída.",
   "Teste de mesa: uma coluna por variável.",
   "Troca de valores exige variável auxiliar."
  ],
  "pegadinhas": [
   "Dizer que algoritmo depende da linguagem de programação. Não depende.",
   "Trocar os símbolos: decisão é losango, não retângulo.",
   "Errar uma volta no laço. Confira se o último valor entra ou não.",
   "Pseudocódigo não é executado pelo computador sem um interpretador próprio, como o VisuAlg."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Todo programa tem essa forma</figcaption><div class=\"fluxo\"><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"2\" y=\"7\" width=\"20\" height=\"11\" rx=\"1.500\"/><path d=\"M5.500 10.500h.01M9 10.500h.01M12.500 10.500h.01M16 10.500h.01M18.500 10.500h.01M7.500 14.500h9\"/></svg><div><b>Entrada</b><span>leia</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"6\" y=\"6\" width=\"12\" height=\"12\" rx=\"1.5\"/><rect x=\"9.500\" y=\"9.500\" width=\"5\" height=\"5\"/><path d=\"M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3\"/></svg><div><b>Processamento</b><span>calcule, decida, repita</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><div><b>Saída</b><span>escreva</span></div></div></div></figure>"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>Em pseudocódigo</figcaption><pre class=\"cod\">algoritmo \"media\"\nvar nota: real\ninicio\n   leia(nota)\n   se nota &gt;= 6 entao\n      escreva(\"Aprovado\")\n   senao\n      escreva(\"Reprovado\")\n   fimse\nfimalgoritmo</pre></figure>"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>Em fluxograma</figcaption><svg viewBox=\"0 0 440 330\" role=\"img\" aria-label=\"Fluxograma: lê a nota, se for maior ou igual a 6 mostra aprovado, senão mostra reprovado\" style=\"width:100%;max-width:480px;display:block;margin:auto\"><g stroke=\"#a99bd3\" stroke-width=\"2\" fill=\"none\"><path d=\"M220 40V64M220 100V122M160 160H95V212M280 160H345V212M95 248V290H165M345 248V290H275\"/></g><rect x=\"165\" y=\"8\" width=\"110\" height=\"32\" rx=\"16\" fill=\"#3b3357\"/><text x=\"220\" y=\"29\" fill=\"#fff\" font-size=\"14\" text-anchor=\"middle\">início</text><path d=\"M169 64H285L271 100H155z\" fill=\"#54303a\"/><text x=\"220\" y=\"87\" fill=\"#fff\" font-size=\"14\" text-anchor=\"middle\">leia nota</text><path d=\"M220 122L285 160L220 198L155 160z\" fill=\"#5a4526\"/><text x=\"220\" y=\"165\" fill=\"#fff\" font-size=\"14\" text-anchor=\"middle\">nota ≥ 6?</text><path d=\"M29 212H175L161 248H15z\" fill=\"#54303a\"/><text x=\"95\" y=\"235\" fill=\"#fff\" font-size=\"14\" text-anchor=\"middle\">escreva Aprovado</text><path d=\"M279 212H425L411 248H265z\" fill=\"#54303a\"/><text x=\"345\" y=\"235\" fill=\"#fff\" font-size=\"14\" text-anchor=\"middle\">escreva Reprovado</text><rect x=\"165\" y=\"274\" width=\"110\" height=\"32\" rx=\"16\" fill=\"#3b3357\"/><text x=\"220\" y=\"295\" fill=\"#fff\" font-size=\"14\" text-anchor=\"middle\">fim</text><g fill=\"#cfc8e2\" font-size=\"13\"><text x=\"118\" y=\"152\">sim</text><text x=\"300\" y=\"152\">não</text></g></svg></figure>"
   ],
   [
    1,
    "tab"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Teste de mesa: soma de 1 a 3</figcaption><table class=\"regra\"><tr><th>Passo</th><th>i</th><th>soma</th></tr><tr><td>início</td><td>1</td><td>0</td></tr><tr><td>volta 1</td><td>2</td><td class=\"x\">1</td></tr><tr><td>volta 2</td><td>3</td><td class=\"x\">3</td></tr><tr><td>volta 3</td><td>4</td><td class=\"x\">6</td></tr><tr><td>fim, i passou de 3</td><td>4</td><td class=\"x\">6</td></tr></table></figure>"
   ]
  ],
  "explicacao": "<p>Uma receita de bolo é um <b>algoritmo</b>: tem ingredientes (entrada), passos em ordem (processamento) e o bolo (saída). Para valer como algoritmo, precisa ser <b>finito</b> (termina), <b>bem definido</b> (sem dúvida em cada passo) e produzir pelo menos uma saída.</p>\n\n<p>O <b>pseudocódigo</b>, também chamado português estruturado ou Portugol, usa palavras comuns com regras de programação. O <b>fluxograma</b> faz o mesmo com desenhos. Os dois não dependem de linguagem. Veja o mesmo algoritmo nas duas formas.</p>\n\n<p>A <b>programação estruturada</b> prova que qualquer algoritmo pode ser escrito com só <b>três estruturas</b>: <b>sequência</b> (um passo depois do outro), <b>seleção</b> (se, senão) e <b>repetição</b> (enquanto, para). Não precisa de saltos do tipo goto.</p>\n\n<p>Para conferir um algoritmo no papel, faça o <b>teste de mesa</b>: uma coluna por variável, uma linha por passo, anotando cada mudança. Na prova é a técnica mais segura para questões de código.</p>\n<p><b>Compilador</b> traduz o programa inteiro antes (C). <b>Interpretador</b> traduz e executa linha a linha (Bash, Python). Erros: de <b>sintaxe</b> (escrita errada, não compila), de <b>lógica</b> (roda e dá resultado errado) e de <b>execução</b> (falha rodando, como divisão por zero).</p>\n<p><b>Refinamento sucessivo</b> (top-down) divide o problema grande em pequenos. <b>Diagrama de Chapin</b> (Nassi-Shneiderman) é outra forma gráfica, sem setas.</p>\n<p><b>Depurar</b> (debug) é executar passo a passo com pontos de parada.</p>",
  "nomeCurto": "Lógica e fluxogramas",
  "fontes": [
   [
    "educação",
    "USP, projeto de algoritmos em C (Feofiloff)",
    "https://www.ime.usp.br/~pf/algoritmos/"
   ],
   [
    "educação",
    "Wikipédia, fluxograma",
    "https://pt.wikipedia.org/wiki/Fluxograma"
   ],
   [
    "oficial",
    "GCC, etapas da compilação",
    "https://gcc.gnu.org/onlinedocs/gcc/Overall-Options.html"
   ],
   [
    "oficial",
    "Python, glossário (interpretado e bytecode)",
    "https://docs.python.org/pt-br/3/glossary.html"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "Bash",
    "terminal e linguagem de scripts mais comum no Linux",
    "t09-bash"
   ]
  ],
  "videos": [
   {
    "id": "cNbAaNv3lH8",
    "titulo": "Algoritmo, fluxograma e diagrama de Chapin",
    "canal": "Bóson Treinamentos",
    "tempo": "12 min",
    "ano": 2021,
    "topicos": [
     "t08-logica"
    ],
    "mostra": "O que é algoritmo e como desenhar um."
   }
  ],
  "jaCaiu": [],
  "criados": [
   {
    "resumo": "Tipos de erro",
    "pergunta": "Um programa que calcula a média de duas notas compila e roda sem mensagens, mas mostra 11 para as notas 8 e 6, porque foi escrito a + b / 2. Trata-se de um erro de:",
    "opcoes": [
     "sintaxe",
     "lógica",
     "ligação",
     "digitação do usuário",
     "execução"
    ],
    "resposta": 1,
    "porque": "8 + 6/2 = 11. O programa é válido, mas a conta está errada: faltaram os parênteses.",
    "fonte": [
     "educação",
     "USP, projeto de algoritmos em C (Feofiloff)",
     "https://www.ime.usp.br/~pf/algoritmos/"
    ]
   },
   {
    "resumo": "Compilador e interpretador",
    "pergunta": "Sobre a tradução de programas, assinale a alternativa correta.",
    "opcoes": [
     "O Bash é uma linguagem compilada",
     "O interpretador gera sempre um executável antes de rodar",
     "O compilador traduz o programa inteiro antes da execução",
     "O interpretador dispensa qualquer programa instalado na máquina",
     "O compilador traduz e executa uma linha por vez"
    ],
    "resposta": 2,
    "porque": "C é compilada. O Bash é interpretado: lê e executa linha a linha.",
    "fonte": [
     "oficial",
     "Python, glossário (interpretado e bytecode)",
     "https://docs.python.org/pt-br/3/glossary.html"
    ]
   },
   {
    "resumo": "Símbolo da decisão",
    "pergunta": "Em um fluxograma, o losango representa:",
    "opcoes": [
     "o início ou o fim do algoritmo",
     "uma entrada de dados",
     "uma decisão, com caminhos diferentes para cada resposta",
     "um comentário",
     "um processamento comum"
    ],
    "resposta": 2,
    "porque": "Do losango saem os caminhos sim e não. Início e fim usam a forma arredondada e o processamento usa o retângulo.",
    "fonte": [
     "educação",
     "Wikipédia, fluxograma",
     "https://pt.wikipedia.org/wiki/Fluxograma"
    ]
   },
   {
    "resumo": "Teste de mesa",
    "pergunta": "Um algoritmo faz: x recebe 3; y recebe x + 2; x recebe y * 2; y recebe x - y. Ao final, x e y valem:",
    "opcoes": [
     "10 e 5",
     "6 e 1",
     "10 e 10",
     "3 e 5",
     "5 e 10"
    ],
    "resposta": 0,
    "porque": "x = 3, y = 5, x = 10 e y = 10 - 5 = 5. No teste de mesa, cada linha usa o valor mais recente da variável.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Código intermediário",
    "pergunta": "Ao rodar um programa em Python no interpretador padrão (CPython), o código-fonte é:",
    "opcoes": [
     "convertido em executável .exe obrigatoriamente",
     "enviado a um servidor para compilação",
     "executado direto pelo processador, sem tradução",
     "compilado para bytecode, que o interpretador executa",
     "traduzido para a linguagem C pelo usuário"
    ],
    "resposta": 3,
    "porque": "O bytecode é uma forma intermediária. Por isso Python é chamada de interpretada, mesmo tendo essa etapa de compilação.",
    "fonte": [
     "oficial",
     "Python, glossário (interpretado e bytecode)",
     "https://docs.python.org/pt-br/3/glossary.html"
    ]
   }
  ]
 },
 {
  "id": "t08-tipos",
  "nome": "Tipos, variáveis, constantes, operadores e expressões",
  "importancia": 7,
  "prioridade": "alta",
  "frase": "O tipo diz o que cabe na variável e o que se pode fazer com ela. A precedência diz qual operador age primeiro.",
  "tabela": {
   "titulo": "Tipos básicos",
   "colunas": [
    "Conceito",
    "Em C",
    "Tamanho comum",
    "Exemplo"
   ],
   "linhas": [
    [
     "Inteiro",
     "int",
     "4 bytes",
     "-15"
    ],
    [
     "Real",
     "float",
     "4 bytes",
     "3.14"
    ],
    [
     "Real com mais precisão",
     "double",
     "8 bytes",
     "3.14159265358979"
    ],
    [
     "Caractere",
     "char",
     "1 byte",
     "'A'"
    ],
    [
     "Lógico",
     "bool (stdbool.h) ou int",
     "1 byte",
     "true, ou 0 e 1"
    ],
    [
     "Texto",
     "char nome[30]",
     "1 byte por letra, mais o \\0",
     "\"UFMS\""
    ]
   ]
  },
  "exemplo": "<p>Quanto vale <code>2 + 3 * 4 % 5</code>? Primeiro * e %, da esquerda para a direita: 3 * 4 = 12 e 12 % 5 = 2. Depois a soma: 2 + 2 = <b>4</b>. E <code>(2 + 3) * 4 % 5</code>? 5 * 4 = 20, 20 % 5 = <b>0</b>.</p>",
  "decorar": [
   "% é o resto da divisão inteira.",
   "Inteiro dividido por inteiro dá inteiro.",
   "* / % têm a mesma precedência, da esquerda para a direita.",
   "&& vem antes de ||.",
   "Número par: n % 2 == 0."
  ],
  "pegadinhas": [
   "Usar = no lugar de == dentro do if. Em C compila e muda o valor.",
   "Esperar 3.5 de 7 / 2.",
   "'A' é um caractere, \"A\" é um texto de 2 bytes por causa do \\0.",
   "Em C, qualquer número diferente de 0 é verdadeiro."
  ],
  "figuras": [
   [
    0,
    "tab"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Dois símbolos que derrubam gente</figcaption><div class=\"cards\"><div class=\"cd am\"><b>= é atribuição</b><code>x = 5</code><br>x passa a valer 5</div><div class=\"cd vd\"><b>== é comparação</b><code>x == 5</code><br>x é igual a 5? sim ou não</div></div></figure>"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>Quem age primeiro</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>( )</b><span>parênteses</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx \"><div><b>! ++ --</b><span>um operando</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>* / %</b></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>+ -</b></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>< > == !=</b><span>comparações</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>&& depois ||</b><span>lógicos</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx rx\"><div><b>=</b><span>atribuição</span></div></div></div></figure>"
   ]
  ],
  "explicacao": "<p>Uma <b>variável</b> é uma caixa com nome, tipo e valor. O valor pode mudar. A <b>constante</b> é uma caixa lacrada: em C, <code>const float PI = 3.14;</code> ou <code>#define PI 3.14</code>. O <b>tipo</b> define o tamanho da caixa e as operações permitidas.</p>\n<p><b>Tipagem forte</b> não mistura tipos sem conversão. <b>Estática</b> define o tipo na compilação, <b>dinâmica</b> na execução. Autores divergem sobre C, e a FAPEC a tratou como fortemente tipada. <b>Nome de variável</b>: começa com letra ou sublinhado, nunca com número. Não aceita espaço, ponto, hífen nem palavra reservada. <code>var123</code> vale, <code>123var</code> não.</p>\n\n<p>Os operadores se dividem em quatro grupos. <b>Aritméticos</b>: + - * / e <b>%</b>, que dá o <b>resto</b>. <b>Relacionais</b>: == != &gt; &lt; &gt;= &lt;=, que comparam e respondem verdadeiro ou falso. <b>Lógicos</b>: E, OU e NÃO. <b>Atribuição</b>: = guarda o valor.</p>\n\n<p>Cuidado com a <b>divisão</b>: em C, inteiro dividido por inteiro dá <b>inteiro</b>. <code>7 / 2</code> é 3 e <code>7 % 2</code> é 1. Para ter 3,5, um dos lados precisa ser real: <code>7.0 / 2</code> ou <code>(float) 7 / 2</code>. Essa conversão forçada se chama <b>cast</b>.</p>\n\n<p>A <b>precedência</b> funciona como na matemática: parênteses, depois negação e sinais, depois * / %, depois + -, depois comparações, depois E, depois OU e por último a atribuição.</p>\n\n<p>Os lógicos seguem a tabela-verdade. <b>E</b> só é verdadeiro se os dois forem. <b>OU</b> só é falso se os dois forem. <b>NÃO</b> inverte. O C ainda tem o <b>curto-circuito</b>: em <code>a &amp;&amp; b</code>, se a é falso, b nem é avaliado.</p>\n<p>Atribuição composta: <code>x += 3</code> é <code>x = x + 3</code>. Vale também para -= *= /= %=. Operadores de <b>bits</b> em C: &amp; (E), | (OU), ^ (OU exclusivo), ~ (inverte), &lt;&lt; e &gt;&gt; (desloca). Deslocar 1 à esquerda multiplica por 2.</p>\n<p><b>Escopo</b>: variável local vale só na função, global vale no programa todo. <code>unsigned</code> não aceita negativos e dobra o limite positivo.</p>",
  "nomeCurto": "Tipos e operadores",
  "fontes": [
   [
    "educação",
    "cppreference, ordem dos operadores",
    "https://en.cppreference.com/w/c/language/operator_precedence"
   ],
   [
    "educação",
    "cppreference, nomes válidos",
    "https://en.cppreference.com/w/c/language/identifier"
   ],
   [
    "educação",
    "USP, projeto de algoritmos em C (Feofiloff)",
    "https://www.ime.usp.br/~pf/algoritmos/"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "Tabela-verdade",
    "tabela com todas as combinações de verdadeiro e falso",
    "t20-tabela"
   ]
  ],
  "videos": [
   {
    "id": "dfwA6Zj1LB4",
    "titulo": "Variáveis, tipos de dados e operadores",
    "canal": "Hashtag Programação",
    "tempo": "35 min",
    "ano": 2024,
    "topicos": [
     "t08-tipos"
    ],
    "mostra": "Tipos, constantes e operadores, com exemplos."
   }
  ],
  "jaCaiu": [
   {
    "origem": "UFGD 2021, Técnico de TI",
    "numero": 27,
    "resumo": "Nome de variável válido",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Operador de deslocamento",
    "pergunta": "Considere o trecho em C: <code>int x = 5; x = x &lt;&lt; 2;</code>. O valor final de x é:",
    "opcoes": [
     "7",
     "52",
     "10",
     "20",
     "1"
    ],
    "resposta": 3,
    "porque": "Cada deslocamento à esquerda multiplica por 2. 5 x 2 x 2 = 20.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Nome de variável",
    "pergunta": "Assinale a alternativa com um nome de variável VÁLIDO em C.",
    "opcoes": [
     "2total",
     "total-2",
     "_total2",
     "return",
     "total 2"
    ],
    "resposta": 2,
    "porque": "Pode começar com letra ou sublinhado. Não aceita número no início, hífen, espaço nem palavra reservada.",
    "fonte": [
     "educação",
     "cppreference, nomes válidos",
     "https://en.cppreference.com/w/c/language/identifier"
    ]
   },
   {
    "resumo": "Divisão entre inteiros",
    "pergunta": "Em C, após <code>int a = 7, b = 2; float r = a / b;</code>, o valor de r é:",
    "opcoes": [
     "3.5",
     "3.0",
     "4.0",
     "1.0",
     "0.2857"
    ],
    "resposta": 1,
    "porque": "A divisão entre dois inteiros é inteira e dá 3. Só depois o 3 vira float. Para obter 3.5, um dos dois precisa ser convertido antes.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Ordem dos operadores",
    "pergunta": "Em C, o resultado de <code>2 + 3 * 4 % 5</code> é:",
    "opcoes": [
     "0",
     "14",
     "10",
     "24",
     "4"
    ],
    "resposta": 4,
    "porque": "* e % têm a mesma prioridade e são feitos da esquerda para a direita: 3 * 4 = 12, 12 % 5 = 2. Depois, 2 + 2 = 4.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Conta com caractere",
    "pergunta": "O que o trecho em C imprime, em um sistema que usa ASCII?<pre class=\"cod\">char c = 'A';\nc = c + 2;\nprintf(\"%c\", c);</pre>",
    "opcoes": [
     "A2",
     "C",
     "B",
     "67",
     "D"
    ],
    "resposta": 1,
    "porque": "O char guarda um número: 'A' é 65. Somando 2, dá 67, que com %c aparece como a letra C. Com %d apareceria 67.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   }
  ]
 },
 {
  "id": "t08-cbase",
  "nome": "Linguagem C: estrutura, entrada, saída e operadores",
  "importancia": 9,
  "prioridade": "alta",
  "frase": "Em C, printf escreve, scanf lê com &, e a posição do ++ muda o resultado da conta.",
  "tabela": {
   "titulo": "Códigos de formato e de escape",
   "colunas": [
    "Código",
    "Significa"
   ],
   "linhas": [
    [
     "%d ou %i",
     "inteiro"
    ],
    [
     "%f",
     "real, 6 casas se não disser quantas"
    ],
    [
     "%lf",
     "double no scanf"
    ],
    [
     "%c",
     "um caractere"
    ],
    [
     "%s",
     "texto"
    ],
    [
     "%x, %o",
     "hexadecimal, octal"
    ],
    [
     "%e",
     "notação científica"
    ],
    [
     "%p",
     "endereço"
    ],
    [
     "%%",
     "o sinal de porcento"
    ],
    [
     "\\n, \\t, \\0",
     "nova linha, tabulação, fim do texto"
    ]
   ]
  },
  "exemplo": "<p>Código da prova de 2020: <code>int x = 1, y, z; y = ++x; z = y++; y = 2;</code>. Passo a passo: x vira 2 e y = 2. z recebe 2 e y vira 3. y volta a 2. Então x = 2, y = 2, z = 2. O texto <code>\"%%%d, %d, %d%%\"</code> imprime <b>%2, 2, 2%</b>.</p>",
  "decorar": [
   "printf escreve, scanf lê e pede &.",
   "%% imprime o porcento.",
   "%.1f mostra 1 casa decimal.",
   "++x soma antes, x++ soma depois.",
   "C não é orientada a objetos."
  ],
  "pegadinhas": [
   "Esquecer o & no scanf. Compila e falha ao rodar.",
   "Trocar %d com %f. O valor sai sem sentido.",
   "Dizer que C é orientada a objetos. É C++.",
   "Em C, instruções terminam com ponto e vírgula, mas #include e #define não."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Um programa completo</figcaption><pre class=\"cod\">#include &lt;stdio.h&gt;          /* printf e scanf */\n\nint main() {\n    int idade;\n    printf(\"Idade: \");\n    scanf(\"%d\", &amp;idade);    /* &amp; = endereço da variável */\n    printf(\"Ano que vem: %d\\n\", idade + 1);\n    return 0;               /* 0 = terminou bem */\n}</pre></figure>"
   ],
   [
    2,
    "tab"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>Com x = 5</figcaption><table class=\"regra\"><tr><th>Instrução</th><th>y recebe</th><th>x fica</th></tr><tr><td>y = ++x</td><td class=\"x\">6</td><td>6</td></tr><tr><td>y = x++</td><td class=\"x\">5</td><td>6</td></tr><tr><td>y = --x</td><td class=\"x\">4</td><td>4</td></tr><tr><td>y = x--</td><td class=\"x\">5</td><td>4</td></tr></table></figure>"
   ]
  ],
  "explicacao": "<p>C é uma linguagem <b>compilada</b>, <b>estruturada</b> (procedural) e de uso geral. <b>Não é orientada a objetos</b>, isso é C++. Todo programa começa pela função <code>main</code>. As linhas com <b>#</b> são instruções para o <b>pré-processador</b>: <code>#include</code> traz uma biblioteca e <code>#define</code> cria uma constante.</p>\n<p>Etapas: <b>pré-processador, compilador, montador (assembler) e ligador (linker)</b>. Exemplo: <code>gcc prog.c -o prog</code>.</p>\n\n<p>O <b>printf</b> troca cada código por um valor, na ordem. Entre o % e a letra pode ir o formato: <code>%.1f</code> usa 1 casa decimal, <code>%5d</code> ocupa 5 espaços, <code>%05d</code> completa com zeros. Para imprimir o próprio sinal de porcento, escreva <b>%%</b>. O arredondamento é feito na última casa mostrada.</p>\n\n<p>O <b>scanf</b> precisa do <b>endereço</b> onde vai guardar, por isso o <b>&amp;</b>. A exceção é texto (vetor de char), cujo nome já é um endereço: <code>scanf(\"%s\", nome)</code>. Ele para no primeiro espaço. Para ler a linha toda, use <code>fgets</code>.</p>\n\n<p>O <b>++</b> soma 1, e a posição importa. Em <code>y = ++x</code> (pré), <b>soma e depois usa</b>. Em <code>y = x++</code> (pós), <b>usa e depois soma</b>.</p>\n<p>Bibliotecas: <b>stdio.h</b> entrada e saída, <b>stdlib.h</b> memória e conversão, <b>string.h</b> textos, <b>math.h</b> contas (<code>sqrt</code>, <code>pow</code>), <b>ctype.h</b> caracteres. <b>Palavras reservadas</b> não podem ser nome de variável: int, return, if, while, struct.</p>\n<p>C diferencia maiúsculas: <code>Total</code> e <code>total</code> são duas variáveis. Comentários: <code>/* várias linhas */</code> e <code>// uma linha</code>.</p>\n<p>Uma variável local não iniciada contém <b>lixo</b>, não zero.</p>",
  "nomeCurto": "C: printf e scanf",
  "fontes": [
   [
    "oficial",
    "GCC, etapas da compilação",
    "https://gcc.gnu.org/onlinedocs/gcc/Overall-Options.html"
   ],
   [
    "oficial",
    "Debian, manual do sqrt e math.h",
    "https://manpages.debian.org/bookworm/manpages-dev/sqrt.3.en.html"
   ],
   [
    "oficial",
    "Debian, manual do printf",
    "https://manpages.debian.org/bookworm/manpages-dev/printf.3.en.html"
   ],
   [
    "educação",
    "USP, entrada e saída (Feofiloff)",
    "https://www.ime.usp.br/~pf/algoritmos/aulas/io.html"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "Vetor",
    "lista de valores do mesmo tipo, acessados pela posição",
    "t08-vetores"
   ],
   [
    "struct",
    "em C, junta vários campos em um tipo só",
    "t08-listas"
   ]
  ],
  "videos": [
   {
    "id": "uX0r1JlyDFg",
    "titulo": "scanf e printf em C",
    "canal": "Prof Romerson Oliveira",
    "tempo": "13 min",
    "ano": 2020,
    "topicos": [
     "t08-cbase"
    ],
    "mostra": "Entrada e saída de dados na linguagem C."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2018, Técnico de TI",
    "numero": 48,
    "resumo": "Características da linguagem C",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2018, Técnico de TI",
    "numero": 49,
    "resumo": "printf com uma casa decimal",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2020, Técnico de TI",
    "numero": 35,
    "resumo": "Pré e pós-incremento com %%",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Etapas da compilação",
    "pergunta": "Ao gerar um executável em C, a etapa que junta o código objeto do programa com o das bibliotecas é a do:",
    "opcoes": [
     "pré-processador",
     "montador (assembler)",
     "ligador (linker)",
     "interpretador",
     "depurador"
    ],
    "resposta": 2,
    "porque": "O pré-processador trata #include e #define. O montador gera o código objeto.",
    "fonte": [
     "oficial",
     "GCC, etapas da compilação",
     "https://gcc.gnu.org/onlinedocs/gcc/Overall-Options.html"
    ]
   },
   {
    "resumo": "Biblioteca da função",
    "pergunta": "Para usar as funções sqrt e pow em C, o programa deve incluir o cabeçalho:",
    "opcoes": [
     "stdlib.h",
     "stdio.h",
     "ctype.h",
     "string.h",
     "math.h"
    ],
    "resposta": 4,
    "porque": "math.h traz as funções matemáticas. stdio.h é entrada e saída, string.h é texto.",
    "fonte": [
     "oficial",
     "Debian, manual do sqrt e math.h",
     "https://manpages.debian.org/bookworm/manpages-dev/sqrt.3.en.html"
    ]
   },
   {
    "resumo": "Decimal e hexadecimal",
    "pergunta": "O que o comando em C imprime?<pre class=\"cod\">printf(\"%d %x\", 26, 26);</pre>",
    "opcoes": [
     "1a 26",
     "26 26",
     "26 32",
     "26 A1",
     "26 1a"
    ],
    "resposta": 4,
    "porque": "O %d mostra em decimal e o %x em hexadecimal: 26 = 1 x 16 + 10, e 10 é a.",
    "fonte": [
     "oficial",
     "Debian, manual do printf",
     "https://manpages.debian.org/bookworm/manpages-dev/printf.3.en.html"
    ]
   },
   {
    "resumo": "Ler um inteiro",
    "pergunta": "Dada a variável int n;, o comando correto em C para ler um número inteiro do teclado é:",
    "opcoes": [
     "scanf(\"%d\", n);",
     "scanf(\"%f\", &n);",
     "scanf(\"%d\", &n);",
     "printf(\"%d\", &n);",
     "scanf(n, \"%d\");"
    ],
    "resposta": 2,
    "porque": "O scanf precisa do endereço da variável, por isso o &. O %f é para número real.",
    "fonte": [
     "educação",
     "USP, entrada e saída (Feofiloff)",
     "https://www.ime.usp.br/~pf/algoritmos/aulas/io.html"
    ]
   },
   {
    "resumo": "Zeros à esquerda",
    "pergunta": "O que o comando em C imprime?<pre class=\"cod\">printf(\"%03d\", 7);</pre>",
    "opcoes": [
     "007",
     "7",
     "03",
     "0007",
     "7.000"
    ],
    "resposta": 0,
    "porque": "O 3 é a largura mínima e o 0 manda completar com zeros. O número 7 vira 007.",
    "fonte": [
     "oficial",
     "Debian, manual do printf",
     "https://manpages.debian.org/bookworm/manpages-dev/printf.3.en.html"
    ]
   }
  ]
 },
 {
  "id": "t08-controle",
  "nome": "Condicionais e repetição",
  "importancia": 8,
  "prioridade": "alta",
  "frase": "Condicional escolhe um caminho. Repetição faz de novo enquanto a condição valer.",
  "tabela": {
   "titulo": "Qual laço usar",
   "colunas": [
    "Laço",
    "Testa",
    "Mínimo de voltas",
    "Quando usar"
   ],
   "linhas": [
    [
     "while",
     "antes",
     "0",
     "não sei quantas vezes"
    ],
    [
     "do while",
     "depois",
     "1",
     "menu, validar entrada"
    ],
    [
     "for",
     "antes",
     "0",
     "sei quantas vezes, percorrer vetor"
    ]
   ]
  },
  "exemplo": "<p>Quantas vezes roda <code>for (i = 0; i &lt; 10; i += 3)</code>? i vale 0, 3, 6, 9 e depois 12, que já não é menor que 10. São <b>4</b> voltas. E ao sair, i vale <b>12</b>, não 9.</p>",
  "decorar": [
   "while pode não executar, do while executa ao menos uma vez.",
   "break sai do laço, continue vai para a próxima volta.",
   "switch sem break cai no caso seguinte.",
   "for: início, teste, corpo, passo.",
   "De 0 a menor que n são n voltas."
  ],
  "pegadinhas": [
   "Ponto e vírgula depois do for ou do while: o corpo fica vazio.",
   "Trocar < por <= dá uma volta a mais.",
   "Em pseudocódigo, repita ... até sai quando a condição é VERDADEIRA. O do while do C sai quando é FALSA.",
   "O valor da variável ao sair do for já passou do limite."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>if encadeado e switch em C</figcaption><pre class=\"cod\">if (nota &gt;= 7)       printf(\"Aprovado\");\nelse if (nota &gt;= 4)  printf(\"Exame\");\nelse                 printf(\"Reprovado\");\n\nswitch (opcao) {\n  case 1:  printf(\"Abrir\");  break;\n  case 2:  printf(\"Salvar\"); break;\n  default: printf(\"Opcao invalida\");\n}</pre><p class=\"leg\">Sem o break, o programa continua e executa também o caso de baixo.</p></figure>"
   ],
   [
    1,
    "tab"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>O mesmo laço de três formas</figcaption><pre class=\"cod\">for (i = 1; i &lt;= 3; i++)  printf(\"%d \", i);\n\ni = 1;\nwhile (i &lt;= 3) { printf(\"%d \", i); i++; }\n\ni = 1;\ndo { printf(\"%d \", i); i++; } while (i &lt;= 3);</pre><p class=\"leg\">Os três imprimem 1 2 3.</p></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>A volta do for</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>i = 1</b><span>uma vez só</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>i <= 3?</b><span>testa</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>corpo</b><span>executa</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx rx\"><div><b>i++</b><span>passo</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>volta ao teste</b></div></div></div></figure>"
   ]
  ],
  "explicacao": "<p>O <b>se</b> pode ser simples (só faz algo se for verdade), composto (com <b>senão</b>) ou encadeado (vários testes seguidos). Quando a escolha depende de um valor exato, como um menu, o <b>escolha/caso</b> (<code>switch</code>) fica mais limpo.</p>\n\n<p>Há três laços. O <b>enquanto</b> (<code>while</code>) testa <b>antes</b>, então pode nem executar. O <b>repita / faça enquanto</b> (<code>do while</code>) testa <b>depois</b>, então executa <b>pelo menos uma vez</b>. O <b>para</b> (<code>for</code>) é ideal quando se sabe quantas voltas serão.</p>\n<p>Em C, <code>while (1)</code> e <code>for (;;)</code> são laços infinitos de propósito.</p>\n\n<p>O <code>for</code> tem três partes: início, condição e passo. A ordem real é: início <b>uma vez</b>, depois testa, executa o corpo, dá o passo, e volta a testar.</p>\n\n<p>Dois comandos mudam o ritmo: <b>break</b> sai do laço na hora, e <b>continue</b> pula para a próxima volta. Um laço cuja condição nunca fica falsa é um <b>laço infinito</b>, em geral porque se esqueceu de mudar a variável de controle.</p>\n<p>Laços <b>aninhados</b> multiplicam: um de 5 dentro de um de 4 roda 20 vezes. <b>Operador ternário</b>: <code>maior = (a &gt; b) ? a : b;</code>.</p>\n<p><b>Contador</b> soma 1 (<code>c++</code>). <b>Acumulador</b> soma valores (<code>s += x</code>) e começa em 0. Para multiplicar, começa em 1. <b>Flag</b> ou sentinela é um valor que avisa a hora de parar.</p>",
  "nomeCurto": "Se, enquanto, para",
  "fontes": [
   [
    "educação",
    "cppreference, for",
    "https://en.cppreference.com/w/c/language/for"
   ],
   [
    "educação",
    "cppreference, do while",
    "https://en.cppreference.com/w/c/language/do"
   ],
   [
    "educação",
    "cppreference, ordem dos operadores",
    "https://en.cppreference.com/w/c/language/operator_precedence"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "Vetor",
    "lista de valores do mesmo tipo, acessados pela posição",
    "t08-vetores"
   ]
  ],
  "videos": [
   {
    "id": "DMZTV4w5xL4",
    "titulo": "if e else em C",
    "canal": "Eu TI Ensino",
    "tempo": "8 min",
    "ano": 2022,
    "topicos": [
     "t08-controle"
    ],
    "mostra": "Como o programa toma decisões."
   },
   {
    "id": "xgwrJNZGo24",
    "titulo": "switch-case em C",
    "canal": "Pietro Martins De Oliveira",
    "tempo": "9 min",
    "ano": 2022,
    "topicos": [
     "t08-controle"
    ],
    "mostra": "Decisão com várias opções."
   },
   {
    "id": "bKOvjQsVMKE",
    "titulo": "while, do-while e for em C",
    "canal": "Pietro Martins De Oliveira",
    "tempo": "15 min",
    "ano": 2021,
    "topicos": [
     "t08-controle"
    ],
    "mostra": "As três estruturas de repetição."
   }
  ],
  "jaCaiu": [
   {
    "origem": "UFV 2023, Técnico de TI",
    "numero": 28,
    "resumo": "Laço com continue",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Laços aninhados",
    "pergunta": "Quantas vezes a mensagem é impressa pelo trecho em C a seguir?<pre class=\"cod\">for (int i = 0; i &lt; 4; i++)\n  for (int j = 0; j &lt; 3; j++)\n    printf(\"ok\\n\");</pre>",
    "opcoes": [
     "12",
     "7",
     "16",
     "3",
     "4"
    ],
    "resposta": 0,
    "porque": "O laço de dentro roda 3 vezes para cada uma das 4 voltas do de fora: 4 x 3 = 12.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Operador ternário",
    "pergunta": "Após executar <code>int a = 7, b = 9; int m = (a &gt; b) ? a : b;</code> em C, o valor de m é:",
    "opcoes": [
     "1",
     "0",
     "16",
     "7",
     "9"
    ],
    "resposta": 4,
    "porque": "A condição a > b é falsa, então vale o que vem depois dos dois-pontos: b.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Pelo menos uma vez",
    "pergunta": "A estrutura de repetição de C que executa o bloco PELO MENOS uma vez, mesmo com a condição falsa desde o início, é:",
    "opcoes": [
     "for",
     "while",
     "do while",
     "if else",
     "switch"
    ],
    "resposta": 2,
    "porque": "No do while o teste fica depois do bloco. No while e no for, o teste vem antes e o bloco pode não rodar nenhuma vez.",
    "fonte": [
     "educação",
     "cppreference, do while",
     "https://en.cppreference.com/w/c/language/do"
    ]
   },
   {
    "resumo": "switch sem break",
    "pergunta": "O que o trecho em C imprime?<pre class=\"cod\">int n = 2;\nswitch (n) {\n  case 1: printf(\"A\");\n  case 2: printf(\"B\");\n  case 3: printf(\"C\"); break;\n  default: printf(\"D\");\n}</pre>",
    "opcoes": [
     "B",
     "BC",
     "ABC",
     "BCD",
     "D"
    ],
    "resposta": 1,
    "porque": "A execução entra no case 2 e, sem break, segue para o case 3. O break do case 3 encerra antes do default.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Voltas do while",
    "pergunta": "Ao final do trecho em C, o valor de c é:<pre class=\"cod\">int n = 20, c = 0;\nwhile (n &gt; 1) {\n  n = n / 2;\n  c++;\n}</pre>",
    "opcoes": [
     "3",
     "5",
     "10",
     "20",
     "4"
    ],
    "resposta": 4,
    "porque": "n passa por 20, 10, 5, 2 e 1. São 4 divisões, porque 5 / 2 entre inteiros dá 2.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   }
  ]
 },
 {
  "id": "t08-funcoes",
  "nome": "Funções, parâmetros e recursividade",
  "importancia": 9,
  "prioridade": "alta",
  "frase": "Função é um bloco com nome que recebe parâmetros e pode devolver um valor. Quando ela chama a si mesma, é recursiva.",
  "exemplo": "<p>A função da prova de 2020: base <code>f(1) = -1</code>, passo <code>f(x) = -5 × f(x - 1) + x</code>. Subindo: f(2) = -5 × (-1) + 2 = <b>7</b>. f(3) = -5 × 7 + 3 = <b>-32</b>. f(4) = -5 × (-32) + 4 = <b>164</b>. O maior risco é errar o sinal.</p>",
  "decorar": [
   "Por valor copia, por referência altera o original.",
   "Recursão precisa de caso base.",
   "Resolva de baixo para cima, a partir do caso base.",
   "void não devolve nada.",
   "Parâmetro é o nome na definição, argumento é o valor na chamada."
  ],
  "pegadinhas": [
   "Esquecer o sinal negativo do caso base.",
   "Dizer que toda recursão é mais rápida que laço. Em geral gasta mais memória.",
   "Em C, vetor passado para função é alterado, pois vai o endereço.",
   "Código depois do return não executa."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Partes de uma função em C</figcaption><div class=\"partes\"><div class=\"am\"><code>int</code><span>tipo do que devolve</span></div><div class=\"rx\"><code>soma</code><span>nome</span></div><div class=\"vd\"><code>(int a, int b)</code><span>parâmetros</span></div><div class=\"am\"><code>return a + b;</code><span>valor devolvido</span></div></div></figure>"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>Por valor e por referência</figcaption><pre class=\"cod\">void porValor(int x)  { x = 10; }\nvoid porRef(int *x)   { *x = 10; }\n\nint main() {\n    int n = 5;\n    porValor(n);   /* n continua 5  */\n    porRef(&amp;n);    /* n agora é 10  */\n}</pre></figure>"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Fatorial recursivo</figcaption><pre class=\"cod\">int fat(int n) {\n    if (n &lt;= 1) return 1;       /* caso base */\n    return n * fat(n - 1);      /* passo recursivo */\n}</pre></figure>"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>fat(4): desce e volta</figcaption><table class=\"regra\"><tr><th>Descendo</th><th>Voltando</th></tr><tr><td>fat(4) = 4 × fat(3)</td><td>4 × 6 = 24</td></tr><tr><td>fat(3) = 3 × fat(2)</td><td>3 × 2 = 6</td></tr><tr><td>fat(2) = 2 × fat(1)</td><td>2 × 1 = 2</td></tr><tr><td class=\"x\">fat(1) = 1</td><td class=\"x\">começa aqui: 1</td></tr></table><p class=\"leg\">Leia a primeira coluna de cima para baixo e a segunda de baixo para cima.</p></figure>"
   ]
  ],
  "explicacao": "<p>Função evita repetir código e divide o problema. É uma máquina: entra algo, sai algo. Em pseudocódigo, <b>função</b> devolve valor e <b>procedimento</b> não devolve. Em C tudo é função, e a que não devolve tem tipo <code>void</code>.</p>\n\n<p>Há duas formas de passar dados. <b>Por valor</b>: a função recebe uma <b>cópia</b>, e o original não muda. <b>Por referência</b>: ela recebe o <b>endereço</b>, e pode mudar o original. Em C a referência é feita com ponteiro.</p>\n\n<p>A <b>recursividade</b> resolve um problema usando uma versão menor dele mesmo. Ela precisa de duas partes: o <b>caso base</b>, que para, e o <b>passo recursivo</b>, que se aproxima do base. Sem caso base, as chamadas se empilham até estourar a memória (<b>stack overflow</b>).</p>\n<p><b>Fibonacci</b> recursivo: f(n) = f(n - 1) + f(n - 2), com duas chamadas por vez, por isso é lento.</p>\n\n<p>Para resolver na prova, desça até o caso base e volte calculando. Escreva uma linha por chamada.</p>\n<p><b>Protótipo</b> é a declaração antes do main, para o compilador conhecer a função: <code>int soma(int, int);</code>. <b>Recursão indireta</b>: A chama B e B chama A.</p>\n<p>Variável <code>static</code> dentro da função guarda o valor entre as chamadas. As chamadas ficam na <b>pilha de execução</b>: a última a entrar é a primeira a terminar.</p>\n<p><b>Modularização</b>: alta coesão (cada função faz uma coisa) e baixo acoplamento (depende pouco das outras).</p>",
  "nomeCurto": "Funções e recursão",
  "fontes": [
   [
    "educação",
    "cppreference, static e duração das variáveis",
    "https://en.cppreference.com/w/c/language/storage_duration"
   ],
   [
    "educação",
    "Wikipédia em inglês, coesão e acoplamento",
    "https://en.wikipedia.org/wiki/Cohesion_(computer_science)"
   ],
   [
    "educação",
    "USP, recursão (Feofiloff)",
    "https://www.ime.usp.br/~pf/algoritmos/aulas/recu.html"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "Pilha",
    "estrutura em que o último a entrar é o primeiro a sair",
    "t08-listas"
   ],
   [
    "Ponteiro",
    "variável que guarda um endereço de memória",
    "t08-ponteiros"
   ]
  ],
  "videos": [
   {
    "id": "Ug9k0t5vJvs",
    "titulo": "Passagem por valor e por referência",
    "canal": "Fernando Emilio Puntel",
    "tempo": "10 min",
    "ano": 2020,
    "topicos": [
     "t08-funcoes"
    ],
    "mostra": "O que muda ao passar o valor ou o endereço para uma função."
   },
   {
    "id": "qUe36p4P2CI",
    "titulo": "Recursividade",
    "canal": "Ludigo",
    "tempo": "8 min",
    "ano": 2024,
    "topicos": [
     "t08-funcoes"
    ],
    "mostra": "A função que chama a si mesma, com caso base e fatorial."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2020, Técnico de TI",
    "numero": 45,
    "resumo": "Calcular uma função recursiva",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2022, Técnico de TI",
    "numero": 51,
    "resumo": "Recursão em C com sinal",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Variável static",
    "pergunta": "Considere a função em C abaixo, chamada três vezes seguidas. O valor devolvido na terceira chamada é:<pre class=\"cod\">int conta() { static int n = 0; n++; return n; }</pre>",
    "opcoes": [
     "1",
     "3",
     "0",
     "indefinido",
     "2"
    ],
    "resposta": 1,
    "porque": "A variável static mantém o valor entre as chamadas. Sem static, a função devolveria sempre 1.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Coesão e acoplamento",
    "pergunta": "Em um programa bem modularizado, espera-se que as funções tenham:",
    "opcoes": [
     "baixa coesão e baixo acoplamento",
     "alta coesão e baixo acoplamento",
     "baixa coesão e alto acoplamento",
     "nenhuma coesão e nenhum acoplamento",
     "alta coesão e alto acoplamento"
    ],
    "resposta": 1,
    "porque": "Coesão: cada função cuida de uma coisa. Acoplamento: quanto uma depende da outra.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, coesão e acoplamento",
     "https://en.wikipedia.org/wiki/Cohesion_(computer_science)"
    ]
   },
   {
    "resumo": "Passagem por valor",
    "pergunta": "O que o programa em C imprime?<pre class=\"cod\">void soma(int x) { x = x + 5; }\n\nint main(void) {\n  int a = 10;\n  soma(a);\n  printf(\"%d\", a);\n  return 0;\n}</pre>",
    "opcoes": [
     "0",
     "5",
     "10",
     "15",
     "105"
    ],
    "resposta": 2,
    "porque": "A função recebe uma cópia de a. Mudar a cópia não altera a variável original.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Soma recursiva",
    "pergunta": "Dada a função em C, o valor de s(482) é:<pre class=\"cod\">int s(int n) {\n  if (n &lt; 10) return n;\n  return n % 10 + s(n / 10);\n}</pre>",
    "opcoes": [
     "14",
     "2",
     "4",
     "12",
     "482"
    ],
    "resposta": 0,
    "porque": "Ela soma os algarismos: 2 + s(48) = 2 + 8 + s(4) = 2 + 8 + 4 = 14.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Sem caso base",
    "pergunta": "Uma função recursiva foi escrita sem caso base. Ao ser chamada, o mais provável é que:",
    "opcoes": [
     "ela devolva zero",
     "ela execute uma única vez",
     "o compilador a transforme em um laço finito",
     "as chamadas se acumulem até esgotar a pilha",
     "ela devolva o último parâmetro"
    ],
    "resposta": 3,
    "porque": "Cada chamada ocupa espaço na pilha. Sem condição de parada, elas não terminam e o programa é derrubado.",
    "fonte": [
     "educação",
     "USP, recursão (Feofiloff)",
     "https://www.ime.usp.br/~pf/algoritmos/aulas/recu.html"
    ]
   }
  ]
 },
 {
  "id": "t08-vetores",
  "nome": "Vetores, matrizes, busca e ordenação",
  "importancia": 7,
  "prioridade": "alta",
  "frase": "Vetor é uma fila de caixas do mesmo tipo, numeradas a partir do zero. Matriz é uma tabela, com linha e coluna.",
  "tabela": {
   "titulo": "Algoritmos de ordenação",
   "colunas": [
    "Algoritmo",
    "Ideia",
    "Caso médio",
    "Pior caso"
   ],
   "linhas": [
    [
     "Bolha (bubble)",
     "troca vizinhos fora de ordem",
     "O(n²)",
     "O(n²)"
    ],
    [
     "Seleção",
     "acha o menor e põe na frente",
     "O(n²)",
     "O(n²)"
    ],
    [
     "Inserção",
     "encaixa como cartas na mão",
     "O(n²)",
     "O(n²)"
    ],
    [
     "Merge sort",
     "divide, ordena e intercala",
     "O(n log n)",
     "O(n log n)"
    ],
    [
     "Quick sort",
     "separa em torno de um pivô",
     "O(n log n)",
     "O(n²)"
    ],
    [
     "Heap sort",
     "usa uma árvore heap",
     "O(n log n)",
     "O(n log n)"
    ]
   ]
  },
  "exemplo": "<p>Uma volta da <b>bolha</b> em 5, 3, 8, 1: compara 5 e 3, troca: 3, 5, 8, 1. Compara 5 e 8, fica. Compara 8 e 1, troca: 3, 5, 1, <b>8</b>. No fim da primeira volta, o <b>maior</b> está no fim. São precisas até n - 1 voltas.</p>",
  "decorar": [
   "Índice em C começa em 0 e vai até n - 1.",
   "m[linha][coluna].",
   "Busca binária exige vetor ordenado, custo O(log n).",
   "Bolha, seleção e inserção são O(n²).",
   "Merge sort é O(n log n) até no pior caso."
  ],
  "pegadinhas": [
   "Dizer que v[5] é o quinto elemento. O quinto é v[4].",
   "Usar busca binária em vetor desordenado.",
   "Dizer que o C avisa ao passar do limite do vetor. Ele lê lixo ou falha.",
   "Dizer que o quick sort é sempre O(n log n). No pior caso é O(n²)."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>int v[5] = {7, 3, 9, 1, 5};</figcaption><table class=\"regra\"><tr><th>v[0]</th><th>v[1]</th><th>v[2]</th><th>v[3]</th><th>v[4]</th></tr><tr><td>7</td><td>3</td><td class=\"x\">9</td><td>1</td><td>5</td></tr></table><p class=\"leg\">v[2] é o terceiro elemento e vale 9.</p></figure>"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>int m[2][3], e onde fica m[1][2]</figcaption><table class=\"regra\"><tr><th></th><th>coluna 0</th><th>coluna 1</th><th>coluna 2</th></tr><tr><td>linha 0</td><td>4</td><td>8</td><td>2</td></tr><tr><td>linha 1</td><td>6</td><td>0</td><td class=\"x\">9</td></tr></table><p class=\"leg\">m[1][2] é linha 1, coluna 2.</p></figure>"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>Busca binária do 23</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>2 5 8 12 16 23 38</b><span>meio é 12, 23 é maior</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>16 23 38</b><span>meio é 23</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>achou em 2 passos</b></div></div></div></figure>"
   ],
   [
    5,
    "tab"
   ]
  ],
  "explicacao": "<p>Para guardar 40 notas, ninguém cria 40 variáveis. Cria um <b>vetor</b>: um nome só e um <b>índice</b>. Em C o índice começa em <b>0</b>, então <code>int v[5]</code> tem posições de <b>0 a 4</b>. A posição 5 não existe, e o C não avisa se você errar.</p>\n\n<p>As posições ficam <b>lado a lado</b> na memória, por isso chegar a qualquer uma é imediato. Em troca, o tamanho é <b>fixo</b>, e inserir no meio obriga a empurrar os outros.</p>\n\n<p>A <b>matriz</b> tem duas dimensões: <code>int m[2][3]</code> tem 2 linhas e 3 colunas, 6 elementos. O primeiro índice é sempre a <b>linha</b>. Para percorrer, use dois laços, um dentro do outro.</p>\n<p><b>Diagonal principal</b> da matriz: linha igual à coluna. Secundária: linha + coluna = n - 1.</p>\n\n<p>Para <b>achar</b> um valor, há dois caminhos. A <b>busca sequencial</b> olha um por um e serve para qualquer vetor. A <b>busca binária</b> exige vetor <b>ordenado</b>: olha o do meio e descarta metade a cada passo, como procurar palavra no dicionário. Em 1.000 itens, a sequencial pode olhar 1.000, e a binária no máximo <b>10</b>.</p>\n\n<p>Para <b>ordenar</b>, os algoritmos mudam na ideia e no custo. O custo é escrito em <b>notação O</b>, que diz como o trabalho cresce com a quantidade n.</p>\n<p>Ordem das complexidades, da melhor para a pior: <b>O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ)</b>. Endereço de v[i] = início + i x tamanho do tipo.</p>\n<p><b>Tabela hash</b> usa uma função para ir direto à posição, com busca média O(1). Quando duas chaves caem no mesmo lugar há <b>colisão</b>. Ordenação <b>estável</b> mantém a ordem original dos iguais: bolha, inserção e merge são, seleção e quick em geral não.</p>\n<p>A inserção é ótima para vetor quase ordenado: chega perto de O(n).</p>",
  "nomeCurto": "Vetores e matrizes",
  "fontes": [
   [
    "educação",
    "USP, vetores (Feofiloff)",
    "https://www.ime.usp.br/~pf/algoritmos/aulas/array.html"
   ],
   [
    "oficial",
    "Debian, manual do strcmp",
    "https://manpages.debian.org/bookworm/manpages-dev/strcmp.3.en.html"
   ],
   [
    "educação",
    "Wikipédia em inglês, algoritmos de ordenação",
    "https://en.wikipedia.org/wiki/Sorting_algorithm"
   ],
   [
    "educação",
    "USP, busca binária (Feofiloff)",
    "https://www.ime.usp.br/~pf/algoritmos/aulas/bubi2.html"
   ],
   [
    "educação",
    "USP, ordenação (Feofiloff)",
    "https://www.ime.usp.br/~pf/algoritmos/aulas/ordena.html"
   ],
   [
    "educação",
    "USP, mergesort (Feofiloff)",
    "https://www.ime.usp.br/~pf/algoritmos/aulas/mrgsrt.html"
   ],
   [
    "educação",
    "USP, quicksort (Feofiloff)",
    "https://www.ime.usp.br/~pf/algoritmos/aulas/quick.html"
   ],
   [
    "educação",
    "USP, textos em C (Feofiloff)",
    "https://www.ime.usp.br/~pf/algoritmos/aulas/string.html"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "OPa3tY4ne38",
    "titulo": "Vetores, matrizes e structs em C",
    "canal": "Pietro Martins De Oliveira",
    "tempo": "23 min",
    "ano": 2021,
    "topicos": [
     "t08-vetores"
    ],
    "mostra": "Índices, linhas e colunas."
   },
   {
    "id": "TbHC1VR2kKk",
    "titulo": "Busca binária em vetores",
    "canal": "DesCOMPlica, Oliba!",
    "tempo": "10 min",
    "ano": 2022,
    "topicos": [
     "t08-vetores"
    ],
    "mostra": "Como achar um valor dividindo o vetor ordenado ao meio."
   },
   {
    "id": "8RkZoBZNNgI",
    "titulo": "Bubble sort passo a passo",
    "canal": "Elemar Junior",
    "tempo": "6 min",
    "ano": 2022,
    "topicos": [
     "t08-vetores"
    ],
    "mostra": "Ordenação por trocas entre vizinhos."
   }
  ],
  "jaCaiu": [],
  "criados": [
   {
    "resumo": "Endereço no vetor",
    "pergunta": "Um vetor de inteiros de 4 bytes começa no endereço 1000. O elemento de índice 6 está no endereço:",
    "opcoes": [
     "1024",
     "1028",
     "1004",
     "1020",
     "1006"
    ],
    "resposta": 0,
    "porque": "Endereço = início + índice x tamanho = 1000 + 6 x 4 = 1024.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Ordem de complexidade",
    "pergunta": "Assinale a alternativa que ordena as complexidades da mais rápida para a mais lenta, para entradas grandes.",
    "opcoes": [
     "O(1), O(log n), O(n log n), O(n), O(n²)",
     "O(1), O(n), O(log n), O(n²), O(n log n)",
     "O(1), O(log n), O(n), O(n log n), O(n²)",
     "O(log n), O(1), O(n), O(n²), O(n log n)",
     "O(n²), O(n log n), O(n), O(log n), O(1)"
    ],
    "resposta": 2,
    "porque": "O(n log n) fica entre O(n) e O(n²).",
    "fonte": [
     "educação",
     "Wikipédia em inglês, algoritmos de ordenação",
     "https://en.wikipedia.org/wiki/Sorting_algorithm"
    ]
   },
   {
    "resumo": "Tamanho do texto",
    "pergunta": "Em C, <code>char s[10] = \"UFMS\";</code>. O valor de strlen(s) e o número de bytes ocupados pelo texto, contando o terminador, são:",
    "opcoes": [
     "10 e 10",
     "5 e 5",
     "4 e 4",
     "4 e 5",
     "5 e 10"
    ],
    "resposta": 3,
    "porque": "O strlen conta 4 letras e não inclui o '\\0'. O texto ocupa 5 bytes por causa dele, e os outros 5 do vetor sobram.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Comparar textos",
    "pergunta": "Em C, para saber se dois textos guardados em vetores de char são iguais, usa-se:",
    "opcoes": [
     "strcmp(a, b) == 0",
     "a == b",
     "a = b",
     "strcpy(a, b)",
     "strlen(a) == strlen(b)"
    ],
    "resposta": 0,
    "porque": "O strcmp devolve 0 quando os textos são iguais. O a == b compara os endereços, e não o conteúdo.",
    "fonte": [
     "oficial",
     "Debian, manual do strcmp",
     "https://manpages.debian.org/bookworm/manpages-dev/strcmp.3.en.html"
    ]
   },
   {
    "resumo": "Passos da busca binária",
    "pergunta": "Em um vetor ordenado com 1.000 elementos, o número MÁXIMO de comparações com elementos do meio em uma busca binária é:",
    "opcoes": [
     "1.000",
     "500",
     "100",
     "32",
     "10"
    ],
    "resposta": 4,
    "porque": "A cada passo sobra no máximo metade: 1000, 500, 250, 125, 62, 31, 15, 7, 3, 1. São 10 passos.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   }
  ]
 },
 {
  "id": "t08-ponteiros",
  "nome": "Linguagem C: ponteiros, vetores e textos",
  "importancia": 8,
  "prioridade": "alta",
  "frase": "Ponteiro guarda um endereço. & pega o endereço de uma variável e * vai até o que está nele.",
  "tabela": {
   "titulo": "Funções de texto (string.h)",
   "colunas": [
    "Função",
    "O que faz"
   ],
   "linhas": [
    [
     "strlen(s)",
     "tamanho, sem contar o \\0"
    ],
    [
     "strcpy(destino, origem)",
     "copia"
    ],
    [
     "strcat(destino, origem)",
     "junta no fim"
    ],
    [
     "strcmp(a, b)",
     "compara: 0 se iguais, negativo se a vem antes, positivo se depois"
    ],
    [
     "strchr(s, c)",
     "acha um caractere"
    ]
   ]
  },
  "exemplo": "<p>Com <code>int v[4] = {10, 20, 30, 40}; int *p = v;</code>: <code>*p</code> é 10. <code>*(p + 2)</code> é <b>30</b>. Já <code>*p + 2</code> é <b>12</b>, porque sem parênteses o * age primeiro e depois soma 2 ao valor.</p>",
  "decorar": [
   "& endereço, * conteúdo.",
   "v[i] é igual a *(v + i).",
   "Texto termina em \\0 e ocupa uma posição a mais.",
   "strcmp devolve 0 quando são iguais.",
   "malloc pede, free devolve."
  ],
  "pegadinhas": [
   "Confundir *(p + 2) com *p + 2.",
   "strlen(\"UFMS\") é 4, mas o vetor precisa de 5.",
   "Usar == para comparar textos.",
   "Usar um ponteiro sem apontar para nada (NULL ou lixo) derruba o programa."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>p aponta para x</figcaption><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"></svg><b>p</b><span>guarda 1000</span></div><div class=\"setas\"><div class=\"lin d vd\"><span>*p chega em x</span></div><div class=\"meio \">*p = 9 muda x para 9</div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"></svg><b>x</b><span>endereço 1000, vale 5</span></div></div></figure>"
   ],
   [
    0,
    "<figure class=\"fig\"><figcaption>Acompanhe os valores</figcaption><pre class=\"cod\">int x = 5;\nint *p = &amp;x;\nprintf(\"%d\", *p);    /* 5: o conteúdo apontado */\n*p = 9;              /* x agora vale 9 */\nprintf(\"%d\", x);     /* 9 */</pre></figure>"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>char a[] = \"UFMS\"; p = a; p++;</figcaption><table class=\"regra\"><tr><th>a[0]</th><th>a[1]</th><th>a[2]</th><th>a[3]</th><th>a[4]</th></tr><tr><td>U</td><td class=\"x\">F</td><td>M</td><td>S</td><td>\\0</td></tr><tr><td></td><td class=\"x\">p</td><td>p + 1</td><td>p + 2</td><td></td></tr></table><p class=\"leg\">Depois de p++, *(p + 2) é o S.</p></figure>"
   ],
   [
    2,
    "tab"
   ]
  ],
  "explicacao": "<p>Cada variável mora em um endereço da memória, como uma casa na rua. O <b>ponteiro</b> é um papel com o endereço anotado. <code>int *p;</code> cria o papel, <code>p = &amp;x;</code> anota o endereço de x e <code>*p</code> vai até lá ver ou mudar o conteúdo.</p>\n\n<p>O nome de um <b>vetor</b> já funciona como o endereço do primeiro elemento. Por isso <code>p = v</code> dispensa o &amp;, e <code>v[i]</code> é o mesmo que <code>*(v + i)</code>. Somar 1 a um ponteiro avança <b>um elemento</b>, não um byte: em int, pula 4 bytes.</p>\n\n<p>Texto em C é um <b>vetor de char</b> terminado pelo caractere <b>\\0</b>. Então \"UFMS\" ocupa <b>5</b> posições. Não se compara texto com ==, que compararia endereços. Use as funções de <code>string.h</code>.</p>\n<p>Na questão de 2022, <code>char a[4] = \"UFMS\"</code> compila em C porque cabe sem o \\0. Só não pode ser usado como texto com %s.</p>\n\n<p>A <b>alocação dinâmica</b> pede memória enquanto o programa roda: <code>int *v = malloc(10 * sizeof(int));</code>. Quem pede precisa devolver com <code>free(v)</code>. Esquecer causa <b>vazamento de memória</b>.</p>\n<p><code>sizeof</code> dá o tamanho em bytes de um tipo ou variável. <b>struct</b> com ponteiro usa seta: <code>p-&gt;nota</code> é o mesmo que <code>(*p).nota</code>.</p>\n<p><b>Ponteiro para ponteiro</b>: <code>int **pp</code>. <code>calloc</code> aloca e zera, <code>realloc</code> muda o tamanho.</p>\n<p><b>Buffer overflow</b> é escrever além do vetor. <code>gets</code> não confere o limite e por isso foi removida da linguagem.</p>",
  "nomeCurto": "C: ponteiros",
  "fontes": [
   [
    "educação",
    "cppreference, acesso a membros e ponteiros",
    "https://en.cppreference.com/w/c/language/operator_member_access"
   ],
   [
    "oficial",
    "Debian, manual do malloc, calloc e free",
    "https://manpages.debian.org/bookworm/manpages-dev/malloc.3.en.html"
   ],
   [
    "educação",
    "USP, ponteiros (Feofiloff)",
    "https://www.ime.usp.br/~pf/algoritmos/aulas/pont.html"
   ],
   [
    "educação",
    "USP, alocação dinâmica (Feofiloff)",
    "https://www.ime.usp.br/~pf/algoritmos/aulas/aloca.html"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "struct",
    "em C, junta vários campos em um tipo só",
    "t08-listas"
   ]
  ],
  "videos": [
   {
    "id": "1Hgl4TU8CB0",
    "titulo": "Ponteiros em C",
    "canal": "WR Kits",
    "tempo": "15 min",
    "ano": 2023,
    "topicos": [
     "t08-ponteiros"
    ],
    "mostra": "Endereço de memória e uso do asterisco."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2022, Técnico de TI",
    "numero": 52,
    "resumo": "Aritmética de ponteiros",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Acesso por seta",
    "pergunta": "Em C, p é um ponteiro para uma struct que tem o campo nota. A expressão p-&gt;nota é equivalente a:",
    "opcoes": [
     "(*p).nota",
     "*p.nota",
     "(&p)->nota",
     "p.nota",
     "&p.nota"
    ],
    "resposta": 0,
    "porque": "Os parênteses são necessários, porque o ponto tem prioridade sobre o asterisco.",
    "fonte": [
     "educação",
     "cppreference, acesso a membros e ponteiros",
     "https://en.cppreference.com/w/c/language/operator_member_access"
    ]
   },
   {
    "resumo": "Alocação zerada",
    "pergunta": "Assinale a alternativa com a função de C que reserva memória para 10 inteiros e já preenche tudo com zeros.",
    "opcoes": [
     "sizeof(int[10])",
     "realloc(10, sizeof(int))",
     "malloc(10 * sizeof(int))",
     "calloc(10, sizeof(int))",
     "free(10 * sizeof(int))"
    ],
    "resposta": 3,
    "porque": "malloc deixa lixo na memória. realloc muda o tamanho e free libera.",
    "fonte": [
     "oficial",
     "Debian, manual do malloc, calloc e free",
     "https://manpages.debian.org/bookworm/manpages-dev/malloc.3.en.html"
    ]
   },
   {
    "resumo": "Alterar pelo endereço",
    "pergunta": "Após o trecho <code>int x = 10; int *p = &amp;x; *p = *p + 5;</code>, em C, o valor de x é:",
    "opcoes": [
     "10",
     "o endereço de p",
     "15",
     "5",
     "indefinido"
    ],
    "resposta": 2,
    "porque": "p guarda o endereço de x, e *p é o próprio x. Somar 5 em *p muda x para 15.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Memória não liberada",
    "pergunta": "Um programa em C chama malloc dentro de um laço e nunca chama free. O problema causado é:",
    "opcoes": [
     "erro de compilação",
     "vazamento de memória",
     "divisão por zero",
     "estouro de vetor",
     "conversão automática de tipo"
    ],
    "resposta": 1,
    "porque": "A memória reservada continua ocupada até o programa acabar. O free devolve o bloco quando ele não é mais necessário.",
    "fonte": [
     "oficial",
     "Debian, manual do malloc, calloc e free",
     "https://manpages.debian.org/bookworm/manpages-dev/malloc.3.en.html"
    ]
   },
   {
    "resumo": "Tamanho do texto",
    "pergunta": "Após char s[] = \"REDES\";, em C, os valores de strlen(s) e sizeof(s) são, respectivamente:",
    "opcoes": [
     "5 e 5",
     "6 e 5",
     "6 e 6",
     "5 e 6",
     "5 e 8"
    ],
    "resposta": 3,
    "porque": "O strlen conta só as letras. O vetor ocupa um byte a mais, para o \\0 que marca o fim do texto.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   }
  ]
 },
 {
  "id": "t08-listas",
  "nome": "Listas, pilhas e filas",
  "importancia": 9,
  "prioridade": "alta",
  "frase": "Na pilha o último a entrar é o primeiro a sair. Na fila o primeiro a entrar é o primeiro a sair.",
  "tabela": {
   "titulo": "Vetor e lista encadeada",
   "colunas": [
    "",
    "Vetor",
    "Lista encadeada"
   ],
   "linhas": [
    [
     "Tamanho",
     "fixo",
     "cresce e diminui"
    ],
    [
     "Ir ao item i",
     "direto, O(1)",
     "um por um, O(n)"
    ],
    [
     "Inserir no início",
     "empurra todos, O(n)",
     "muda um ponteiro, O(1)"
    ],
    [
     "Memória",
     "só os dados",
     "dados mais ponteiros"
    ],
    [
     "Posição na memória",
     "contígua",
     "espalhada"
    ]
   ]
  },
  "exemplo": "<p>Operações em uma <b>pilha</b> vazia: push 5, push 8, pop, push 2, push 9, pop. Fica: 5 | 5 8 | 5 | 5 2 | 5 2 9 | <b>5 2</b>. O topo é 2. Se fosse <b>fila</b>, os dois primeiros a sair seriam 5 e 8, e restariam <b>2 e 9</b>.</p>",
  "decorar": [
   "Pilha é LIFO, fila é FIFO.",
   "push e pop são da pilha, enqueue e dequeue são da fila.",
   "Deque insere e remove nas duas pontas.",
   "Lista encadeada usa ponteiros e termina em NULL.",
   "Vetor acessa direto, lista encadeada insere fácil."
  ],
  "pegadinhas": [
   "Trocar LIFO com FIFO.",
   "Dizer que a lista encadeada permite acesso direto por índice.",
   "Dizer que pilha e fila não podem ser feitas com vetor. Podem ser com vetor ou com lista.",
   "Fila de prioridade não segue a ordem de chegada."
  ],
  "figuras": [
   [
    2,
    "<figure class=\"fig\"><figcaption>Entraram A, B e C, nessa ordem</figcaption><div class=\"cards\"><div class=\"cd am\"><b>Pilha</b><div class=\"pilha\"><div class=\"am\"><b>C</b><span><em class=\"alerta\">topo, sai primeiro</em></span></div><div class=\"\"><b>B</b><span></span></div><div class=\"cz\"><b>A</b><span><em>sai por último</em></span></div></div></div><div class=\"cd vd\"><b>Fila</b><div class=\"fluxo\"><div class=\"cx vd\"><div><b>A</b><span>sai primeiro</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx \"><div><b>B</b></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx cz\"><div><b>C</b><span>entrou por último</span></div></div></div></div></div></figure>"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>Lista encadeada simples</figcaption><div class=\"fluxo\"><div class=\"cx cz\"><div><b>início</b><span>ponteiro</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx \"><div><b>10</b><span>próximo</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx \"><div><b>25</b><span>próximo</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx \"><div><b>40</b><span>próximo</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx cz\"><div><b>NULL</b><span>fim</span></div></div></div></figure>"
   ],
   [
    5,
    "tab"
   ]
  ],
  "explicacao": "<p>A <b>pilha</b> é como pratos empilhados: você põe e tira só do <b>topo</b>. É <b>LIFO</b> (last in, first out). As operações são <b>push</b> (empilhar) e <b>pop</b> (desempilhar). Usos: desfazer (Ctrl+Z), botão voltar, chamadas de função.</p>\n<p>Conferir parênteses de uma expressão é uso clássico de pilha.</p>\n\n<p>A <b>fila</b> é a do banco: entra no fim e sai no começo. É <b>FIFO</b> (first in, first out). As operações são <b>enqueue</b> (enfileirar) e <b>dequeue</b> (desenfileirar). Usos: impressão, atendimento, processos prontos.</p>\n\n<p>O <b>deque</b> é uma fila com as duas pontas abertas: insere e remove em <b>ambas as extremidades</b>. A <b>fila circular</b> liga o fim ao começo do vetor, para reaproveitar espaço. A <b>fila de prioridade</b> atende o mais importante, não o mais antigo.</p>\n\n<p>A <b>lista encadeada</b> guarda os itens em <b>nós</b> espalhados pela memória. Cada nó tem o dado e um <b>ponteiro</b> para o próximo, como uma caça ao tesouro em que cada pista leva à seguinte. O último aponta para <b>NULL</b>.</p>\n\n<p>Na lista <b>duplamente encadeada</b> cada nó aponta também para o anterior, e dá para andar nos dois sentidos. Na <b>circular</b> o último aponta para o primeiro.</p>\n<p><b>Overflow</b>: inserir em estrutura cheia. <b>Underflow</b>: remover de estrutura vazia. São estruturas <b>lineares</b>: vetor, lista, pilha, fila, deque. <b>Não lineares</b>: árvore e grafo.</p>\n<p><b>Alocação estática</b> define o tamanho na compilação. <b>Dinâmica</b> usa <code>malloc</code> durante a execução. <b>Registro</b> (struct) junta campos de tipos diferentes: <code>struct aluno { int rga; float nota; };</code>.</p>\n<p>A <b>notação pós-fixa</b> (polonesa reversa) é calculada com pilha: 3 4 + 2 * dá 14.</p>",
  "nomeCurto": "Pilhas e filas",
  "fontes": [
   [
    "educação",
    "USP, pilhas (Feofiloff)",
    "https://www.ime.usp.br/~pf/algoritmos/aulas/pilha.html"
   ],
   [
    "educação",
    "Wikipédia em inglês, pilha vazia e underflow",
    "https://en.wikipedia.org/wiki/Stack_(abstract_data_type)"
   ],
   [
    "educação",
    "USP, filas (Feofiloff)",
    "https://www.ime.usp.br/~pf/algoritmos/aulas/fila.html"
   ],
   [
    "educação",
    "USP, listas encadeadas (Feofiloff)",
    "https://www.ime.usp.br/~pf/algoritmos/aulas/lista.html"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "OwiHoj-mAi8",
    "titulo": "Listas, pilhas e filas",
    "canal": "Bóson Treinamentos",
    "tempo": "15 min",
    "ano": 2022,
    "topicos": [
     "t08-listas"
    ],
    "mostra": "A diferença entre as três, com LIFO e FIFO."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2020, Técnico de TI",
    "numero": 43,
    "resumo": "Inserção e remoção nas duas pontas",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2020, Técnico de TI",
    "numero": 50,
    "resumo": "Primeiro a entrar, primeiro a sair",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Notação pós-fixa",
    "pergunta": "Usando uma pilha, o resultado da expressão em notação pós-fixa 5 1 2 + 4 * + é:",
    "opcoes": [
     "14",
     "27",
     "32",
     "17",
     "20"
    ],
    "resposta": 3,
    "porque": "1 + 2 = 3. 3 x 4 = 12. 5 + 12 = 17.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Overflow e underflow",
    "pergunta": "Um programa tenta retirar um elemento de uma pilha vazia. Essa situação é chamada de:",
    "opcoes": [
     "deadlock",
     "desbalanceamento",
     "colisão",
     "overflow",
     "underflow"
    ],
    "resposta": 4,
    "porque": "Overflow é o contrário: inserir em estrutura cheia. Colisão ocorre em tabela hash.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, pilha vazia e underflow",
     "https://en.wikipedia.org/wiki/Stack_(abstract_data_type)"
    ]
   },
   {
    "resumo": "Topo da pilha",
    "pergunta": "Em uma pilha vazia, foram feitas as operações: push 3, push 7, pop, push 5, push 9, pop, pop. O elemento no topo é:",
    "opcoes": [
     "5",
     "3",
     "7",
     "9",
     "nenhum, a pilha está vazia"
    ],
    "resposta": 1,
    "porque": "Depois do primeiro pop, sai o 7. Entram 5 e 9, e saem 9 e 5. Sobra o 3.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Começo da fila",
    "pergunta": "Em uma fila vazia, entram A, B e C, sai um elemento, entra D e sai mais um. O próximo a sair é:",
    "opcoes": [
     "A",
     "B",
     "D",
     "nenhum, a fila está vazia",
     "C"
    ],
    "resposta": 4,
    "porque": "Saem primeiro A e depois B, na ordem de chegada. Restam C e D.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Inserir no início",
    "pergunta": "Inserir um elemento no início de uma lista encadeada com um milhão de nós é rápido porque:",
    "opcoes": [
     "todos os nós são deslocados de uma vez",
     "a lista é ordenada antes",
     "basta mudar o ponteiro de início e o do novo nó",
     "os nós ficam em posições vizinhas da memória",
     "o acesso é feito pelo índice"
    ],
    "resposta": 2,
    "porque": "O custo não depende do tamanho da lista. Em um vetor, seria preciso empurrar todos os elementos.",
    "fonte": [
     "educação",
     "USP, listas encadeadas (Feofiloff)",
     "https://www.ime.usp.br/~pf/algoritmos/aulas/lista.html"
    ]
   }
  ]
 },
 {
  "id": "t08-arvores",
  "nome": "Árvores e grafos",
  "importancia": 7,
  "prioridade": "alta",
  "frase": "Árvore é uma hierarquia que parte de uma raiz. Grafo é um conjunto de pontos ligados de qualquer jeito.",
  "tabela": {
   "titulo": "Percursos na árvore da figura",
   "colunas": [
    "Percurso",
    "Ordem",
    "Resultado"
   ],
   "linhas": [
    [
     "Pré-ordem",
     "raiz, esq, dir",
     "7 1 0 5 4 6 9 8 11"
    ],
    [
     "Em ordem",
     "esq, raiz, dir",
     "0 1 4 5 6 7 8 9 11"
    ],
    [
     "Pós-ordem",
     "esq, dir, raiz",
     "0 4 6 5 1 8 11 9 7"
    ],
    [
     "Em largura",
     "nível por nível",
     "7 1 9 0 5 8 11 4 6"
    ]
   ]
  },
  "exemplo": "<p>Inserindo 50, 30, 70, 20, 40 em uma árvore de busca: 50 é a raiz, 30 vai à esquerda, 70 à direita, 20 à esquerda do 30, 40 à direita do 30. Em ordem sai <b>20 30 40 50 70</b>: o percurso em ordem de uma árvore de busca sempre sai <b>ordenado</b>.</p>",
  "decorar": [
   "Pré, em, pós: diz quando a raiz é visitada.",
   "Pós-ordem termina na raiz, pré-ordem começa nela.",
   "Em ordem na árvore de busca sai crescente.",
   "Folha tem grau 0.",
   "Matriz de adjacência: linha é origem, coluna é destino."
  ],
  "pegadinhas": [
   "Contar a altura em nós em vez de ligações. A FAPEC contou ligações em 2022.",
   "Chamar de irmãos nós do mesmo nível com pais diferentes. Irmãos têm o mesmo pai.",
   "Trocar linha com coluna na matriz de adjacência.",
   "Toda árvore é um grafo, mas nem todo grafo é árvore."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Uma árvore binária de busca</figcaption><svg viewBox=\"0 0 440 250\" role=\"img\" aria-label=\"Árvore binária: raiz 7; filhos de 7 são 1 e 9; filhos de 1 são 0 e 5; filhos de 5 são 4 e 6; filhos de 9 são 8 e 11\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\"><g stroke=\"#a99bd3\" stroke-width=\"2\"><path d=\"M220 25L110 85M220 25L330 85M110 85L50 150M110 85L170 150M330 85L280 150M330 85L390 150M170 150L130 215M170 150L210 215\"/></g><circle cx=\"220\" cy=\"25\" r=\"17\" fill=\"#4a3f6b\"/><text x=\"220\" y=\"30\" fill=\"#fff\" font-size=\"15\" text-anchor=\"middle\">7</text><circle cx=\"110\" cy=\"85\" r=\"17\" fill=\"#4a3f6b\"/><text x=\"110\" y=\"90\" fill=\"#fff\" font-size=\"15\" text-anchor=\"middle\">1</text><circle cx=\"330\" cy=\"85\" r=\"17\" fill=\"#4a3f6b\"/><text x=\"330\" y=\"90\" fill=\"#fff\" font-size=\"15\" text-anchor=\"middle\">9</text><circle cx=\"50\" cy=\"150\" r=\"17\" fill=\"#4a3f6b\"/><text x=\"50\" y=\"155\" fill=\"#fff\" font-size=\"15\" text-anchor=\"middle\">0</text><circle cx=\"170\" cy=\"150\" r=\"17\" fill=\"#4a3f6b\"/><text x=\"170\" y=\"155\" fill=\"#fff\" font-size=\"15\" text-anchor=\"middle\">5</text><circle cx=\"280\" cy=\"150\" r=\"17\" fill=\"#4a3f6b\"/><text x=\"280\" y=\"155\" fill=\"#fff\" font-size=\"15\" text-anchor=\"middle\">8</text><circle cx=\"390\" cy=\"150\" r=\"17\" fill=\"#4a3f6b\"/><text x=\"390\" y=\"155\" fill=\"#fff\" font-size=\"15\" text-anchor=\"middle\">11</text><circle cx=\"130\" cy=\"215\" r=\"17\" fill=\"#4a3f6b\"/><text x=\"130\" y=\"220\" fill=\"#fff\" font-size=\"15\" text-anchor=\"middle\">4</text><circle cx=\"210\" cy=\"215\" r=\"17\" fill=\"#4a3f6b\"/><text x=\"210\" y=\"220\" fill=\"#fff\" font-size=\"15\" text-anchor=\"middle\">6</text></svg><p class=\"leg\">Raiz 7. Folhas: 0, 4, 6, 8 e 11.</p></figure>"
   ],
   [
    4,
    "tab"
   ],
   [
    5,
    "<figure class=\"fig\"><figcaption>Grafo e sua matriz</figcaption><svg viewBox=\"0 0 340 220\" role=\"img\" aria-label=\"Grafo dirigido: 1 para 1, 1 para 2, 1 para 4, 2 para 3, 2 para 4, 3 para 1, 4 para 3\" style=\"width:100%;max-width:340px;display:block;margin:8px auto\"><defs><marker id=\"setaG\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path d=\"M0 0L8 4L0 8z\" fill=\"#a99bd3\"/></marker></defs><g stroke=\"#a99bd3\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#setaG)\"><path d=\"M88 45H260\"/><path d=\"M85 55L265 150\"/><path d=\"M266 58L136 178\"/><path d=\"M280 63V140\"/><path d=\"M262 163L140 186\"/><path d=\"M116 173L77 64\"/><path d=\"M57 34A22 22 0 1 0 54 52\"/></g><circle cx=\"70\" cy=\"45\" r=\"17\" fill=\"#4a3f6b\"/><text x=\"70\" y=\"50\" fill=\"#fff\" font-size=\"15\" text-anchor=\"middle\">1</text><circle cx=\"280\" cy=\"45\" r=\"17\" fill=\"#4a3f6b\"/><text x=\"280\" y=\"50\" fill=\"#fff\" font-size=\"15\" text-anchor=\"middle\">2</text><circle cx=\"122\" cy=\"190\" r=\"17\" fill=\"#4a3f6b\"/><text x=\"122\" y=\"195\" fill=\"#fff\" font-size=\"15\" text-anchor=\"middle\">3</text><circle cx=\"280\" cy=\"160\" r=\"17\" fill=\"#4a3f6b\"/><text x=\"280\" y=\"165\" fill=\"#fff\" font-size=\"15\" text-anchor=\"middle\">4</text></svg><table class=\"regra\"><tr><th>de \\ para</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><td>1</td><td class=\"x\">1</td><td class=\"x\">1</td><td>0</td><td class=\"x\">1</td></tr><tr><td>2</td><td>0</td><td>0</td><td class=\"x\">1</td><td class=\"x\">1</td></tr><tr><td>3</td><td class=\"x\">1</td><td>0</td><td>0</td><td>0</td></tr><tr><td>4</td><td>0</td><td>0</td><td class=\"x\">1</td><td>0</td></tr></table><p class=\"leg\">O 1 na diagonal é o laço do vértice 1 para ele mesmo.</p></figure>"
   ]
  ],
  "explicacao": "<p>Uma <b>árvore</b> parece um organograma. O de cima é a <b>raiz</b>. Quem tem abaixo é <b>pai</b>, quem está abaixo é <b>filho</b>, filhos do mesmo pai são <b>irmãos</b>, e quem não tem filhos é <b>folha</b>.</p>\n\n<p>Três medidas aparecem em prova. <b>Grau de um nó</b> é o número de filhos: folha tem grau 0. <b>Nível</b> é a distância até a raiz, que costuma ser nível 0. <b>Altura</b> é o caminho mais longo da raiz até uma folha, contado em ligações. Na figura: 7, 1, 5, 4 são 3 ligações, então <b>altura 3</b>.</p>\n\n<p>Na <b>árvore binária</b>, cada nó tem no máximo 2 filhos. Na <b>árvore binária de busca</b>, tudo à <b>esquerda é menor</b> e tudo à <b>direita é maior</b>. Procurar é decidir um lado a cada passo, o que é rápido se a árvore estiver equilibrada.</p>\n<p><b>AVL</b> é a árvore que se equilibra sozinha: a diferença de altura entre os lados é no máximo 1. <b>Heap</b>: no máximo, o pai é sempre maior que os filhos. Base da fila de prioridade.</p>\n\n<p>Percorrer é visitar todos. O nome diz <b>quando a raiz</b> é visitada: <b>pré-ordem</b> é raiz, esquerda, direita. <b>Em ordem</b> é esquerda, raiz, direita. <b>Pós-ordem</b> é esquerda, direita, raiz.</p>\n\n<p>O <b>grafo</b> é formado por <b>vértices</b> (pontos) e <b>arestas</b> (ligações), sem hierarquia: mapa de cidades, rede social. No <b>dirigido</b>, a aresta tem sentido, como rua de mão única. Pode ser guardado em <b>lista de adjacência</b> (cada vértice com seus vizinhos) ou em <b>matriz de adjacência</b>: linha é a origem, coluna é o destino, e 1 indica que existe a ligação.</p>\n<p><b>Árvore B</b> tem muitos filhos por nó e é usada em índices de banco de dados. Busca em grafo: em <b>largura</b> (BFS) usa <b>fila</b>, em <b>profundidade</b> (DFS) usa <b>pilha</b> ou recursão.</p>\n<p><b>Dijkstra</b> acha o caminho mínimo quando os pesos não são negativos. Uma árvore com n nós tem <b>n - 1</b> ligações.</p>",
  "nomeCurto": "Árvores e grafos",
  "fontes": [
   [
    "educação",
    "USP, busca em largura (Feofiloff)",
    "https://www.ime.usp.br/~pf/algoritmos_para_grafos/aulas/bfs.html"
   ],
   [
    "educação",
    "Wikipédia, árvore binária",
    "https://pt.wikipedia.org/wiki/%C3%81rvore_bin%C3%A1ria"
   ],
   [
    "educação",
    "USP, árvores binárias (Feofiloff)",
    "https://www.ime.usp.br/~pf/algoritmos/aulas/bint.html"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "D48V-yGNrN0",
    "titulo": "Árvores binárias",
    "canal": "Fernando Emilio Puntel",
    "tempo": "10 min",
    "ano": 2025,
    "topicos": [
     "t08-arvores"
    ],
    "mostra": "Raiz, folhas e os lados esquerdo e direito."
   },
   {
    "id": "4W8bTrDmpck",
    "titulo": "Grafos em 12 minutos",
    "canal": "Fernando Emilio Puntel",
    "tempo": "12 min",
    "ano": 2025,
    "topicos": [
     "t08-arvores"
    ],
    "mostra": "Vértices, arestas, grau e direção."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2022, Técnico de TI",
    "numero": 47,
    "resumo": "Matriz de adjacência de um grafo",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2022, Técnico de TI",
    "numero": 48,
    "resumo": "Altura, irmãos e grau",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2022, Técnico de TI",
    "numero": 49,
    "resumo": "Percurso em pós-ordem",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Busca em largura",
    "pergunta": "Para percorrer um grafo por níveis, visitando primeiro todos os vizinhos do vértice inicial, usa-se a busca em largura (BFS). A estrutura auxiliar dela é a:",
    "opcoes": [
     "pilha",
     "árvore AVL",
     "matriz identidade",
     "fila",
     "tabela hash"
    ],
    "resposta": 3,
    "porque": "BFS usa fila. DFS, a busca em profundidade, usa pilha ou recursão.",
    "fonte": [
     "educação",
     "USP, busca em largura (Feofiloff)",
     "https://www.ime.usp.br/~pf/algoritmos_para_grafos/aulas/bfs.html"
    ]
   },
   {
    "resumo": "Ligações em uma árvore",
    "pergunta": "Uma árvore tem 25 nós. O número de ligações (arestas) dessa árvore é:",
    "opcoes": [
     "26",
     "24",
     "25",
     "50",
     "12"
    ],
    "resposta": 1,
    "porque": "Toda árvore com n nós tem n - 1 ligações, porque cada nó, menos a raiz, tem um pai.",
    "fonte": [
     "educação",
     "Wikipédia, árvore binária",
     "https://pt.wikipedia.org/wiki/%C3%81rvore_bin%C3%A1ria"
    ]
   },
   {
    "resumo": "Árvore de busca em pré-ordem",
    "pergunta": "Em uma árvore binária de busca vazia, inserem-se 50, 30, 70, 20 e 40, nessa ordem. O percurso em PRÉ-ORDEM é:",
    "opcoes": [
     "50, 30, 20, 40, 70",
     "20, 30, 40, 50, 70",
     "20, 40, 30, 70, 50",
     "50, 30, 70, 20, 40",
     "70, 50, 40, 30, 20"
    ],
    "resposta": 0,
    "porque": "Pré-ordem visita raiz, esquerda e direita. A lista crescente é a em ordem, e a que termina em 50 é a pós-ordem.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Máximo de nós",
    "pergunta": "Uma árvore binária tem altura 3, contada em ligações da raiz até a folha mais distante. O número MÁXIMO de nós é:",
    "opcoes": [
     "7",
     "8",
     "14",
     "15",
     "31"
    ],
    "resposta": 3,
    "porque": "Os níveis podem ter 1, 2, 4 e 8 nós. A soma é 15, ou 2 elevado a 4, menos 1.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Soma dos graus",
    "pergunta": "Um grafo não dirigido tem 6 arestas. A soma dos graus de todos os seus vértices é:",
    "opcoes": [
     "3",
     "12",
     "5",
     "6",
     "36"
    ],
    "resposta": 1,
    "porque": "Cada aresta conta uma vez em cada ponta, então a soma é sempre o dobro do número de arestas.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   }
  ]
 },
 {
  "id": "t08-carq",
  "nome": "Arquivos em C",
  "importancia": 5,
  "prioridade": "média",
  "frase": "Trabalhar com arquivo tem três passos: abrir com fopen, ler ou gravar, e fechar com fclose.",
  "tabela": {
   "titulo": "Modos do fopen",
   "colunas": [
    "Modo",
    "Faz",
    "Se não existe",
    "Se já existe"
   ],
   "linhas": [
    [
     "\"r\"",
     "lê",
     "erro (NULL)",
     "abre no início"
    ],
    [
     "\"w\"",
     "grava",
     "cria",
     "apaga o conteúdo"
    ],
    [
     "\"a\"",
     "acrescenta no fim",
     "cria",
     "mantém o conteúdo"
    ],
    [
     "\"r+\"",
     "lê e grava",
     "erro",
     "mantém"
    ],
    [
     "\"w+\"",
     "lê e grava",
     "cria",
     "apaga o conteúdo"
    ],
    [
     "\"a+\"",
     "lê e acrescenta",
     "cria",
     "mantém"
    ]
   ]
  },
  "exemplo": "<p>Um programa de log usa <code>fopen(\"log.txt\", \"w\")</code> e o arquivo sempre tem só a última linha. O <b>\"w\" apaga tudo</b> a cada abertura. Trocando por <b>\"a\"</b>, as linhas novas vão para o fim e o histórico fica.</p>",
  "decorar": [
   "fopen, usar, fclose.",
   "r lê, w apaga e grava, a acrescenta.",
   "fopen devolve NULL quando falha.",
   "fprintf e fscanf são de texto, fread e fwrite de binário.",
   "EOF indica o fim do arquivo."
  ],
  "pegadinhas": [
   "Achar que \"w\" preserva o que havia.",
   "Achar que \"r\" cria o arquivo.",
   "Usar while (!feof(f)) sem conferir a leitura: a última linha pode ser processada duas vezes.",
   "Esquecer o fclose pode perder dados que estavam no buffer."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Vida de um arquivo no programa</figcaption><div class=\"fluxo\"><div class=\"cx am\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 6h6l2 2.500h10V19H3z\"/></svg><div><b>Abrir</b><span>fopen</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vm\"><div><b>Conferir</b><span>deu NULL?</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>Ler ou gravar</b><span>fscanf, fprintf</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>Fechar</b><span>fclose</span></div></div></div></figure>"
   ],
   [
    1,
    "tab"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>Gravar e depois ler</figcaption><pre class=\"cod\">#include &lt;stdio.h&gt;\nint main() {\n    FILE *f = fopen(\"notas.txt\", \"w\");\n    if (f == NULL) { printf(\"Erro ao abrir\"); return 1; }\n    fprintf(f, \"%s %.1f\\n\", \"Ana\", 8.5);\n    fclose(f);\n\n    char nome[30]; float nota;\n    f = fopen(\"notas.txt\", \"r\");\n    if (f == NULL) return 1;\n    while (fscanf(f, \"%29s %f\", nome, &amp;nota) == 2)\n        printf(\"%s tirou %.1f\\n\", nome, nota);\n    fclose(f);\n    return 0;\n}</pre><p class=\"leg\">O fscanf devolve quantos itens conseguiu ler. Quando não lê os 2, o laço termina.</p></figure>"
   ]
  ],
  "explicacao": "<p>Variáveis somem quando o programa fecha. Para guardar de verdade, use <b>arquivo</b>. Em C ele é representado por um ponteiro do tipo <code>FILE *</code>, e os passos são sempre os mesmos.</p>\n\n<p>O <code>fopen</code> recebe o nome e o <b>modo</b>. Se falhar (arquivo não existe, sem permissão), devolve <b>NULL</b>. Conferir isso evita que o programa quebre.</p>\n\n<p>O <code>fclose</code> não é enfeite. Os dados passam antes por um <b>buffer</b>, e só o fechamento garante que tudo foi para o disco.</p>\n\n<p>Arquivo de <b>texto</b> guarda caracteres legíveis. Arquivo <b>binário</b> guarda os bytes como estão na memória: é menor, mais rápido e exige o <b>b</b> no modo, com <code>fread</code> e <code>fwrite</code>.</p>\n<p>Outras funções: <code>fgetc</code> e <code>fputc</code> (um caractere), <code>fgets</code> e <code>fputs</code> (uma linha). <code>fseek</code> move a posição, <code>ftell</code> diz onde está e <code>rewind</code> volta ao início.</p>\n<p><code>remove(\"a.txt\")</code> apaga e <code>rename</code> renomeia. Todo programa já nasce com três fluxos abertos: <b>stdin</b> (teclado), <b>stdout</b> (tela) e <b>stderr</b> (erros).</p>\n<p>Em pseudocódigo o raciocínio é igual: abrir, enquanto não for fim de arquivo, ler, fechar.</p>",
  "nomeCurto": "Arquivos em C",
  "fontes": [
   [
    "oficial",
    "Debian, manual do fluxos padrão",
    "https://manpages.debian.org/bookworm/manpages-dev/stdin.3.en.html"
   ],
   [
    "oficial",
    "Debian, manual do fseek e rewind",
    "https://manpages.debian.org/bookworm/manpages-dev/fseek.3.en.html"
   ],
   [
    "oficial",
    "Debian, manual do fopen",
    "https://manpages.debian.org/bookworm/manpages-dev/fopen.3.en.html"
   ],
   [
    "oficial",
    "Debian, manual do printf",
    "https://manpages.debian.org/bookworm/manpages-dev/printf.3.en.html"
   ],
   [
    "educação",
    "USP, entrada e saída (Feofiloff)",
    "https://www.ime.usp.br/~pf/algoritmos/aulas/io.html"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "b311Bjae6sE",
    "titulo": "Abrir e fechar arquivos em C",
    "canal": "Prof Romerson Oliveira",
    "tempo": "19 min",
    "ano": 2020,
    "topicos": [
     "t08-carq"
    ],
    "mostra": "Ponteiro de arquivo, fopen e fclose. Os outros comandos estão na explicação."
   }
  ],
  "jaCaiu": [],
  "criados": [
   {
    "resumo": "Fluxos padrão",
    "pergunta": "Todo programa em C inicia com três fluxos já abertos. O destinado às mensagens de erro é o:",
    "opcoes": [
     "EOF",
     "stdout",
     "stdlib",
     "stdin",
     "stderr"
    ],
    "resposta": 4,
    "porque": "stdin é a entrada, stdout é a saída normal. stdlib é biblioteca e EOF marca fim de arquivo.",
    "fonte": [
     "oficial",
     "Debian, manual do fluxos padrão",
     "https://manpages.debian.org/bookworm/manpages-dev/stdin.3.en.html"
    ]
   },
   {
    "resumo": "Posição no arquivo",
    "pergunta": "Um programa em C leu um arquivo até o final e precisa lê-lo de novo desde o início, sem fechá-lo. A função adequada é:",
    "opcoes": [
     "fputs",
     "rewind",
     "remove",
     "ftell",
     "rename"
    ],
    "resposta": 1,
    "porque": "rewind volta ao início, o mesmo que fseek para a posição 0. ftell só informa a posição.",
    "fonte": [
     "oficial",
     "Debian, manual do fseek e rewind",
     "https://manpages.debian.org/bookworm/manpages-dev/fseek.3.en.html"
    ]
   },
   {
    "resumo": "Modo de abertura que apaga",
    "pergunta": "Um arquivo com 200 linhas foi aberto em C com <code>fopen(\"dados.txt\", \"w\")</code>. O efeito é:",
    "opcoes": [
     "o conteúdo é mantido e a escrita começa no fim",
     "o arquivo só pode ser lido",
     "ocorre erro porque o arquivo já existe",
     "o arquivo é copiado",
     "o conteúdo anterior é apagado"
    ],
    "resposta": 4,
    "porque": "O modo w cria o arquivo ou zera o que já existe. Para acrescentar no fim, usa-se o modo a.",
    "fonte": [
     "oficial",
     "Debian, manual do fopen",
     "https://manpages.debian.org/bookworm/manpages-dev/fopen.3.en.html"
    ]
   },
   {
    "resumo": "Teste após abrir",
    "pergunta": "Em C, a função fopen devolve NULL quando:",
    "opcoes": [
     "o arquivo está vazio",
     "a leitura chegou ao fim",
     "o arquivo não pôde ser aberto",
     "o arquivo foi fechado com sucesso",
     "o texto tem acentos"
    ],
    "resposta": 2,
    "porque": "Pode faltar o arquivo ou a permissão. Por isso se testa o retorno antes de ler ou gravar.",
    "fonte": [
     "oficial",
     "Debian, manual do fopen",
     "https://manpages.debian.org/bookworm/manpages-dev/fopen.3.en.html"
    ]
   },
   {
    "resumo": "Formato na impressão",
    "pergunta": "Em C, para mostrar o valor 3.14159 com duas casas decimais, usa-se:",
    "opcoes": [
     "printf(\"%.2f\", x)",
     "printf(\"%2d\", x)",
     "printf(\"%s\", x)",
     "scanf(\"%.2f\", x)",
     "printf(\"%c\", x)"
    ],
    "resposta": 0,
    "porque": "%f é para números reais e .2 define as casas decimais. O %d é para inteiros, %s para textos e %c para um caractere.",
    "fonte": [
     "oficial",
     "Debian, manual do printf",
     "https://manpages.debian.org/bookworm/manpages-dev/printf.3.en.html"
    ]
   }
  ]
 }
];
