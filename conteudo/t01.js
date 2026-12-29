// 01. Organização, Arquitetura e Sistemas de Numeração
window.TOPICOS.t01 = [
 {
  "id": "t01-bases",
  "nome": "Sistemas de numeração e conversão entre bases",
  "nomeCurto": "Bases numéricas",
  "importancia": 10,
  "prioridade": "alta",
  "frase": "Mudar de base é só escrever a mesma quantidade com outro conjunto de dígitos, e é o assunto deste tema que a FAPEC mais cobra.",
  "explicacao": "\n<p>Uma <b>base</b> é a quantidade de dígitos diferentes que um sistema usa para escrever números. No <b>decimal</b> (base 10) temos dez dígitos, de 0 a 9. No <b>binário</b> (base 2), só 0 e 1. No <b>octal</b> (base 8), de 0 a 7. No <b>hexadecimal</b> (base 16), de 0 a 9 e depois A, B, C, D, E, F, que valem 10, 11, 12, 13, 14 e 15. O computador usa binário porque é fácil para um circuito distinguir dois estados, como ligado e desligado.</p>\n\n<p>Todas funcionam do mesmo jeito: cada casa tem um <b>peso</b>, que é a base elevada à posição, contando da direita e começando em zero. No decimal, 352 é 3×100 + 5×10 + 2×1. No binário os pesos são 1, 2, 4, 8, 16, 32 e assim por diante. Então, para passar <b>de qualquer base para decimal</b>, multiplique cada dígito pelo peso da casa e some tudo. Vale até para bases estranhas, como a base 5 que já caiu.</p>\n<p><b>Fração decimal para binário</b>: multiplique por 2 e vá anotando a parte inteira. 0,625: 1,25 (1), 0,5 (0), 1,0 (1). Resultado: 0,101.</p>\n\n<p>Depois da vírgula os pesos continuam caindo pela metade: no binário, a primeira casa vale 1/2 (0,5), a segunda vale 1/4 (0,25), a terceira vale 1/8 (0,125). A parte antes da vírgula se resolve igual a antes, e no fim você soma as duas partes.</p>\n\n<p>Para ir <b>de decimal para outra base</b>, divida o número pela base várias vezes e guarde os restos, até o quociente chegar a zero. O resultado são os restos lidos <b>de baixo para cima</b>, do último para o primeiro. É como trocar dinheiro: o que não completa uma nota maior sobra como troco naquela casa.</p>\n\n<p>Entre binário e hexadecimal existe um atalho, porque 16 é 2 elevado a 4: <b>cada dígito hexadecimal corresponde a exatamente 4 bits</b>. Basta separar o binário em grupos de 4, da direita para a esquerda, e trocar cada grupo. No octal, que é 2 elevado a 3, os grupos são de <b>3 bits</b>. Se faltar bit no grupo da esquerda, complete com zeros.</p>\n\n<p>Dois conceitos fecham o assunto. Com <b>n bits</b> dá para formar 2 elevado a n combinações, e como a contagem começa no zero, o <b>maior número é 2 elevado a n, menos 1</b>. E o dígito mais à direita é o <b>menos significativo</b> (LSB, do inglês least significant bit), porque é o que menos pesa. O mais à esquerda é o <b>mais significativo</b> (MSB).</p>\n<p><b>Somar em hexadecimal</b>: igual ao decimal, mas o vai um acontece no 16. 9 + 8 = 17, que é 11 em hexa. F + 1 = 10. Nem toda fração cabe: <b>0,1 decimal</b> vira dízima em binário. Por isso o computador erra centavos.</p>\n<p>Potência de 2 em binário é 1 seguido de zeros. 64 é 1000000. Número ímpar sempre termina em 1. Octal para hexa: passe pelo binário, é o caminho mais curto.</p>\n<p>Notação: <b>0b</b> é binário, <b>0o</b> ou 0 na frente é octal, <b>0x</b> é hexadecimal.</p>",
  "tabela": {
   "titulo": "De 0 a 15 nas quatro bases",
   "colunas": [
    "Decimal",
    "Binário",
    "Octal",
    "Hexa"
   ],
   "linhas": [
    [
     "0",
     "0000",
     "0",
     "0"
    ],
    [
     "1",
     "0001",
     "1",
     "1"
    ],
    [
     "2",
     "0010",
     "2",
     "2"
    ],
    [
     "3",
     "0011",
     "3",
     "3"
    ],
    [
     "4",
     "0100",
     "4",
     "4"
    ],
    [
     "5",
     "0101",
     "5",
     "5"
    ],
    [
     "6",
     "0110",
     "6",
     "6"
    ],
    [
     "7",
     "0111",
     "7",
     "7"
    ],
    [
     "8",
     "1000",
     "10",
     "8"
    ],
    [
     "9",
     "1001",
     "11",
     "9"
    ],
    [
     "10",
     "1010",
     "12",
     "A"
    ],
    [
     "11",
     "1011",
     "13",
     "B"
    ],
    [
     "12",
     "1100",
     "14",
     "C"
    ],
    [
     "13",
     "1101",
     "15",
     "D"
    ],
    [
     "14",
     "1110",
     "16",
     "E"
    ],
    [
     "15",
     "1111",
     "17",
     "F"
    ]
   ]
  },
  "exemplo": "\n<p><b>Converter 156 para binário e hexadecimal.</b></p>\n<p>Pelo método dos pesos: 156 cabe em 128, sobram 28. Não cabe 64 nem 32. Cabe 16, sobram 12. Cabe 8, sobram 4. Cabe 4, sobra 0. Ligando as casas 128, 16, 8 e 4: <code>10011100</code>.</p>\n<p>Para hexadecimal, separe em grupos de 4: <code>1001 1100</code>. O grupo 1001 vale 9, o grupo 1100 vale 12, que é C. Resultado: <code>9C</code>.</p>\n<p>Conferindo: 9×16 + 12 = 144 + 12 = <b>156</b>. Sempre faça essa volta quando sobrar tempo na prova.</p>",
  "decorar": [
   "Pesos do binário: 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024.",
   "Hexa: A=10, B=11, C=12, D=13, E=14, F=15.",
   "1 dígito hexa = 4 bits. 1 dígito octal = 3 bits.",
   "De qualquer base para decimal: multiplica pelos pesos e soma. De decimal para outra base: divide e lê os restos de baixo para cima.",
   "Maior número com n bits: 2 elevado a n, menos 1. Com 8 bits, 255. Com 10 bits, 1023. Com 12 bits, 4095.",
   "Depois da vírgula, em binário: 0,5, depois 0,25, depois 0,125."
  ],
  "pegadinhas": [
   "Ler os restos na ordem em que apareceram. O correto é do último para o primeiro.",
   "Dizer que o maior número com 12 bits é 4096. São 4096 combinações, mas o maior valor é 4095, porque o zero ocupa uma delas.",
   "Trocar as bases na alternativa: 25 em decimal é 11001 em binário e 31 em octal. A banca escreve o número certo com a base errada.",
   "Achar que 100 em decimal é 100 em hexadecimal. O 100 hexadecimal vale 256.",
   "Agrupar os bits da esquerda para a direita. O agrupamento começa sempre pela direita.",
   "Dígito que não existe na base: um número octal não pode ter 8 nem 9, um binário não pode ter 2."
  ],
  "figuras": [
   [
    0,
    "tab"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>Binário para decimal: 11001</figcaption><div class=\"casas\"><div class=\"\"><small>16</small><b>1</b><span>16</span></div><div class=\"\"><small>8</small><b>1</b><span>8</span></div><div class=\"apaga\"><small>4</small><b>0</b><span>0</span></div><div class=\"apaga\"><small>2</small><b>0</b><span>0</span></div><div class=\"\"><small>1</small><b>1</b><span>1</span></div></div><p class=\"leg\">Some só as casas ligadas: 16 + 8 + 1 = <b>25</b>.</p></figure>"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>O mesmo método na base 5: 1342</figcaption><div class=\"casas\"><div class=\"\"><small>125</small><b>1</b><span>125</span></div><div class=\"\"><small>25</small><b>3</b><span>75</span></div><div class=\"\"><small>5</small><b>4</b><span>20</span></div><div class=\"\"><small>1</small><b>2</b><span>2</span></div></div><p class=\"leg\">125 + 75 + 20 + 2 = <b>222</b>. É a questão 43 da UFGD 2025.</p></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Com vírgula: 10100,11</figcaption><div class=\"casas\"><div class=\"\"><small>16</small><b>1</b><span>16</span></div><div class=\"apaga\"><small>8</small><b>0</b><span>0</span></div><div class=\"\"><small>4</small><b>1</b><span>4</span></div><div class=\"apaga\"><small>2</small><b>0</b><span>0</span></div><div class=\"apaga\"><small>1</small><b>0</b><span>0</span></div><div class=\"\"><small>½</small><b>1</b><span>0,5</span></div><div class=\"\"><small>¼</small><b>1</b><span>0,25</span></div></div><p class=\"leg\">20 antes da vírgula e 0,75 depois: <b>20,75</b>. É a questão 31 da UFMS 2020.</p></figure>"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>Decimal para binário: 25</figcaption><div class=\"divs\"><div class=\"cab\"><span>Conta</span><span>Quociente</span><span>Resto</span></div><div><code>25 ÷ 2</code><code>12</code><b>1</b></div><div><code>12 ÷ 2</code><code>6</code><b>0</b></div><div><code>6 ÷ 2</code><code>3</code><b>0</b></div><div><code>3 ÷ 2</code><code>1</code><b>1</b></div><div><code>1 ÷ 2</code><code>0</code><b>1</b></div><p>↑ leia os restos de baixo para cima: <b>11001</b></p></div><p class=\"leg\">Para octal divida por 8, para hexadecimal divida por 16. O método não muda.</p></figure>"
   ],
   [
    5,
    "<figure class=\"fig\"><figcaption>O mesmo número em grupos</figcaption><div class=\"cards\"><div class=\"cd \"><b>Hexadecimal: grupos de 4</b><div class=\"partes\"><div class=\"\"><code>1010</code><span>A</span></div><div class=\"vd\"><code>0111</code><span>7</span></div></div>10100111 = <b>A7</b></div><div class=\"cd vd\"><b>Octal: grupos de 3</b><div class=\"partes\"><div class=\"\"><code>010</code><span>2</span></div><div class=\"vd\"><code>100</code><span>4</span></div><div class=\"am\"><code>111</code><span>7</span></div></div>10100111 = <b>247</b>, com um zero completado à esquerda</div></div></figure>"
   ],
   [
    6,
    "<figure class=\"fig\"><figcaption>Mais e menos significativo</figcaption><div class=\"partes\"><div class=\"vm\"><code>7</code><span>mais significativo</span></div><div class=\"cz\"><code>65431</code><span>do meio</span></div><div class=\"vd\"><code>2</code><span>menos significativo</span></div></div><p class=\"leg\">Em 7654312 o menos significativo é o 2, pela <b>posição</b>, e não o 1, que é o menor em valor.</p></figure>"
   ]
  ],
  "fontes": [
   [
    "oficial",
    "Python, representação de números binários e frações",
    "https://docs.python.org/pt-br/3/tutorial/floatingpoint.html"
   ],
   [
    "educação",
    "Universidade Cornell, números binários e complemento de dois",
    "https://www.cs.cornell.edu/~tomf/notes/cps104/twoscomp.html"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "OaJ28EWJFqo",
    "titulo": "Sistema de numeração e conversão de bases",
    "canal": "Matemática Universitária",
    "tempo": "30 min",
    "ano": 2017,
    "topicos": [
     "t01-bases"
    ],
    "mostra": "Decimal, binário, octal e hexadecimal, com conversões e exemplos."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2018, Técnico de TI",
    "numero": 51,
    "resumo": "decimal 11 em binário e em hexadecimal",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2020, Técnico de TI",
    "numero": 31,
    "resumo": "binário com vírgula 10100,11 para decimal",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2020, Técnico de TI",
    "numero": 49,
    "resumo": "qual conversão entre bases está certa",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2022, Técnico de TI",
    "numero": 45,
    "resumo": "maior número com 12 bits, dígito menos significativo e A7 em binário",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFGD 2025, Téc. TI Infraestrutura",
    "numero": 43,
    "resumo": "número 1342 da base 5 para decimal",
    "fapec": true
   },
   {
    "origem": "IFPB 2019 (Edital 147/2018), Técnico em TI",
    "numero": 34,
    "resumo": "decimal 31 em hexadecimal e octal",
    "fapec": false
   },
   {
    "origem": "FGV, DPE-RJ 2014, Técnico Superior Especializado em Suporte",
    "numero": 42,
    "resumo": "binário de 16 bits para hexadecimal",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Soma em hexadecimal",
    "pergunta": "Um técnico precisa somar dois endereços de memória em hexadecimal: 2F e 1A. Assinale a alternativa que apresenta corretamente o resultado, também em hexadecimal.",
    "opcoes": [
     "49",
     "3A",
     "4A",
     "39",
     "59"
    ],
    "resposta": 0,
    "porque": "F (15) + A (10) = 25, que é 16 + 9: escreve 9 e vai 1. Depois, 2 + 1 + 1 = 4.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Fração decimal em binário",
    "pergunta": "Assinale a alternativa que representa, em binário, o número decimal 5,375.",
    "opcoes": [
     "101,001",
     "101,101",
     "101,110",
     "101,011",
     "110,011"
    ],
    "resposta": 3,
    "porque": "5 é 101. Para 0,375: 0,75 (0), 1,5 (1), 1,0 (1). Resultado: 101,011.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Hexadecimal para decimal",
    "pergunta": "O número hexadecimal 3C equivale, em decimal, a:",
    "opcoes": [
     "48",
     "60",
     "63",
     "72",
     "312"
    ],
    "resposta": 1,
    "porque": "3 x 16 = 48, e C vale 12. Somando, 48 + 12 = 60.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Decimal para binário",
    "pergunta": "O número decimal 45 é representado, em binário, por:",
    "opcoes": [
     "100101",
     "101011",
     "101110",
     "110101",
     "101101"
    ],
    "resposta": 4,
    "porque": "45 = 32 + 8 + 4 + 1. Ligam-se os pesos 32, 8, 4 e 1, o que dá 101101.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Binário para octal",
    "pergunta": "O número binário 110101 equivale, em octal, a:",
    "opcoes": [
     "35",
     "53",
     "65",
     "56",
     "63"
    ],
    "resposta": 2,
    "porque": "Agrupe de 3 em 3 pela direita: 110 vale 6 e 101 vale 5. O 53 é o valor em decimal e o 35 é o valor em hexadecimal.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   }
  ]
 },
 {
  "id": "t01-dados",
  "nome": "Bits, bytes e codificação de dados",
  "nomeCurto": "Bits e códigos",
  "importancia": 6,
  "prioridade": "média",
  "frase": "Dentro do computador tudo é sequência de bits, e o que transforma esses bits em texto, número ou imagem é a regra de codificação combinada.",
  "explicacao": "\n<p>O <b>bit</b> é a menor unidade de informação: vale 0 ou 1. Um grupo de 4 bits é um <b>nibble</b>, que corresponde a um dígito hexadecimal. Um grupo de 8 bits é um <b>byte</b>, e guarda 256 combinações, de 0 a 255. A letra ajuda a não confundir: <b>b minúsculo é bit, B maiúsculo é byte</b>.</p>\n<p><b>BCD</b> guarda cada dígito decimal em 4 bits. 25 em BCD é 0010 0101, e em binário puro é 11001.</p>\n\n<p>Também existe a <b>palavra</b> (word), que é a quantidade de bits que o processador trata de uma vez, como 32 ou 64 bits. Ela depende da arquitetura, ao contrário do byte, que é sempre 8 bits na prática atual.</p>\n\n<p>Para quantidades maiores usamos prefixos, e aqui há duas contagens. Nos prefixos do sistema internacional, 1 KB são <b>1000</b> bytes. Nos prefixos binários, 1 KiB (kibibyte) são <b>1024</b> bytes. Muita prova e o próprio Windows ainda chamam de KB o valor de 1024, por isso um disco vendido como 500 GB aparece com cerca de 465 GB. Na questão, siga o que o enunciado indicar, e se ele não disser nada, as alternativas costumam mostrar qual conta foi usada.</p>\n\n<p>Texto vira bit por meio de uma <b>tabela de caracteres</b>, que dá um número para cada símbolo. O <b>ASCII</b> usa 7 bits e tem 128 códigos: letras sem acento, dígitos, pontuação e comandos de controle. A letra A maiúscula é 65, a minúscula é 97 e o caractere \"0\" é 48. Repare que o caractere \"0\" não é o número zero, é o desenho do zero.</p>\n\n<p>Como ASCII não tem acento, surgiram extensões de 8 bits, como a ISO-8859-1 (Latin-1), com 256 códigos. O <b>Unicode</b> resolveu de vez: dá um número único, chamado ponto de código, para os caracteres de praticamente todas as escritas e para emojis. O <b>UTF-8</b> é a forma mais comum de gravar esses números em bytes. Ele usa de <b>1 a 4 bytes</b> por caractere, e os 128 primeiros são idênticos ao ASCII. Quando você vê \"Ã§\" no lugar de \"ç\", o texto foi gravado em UTF-8 e lido como Latin-1.</p>\n<p><b>Ponto flutuante</b> (IEEE 754): sinal, expoente e mantissa. Precisão simples: 1 + 8 + 23 = <b>32 bits</b>. Dupla: 1 + 11 + 52 = <b>64 bits</b>. <b>Imagem</b>: tamanho = largura x altura x bits por pixel. 1000 x 1000 com 24 bits são 3 milhões de bytes, sem compressão.</p>\n<p><b>Áudio</b>: taxa de amostragem x bits x canais. CD: 44.100 x 16 x 2. <b>Compressão</b> sem perda (ZIP, PNG, FLAC) devolve o original. Com perda (JPEG, MP3) descarta detalhe.</p>\n<p><b>Bit de paridade</b> detecta erro em um bit, mas não corrige. Memória <b>ECC</b> corrige. <b>Little endian</b> guarda primeiro o byte menos significativo (Intel). <b>Big endian</b> guarda primeiro o mais significativo (redes).</p>",
  "tabela": {
   "titulo": "Unidades e códigos",
   "colunas": [
    "Nome",
    "Tamanho",
    "Observação"
   ],
   "linhas": [
    [
     "Bit (b)",
     "1 dígito binário",
     "Vale 0 ou 1"
    ],
    [
     "Nibble",
     "4 bits",
     "1 dígito hexadecimal"
    ],
    [
     "Byte (B)",
     "8 bits, 2 nibbles",
     "256 combinações"
    ],
    [
     "KiB, MiB, GiB",
     "1024 da anterior",
     "Prefixo binário"
    ],
    [
     "KB, MB, GB",
     "1000 da anterior",
     "Prefixo decimal, muitas provas usam 1024"
    ],
    [
     "ASCII",
     "7 bits",
     "128 códigos, sem acento"
    ],
    [
     "Latin-1",
     "8 bits",
     "256 códigos, com acentos do português"
    ],
    [
     "UTF-8",
     "1 a 4 bytes",
     "Representa todo o Unicode"
    ]
   ]
  },
  "exemplo": "\n<p><b>Quanto tempo leva para baixar um arquivo de 100 MB em uma internet de 50 Mb/s?</b></p>\n<p>As unidades são diferentes: o arquivo está em <b>bytes</b> e a velocidade em <b>bits</b>. Converta: 100 MB × 8 = 800 Mb. Depois divida: 800 ÷ 50 = <b>16 segundos</b>.</p>\n<p>Quem esquece de multiplicar por 8 responde 2 segundos, que costuma estar entre as alternativas.</p>",
  "decorar": [
   "1 byte = 8 bits = 2 nibbles. 1 nibble = 4 bits.",
   "b minúsculo é bit (velocidade de rede). B maiúsculo é byte (tamanho de arquivo).",
   "ASCII: 7 bits, 128 códigos. A = 65, a = 97, caractere 0 = 48.",
   "UTF-8: 1 a 4 bytes, compatível com ASCII.",
   "KiB = 1024 bytes. KB = 1000 bytes no padrão internacional.",
   "Collation é a regra de ordenação e comparação de textos, não é codificação."
  ],
  "pegadinhas": [
   "Dizer que UTF-8 usa sempre 8 bits por caractere. Usa de 1 a 4 bytes, o 8 é o tamanho da unidade.",
   "Dizer que ASCII original tem 256 caracteres. O original tem 128, as extensões é que têm 256.",
   "Confundir nibble com byte: em 10 bytes há 20 nibbles, não 40.",
   "Unicode não é o mesmo que UTF-8. Unicode é a lista de caracteres, UTF-8 é um jeito de gravar.",
   "Misturar MB com Mb na conta de download."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Um byte por dentro</figcaption><div class=\"partes\"><div class=\"\"><code>0100</code><span>nibble, 4 bits</span></div><div class=\"vd\"><code>0001</code><span>nibble, 4 bits</span></div></div><p class=\"leg\">Juntos formam 1 byte: 01000001, que em hexadecimal é 41 e em decimal é 65.</p></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>O mesmo disco, duas contagens</figcaption><div class=\"cards\"><div class=\"cd \"><b>Fabricante: base 1000</b>500 GB = 500 × 1000 × 1000 × 1000 bytes</div><div class=\"cd am\"><b>Windows: base 1024</b>o mesmo total ÷ 1024 ÷ 1024 ÷ 1024 = cerca de <b>465</b></div></div><p class=\"leg\">Não sumiu espaço, mudou a unidade.</p></figure>"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>Da tecla ao bit</figcaption><div class=\"fluxo\"><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"2\" y=\"7\" width=\"20\" height=\"11\" rx=\"1.500\"/><path d=\"M5.500 10.500h.01M9 10.500h.01M12.500 10.500h.01M16 10.500h.01M18.500 10.500h.01M7.500 14.500h9\"/></svg><div><b>Letra A</b><span>o que você digita</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>65</b><span>código na tabela ASCII</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"6\" y=\"6\" width=\"12\" height=\"12\" rx=\"1.5\"/><rect x=\"9.500\" y=\"9.500\" width=\"5\" height=\"5\"/><path d=\"M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3\"/></svg><div><b>01000001</b><span>o que é gravado</span></div></div></div></figure>"
   ],
   [
    5,
    "<figure class=\"fig\"><figcaption>Quantos bytes cada caractere usa em UTF-8</figcaption><div class=\"pilha\"><div class=\"vd\"><b>A</b><span><em>1 byte</em><em>igual ao ASCII</em></span></div><div class=\"\"><b>ç</b><span><em>2 bytes</em></span></div><div class=\"am\"><b>€</b><span><em>3 bytes</em></span></div><div class=\"rx\"><b>😀</b><span><em>4 bytes</em></span></div></div></figure>"
   ],
   [
    5,
    "<figure class=\"fig\"><figcaption>Por que aparece Ã§</figcaption><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><b>Quem grava</b><span>UTF-8</span></div><div class=\"setas\"><div class=\"lin d \"><span>ç vira 2 bytes: C3 A7</span></div><div class=\"meio vm\">cada byte vira um símbolo</div><div class=\"lin x vm\"><span>Ã§</span></div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><b>Quem lê</b><span>Latin-1</span></div></div><p class=\"leg\">O arquivo está certo. Quem lê é que usou a tabela errada.</p></figure>"
   ]
  ],
  "fontes": [
   [
    "oficial",
    "NIST, prefixos binários e decimais",
    "https://physics.nist.gov/cuu/Units/binary.html"
   ],
   [
    "oficial",
    "RFC 20, código ASCII",
    "https://www.rfc-editor.org/rfc/rfc20"
   ],
   [
    "oficial",
    "RFC 3629, UTF-8",
    "https://www.rfc-editor.org/rfc/rfc3629"
   ],
   [
    "oficial",
    "Unicode, perguntas sobre UTF-8, UTF-16 e UTF-32",
    "https://www.unicode.org/faq/utf_bom.html"
   ],
   [
    "educação",
    "Wikipédia em inglês, código BCD",
    "https://en.wikipedia.org/wiki/Binary-coded_decimal"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "Jf3rujfl_IM",
    "titulo": "Bit, byte, KB, MB, GB e TB",
    "canal": "Aías Tavares",
    "tempo": "32 min",
    "ano": 2022,
    "topicos": [
     "t01-dados"
    ],
    "mostra": "Unidades de medida e como converter uma na outra, para concursos.",
    "falta": "a diferença entre KB e KiB"
   },
   {
    "id": "q5teAs_158o",
    "titulo": "Codificação de caracteres: ASCII, Latin e UTF-8",
    "canal": "DesCOMPlica, Oliba!",
    "tempo": "6 min",
    "ano": 2020,
    "topicos": [
     "t01-dados"
    ],
    "mostra": "Como letras e acentos viram números."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2022, Técnico de TI",
    "numero": 46,
    "resumo": "quantos nibbles existem em 10 bytes",
    "fapec": true
   },
   {
    "origem": "FGV, DPE-RJ 2014, Técnico Superior Especializado em Suporte",
    "numero": 45,
    "resumo": "nome das regras de ordenação de texto",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Representação BCD",
    "pergunta": "Um visor de relógio guarda cada algarismo decimal em 4 bits, no código BCD. Nesse formato, o número decimal 47 é representado por:",
    "opcoes": [
     "0010 1111",
     "0111 0100",
     "0101 0111",
     "0100 1111",
     "0100 0111"
    ],
    "resposta": 4,
    "porque": "Em BCD cada algarismo é convertido sozinho: 4 é 0100 e 7 é 0111. O 0010 1111 é o 47 em binário puro.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, código BCD",
     "https://en.wikipedia.org/wiki/Binary-coded_decimal"
    ]
   },
   {
    "resumo": "Tamanho de imagem sem compressão",
    "pergunta": "Uma imagem de 800 x 600 pixels, com 24 bits de cor por pixel, foi gravada sem compressão. Desconsiderando cabeçalhos, o tamanho do arquivo é de:",
    "opcoes": [
     "1.920.000 bytes",
     "960.000 bytes",
     "1.440.000 bytes",
     "11.520.000 bytes",
     "480.000 bytes"
    ],
    "resposta": 2,
    "porque": "800 x 600 = 480.000 pixels. Cada um usa 24 bits, ou seja, 3 bytes. Total: 1.440.000 bytes.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Características do UTF-8",
    "pergunta": "Sobre a codificação UTF-8, é correto afirmar que ela:",
    "opcoes": [
     "usa sempre 2 bytes por caractere",
     "não consegue representar letras acentuadas",
     "usa 1 byte para os caracteres do ASCII e mais bytes para os demais",
     "é incompatível com textos gravados em ASCII",
     "é um formato de compressão de imagens"
    ],
    "resposta": 2,
    "porque": "O UTF-8 usa de 1 a 4 bytes. Os 128 caracteres do ASCII continuam com 1 byte, por isso um texto ASCII já é UTF-8 válido.",
    "fonte": [
     "oficial",
     "RFC 3629, UTF-8",
     "https://www.rfc-editor.org/rfc/rfc3629"
    ]
   },
   {
    "resumo": "Letras no ASCII",
    "pergunta": "Na tabela ASCII, a letra A maiúscula tem o código decimal 65. O código da letra D maiúscula é:",
    "opcoes": [
     "68",
     "64",
     "67",
     "69",
     "100"
    ],
    "resposta": 0,
    "porque": "As letras seguem em ordem: A 65, B 66, C 67, D 68. O 100 é o código do d minúsculo.",
    "fonte": [
     "oficial",
     "RFC 20, código ASCII",
     "https://www.rfc-editor.org/rfc/rfc20"
    ]
   },
   {
    "resumo": "Tempo de download",
    "pergunta": "Um arquivo de 100 MB será baixado por uma conexão de 80 Mb/s, usada por inteiro e sem perdas. O tempo do download será de:",
    "opcoes": [
     "1,25 segundo",
     "8 segundos",
     "80 segundos",
     "10 segundos",
     "100 segundos"
    ],
    "resposta": 3,
    "porque": "B maiúsculo é byte e b minúsculo é bit. 100 MB são 800 Mb, e 800 / 80 = 10 segundos.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   }
  ]
 },
 {
  "id": "t01-binario",
  "nome": "Operações binárias, números com sinal e overflow",
  "nomeCurto": "Contas e sinal",
  "importancia": 7,
  "prioridade": "alta",
  "frase": "O computador só sabe somar bits, e o complemento de dois é o truque que permite usar a mesma soma para números negativos.",
  "explicacao": "\n<p>Somar em binário é igual a somar em decimal, só que o \"vai um\" acontece quando chega em 2. As quatro regras são: 0+0 = 0, 0+1 = 1, <b>1+1 = 0 e vai 1</b>, e 1+1+1 = 1 e vai 1. Na subtração, quando não dá para tirar, pede-se emprestado da casa à esquerda, e o empréstimo vale 2.</p>\n<p><b>Multiplicar</b> em binário: igual ao decimal, com somas deslocadas. 101 x 11 = 1111 (5 x 3 = 15).</p>\n\n<p>Há também as operações <b>lógicas</b>, que tratam cada par de bits separadamente, sem vai um. <b>AND</b> (E) dá 1 só se os dois forem 1. <b>OR</b> (OU) dá 1 se pelo menos um for 1. <b>XOR</b> (OU exclusivo) dá 1 se forem diferentes. <b>NOT</b> inverte o bit. Já o <b>deslocamento</b> empurra os bits: uma casa para a esquerda multiplica por 2, uma para a direita divide por 2.</p>\n<p><b>NAND</b> e <b>NOR</b> são o AND e o OR invertidos. Com um só tipo deles dá para montar qualquer circuito. <b>Máscara</b>: AND zera bits, OR liga bits, XOR inverte bits. A máscara de rede usa AND.</p>\n<p><b>Meio somador</b> usa XOR para a soma e AND para o vai um.</p>\n\n<p>Para guardar números negativos, uma parte dos códigos precisa representar os negativos. No método de <b>sinal e magnitude</b>, o primeiro bit é só o sinal, o que cria dois zeros (+0 e -0) e complica a soma. Por isso os computadores usam <b>complemento de dois</b>. O primeiro bit continua indicando o sinal (0 positivo, 1 negativo), mas o peso dele é negativo. Em 8 bits, a primeira casa vale <b>-128</b> em vez de 128.</p>\n\n<p>Para escrever um negativo em complemento de dois: escreva o positivo com todos os bits, <b>inverta tudo e some 1</b>. O caminho de volta é igual: inverta, some 1 e coloque o sinal de menos. Só inverter, sem somar 1, é o <b>complemento de um</b>, que é outra representação.</p>\n\n<p>Com n bits, a faixa vai de <b>-2 elevado a (n-1)</b> até <b>2 elevado a (n-1), menos 1</b>. Em 8 bits, de -128 a 127. Sempre há um negativo a mais, porque o zero ocupa uma vaga do lado dos positivos. Imagine os códigos em uma roda: depois do maior positivo vem o menor negativo.</p>\n\n<p>O <b>overflow</b> (estouro) acontece quando o resultado não cabe na quantidade de bits. É o hodômetro de carro antigo que passa de 99999 para 00000. Em números com sinal, a regra é prática: <b>somou dois números de mesmo sinal e o resultado saiu com o sinal trocado, houve overflow</b>. Somar um positivo com um negativo nunca dá overflow. E atenção: um \"vai um\" que sobra na ponta esquerda não é, sozinho, overflow em complemento de dois, ele é simplesmente descartado.</p>\n<p><b>Aumentar o tamanho</b> de um número com sinal: repita o bit de sinal à esquerda. 1010 (-6) vira 11111010. Overflow <b>sem sinal</b> é diferente: ali o vai um que sobra indica estouro. 200 + 100 em 8 bits dá 44.</p>",
  "tabela": {
   "titulo": "Operações lógicas, bit a bit",
   "colunas": [
    "A",
    "B",
    "AND",
    "OR",
    "XOR"
   ],
   "linhas": [
    [
     "0",
     "0",
     "0",
     "0",
     "0"
    ],
    [
     "0",
     "1",
     "0",
     "1",
     "1"
    ],
    [
     "1",
     "0",
     "0",
     "1",
     "1"
    ],
    [
     "1",
     "1",
     "1",
     "1",
     "0"
    ]
   ]
  },
  "exemplo": "\n<p><b>Escrever -20 em 8 bits e depois calcular 35 - 20.</b></p>\n<p>1. O positivo 20 é <code>00010100</code>.<br>2. Invertendo: <code>11101011</code>.<br>3. Somando 1: <code>11101100</code>. Esse é o -20.</p>\n<p>Conferindo pelos pesos: -128 + 64 + 32 + 8 + 4 = <b>-20</b>.</p>\n<p>Agora 35 - 20 vira 35 + (-20): <code>00100011</code> + <code>11101100</code> = <code>1 00001111</code>. O nono bit é descartado e sobra <code>00001111</code>, que é <b>15</b>. Não houve overflow, porque os sinais eram diferentes.</p>",
  "decorar": [
   "1+1 = 10 em binário, ou seja, 0 e vai 1.",
   "Complemento de dois: inverte todos os bits e soma 1.",
   "Bit mais à esquerda igual a 1 quer dizer negativo, quando o número tem sinal.",
   "Faixa com sinal: 8 bits, -128 a 127. 16 bits, -32.768 a 32.767.",
   "Faixa sem sinal: 8 bits, 0 a 255. 16 bits, 0 a 65.535.",
   "-1 em complemento de dois é tudo 1: 11111111.",
   "Overflow com sinal: parcelas de mesmo sinal, resultado de sinal oposto.",
   "Deslocar uma casa à esquerda multiplica por 2."
  ],
  "pegadinhas": [
   "Esquecer de somar 1 depois de inverter. Isso dá o complemento de um, e costuma estar entre as alternativas.",
   "Trocar só o primeiro bit para fazer o negativo. Isso é sinal e magnitude, também aparece como alternativa.",
   "Dizer que a faixa de 8 bits é -127 a 128. O certo é -128 a 127.",
   "Achar que todo vai um que sobra é overflow.",
   "O mesmo código vale coisas diferentes: 11111111 é 255 sem sinal e -1 com sinal.",
   "Inverter antes de completar os 8 bits. Primeiro complete com zeros à esquerda, depois inverta."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Soma: 21 + 14</figcaption><div class=\"conta\"><div class=\"vai\"><span>vai um</span><code>111   </code></div><div class=\"\"><span>21</span><code>010101</code></div><div class=\"\"><span>+ 14</span><code>001110</code></div><div class=\"res\"><span>= 35</span><code>100011</code></div></div><p class=\"leg\">Da direita para a esquerda. Em cada 1+1, escreva 0 e leve 1 para a casa seguinte.</p></figure>"
   ],
   [
    2,
    "tab"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Deslocar é multiplicar ou dividir por 2</figcaption><div class=\"pilha\"><div class=\"cz\"><b>3</b><span><em>00000011</em></span></div><div class=\"\"><b>3 × 2 = 6</b><span><em>00000110</em><em>uma casa à esquerda</em></span></div><div class=\"vd\"><b>3 × 4 = 12</b><span><em>00001100</em><em>duas casas à esquerda</em></span></div></div></figure>"
   ],
   [
    5,
    "<figure class=\"fig\"><figcaption>Os pesos de 8 bits com sinal: 11111100</figcaption><div class=\"casas\"><div class=\"\"><small>-128</small><b>1</b><span>-128</span></div><div class=\"\"><small>64</small><b>1</b><span>64</span></div><div class=\"\"><small>32</small><b>1</b><span>32</span></div><div class=\"\"><small>16</small><b>1</b><span>16</span></div><div class=\"\"><small>8</small><b>1</b><span>8</span></div><div class=\"\"><small>4</small><b>1</b><span>4</span></div><div class=\"apaga\"><small>2</small><b>0</b><span>0</span></div><div class=\"apaga\"><small>1</small><b>0</b><span>0</span></div></div><p class=\"leg\">-128 + 124 = <b>-4</b>. Só a primeira casa pesa negativo.</p></figure>"
   ],
   [
    6,
    "<figure class=\"fig\"><figcaption>Como escrever -4 em 8 bits</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>00000100</b><span>o positivo, com os 8 bits</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>11111011</b><span>inverte tudo</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>11111100</b><span>soma 1, pronto</span></div></div></div><p class=\"leg\">Se parar no meio você terá o complemento de um, que é alternativa errada da questão 41.</p></figure>"
   ],
   [
    7,
    "<figure class=\"fig\"><figcaption>A roda do complemento de dois, com 4 bits</figcaption><svg class=\"roda\" viewBox=\"0 0 400 360\" role=\"img\" aria-label=\"Roda com os 16 códigos de 4 bits: 0000 a 0111 valem 0 a 7, e 1000 a 1111 valem -8 a -1\"><g class=\"pos\"><circle cx=\"200.0\" cy=\"80.0\" r=\"18\"/><text class=\"v\" x=\"200.0\" y=\"85\" text-anchor=\"middle\">0</text><text class=\"b\" x=\"200.0\" y=\"39\" text-anchor=\"middle\">0000</text></g><g class=\"pos\"><circle cx=\"238.3\" cy=\"87.6\" r=\"18\"/><text class=\"v\" x=\"238.3\" y=\"92.6\" text-anchor=\"middle\">1</text><text class=\"b\" x=\"255.9\" y=\"50.1\" text-anchor=\"middle\">0001</text></g><g class=\"pos\"><circle cx=\"270.7\" cy=\"109.3\" r=\"18\"/><text class=\"v\" x=\"270.7\" y=\"114.3\" text-anchor=\"middle\">2</text><text class=\"b\" x=\"303.2\" y=\"81.8\" text-anchor=\"middle\">0010</text></g><g class=\"pos\"><circle cx=\"292.4\" cy=\"141.7\" r=\"18\"/><text class=\"v\" x=\"292.4\" y=\"146.7\" text-anchor=\"middle\">3</text><text class=\"b\" x=\"334.9\" y=\"129.1\" text-anchor=\"middle\">0011</text></g><g class=\"pos\"><circle cx=\"300.0\" cy=\"180.0\" r=\"18\"/><text class=\"v\" x=\"300.0\" y=\"185\" text-anchor=\"middle\">4</text><text class=\"b\" x=\"346.0\" y=\"185\" text-anchor=\"middle\">0100</text></g><g class=\"pos\"><circle cx=\"292.4\" cy=\"218.3\" r=\"18\"/><text class=\"v\" x=\"292.4\" y=\"223.3\" text-anchor=\"middle\">5</text><text class=\"b\" x=\"334.9\" y=\"240.9\" text-anchor=\"middle\">0101</text></g><g class=\"pos\"><circle cx=\"270.7\" cy=\"250.7\" r=\"18\"/><text class=\"v\" x=\"270.7\" y=\"255.7\" text-anchor=\"middle\">6</text><text class=\"b\" x=\"303.2\" y=\"288.2\" text-anchor=\"middle\">0110</text></g><g class=\"pos\"><circle cx=\"238.3\" cy=\"272.4\" r=\"18\"/><text class=\"v\" x=\"238.3\" y=\"277.4\" text-anchor=\"middle\">7</text><text class=\"b\" x=\"255.9\" y=\"319.9\" text-anchor=\"middle\">0111</text></g><g class=\"neg\"><circle cx=\"200.0\" cy=\"280.0\" r=\"18\"/><text class=\"v\" x=\"200.0\" y=\"285\" text-anchor=\"middle\">-8</text><text class=\"b\" x=\"200.0\" y=\"331\" text-anchor=\"middle\">1000</text></g><g class=\"neg\"><circle cx=\"161.7\" cy=\"272.4\" r=\"18\"/><text class=\"v\" x=\"161.7\" y=\"277.4\" text-anchor=\"middle\">-7</text><text class=\"b\" x=\"144.1\" y=\"319.9\" text-anchor=\"middle\">1001</text></g><g class=\"neg\"><circle cx=\"129.3\" cy=\"250.7\" r=\"18\"/><text class=\"v\" x=\"129.3\" y=\"255.7\" text-anchor=\"middle\">-6</text><text class=\"b\" x=\"96.8\" y=\"288.2\" text-anchor=\"middle\">1010</text></g><g class=\"neg\"><circle cx=\"107.6\" cy=\"218.3\" r=\"18\"/><text class=\"v\" x=\"107.6\" y=\"223.3\" text-anchor=\"middle\">-5</text><text class=\"b\" x=\"65.1\" y=\"240.9\" text-anchor=\"middle\">1011</text></g><g class=\"neg\"><circle cx=\"100.0\" cy=\"180.0\" r=\"18\"/><text class=\"v\" x=\"100.0\" y=\"185\" text-anchor=\"middle\">-4</text><text class=\"b\" x=\"54.0\" y=\"185\" text-anchor=\"middle\">1100</text></g><g class=\"neg\"><circle cx=\"107.6\" cy=\"141.7\" r=\"18\"/><text class=\"v\" x=\"107.6\" y=\"146.7\" text-anchor=\"middle\">-3</text><text class=\"b\" x=\"65.1\" y=\"129.1\" text-anchor=\"middle\">1101</text></g><g class=\"neg\"><circle cx=\"129.3\" cy=\"109.3\" r=\"18\"/><text class=\"v\" x=\"129.3\" y=\"114.3\" text-anchor=\"middle\">-2</text><text class=\"b\" x=\"96.8\" y=\"81.8\" text-anchor=\"middle\">1110</text></g><g class=\"neg\"><circle cx=\"161.7\" cy=\"87.6\" r=\"18\"/><text class=\"v\" x=\"161.7\" y=\"92.6\" text-anchor=\"middle\">-1</text><text class=\"b\" x=\"144.1\" y=\"50.1\" text-anchor=\"middle\">1111</text></g><text class=\"v\" x=\"200\" y=\"172\" text-anchor=\"middle\">somar 1 anda</text><text class=\"v\" x=\"200\" y=\"192\" text-anchor=\"middle\">no sentido horário</text></svg><p class=\"leg\">Verde são os positivos e o zero, vermelho os negativos. De 7, somando 1, você cai em -8: isso é o <b>overflow</b>.</p></figure>"
   ],
   [
    8,
    "<figure class=\"fig\"><figcaption>Overflow em 8 bits: 100 + 50</figcaption><div class=\"conta\"><div class=\"\"><span>100</span><code>01100100</code></div><div class=\"\"><span>+ 50</span><code>00110010</code></div><div class=\"res ruim\"><span>= -106 ?</span><code>10010110</code></div></div><p class=\"leg\">O certo seria 150, mas o máximo com sinal é 127. Dois positivos deram um negativo: <b>overflow</b>.</p></figure>"
   ],
   [
    8,
    "<figure class=\"fig\"><figcaption>Foi overflow?</figcaption><div class=\"cards\"><div class=\"cd vm\"><b>Positivo + positivo</b>resultado negativo: <b>sim</b></div><div class=\"cd vm\"><b>Negativo + negativo</b>resultado positivo: <b>sim</b></div><div class=\"cd vd\"><b>Sinais diferentes</b><b>nunca</b> dá overflow</div></div></figure>"
   ]
  ],
  "fontes": [
   [
    "educação",
    "Universidade Cornell, complemento de dois",
    "https://www.cs.cornell.edu/~tomf/notes/cps104/twoscomp.html"
   ],
   [
    "educação",
    "Goldberg, aritmética de ponto flutuante",
    "https://docs.oracle.com/cd/E19957-01/806-3568/ncg_goldberg.html"
   ],
   [
    "oficial",
    "Python, limites do ponto flutuante",
    "https://docs.python.org/pt-br/3/tutorial/floatingpoint.html"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "Máscara de rede",
    "diz qual parte do endereço IP é a rede e qual é o aparelho",
    "t06-mascara"
   ]
  ],
  "videos": [
   {
    "id": "mDyrcFxglM8",
    "titulo": "Operações no sistema binário",
    "canal": "Aguinaldo Jr",
    "tempo": "25 min",
    "ano": 2015,
    "topicos": [
     "t01-binario"
    ],
    "mostra": "Soma, subtração e complemento, passo a passo.",
    "falta": "o overflow"
   }
  ],
  "jaCaiu": [
   {
    "origem": "IFPB 2019 (Edital 147/2018), Técnico em TI",
    "numero": 35,
    "resumo": "soma, subtração e LSB com A = 10101 e B = 1110",
    "fapec": false
   },
   {
    "origem": "FGV, DPE-RJ 2014, Técnico Superior Especializado em Suporte",
    "numero": 41,
    "resumo": "número -4 em complemento de dois com 8 bits",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Extensão de sinal",
    "pergunta": "Em um processador que usa complemento de dois, o valor de 4 bits 1010 precisa ser copiado para um registrador de 8 bits sem mudar o número representado. O conteúdo do registrador será:",
    "opcoes": [
     "10001010",
     "11111010",
     "01011010",
     "10100000",
     "00001010"
    ],
    "resposta": 1,
    "porque": "Repete-se o bit de sinal à esquerda. Nos dois casos o valor é -6.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Máscara de bits",
    "pergunta": "Um programador deseja zerar os quatro bits mais à esquerda do byte 1011 0110 e manter os outros quatro. A operação correta é:",
    "opcoes": [
     "AND com 1111 0000",
     "XOR com 0000 1111",
     "OR com 0000 1111",
     "OR com 1111 0000",
     "AND com 0000 1111"
    ],
    "resposta": 4,
    "porque": "AND com 0 zera e AND com 1 mantém. OR serve para ligar bits e XOR para inverter.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Overflow com sinal",
    "pergunta": "Em um byte com sinal, em complemento de dois, soma-se 100 + 50. O valor guardado no byte será:",
    "opcoes": [
     "150",
     "-106",
     "106",
     "-50",
     "22"
    ],
    "resposta": 1,
    "porque": "Um byte com sinal vai de -128 a 127. Como 150 não cabe, ocorre overflow, e o que fica é 150 - 256 = -106.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Soma de binários",
    "pergunta": "O resultado da soma binária 1011 + 0110 é:",
    "opcoes": [
     "1101",
     "10001",
     "1111",
     "10010",
     "10101"
    ],
    "resposta": 1,
    "porque": "11 + 6 = 17, que em binário é 10001. Lembre que 1 + 1 dá 0 e vai 1.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Faixa com sinal",
    "pergunta": "Em complemento de dois, um número inteiro de 8 bits pode guardar valores de:",
    "opcoes": [
     "-127 a 128",
     "-255 a 255",
     "-256 a 255",
     "0 a 255",
     "-128 a 127"
    ],
    "resposta": 4,
    "porque": "São 256 combinações: 128 negativas, o zero e 127 positivas. De 0 a 255 é a faixa sem sinal.",
    "fonte": [
     "educação",
     "Universidade Cornell, complemento de dois",
     "https://www.cs.cornell.edu/~tomf/notes/cps104/twoscomp.html"
    ]
   }
  ]
 },
 {
  "id": "t01-org",
  "nome": "Organização do computador e barramentos",
  "nomeCurto": "Organização",
  "importancia": 7,
  "prioridade": "alta",
  "frase": "Todo computador é processador, memória e entrada e saída, conversando por caminhos compartilhados chamados barramentos.",
  "explicacao": "\n<p>Quase todo computador segue o <b>modelo de Von Neumann</b>. A ideia central é o <b>programa armazenado</b>: instruções e dados ficam na mesma memória, e o processador vai buscando uma instrução por vez. Antes disso, mudar de programa significava mexer nos fios da máquina.</p>\n\n<p>O modelo tem quatro partes: a <b>CPU</b> (unidade central de processamento, que executa), a <b>memória principal</b> (que guarda o que está em uso), a <b>entrada e saída</b>, ou E/S (que liga com o mundo de fora), e a <b>interconexão</b> entre elas. Pense em uma cozinha: a CPU é quem cozinha, a memória é a bancada, o disco é a despensa e a E/S são as portas por onde entram pedidos e saem pratos.</p>\n\n<p>O <b>barramento</b> é o conjunto de ligações físicas que os componentes compartilham para se comunicar. Ele se divide em três grupos. O de <b>dados</b> leva o conteúdo. O de <b>endereços</b> diz de onde ler ou onde gravar. O de <b>controle</b> leva as ordens, como ler, gravar e interromper. É como enviar uma encomenda: o pacote, o endereço e a instrução de entrega.</p>\n\n<p>A largura importa. A largura do barramento de <b>endereços</b> define quanta memória dá para alcançar: com 32 linhas, 2 elevado a 32 posições, ou 4 GB. A largura do barramento de <b>dados</b> define quanto conteúdo passa por vez. Um barramento <b>paralelo</b> manda vários bits juntos por vários fios. Um <b>serial</b> manda em sequência. Hoje os seriais dominam (USB, SATA, PCI Express), porque em alta velocidade é difícil manter muitos fios sincronizados.</p>\n\n<p>Existe ainda a <b>arquitetura Harvard</b>, que separa a memória de instruções da memória de dados e permite acessar as duas ao mesmo tempo. Ela aparece em microcontroladores, e os processadores modernos usam a ideia na cache L1, dividida em uma parte para instruções e outra para dados. Por fim, a banca pode distinguir <b>arquitetura</b>, que é o que o programador enxerga (conjunto de instruções, número de bits), de <b>organização</b>, que é como aquilo foi construído por dentro (barramentos, sinais, tecnologia de memória).</p>\n<p><b>Taxonomia de Flynn</b>: SISD (um núcleo comum), SIMD (uma instrução, muitos dados, como GPU), MISD e MIMD (vários núcleos). <b>Interrupção</b>: um dispositivo pede atenção, a CPU guarda onde estava, atende e volta.</p>\n<p><b>Ponte norte</b> ligava CPU, memória e vídeo. <b>Ponte sul</b> ligava o resto. Hoje a norte foi absorvida pelo processador. <b>Gerações</b>: válvula, transistor, circuito integrado e microprocessador.</p>\n<p>Tipos de computador: desktop, notebook, servidor, mainframe, <b>SBC</b> (Raspberry Pi) e embarcados.</p>",
  "tabela": {
   "titulo": "Os três barramentos",
   "colunas": [
    "Barramento",
    "O que leva",
    "Direção"
   ],
   "linhas": [
    [
     "Dados",
     "O conteúdo lido ou gravado",
     "Dois sentidos"
    ],
    [
     "Endereços",
     "A posição de memória ou o dispositivo",
     "Da CPU para fora"
    ],
    [
     "Controle",
     "Ordens: ler, gravar, interromper, relógio",
     "Dois sentidos, conforme o sinal"
    ]
   ]
  },
  "exemplo": "\n<p><b>O que passa pelos barramentos quando a CPU lê a posição 1000 da memória?</b></p>\n<p>1. A CPU coloca <code>1000</code> no barramento de <b>endereços</b>.<br>2. Ativa o sinal de <b>leitura</b> no barramento de controle.<br>3. A memória encontra a posição e coloca o conteúdo no barramento de <b>dados</b>.<br>4. A CPU copia esse valor para um registrador interno.</p>\n<p>Em uma gravação, a diferença é que a própria CPU coloca o conteúdo no barramento de dados e ativa o sinal de gravação.</p>",
  "decorar": [
   "Componentes básicos: processador, memória, barramento e periféricos (E/S).",
   "Barramentos: dados, endereços e controle.",
   "Barramento de endereços define o máximo de memória alcançável.",
   "Von Neumann: instruções e dados na mesma memória. Harvard: memórias separadas.",
   "Arquitetura é o que o programador vê. Organização é como foi construído."
  ],
  "pegadinhas": [
   "Trocar as funções: quem limita a quantidade de memória é o barramento de endereços, não o de dados.",
   "Achar que paralelo é sempre mais rápido que serial. PCI Express e SATA são seriais e substituíram padrões paralelos.",
   "Gargalo de Von Neumann: instruções e dados disputam o mesmo caminho até a memória, não é defeito de memória.",
   "Periférico faz parte dos componentes básicos na visão da FAPEC. Programas, como navegador, não fazem."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Von Neumann e Harvard</figcaption><div class=\"cards\"><div class=\"cd \"><b>Von Neumann</b><div class=\"vias\"><div class=\"nos\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"6\" y=\"6\" width=\"12\" height=\"12\" rx=\"1.5\"/><rect x=\"9.500\" y=\"9.500\" width=\"5\" height=\"5\"/><path d=\"M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3\"/></svg><b>CPU</b></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2.500 7h19v9h-19zM6 16v3M9 16v3M12 16v3M15 16v3M18 16v3\"/><path d=\"M6 10h2.500v3H6zM10.800 10h2.500v3h-2.500zM15.500 10H18v3h-2.500z\"/></svg><b>Memória</b><span>instruções e dados</span></div></div><div class=\"via \"><b>Um caminho só</b><span>um acesso por vez</span></div></div></div><div class=\"cd vd\"><b>Harvard</b><div class=\"vias\"><div class=\"nos\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2.500 7h19v9h-19zM6 16v3M9 16v3M12 16v3M15 16v3M18 16v3\"/><path d=\"M6 10h2.500v3H6zM10.800 10h2.500v3h-2.500zM15.500 10H18v3h-2.500z\"/></svg><b>Instruções</b></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"6\" y=\"6\" width=\"12\" height=\"12\" rx=\"1.5\"/><rect x=\"9.500\" y=\"9.500\" width=\"5\" height=\"5\"/><path d=\"M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3\"/></svg><b>CPU</b></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2.500 7h19v9h-19zM6 16v3M9 16v3M12 16v3M15 16v3M18 16v3\"/><path d=\"M6 10h2.500v3H6zM10.800 10h2.500v3h-2.500zM15.500 10H18v3h-2.500z\"/></svg><b>Dados</b></div></div><div class=\"via vd\"><b>Caminhos separados</b><span>dois acessos juntos</span></div></div></div></div></figure>"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>As partes e a cozinha</figcaption><div class=\"cards\"><div class=\"cd \"><b>CPU</b>quem cozinha</div><div class=\"cd vd\"><b>Memória RAM</b>a bancada: pequena, à mão, limpa no fim do dia</div><div class=\"cd am\"><b>Disco</b>a despensa: grande e mais longe</div><div class=\"cd rx\"><b>E/S</b>as portas: entram pedidos, saem pratos</div></div></figure>"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Todos ligados nos mesmos barramentos</figcaption><div class=\"vias\"><div class=\"nos\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"6\" y=\"6\" width=\"12\" height=\"12\" rx=\"1.5\"/><rect x=\"9.500\" y=\"9.500\" width=\"5\" height=\"5\"/><path d=\"M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3\"/></svg><b>CPU</b></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2.500 7h19v9h-19zM6 16v3M9 16v3M12 16v3M15 16v3M18 16v3\"/><path d=\"M6 10h2.500v3H6zM10.800 10h2.500v3h-2.500zM15.500 10H18v3h-2.500z\"/></svg><b>Memória</b></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"2\" y=\"7\" width=\"20\" height=\"11\" rx=\"1.500\"/><path d=\"M5.500 10.500h.01M9 10.500h.01M12.500 10.500h.01M16 10.500h.01M18.500 10.500h.01M7.500 14.500h9\"/></svg><b>E/S</b></div></div><div class=\"via \"><b>Dados</b><span>o conteúdo</span></div><div class=\"via am\"><b>Endereços</b><span>de onde ou para onde</span></div><div class=\"via vd\"><b>Controle</b><span>ler, gravar, interromper</span></div></div></figure>"
   ],
   [
    2,
    "tab"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Cada linha de endereço dobra a memória</figcaption><div class=\"faixa\"><div class=\"cz\" style=\"flex-grow:1\"><b>16 linhas</b><span>64 KB</span></div><div class=\"\" style=\"flex-grow:1.3\"><b>20 linhas</b><span>1 MB</span></div><div class=\"am\" style=\"flex-grow:2\"><b>32 linhas</b><span>4 GB</span></div><div class=\"vd\" style=\"flex-grow:2.6\"><b>36 linhas</b><span>64 GB</span></div></div><p class=\"leg\">Fórmula: 2 elevado ao número de linhas. A barra é ilustrativa, não está em escala.</p></figure>"
   ]
  ],
  "fontes": [
   [
    "educação",
    "Wikipédia, arquitetura de von Neumann",
    "https://pt.wikipedia.org/wiki/Arquitetura_de_von_Neumann"
   ],
   [
    "educação",
    "Laboratório Lawrence Livermore, taxonomia de Flynn",
    "https://hpc.llnl.gov/documentation/tutorials/introduction-parallel-computing-tutorial"
   ],
   [
    "educação",
    "Wikipédia em inglês, ponte norte",
    "https://en.wikipedia.org/wiki/Northbridge_(computing)"
   ],
   [
    "educação",
    "Universidade de Wisconsin, livro OSTEP, interrupções e barramentos",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/file-devices.pdf"
   ],
   [
    "concurso",
    "Gran Concursos, hardware",
    "https://blog.grancursosonline.com.br/hardware-o-que-e/"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "Registrador",
    "memória minúscula dentro do processador, a mais rápida de todas",
    "t01-cpu"
   ],
   [
    "Cache",
    "memória rápida que guarda cópias do que é mais usado",
    "t01-mem"
   ],
   [
    "RAM",
    "memória de trabalho, que se apaga sem energia",
    "t01-mem"
   ],
   [
    "PCI Express",
    "conexão da placa-mãe para placas de vídeo, de rede e SSDs rápidos",
    "t01-placa"
   ]
  ],
  "videos": [
   {
    "id": "-22hT2vXD48",
    "titulo": "Arquitetura de Von Neumann",
    "canal": "DesCOMPlica, Oliba!",
    "tempo": "7 min",
    "ano": 2021,
    "topicos": [
     "t01-org"
    ],
    "mostra": "As partes do computador e como elas conversam."
   },
   {
    "id": "kEhztbcUBcg",
    "titulo": "Ciclo de busca, decodificação e execução",
    "canal": "DesCOMPlica, Oliba!",
    "tempo": "21 min",
    "ano": 2020,
    "topicos": [
     "t01-org",
     "t01-cpu"
    ],
    "mostra": "Barramentos, registradores e o caminho de uma instrução."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2018, Técnico de TI",
    "numero": 52,
    "resumo": "componentes do computador, conceito de barramento, mouse e impressora",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2020, Técnico de TI",
    "numero": 44,
    "resumo": "quais são os componentes básicos de um computador",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Interrupção e taxonomia de Flynn",
    "pergunta": "Sobre a organização de computadores, analise as afirmativas:<br>I. Ao receber uma interrupção, a CPU guarda o ponto em que estava, atende o pedido e depois retoma.<br>II. Na taxonomia de Flynn, SIMD descreve várias instruções diferentes agindo sobre um único dado.<br>III. Processadores com vários núcleos independentes se encaixam na classe MIMD.<br>Está correto o que se afirma em:",
    "opcoes": [
     "I, apenas",
     "I e II, apenas",
     "I e III, apenas",
     "II e III, apenas",
     "I, II e III"
    ],
    "resposta": 2,
    "porque": "SIMD é uma instrução e muitos dados, como nas GPUs. Por isso a II erra.",
    "fonte": [
     "educação",
     "Laboratório Lawrence Livermore, taxonomia de Flynn",
     "https://hpc.llnl.gov/documentation/tutorials/introduction-parallel-computing-tutorial"
    ]
   },
   {
    "resumo": "Ponte norte e ponte sul",
    "pergunta": "Nas placas-mãe antigas, o chipset era dividido em ponte norte e ponte sul. A ponte norte era responsável por ligar:",
    "opcoes": [
     "teclado, mouse e portas USB",
     "impressora, scanner e portas seriais",
     "discos, som e placa de rede",
     "processador, memória RAM e vídeo",
     "fonte, bateria e BIOS"
    ],
    "resposta": 3,
    "porque": "A ponte norte cuidava do que é rápido. Hoje essa função está dentro do processador.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, ponte norte",
     "https://en.wikipedia.org/wiki/Northbridge_(computing)"
    ]
   },
   {
    "resumo": "Modelo de von Neumann",
    "pergunta": "A característica central da arquitetura de von Neumann é:",
    "opcoes": [
     "ter um processador para cada programa",
     "guardar instruções e dados na mesma memória",
     "dispensar a unidade de controle",
     "usar memórias separadas para instruções e dados",
     "executar sempre várias instruções ao mesmo tempo"
    ],
    "resposta": 1,
    "porque": "No modelo de von Neumann, programa e dados dividem a mesma memória. Memórias separadas são da arquitetura Harvard.",
    "fonte": [
     "educação",
     "Wikipédia, arquitetura de von Neumann",
     "https://pt.wikipedia.org/wiki/Arquitetura_de_von_Neumann"
    ]
   },
   {
    "resumo": "Linhas de endereço",
    "pergunta": "Um processador tem 20 linhas no barramento de endereços, e cada endereço guarda 1 byte. A memória máxima que ele alcança é de:",
    "opcoes": [
     "20 KiB",
     "64 KiB",
     "1 MiB",
     "20 MiB",
     "1 GiB"
    ],
    "resposta": 2,
    "porque": "Com 20 linhas há 2 elevado a 20 endereços, ou 1.048.576 bytes, que é 1 MiB.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Arquitetura Harvard",
    "pergunta": "A arquitetura Harvard se diferencia da de von Neumann porque:",
    "opcoes": [
     "usa memórias separadas para instruções e dados",
     "dispensa a unidade de controle",
     "guarda programa e dados na mesma memória",
     "não permite dispositivos de entrada e saída",
     "funciona apenas com números decimais"
    ],
    "resposta": 0,
    "porque": "Com caminhos separados, a CPU pode buscar uma instrução e um dado ao mesmo tempo, o que alivia o gargalo de von Neumann.",
    "fonte": [
     "educação",
     "Wikipédia, arquitetura de von Neumann",
     "https://pt.wikipedia.org/wiki/Arquitetura_de_von_Neumann"
    ]
   }
  ]
 },
 {
  "id": "t01-cpu",
  "nome": "Processador: funcionamento, núcleos, frequência e pipeline",
  "nomeCurto": "Processador",
  "importancia": 9,
  "prioridade": "alta",
  "frase": "O processador repete sem parar o ciclo buscar, decodificar e executar, e tudo que o deixa mais rápido é um jeito de fazer mais disso ao mesmo tempo.",
  "explicacao": "\n<p>Por dentro, a CPU tem três partes principais. A <b>Unidade de Controle</b> (UC) lê a instrução e comanda as outras. A <b>Unidade Lógica e Aritmética</b> (ULA, ou ALU em inglês) faz as contas e as comparações. Os <b>registradores</b> são memórias minúsculas e muito rápidas, dentro da CPU, que guardam o que está sendo usado naquele instante. Todo processador tem unidade de controle, não importa o tipo.</p>\n\n<p>Alguns registradores têm função fixa e a banca gosta deles. O <b>PC</b> (contador de programa) guarda o endereço da próxima instrução. O <b>IR</b> (registrador de instrução) guarda a instrução atual. O <b>MAR</b> guarda o endereço que será acessado na memória e o <b>MBR</b>, também chamado de MDR, guarda o dado que chegou ou que vai sair. O <b>acumulador</b> guarda resultados da ULA.</p>\n<p><b>Hazards</b>: estrutural (falta recurso), de dados (espera resultado) e de controle (desvio).</p>\n\n<p>A <b>frequência</b>, ou clock, é o ritmo do processador, medida em hertz. Um processador de 3 GHz faz 3 bilhões de ciclos por segundo. Mas frequência maior não garante mais desempenho entre modelos diferentes, porque também conta <b>quantas instruções são feitas por ciclo</b>. Aumentar muito o clock gera calor, e por isso a indústria passou a colocar mais núcleos.</p>\n<p><b>Tempo de um ciclo</b> = 1 ÷ frequência. Em 2 GHz, 0,5 nanossegundo. <b>Tempo de CPU</b> = instruções x ciclos por instrução ÷ frequência.</p>\n<p><b>Turbo</b> sobe a frequência por pouco tempo. <b>Overclock</b> força acima do padrão. <b>Throttling</b> reduz por calor.</p>\n\n<p>Um <b>núcleo</b> (core) é um processador completo dentro do mesmo chip. Quatro núcleos executam quatro tarefas ao mesmo tempo de verdade. Já a <b>thread</b> lógica, com tecnologias como Hyper-Threading (Intel) e SMT (AMD), faz um núcleo aparecer como dois para o sistema operacional, aproveitando as partes que ficariam paradas. Ajuda, mas não dobra o desempenho. Alguns processadores passam de 15 núcleos, e modelos de servidor passam de 100.</p>\n<p>Núcleos <b>P</b> (desempenho) e <b>E</b> (eficiência) convivem nos chips recentes.</p>\n\n<p>O <b>pipeline</b> divide a execução em estágios, como uma linha de montagem. Enquanto uma instrução é executada, a seguinte já é decodificada e outra já é buscada. Cada instrução leva o mesmo tempo, mas <b>termina uma a cada ciclo</b> depois que a linha enche. Um processador <b>superescalar</b> vai além e tem mais de uma linha dessas.</p>\n\n<p>Quanto às instruções, há duas filosofias. <b>RISC</b> tem conjunto reduzido, com instruções simples e de tamanho fixo, como o ARM dos celulares. <b>CISC</b> tem conjunto complexo, com instruções variadas e de tamanho diferente, como o x86 da Intel e da AMD. No mercado, guarde as famílias: <b>Intel Core</b> e <b>AMD Ryzen</b> para uso geral, <b>Intel Xeon</b> e <b>AMD EPYC</b> para servidores. <b>GPU</b> é o processador gráfico, e <b>APU</b> é o nome que a AMD dá ao chip que junta CPU e GPU.</p>\n<p><b>TDP</b> é o calor, em watts, que o cooler precisa dissipar. <b>Litografia</b> menor, em nanômetros, em geral traz menos consumo. <b>VT-x</b> e <b>AMD-V</b> são as extensões de virtualização.</p>",
  "tabela": {
   "titulo": "RISC e CISC",
   "colunas": [
    "Ponto",
    "RISC",
    "CISC"
   ],
   "linhas": [
    [
     "Conjunto de instruções",
     "Pequeno e simples",
     "Grande e variado"
    ],
    [
     "Tamanho da instrução",
     "Fixo",
     "Variável"
    ],
    [
     "Acesso à memória",
     "Só por instruções de carga e gravação",
     "Várias instruções acessam"
    ],
    [
     "Registradores",
     "Muitos",
     "Menos"
    ],
    [
     "Pipeline",
     "Mais fácil",
     "Mais difícil"
    ],
    [
     "Exemplo",
     "ARM, RISC-V, MIPS",
     "x86 (Intel e AMD)"
    ]
   ]
  },
  "exemplo": "\n<p><b>Quanto se ganha com pipeline?</b> Suponha 5 estágios, 1 ciclo cada, e 100 instruções.</p>\n<p><b>Sem pipeline:</b> 100 × 5 = 500 ciclos.<br><b>Com pipeline:</b> a primeira gasta 5 ciclos e as outras 99 terminam uma por ciclo. Total: 5 + 99 = <b>104 ciclos</b>.</p>\n<p>O ganho chega perto de 5 vezes, que é o número de estágios. Na vida real fica menor, porque às vezes uma instrução precisa esperar o resultado da anterior ou um desvio (um \"se\") muda o caminho. Essas paradas são chamadas de <b>hazards</b>.</p>",
  "decorar": [
   "CPU = Unidade de Controle + ULA + registradores.",
   "Ciclo: buscar, decodificar, executar.",
   "PC aponta a próxima instrução. IR guarda a atual.",
   "Pipeline: estágios que permitem várias instruções em andamento ao mesmo tempo.",
   "Núcleo é físico. Thread é lógica.",
   "Servidores: Xeon (Intel) e EPYC (AMD). Uso geral: Core (Intel) e Ryzen (AMD).",
   "APU = CPU + GPU no mesmo chip.",
   "RISC: ARM. CISC: x86."
  ],
  "pegadinhas": [
   "Dizer que RISC não tem unidade de controle. Todo processador tem.",
   "Dizer que a AMD não faz processador para servidor. Faz, é a linha EPYC (antes, Opteron).",
   "Comparar só o clock: 3 GHz de uma geração nova pode render mais que 4 GHz de uma antiga.",
   "Pipeline não diminui o tempo de uma instrução isolada, ele aumenta quantas terminam por segundo.",
   "Contar thread como núcleo: 6 núcleos e 12 threads são 6 processadores físicos.",
   "Multithread não é pipeline, e multiplexador é só um circuito que escolhe entre várias entradas."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Dentro da CPU</figcaption><div class=\"cards\"><div class=\"cd \"><b>Unidade de Controle</b>lê a instrução e dá as ordens</div><div class=\"cd am\"><b>ULA</b>faz contas e comparações</div><div class=\"cd vd\"><b>Registradores</b>guardam o que está em uso agora</div></div><p class=\"leg\">As três se comunicam por um barramento interno do próprio chip.</p></figure>"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>O ciclo de instrução</figcaption><div class=\"fluxo\"><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2.500 7h19v9h-19zM6 16v3M9 16v3M12 16v3M15 16v3M18 16v3\"/><path d=\"M6 10h2.500v3H6zM10.800 10h2.500v3h-2.500zM15.500 10H18v3h-2.500z\"/></svg><div><b>Buscar</b><span>PC indica o endereço, a instrução vai para o IR</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"6\" y=\"6\" width=\"12\" height=\"12\" rx=\"1.5\"/><rect x=\"9.500\" y=\"9.500\" width=\"5\" height=\"5\"/><path d=\"M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3\"/></svg><div><b>Decodificar</b><span>a UC descobre o que fazer</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"6\" y=\"6\" width=\"12\" height=\"12\" rx=\"1.5\"/><rect x=\"9.500\" y=\"9.500\" width=\"5\" height=\"5\"/><path d=\"M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3\"/></svg><div><b>Executar</b><span>a ULA calcula ou a memória é acessada</span></div></div></div><p class=\"leg\">Terminou, o PC já aponta para a próxima e tudo recomeça.</p></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Frequência não é tudo</figcaption><div class=\"cards\"><div class=\"cd cz\"><b>Processador A: 4 GHz</b>1 instrução por ciclo = <b>4 bilhões</b> por segundo</div><div class=\"cd vd\"><b>Processador B: 3 GHz</b>2 instruções por ciclo = <b>6 bilhões</b> por segundo</div></div><p class=\"leg\">O B tem clock menor e faz mais.</p></figure>"
   ],
   [
    6,
    "<figure class=\"fig\"><figcaption>Núcleo e thread</figcaption><div class=\"cards\"><div class=\"cd \"><b>4 núcleos</b>quatro pessoas trabalhando, uma tarefa cada</div><div class=\"cd am\"><b>4 núcleos, 8 threads</b>as mesmas quatro pessoas, cada uma alternando entre duas tarefas para não ficar parada</div></div></figure>"
   ],
   [
    8,
    "<figure class=\"fig\"><figcaption>Pipeline: cinco estágios, quatro instruções</figcaption><div class=\"rolar\"><table class=\"pipe\"><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th></tr><tr><td>Instr. 1</td><td class=\"et \">Bus</td><td class=\"et vd\">Dec</td><td class=\"et am\">Exe</td><td class=\"et rx\">Mem</td><td class=\"et lj\">Gra</td><td></td><td></td><td></td></tr><tr><td>Instr. 2</td><td></td><td class=\"et \">Bus</td><td class=\"et vd\">Dec</td><td class=\"et am\">Exe</td><td class=\"et rx\">Mem</td><td class=\"et lj\">Gra</td><td></td><td></td></tr><tr><td>Instr. 3</td><td></td><td></td><td class=\"et \">Bus</td><td class=\"et vd\">Dec</td><td class=\"et am\">Exe</td><td class=\"et rx\">Mem</td><td class=\"et lj\">Gra</td><td></td></tr><tr><td>Instr. 4</td><td></td><td></td><td></td><td class=\"et \">Bus</td><td class=\"et vd\">Dec</td><td class=\"et am\">Exe</td><td class=\"et rx\">Mem</td><td class=\"et lj\">Gra</td></tr></table></div><p class=\"leg\">Bus = busca, Dec = decodifica, Exe = executa, Mem = acessa memória, Gra = grava o resultado. São 8 ciclos no lugar de 20.</p></figure>"
   ],
   [
    9,
    "tab"
   ],
   [
    9,
    "<figure class=\"fig\"><figcaption>Famílias de processadores</figcaption><div class=\"pilha\"><div class=\"\"><b>Uso geral</b><span><em>Intel Core</em><em>AMD Ryzen</em></span></div><div class=\"am\"><b>Servidores</b><span><em>Intel Xeon</em><em>AMD EPYC</em></span></div><div class=\"rx\"><b>CPU + GPU</b><span><em>AMD APU</em></span></div><div class=\"vd\"><b>Celulares</b><span><em>ARM, tipo RISC</em></span></div></div></figure>"
   ]
  ],
  "fontes": [
   [
    "oficial",
    "IBM, unidade central de processamento",
    "https://www.ibm.com/br-pt/think/topics/central-processing-unit"
   ],
   [
    "educação",
    "Wikipédia em inglês, redução de frequência (throttling)",
    "https://en.wikipedia.org/wiki/Dynamic_frequency_scaling"
   ],
   [
    "oficial",
    "Intel, frequência do processador",
    "https://www.intel.com/content/www/us/en/gaming/resources/cpu-clock-speed.html"
   ],
   [
    "oficial",
    "Intel, Hyper-Threading",
    "https://www.intel.com.br/content/www/br/pt/gaming/resources/hyper-threading.html"
   ],
   [
    "educação",
    "MIT, pipeline",
    "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/pages/c15/"
   ],
   [
    "oficial",
    "Arm, RISC",
    "https://www.arm.com/glossary/risc"
   ],
   [
    "educação",
    "Wikipédia, unidade lógica e aritmética",
    "https://pt.wikipedia.org/wiki/Unidade_l%C3%B3gica_e_aritm%C3%A9tica"
   ],
   [
    "educação",
    "Wikipédia em inglês, Hyper-Threading e núcleos lógicos",
    "https://en.wikipedia.org/wiki/Hyper-threading"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "Thread",
    "linha de execução dentro de um programa",
    "t03-processos"
   ]
  ],
  "videos": [
   {
    "id": "kEhztbcUBcg",
    "titulo": "Ciclo de busca, decodificação e execução",
    "canal": "DesCOMPlica, Oliba!",
    "tempo": "21 min",
    "ano": 2020,
    "topicos": [
     "t01-org",
     "t01-cpu"
    ],
    "mostra": "Barramentos, registradores e o caminho de uma instrução."
   },
   {
    "id": "0X9mJ44Fq6I",
    "titulo": "Processadores: núcleos, threads, clock e TDP",
    "canal": "MW Informática",
    "tempo": "26 min",
    "ano": 2024,
    "topicos": [
     "t01-cpu"
    ],
    "mostra": "O que cada especificação do processador significa."
   },
   {
    "id": "-iVeW1Za5KQ",
    "titulo": "Pipeline de 5 estágios",
    "canal": "Professor Pantoja",
    "tempo": "6 min",
    "ano": 2021,
    "topicos": [
     "t01-cpu"
    ],
    "mostra": "Como o processador adianta várias instruções ao mesmo tempo."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2018, Técnico de TI",
    "numero": 54,
    "resumo": "processadores do mercado, Xeon, AMD e número de núcleos",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2020, Técnico de TI",
    "numero": 46,
    "resumo": "RISC, famílias de processadores e APU",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2022, Técnico de TI",
    "numero": 41,
    "resumo": "técnica que divide o processador em estágios",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Tempo de ciclo",
    "pergunta": "Um processador trabalha a 4 GHz. O tempo de cada ciclo de clock é de:",
    "opcoes": [
     "0,4 nanossegundo",
     "0,25 nanossegundo",
     "4 nanossegundos",
     "2,5 nanossegundos",
     "25 nanossegundos"
    ],
    "resposta": 1,
    "porque": "Tempo = 1 dividido pela frequência. 1 / 4.000.000.000 = 0,25 x 10^-9 segundo.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Queda de velocidade por calor",
    "pergunta": "Durante uma tarefa pesada, um notebook reduz sozinho a frequência do processador porque a temperatura passou do limite. Esse comportamento é chamado de:",
    "opcoes": [
     "throttling",
     "pipeline",
     "hyper-threading",
     "overclock",
     "turbo boost"
    ],
    "resposta": 0,
    "porque": "Throttling reduz para proteger. Turbo sobe por pouco tempo e overclock força acima do padrão.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, redução de frequência (throttling)",
     "https://en.wikipedia.org/wiki/Dynamic_frequency_scaling"
    ]
   },
   {
    "resumo": "Contador de programa",
    "pergunta": "Durante o ciclo de instrução, o registrador que guarda o endereço da PRÓXIMA instrução a ser buscada é o:",
    "opcoes": [
     "registrador de instrução (IR)",
     "acumulador",
     "registrador de dados da memória",
     "contador de programa (PC)",
     "apontador de pilha"
    ],
    "resposta": 3,
    "porque": "O PC aponta a próxima instrução. O IR guarda a que está sendo executada agora.",
    "fonte": [
     "oficial",
     "IBM, unidade central de processamento",
     "https://www.ibm.com/br-pt/think/topics/central-processing-unit"
    ]
   },
   {
    "resumo": "Núcleos e threads",
    "pergunta": "Um processador tem 8 núcleos físicos e Hyper-Threading com 2 threads por núcleo. O sistema operacional enxerga:",
    "opcoes": [
     "8 processadores lógicos",
     "16 processadores lógicos",
     "10 processadores lógicos",
     "16 núcleos físicos",
     "64 processadores lógicos"
    ],
    "resposta": 1,
    "porque": "8 x 2 = 16 processadores lógicos. Os núcleos físicos continuam sendo 8.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, Hyper-Threading e núcleos lógicos",
     "https://en.wikipedia.org/wiki/Hyper-threading"
    ]
   },
   {
    "resumo": "Papel da ULA",
    "pergunta": "Em um processador, somar dois números e comparar se um é maior que o outro são tarefas da:",
    "opcoes": [
     "unidade de controle",
     "memória cache",
     "ponte sul",
     "unidade de gerenciamento de memória",
     "unidade lógica e aritmética"
    ],
    "resposta": 4,
    "porque": "A ULA faz as contas e as comparações. A unidade de controle coordena a execução das instruções.",
    "fonte": [
     "educação",
     "Wikipédia, unidade lógica e aritmética",
     "https://pt.wikipedia.org/wiki/Unidade_l%C3%B3gica_e_aritm%C3%A9tica"
    ]
   }
  ]
 },
 {
  "id": "t01-mem",
  "nome": "Memórias: cache, RAM, ROM e hierarquia",
  "nomeCurto": "Memórias",
  "importancia": 9,
  "prioridade": "alta",
  "frase": "Memória rápida é cara e pequena, memória grande é lenta, e a hierarquia junta as duas para parecer que tudo é rápido.",
  "explicacao": "\n<p>O processador é muito mais rápido que o disco, e se dependesse dele passaria quase todo o tempo esperando. A solução é uma <b>hierarquia</b>: perto da CPU ficam memórias pequenas e velozes, e longe ficam as grandes e lentas. Quem estuda faz igual: o livro aberto na mesa, alguns na mochila e o resto na biblioteca.</p>\n\n<p>A primeira classificação que cai é <b>volátil</b> ou <b>não volátil</b>. Volátil perde o conteúdo quando falta energia: registradores, cache e RAM. Não volátil mantém: ROM, PROM, EPROM, EEPROM, flash, HD e SSD. Repare que ser rápida não tem relação direta com ser volátil na definição, mas na prática as mais rápidas são as voláteis.</p>\n\n<p>A <b>RAM</b> (memória de acesso aleatório) guarda os programas e dados em uso. Existem dois tipos. A <b>DRAM</b> usa um capacitor por bit, que descarrega e precisa ser recarregado o tempo todo (o <b>refresh</b>). É barata e densa, e é usada na memória principal, nas gerações <b>DDR3, DDR4 e DDR5</b>. A <b>SRAM</b> não precisa de refresh, é mais rápida e mais cara, e é usada na <b>cache</b>.</p>\n\n<p>A <b>cache</b> guarda cópias do que a CPU usou há pouco ou deve usar logo. Se o dado está lá, houve <b>cache hit</b> (acerto). Se não está, houve <b>cache miss</b> (falha) e é preciso ir à RAM. A <b>L1</b> é a menor e mais rápida, em geral uma por núcleo. A <b>L2</b> é maior e um pouco mais lenta. A <b>L3</b> é a maior das três e costuma ser compartilhada entre os núcleos. Ela funciona por causa da <b>localidade</b>: programas repetem os mesmos dados (localidade temporal) e usam dados vizinhos (localidade espacial).</p>\n\n<p><b>Latência</b> é o tempo entre pedir o dado e ele começar a chegar. <b>Largura de banda</b> é quanto dado passa por segundo depois disso. Em uma torneira, latência é quanto demora para a água sair ao abrir, e banda é a grossura do cano. <b>Latência baixa é melhor</b>, e ela não tem relação com a capacidade em GB.</p>\n<p><b>Dual channel</b>: dois pentes iguais em canais certos dobram a largura de banda, não a capacidade. <b>CAS latency</b> (CL) é quantos ciclos a memória demora para responder.</p>\n\n<p>A <b>ROM</b> (memória somente de leitura) guarda o que não deve mudar, como o programa que liga a máquina. Suas variações: <b>PROM</b> grava uma única vez, <b>EPROM</b> apaga com luz ultravioleta, <b>EEPROM</b> apaga com eletricidade, e a <b>flash</b> é uma evolução da EEPROM que apaga em blocos, usada em pendrive, SSD e no chip do firmware.</p>\n<p><b>Mapeamento de cache</b>: direto (um lugar só), associativo (qualquer lugar) e associativo por conjunto (meio termo). <b>Escrita</b>: write-through grava na cache e na RAM. Write-back grava na RAM só ao retirar o bloco.</p>\n<p><b>Substituição</b>: LRU tira o menos usado recentemente, FIFO tira o mais antigo. <b>DDR</b> transfere duas vezes por ciclo. DDR4-3200 com 64 bits: 3200 x 8 = 25.600 MB/s.</p>\n<p><b>CMOS</b> guardava data e configurações, mantida pela <b>bateria CR2032</b>.</p>",
  "tabela": {
   "titulo": "Comparação das memórias",
   "colunas": [
    "Memória",
    "Volátil?",
    "Onde aparece"
   ],
   "linhas": [
    [
     "Registrador",
     "Sim",
     "Dentro da CPU"
    ],
    [
     "Cache (SRAM)",
     "Sim",
     "Dentro do chip da CPU"
    ],
    [
     "RAM (DRAM)",
     "Sim",
     "Pentes DIMM (desktop) e SODIMM (notebook)"
    ],
    [
     "ROM e PROM",
     "Não",
     "Conteúdo fixo, gravado uma vez"
    ],
    [
     "EPROM",
     "Não",
     "Apagada com ultravioleta"
    ],
    [
     "EEPROM",
     "Não",
     "Apagada com eletricidade, usada em firmware"
    ],
    [
     "Flash",
     "Não",
     "Pendrive, SSD, chip da BIOS/UEFI"
    ],
    [
     "HD",
     "Não",
     "Armazenamento magnético"
    ]
   ]
  },
  "exemplo": "\n<p><b>Por que uma cache pequena ajuda tanto?</b> Suponha que a cache responda em 2 ns (nanossegundos) e que, na falha, sejam gastos mais 80 ns para ir à RAM. A taxa de acerto é de 95%.</p>\n<p>Tempo médio = 2 + 5% de 80 = 2 + 4 = <b>6 ns</b>.</p>\n<p>Ou seja, mesmo sendo milhares de vezes menor que a RAM, a cache faz a memória parecer mais de 13 vezes mais rápida que os 82 ns de uma falha. Se o acerto cair para 80%, o tempo médio sobe para 2 + 16 = 18 ns.</p>",
  "decorar": [
   "Do mais rápido para o mais lento: registrador, L1, L2, L3, RAM, SSD, HD.",
   "Voláteis: registrador, cache e RAM. Não voláteis: ROM e variações, flash, HD e SSD.",
   "DRAM precisa de refresh, vai na memória principal. SRAM não precisa, vai na cache.",
   "Latência baixa = acesso mais rápido.",
   "EPROM apaga com luz ultravioleta, EEPROM com eletricidade.",
   "Hit é achar na cache, miss é não achar.",
   "DIMM é o pente de desktop, SODIMM o de notebook."
  ],
  "pegadinhas": [
   "Dizer que RAM é não volátil ou que SSD é volátil. É o contrário.",
   "Achar que latência alta é boa. Alta latência é mais espera.",
   "Dizer que a L3 é a mais rápida por ser a maior. A mais rápida é a L1.",
   "Confundir EPROM com EEPROM: um E a mais é de Electrically, apagada com eletricidade.",
   "DDR4 e DDR5 não são compatíveis entre si, o encaixe tem o corte em posição diferente.",
   "NVMe não é tipo de memória, é o protocolo do SSD, mas em prova conta como não volátil.",
   "Memória virtual não é cache. Ela usa o disco como extensão da RAM."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>A hierarquia de memória</figcaption><div class=\"pir\"><p>▲ mais rápida, mais cara, menor</p><div class=\"vm\" style=\"width:46%\"><b>Registradores</b><span>menos de 1 ns</span></div><div class=\"lj\" style=\"width:59.5%\"><b>Cache L1, L2, L3</b><span>1 a dezenas de ns</span></div><div class=\"am\" style=\"width:73%\"><b>RAM</b><span>perto de 100 ns</span></div><div class=\"vd\" style=\"width:86.5%\"><b>SSD</b><span>dezenas de milhares de ns</span></div><div class=\"\" style=\"width:100%\"><b>HD</b><span>milhões de ns</span></div><p>▼ mais lenta, mais barata, maior</p></div><p class=\"leg\">Os tempos são ordens de grandeza, para comparar.</p></figure>"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>Desligou da tomada, e agora?</figcaption><div class=\"cards\"><div class=\"cd vm\"><b>Voláteis: perdem tudo</b>registradores<br>cache L1, L2 e L3<br>RAM</div><div class=\"cd vd\"><b>Não voláteis: mantêm</b>ROM, PROM, EPROM, EEPROM<br>flash, SSD e pendrive<br>HD</div></div></figure>"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>SRAM e DRAM</figcaption><div class=\"cards\"><div class=\"cd \"><b>SRAM</b>sem refresh<br>mais rápida e cara<br>usada na <b>cache</b></div><div class=\"cd am\"><b>DRAM</b>precisa de refresh<br>mais lenta e barata<br>usada na <b>RAM</b> (DDR4, DDR5)</div></div></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>O caminho de um pedido</figcaption><div class=\"fluxo\"><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"6\" y=\"6\" width=\"12\" height=\"12\" rx=\"1.5\"/><rect x=\"9.500\" y=\"9.500\" width=\"5\" height=\"5\"/><path d=\"M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3\"/></svg><div><b>CPU pede</b><span>o dado do endereço 1000</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2.500 7h19v9h-19zM6 16v3M9 16v3M12 16v3M15 16v3M18 16v3\"/><path d=\"M6 10h2.500v3H6zM10.800 10h2.500v3h-2.500zM15.500 10H18v3h-2.500z\"/></svg><div><b>Está na cache?</b><span>hit: entrega na hora</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2.500 7h19v9h-19zM6 16v3M9 16v3M12 16v3M15 16v3M18 16v3\"/><path d=\"M6 10h2.500v3H6zM10.800 10h2.500v3h-2.500zM15.500 10H18v3h-2.500z\"/></svg><div><b>Não está</b><span>miss: busca na RAM e guarda uma cópia</span></div></div></div><p class=\"leg\">A busca passa por L1, depois L2, depois L3, e só então RAM.</p></figure>"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>Latência e largura de banda</figcaption><div class=\"faixa\"><div class=\"vm\" style=\"flex-grow:1\"><b>Latência</b><span>espera até o dado começar</span></div><div class=\"vd\" style=\"flex-grow:3\"><b>Transferência</b><span>dado chegando, quanto mais banda, mais curto</span></div></div><p class=\"leg\">O tempo total é a soma das duas partes.</p></figure>"
   ],
   [
    6,
    "<figure class=\"fig\"><figcaption>A família ROM</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>PROM</b><span>grava uma vez</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>EPROM</b><span>apaga com ultravioleta</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>EEPROM</b><span>apaga com eletricidade</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx rx\"><div><b>Flash</b><span>apaga em blocos</span></div></div></div></figure>"
   ],
   [
    6,
    "tab"
   ]
  ],
  "fontes": [
   [
    "educação",
    "Wikipédia em inglês, cache, write-back e write-through",
    "https://en.wikipedia.org/wiki/Cache_(computing)"
   ],
   [
    "educação",
    "Wikipédia em inglês, dual channel",
    "https://en.wikipedia.org/wiki/Multi-channel_memory_architecture"
   ],
   [
    "educação",
    "Wikipédia em inglês, memória DDR4",
    "https://en.wikipedia.org/wiki/DDR4_SDRAM"
   ],
   [
    "educação",
    "Wikipédia em inglês, memória DDR5",
    "https://en.wikipedia.org/wiki/DDR5_SDRAM"
   ],
   [
    "concurso",
    "Gran Concursos, hardware",
    "https://blog.grancursosonline.com.br/hardware-o-que-e/"
   ],
   [
    "educação",
    "Wikipédia em inglês, hierarquia de memória",
    "https://en.wikipedia.org/wiki/Memory_hierarchy"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "SSD",
    "disco sem partes móveis, feito de memória flash",
    "t01-disco"
   ],
   [
    "BIOS",
    "programa gravado na placa-mãe que testa as peças e inicia o computador",
    "t02-firmware"
   ]
  ],
  "videos": [
   {
    "id": "1WGq74ptXGw",
    "titulo": "Hierarquia de memória e cache L1, L2 e L3",
    "canal": "DesCOMPlica, Oliba!",
    "tempo": "11 min",
    "ano": 2020,
    "topicos": [
     "t01-mem"
    ],
    "mostra": "Por que existem vários níveis de memória e como a cache acelera.",
    "falta": "os tipos de ROM"
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFGD 2025, Téc. TI Infraestrutura",
    "numero": 41,
    "resumo": "qual memória é volátil",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFGD 2025, Téc. TI Infraestrutura",
    "numero": 42,
    "resumo": "o que é latência na memória RAM",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFGD 2025, Téc. TI Infraestrutura",
    "numero": 47,
    "resumo": "armazenamento volátil e mais rápido",
    "fapec": true
   },
   {
    "origem": "IFPB 2019 (Edital 147/2018), Técnico em TI",
    "numero": 32,
    "resumo": "afirmações sobre cache, RAM e SSD",
    "fapec": false
   },
   {
    "origem": "FAPEC, UFMS 2022, Técnico de TI",
    "numero": 43,
    "resumo": "memória usada para guardar firmware",
    "fapec": true,
    "vizinha": "Tema 02"
   },
   {
    "origem": "FAPEC, UFMS 2022, Técnico de TI",
    "numero": 42,
    "resumo": "hardware que traduz endereço virtual em físico",
    "fapec": true,
    "vizinha": "Tema 03"
   }
  ],
  "criados": [
   {
    "resumo": "Escrita na cache",
    "pergunta": "Em certa política de escrita, o dado alterado fica somente na memória cache e só vai para a RAM quando o bloco é retirado da cache. Essa política é a:",
    "opcoes": [
     "write-through",
     "dual channel",
     "write-back",
     "LRU",
     "mapeamento direto"
    ],
    "resposta": 2,
    "porque": "Write-through grava nas duas ao mesmo tempo. LRU é regra de substituição, não de escrita.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, cache, write-back e write-through",
     "https://en.wikipedia.org/wiki/Cache_(computing)"
    ]
   },
   {
    "resumo": "Dual channel e DDR",
    "pergunta": "Sobre a memória RAM, analise as afirmativas:<br>I. Usar dois pentes iguais em dual channel aumenta a largura de banda.<br>II. A memória DDR transfere dados duas vezes por ciclo de clock.<br>III. O dual channel dobra a capacidade total em relação à soma dos pentes instalados.<br>Está correto o que se afirma em:",
    "opcoes": [
     "I, apenas",
     "I e II, apenas",
     "I e III, apenas",
     "II e III, apenas",
     "I, II e III"
    ],
    "resposta": 1,
    "porque": "Dois pentes de 8 GB continuam somando 16 GB. O que cresce é a banda.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, dual channel",
     "https://en.wikipedia.org/wiki/Multi-channel_memory_architecture"
    ]
   },
   {
    "resumo": "Ordem da hierarquia",
    "pergunta": "Assinale a alternativa que apresenta as memórias em ordem, da MAIS rápida para a MAIS lenta.",
    "opcoes": [
     "Cache L1, registrador, RAM, cache L3 e SSD",
     "Cache L3, cache L1, registrador, RAM e SSD",
     "Registrador, cache L1, cache L3, RAM e SSD",
     "RAM, cache L1, cache L3, registrador e SSD",
     "Registrador, cache L3, cache L1, SSD e RAM"
    ],
    "resposta": 2,
    "porque": "Quanto mais perto da CPU, mais rápida e menor é a memória. A L1 é mais rápida que a L3.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, hierarquia de memória",
     "https://en.wikipedia.org/wiki/Memory_hierarchy"
    ]
   },
   {
    "resumo": "Dado fora da cache",
    "pergunta": "A CPU procura um dado na memória cache, não o encontra e precisa buscá-lo na memória principal. Essa situação é chamada de:",
    "opcoes": [
     "cache miss",
     "cache hit",
     "write-back",
     "refresh",
     "overflow"
    ],
    "resposta": 0,
    "porque": "Miss é não achar e hit é achar. Write-back é uma política de escrita.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, cache, write-back e write-through",
     "https://en.wikipedia.org/wiki/Cache_(computing)"
    ]
   },
   {
    "resumo": "Escrita direta",
    "pergunta": "Na política de escrita write-through, a cada gravação o processador:",
    "opcoes": [
     "atualiza só a cache e adia a memória principal",
     "atualiza só o disco",
     "apaga o bloco da cache",
     "atualiza a cache e a memória principal",
     "atualiza só os registradores"
    ],
    "resposta": 3,
    "porque": "A memória principal fica sempre atualizada, ao custo de mais tráfego. Adiar a gravação é o write-back.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, cache, write-back e write-through",
     "https://en.wikipedia.org/wiki/Cache_(computing)"
    ]
   }
  ]
 },
 {
  "id": "t01-64",
  "nome": "Arquiteturas de 32 e 64 bits",
  "nomeCurto": "32 e 64 bits",
  "importancia": 5,
  "prioridade": "média",
  "frase": "O número de bits diz o tamanho do pedaço que o processador trata de uma vez e, principalmente, quanta memória ele consegue endereçar.",
  "explicacao": "\n<p>Dizer que um processador é de 32 ou 64 bits é falar do tamanho dos seus <b>registradores</b> de uso geral, ou seja, da <b>palavra</b> que ele processa em uma operação. Um de 64 bits soma números enormes de uma vez, enquanto um de 32 precisaria dividir a conta em etapas.</p>\n\n<p>A diferença mais cobrada é a memória. Cada byte da RAM tem um endereço. Com 32 bits existem 2 elevado a 32 endereços, que dão <b>4 GB</b>. É como uma cidade em que o número da casa só pode ter até 4 dígitos: não adianta construir a casa 10.000, ninguém consegue escrever o endereço. Com 64 bits o limite teórico é de <b>16 exbibytes</b>, muito além de qualquer máquina. Na prática, os processadores e sistemas usam menos bits que isso para o endereço.</p>\n<p>Programas de 64 bits gastam um pouco mais de memória, porque os endereços são maiores.</p>\n\n<p>O nome importa: <b>x86</b> costuma indicar 32 bits, e <b>x64</b>, x86-64 ou AMD64 indicam 64 bits. AMD64 é só o nome da extensão criada pela AMD, e vale também para processadores Intel. No mundo ARM, o equivalente de 64 bits é o ARM64, ou AArch64.</p>\n<p>No Linux, <code>uname -m</code> mostra x86_64 (64), i686 (32) ou aarch64 (ARM 64).</p>\n\n<p>A <b>compatibilidade</b> vale para baixo. Processador de 64 bits roda sistema de 32 ou de 64. Processador de 32 bits não roda sistema de 64. Um Windows de 64 bits roda programas de 32 (por uma camada chamada WOW64), mas <b>não aceita drivers de 32 bits</b>. E um Windows de 32 bits não roda programas de 64.</p>\n<p><b>PAE</b> deixa um processador de 32 bits usar mais de 4 GB no total, mas cada processo continua limitado. No Windows: Configurações, Sistema, Sobre, item <b>Tipo de sistema</b>.</p>\n<p>O <b>Windows 11</b> só existe em 64 bits.</p>",
  "tabela": {
   "titulo": "32 e 64 bits lado a lado",
   "colunas": [
    "Ponto",
    "32 bits",
    "64 bits"
   ],
   "linhas": [
    [
     "Nome comum",
     "x86",
     "x64, AMD64, x86-64"
    ],
    [
     "Valores em uma palavra",
     "2 elevado a 32 = 4.294.967.296",
     "2 elevado a 64"
    ],
    [
     "Memória endereçável",
     "4 GB",
     "16 EiB em teoria"
    ],
    [
     "Pasta de programas no Windows x64",
     "Arquivos de Programas (x86)",
     "Arquivos de Programas"
    ],
    [
     "Drivers no Windows x64",
     "Não aceita",
     "Aceita"
    ]
   ]
  },
  "exemplo": "\n<p><b>Um computador tem 8 GB de RAM, processador de 64 bits e Windows de 32 bits. Quanto o sistema usa?</b></p>\n<p>No máximo 4 GB, e na prática cerca de <b>3 a 3,5 GB</b>, porque parte dos endereços é reservada para dispositivos, como a placa de vídeo. O processador não é o problema, o sistema é.</p>\n<p>A solução é instalar o Windows de 64 bits. Como não existe atualização direta de 32 para 64, é preciso fazer uma <b>instalação limpa</b>, com cópia de segurança dos arquivos antes.</p>",
  "decorar": [
   "32 bits endereça até 4 GB.",
   "2 elevado a 32 = 4.294.967.296.",
   "x86 = 32 bits. x64, x86-64 e AMD64 = 64 bits.",
   "CPU de 64 roda sistema de 32. CPU de 32 não roda sistema de 64.",
   "Windows x64 roda programa de 32, mas não driver de 32."
  ],
  "pegadinhas": [
   "Dizer que 64 bits é sempre o dobro da velocidade. O ganho depende do programa, o ganho certo é em memória.",
   "Dizer que AMD64 só funciona em processador AMD.",
   "Dizer que 64 bits endereça 8 GB, o dobro de 32. Cada bit a mais dobra, então 32 bits a mais multiplicam por 4 bilhões.",
   "Passar de Windows 32 para 64 sem formatar. Não há atualização direta."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>O tamanho da palavra</figcaption><div class=\"faixa\"><div class=\"am\" style=\"flex-grow:1\"><b>32 bits</b><span>uma palavra</span></div><div class=\"vd\" style=\"flex-grow:2\"><b>64 bits</b><span>o dobro de bits por operação</span></div></div></figure>"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>Quanta memória cada um alcança</figcaption><div class=\"cards\"><div class=\"cd am\"><b>32 bits</b>2 elevado a 32 endereços<br><b>4 GB</b> e acabou</div><div class=\"cd vd\"><b>64 bits</b>2 elevado a 64 endereços<br><b>16 EiB</b> em teoria</div></div><p class=\"leg\">Cada bit a mais dobra. Com 33 bits já seriam 8 GB.</p></figure>"
   ],
   [
    5,
    "<figure class=\"fig\"><figcaption>O que roda em quê</figcaption><div class=\"pilha\"><div class=\"am\"><b>CPU 32 bits</b><span><em>sistema 32</em><em class=\"alerta\">sistema 64 não</em></span></div><div class=\"vd\"><b>CPU 64 bits</b><span><em>sistema 32</em><em>sistema 64</em></span></div><div class=\"am\"><b>Windows 32</b><span><em>programa 32</em><em class=\"alerta\">programa 64 não</em></span></div><div class=\"vd\"><b>Windows 64</b><span><em>programa 32</em><em>programa 64</em><em class=\"alerta\">driver 32 não</em></span></div></div><p class=\"leg\">Em vermelho, o que não funciona.</p></figure>"
   ],
   [
    5,
    "tab"
   ]
  ],
  "fontes": [
   [
    "oficial",
    "Debian, arquitetura de 64 bits (AMD64)",
    "https://www.debian.org/ports/amd64/"
   ],
   [
    "oficial",
    "Microsoft Learn, PAE",
    "https://learn.microsoft.com/pt-br/windows/win32/memory/physical-address-extension"
   ],
   [
    "oficial",
    "Microsoft Learn, WOW64",
    "https://learn.microsoft.com/pt-br/windows/win32/winprog64/running-32-bit-applications"
   ],
   [
    "oficial",
    "Microsoft, Windows de 32 e 64 bits",
    "https://support.microsoft.com/pt-br/windows/windows-de-32-e-64-bits-perguntas-frequentes-c6ca9541-8dce-4d48-0415-94a3faa2e13d"
   ],
   [
    "oficial",
    "Microsoft Learn, requisitos do Windows 11",
    "https://learn.microsoft.com/pt-br/windows/whats-new/windows-11-requirements"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "Driver",
    "programa que ensina o sistema a usar uma peça",
    "t02-drivers"
   ]
  ],
  "videos": [
   {
    "id": "CZT3ue-Uf6U",
    "titulo": "32 ou 64 bits",
    "canal": "Diolinux",
    "tempo": "10 min",
    "ano": 2016,
    "topicos": [
     "t01-64"
    ],
    "mostra": "A diferença entre as duas arquiteturas e o limite de 4 GB."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FGV, DPE-RJ 2014, Técnico Superior Especializado em Suporte",
    "numero": 44,
    "resumo": "quantos valores cabem em uma palavra de 32 bits",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Arquitetura no Linux",
    "pergunta": "Para saber se um sistema Linux é de 64 bits, um técnico executou <code>uname -m</code>. Assinale a alternativa com a saída que indica um processador compatível com Intel e AMD de 64 bits.",
    "opcoes": [
     "i386",
     "armv7l",
     "i686",
     "ext4",
     "x86_64"
    ],
    "resposta": 4,
    "porque": "i386 e i686 são de 32 bits, armv7l é ARM de 32 bits e ext4 é sistema de arquivos.",
    "fonte": [
     "oficial",
     "Debian, arquitetura de 64 bits (AMD64)",
     "https://www.debian.org/ports/amd64/"
    ]
   },
   {
    "resumo": "Recurso PAE",
    "pergunta": "O recurso PAE, presente em processadores de 32 bits, permite:",
    "opcoes": [
     "usar o disco como memória principal, dispensando a RAM",
     "executar programas de 64 bits em um processador de 32 bits",
     "que um único processo use toda a memória instalada, sem limite",
     "que o sistema use mais de 4 GB de RAM no total, embora cada processo continue limitado",
     "dobrar a frequência do processador quando a memória está cheia"
    ],
    "resposta": 3,
    "porque": "O PAE aumenta o endereço físico, mas o espaço de cada processo continua de 32 bits.",
    "fonte": [
     "oficial",
     "Microsoft Learn, PAE",
     "https://learn.microsoft.com/pt-br/windows/win32/memory/physical-address-extension"
    ]
   },
   {
    "resumo": "Programa de 32 bits no Windows de 64",
    "pergunta": "Em um Windows de 64 bits, um programa comum de 32 bits:",
    "opcoes": [
     "não pode ser instalado",
     "só funciona com a internet ligada",
     "precisa ser recompilado pelo usuário",
     "é executado pela camada de compatibilidade WOW64",
     "passa a usar 128 bits de endereçamento"
    ],
    "resposta": 3,
    "porque": "O WOW64 faz os programas de 32 bits rodarem no Windows de 64 bits, sem ação do usuário.",
    "fonte": [
     "oficial",
     "Microsoft Learn, WOW64",
     "https://learn.microsoft.com/pt-br/windows/win32/winprog64/running-32-bit-applications"
    ]
   },
   {
    "resumo": "De 32 para 64 bits",
    "pergunta": "Um computador com processador de 64 bits está com Windows de 32 bits. Para passar ao Windows de 64 bits, o técnico deve:",
    "opcoes": [
     "fazer backup e uma instalação limpa do sistema de 64 bits",
     "aumentar a memória RAM para 8 GB",
     "ativar o PAE nas configurações",
     "trocar o processador",
     "instalar o WOW64 pelo Windows Update"
    ],
    "resposta": 0,
    "porque": "Não há atualização direta de uma versão para a outra. É preciso formatar e instalar, por isso o backup vem antes.",
    "fonte": [
     "oficial",
     "Microsoft, Windows de 32 e 64 bits",
     "https://support.microsoft.com/pt-br/windows/windows-de-32-e-64-bits-perguntas-frequentes-c6ca9541-8dce-4d48-0415-94a3faa2e13d"
    ]
   },
   {
    "resumo": "Windows 11 em 32 bits",
    "pergunta": "Um computador antigo tem processador de 32 bits. Sobre instalar nele o Windows 11, é correto afirmar que:",
    "opcoes": [
     "é possível, com a edição Home de 32 bits",
     "não é possível, porque o sistema exige processador de 64 bits",
     "é possível, se houver mais de 4 GB de RAM",
     "é possível, porque o WOW64 converte o processador",
     "não é possível, porque falta uma placa de vídeo dedicada"
    ],
    "resposta": 1,
    "porque": "O requisito é um processador de 64 bits compatível. O WOW64 faz o contrário: roda programa de 32 em sistema de 64 bits.",
    "fonte": [
     "oficial",
     "Microsoft Learn, requisitos do Windows 11",
     "https://learn.microsoft.com/pt-br/windows/whats-new/windows-11-requirements"
    ]
   }
  ]
 },
 {
  "id": "t01-disco",
  "nome": "Unidades de armazenamento: HD, SSD e NVMe",
  "nomeCurto": "Armazenamento",
  "importancia": 6,
  "prioridade": "média",
  "frase": "HD grava em discos que giram, SSD grava em chips de memória flash, e NVMe é o protocolo que deixa o SSD usar toda a velocidade do PCI Express.",
  "explicacao": "\n<p>O armazenamento é <b>não volátil</b>: guarda o sistema, os programas e os arquivos com a máquina desligada. Por ser mais lento que a RAM, o que vai ser usado é copiado do disco para a memória, e é por isso que o tipo de disco pesa tanto no tempo de <b>ligar o computador</b> e abrir programas.</p>\n\n<p>O <b>HD</b> (disco rígido) tem pratos magnéticos que giram, em geral a 5400 ou 7200 <b>rpm</b> (rotações por minuto), e um braço com cabeças de leitura. Para ler, o braço precisa ir até a <b>trilha</b> certa (tempo de busca, ou seek) e esperar o <b>setor</b> passar embaixo da cabeça (latência rotacional). É um toca-discos: pular de música em música demora. A vantagem é o <b>baixo custo por gigabyte</b>.</p>\n<p>HD: trilhas, setores e cilindros. Tempo de acesso = busca + latência rotacional + transferência.</p>\n\n<p>O <b>SSD</b> (unidade de estado sólido) usa memória <b>flash</b>, sem peças móveis. Acessa qualquer posição quase no mesmo tempo, é silencioso, resiste a quedas e gasta menos energia. Em troca, custa mais por gigabyte e cada célula aguenta um número limitado de gravações. O controlador espalha as gravações para gastar por igual, o que se chama <b>wear leveling</b>. Por isso <b>não se desfragmenta SSD</b>: não ajuda e ainda desgasta. O comando adequado é o <b>TRIM</b>, que informa quais blocos estão livres.</p>\n<p>Células de SSD: <b>SLC</b> (1 bit), <b>MLC</b> (2), <b>TLC</b> (3), <b>QLC</b> (4). Mais bits, mais barato e menos durável. <b>TBW</b> é quanto se pode gravar no SSD ao longo da vida. <b>Wear leveling</b> espalha o desgaste.</p>\n\n<p>Agora separe três palavras. <b>SATA</b> é a interface antiga, feita pensando em HD, que limita o SSD a cerca de 550 MB/s. <b>NVMe</b> é um protocolo criado para flash, que fala direto pelo <b>PCI Express</b> e passa de vários milhares de MB/s. <b>M.2</b> é só o formato físico, parecido com um pente pequeno, e pode ser SATA ou NVMe.</p>\n<p><b>M.2</b> é o formato. Dentro dele o SSD pode ser SATA ou NVMe.</p>\n\n<p>Restam as mídias removíveis. O <b>pendrive</b> e os cartões de memória usam flash. As mídias <b>ópticas</b> são lidas com laser: CD com 700 MB, DVD com 4,7 GB (8,5 GB em camada dupla) e <b>Blu-ray</b> com 25 GB (50 GB em camada dupla). A <b>fita magnética</b> (LTO) ainda é usada em cópia de segurança de grandes volumes, porque é barata e durável, mas o acesso é sequencial.</p>\n<p><b>SAS</b> é o padrão de servidor. Uma controladora SAS aceita disco SATA, o contrário não. <b>IOPS</b> é quantas operações por segundo. Importa mais que MB/s em banco de dados.</p>\n<p><b>Fita LTO</b> ainda é usada em backup: barata por terabyte, durável e lenta para achar um arquivo.</p>",
  "tabela": {
   "titulo": "HD, SSD SATA e SSD NVMe",
   "colunas": [
    "Ponto",
    "HD",
    "SSD SATA",
    "SSD NVMe"
   ],
   "linhas": [
    [
     "Tecnologia",
     "Pratos magnéticos",
     "Flash",
     "Flash"
    ],
    [
     "Conexão",
     "SATA",
     "SATA ou M.2",
     "PCIe, em geral por M.2"
    ],
    [
     "Leitura típica",
     "100 a 200 MB/s",
     "Cerca de 550 MB/s",
     "3.000 a 7.000 MB/s ou mais"
    ],
    [
     "Peças móveis",
     "Sim",
     "Não",
     "Não"
    ],
    [
     "Custo por GB",
     "Menor",
     "Médio",
     "Maior"
    ],
    [
     "Desfragmentar?",
     "Pode ajudar",
     "Não",
     "Não"
    ]
   ]
  },
  "exemplo": "\n<p><b>Quanto tempo leva, em média, para o HD de 7200 rpm achar o setor?</b></p>\n<p>7200 rotações por minuto são 120 por segundo. Uma volta leva 1 ÷ 120 = 8,33 ms. Em média espera-se <b>meia volta</b>: cerca de <b>4,17 ms</b>, fora o tempo de mover o braço.</p>\n<p>Um SSD responde em cerca de 0,1 ms ou menos. Ao ligar o Windows, são milhares de arquivos pequenos espalhados, e essa espera se repete a cada um. Por isso trocar HD por SSD costuma melhorar mais o uso diário do que trocar o processador.</p>",
  "decorar": [
   "HD é magnético e mecânico. SSD é flash e eletrônico. Os dois são não voláteis.",
   "Ordem de velocidade: NVMe, SSD SATA, HD.",
   "M.2 é formato, NVMe é protocolo, PCIe é o barramento.",
   "SSD: usar TRIM, não desfragmentar.",
   "CD 700 MB. DVD 4,7 e 8,5 GB. Blu-ray 25 e 50 GB.",
   "Latência média do HD é meia volta."
  ],
  "pegadinhas": [
   "Dizer que SSD é volátil por usar chips. Flash mantém os dados sem energia.",
   "Escolher o computador que inicia mais rápido pelo processador ou pela capacidade do disco. O que manda é o tipo de armazenamento.",
   "Achar que M.2 é sempre NVMe.",
   "SSHD é um disco híbrido, HD com um pouco de flash, não é um SSD.",
   "RAID não é tipo de disco, é um jeito de combinar vários (assunto do tema 04)."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Por que o disco pesa ao ligar</figcaption><div class=\"fluxo\"><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><ellipse cx=\"12\" cy=\"6\" rx=\"8\" ry=\"3\"/><path d=\"M4 6v12c0 1.700 3.600 3 8 3s8-1.300 8-3V6M4 12c0 1.700 3.600 3 8 3s8-1.300 8-3\"/></svg><div><b>Disco</b><span>sistema e programas guardados</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2.500 7h19v9h-19zM6 16v3M9 16v3M12 16v3M15 16v3M18 16v3\"/><path d=\"M6 10h2.500v3H6zM10.800 10h2.500v3h-2.500zM15.500 10H18v3h-2.500z\"/></svg><div><b>RAM</b><span>cópia do que vai ser usado</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"6\" y=\"6\" width=\"12\" height=\"12\" rx=\"1.5\"/><rect x=\"9.500\" y=\"9.500\" width=\"5\" height=\"5\"/><path d=\"M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3\"/></svg><div><b>CPU</b><span>executa a partir da RAM</span></div></div></div><p class=\"leg\">A primeira seta é a mais lenta de todas. É ela que o SSD acelera.</p></figure>"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>Tempo de um acesso no HD</figcaption><div class=\"faixa\"><div class=\"vm\" style=\"flex-grow:4\"><b>Busca</b><span>mover o braço até a trilha</span></div><div class=\"am\" style=\"flex-grow:2\"><b>Rotação</b><span>esperar o setor, meia volta em média</span></div><div class=\"vd\" style=\"flex-grow:1\"><b>Leitura</b><span>ler de fato</span></div></div><p class=\"leg\">A maior parte do tempo é espera mecânica, que no SSD não existe.</p></figure>"
   ],
   [
    5,
    "<figure class=\"fig\"><figcaption>Velocidade de leitura típica</figcaption><div class=\"pilha\"><div class=\"vm\"><b>HD</b><span><em>150 MB/s</em></span></div><div class=\"am\"><b>SSD SATA</b><span><em>550 MB/s</em></span></div><div class=\"vd\"><b>SSD NVMe</b><span><em>3.000 a 7.000 MB/s</em></span></div></div></figure>"
   ],
   [
    5,
    "<figure class=\"fig\"><figcaption>Três palavras, três coisas</figcaption><div class=\"cards\"><div class=\"cd \"><b>M.2</b>o <b>formato</b> do encaixe</div><div class=\"cd am\"><b>PCIe ou SATA</b>o <b>caminho</b> por onde os dados passam</div><div class=\"cd vd\"><b>NVMe</b>o <b>protocolo</b>, a língua falada no caminho PCIe</div></div></figure>"
   ],
   [
    5,
    "tab"
   ],
   [
    7,
    "<figure class=\"fig\"><figcaption>Capacidade das mídias ópticas</figcaption><div class=\"faixa\"><div class=\"cz\" style=\"flex-grow:1\"><b>CD</b><span>700 MB</span></div><div class=\"am\" style=\"flex-grow:2\"><b>DVD</b><span>4,7 ou 8,5 GB</span></div><div class=\"\" style=\"flex-grow:4\"><b>Blu-ray</b><span>25 ou 50 GB</span></div></div><p class=\"leg\">O segundo valor é sempre o de camada dupla. A barra é ilustrativa.</p></figure>"
   ]
  ],
  "fontes": [
   [
    "oficial",
    "Kingston, células SLC, MLC, TLC e QLC",
    "https://www.kingston.com/br/blog/pc-performance/difference-between-slc-mlc-tlc-3d-nand"
   ],
   [
    "educação",
    "Wikipédia em inglês, IOPS",
    "https://en.wikipedia.org/wiki/IOPS"
   ],
   [
    "educação",
    "Universidade de Wisconsin, livro OSTEP, discos rígidos",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/file-disks.pdf"
   ],
   [
    "educação",
    "Universidade de Wisconsin, livro OSTEP, SSDs",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/file-ssd.pdf"
   ],
   [
    "oficial",
    "Kingston, NVMe e SATA",
    "https://www.kingston.com/br/blog/pc-performance/nvme-vs-sata"
   ],
   [
    "educação",
    "Wikipédia em inglês, NVMe e PCI Express",
    "https://en.wikipedia.org/wiki/NVM_Express"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "PCI Express",
    "conexão da placa-mãe para placas de vídeo, de rede e SSDs rápidos",
    "t01-placa"
   ]
  ],
  "videos": [
   {
    "id": "38DbF-MeG5Y",
    "titulo": "Tipos de SSD: SATA, M.2, NVMe e PCIe",
    "canal": "Welligton Hardware",
    "tempo": "5 min",
    "ano": 2026,
    "topicos": [
     "t01-disco",
     "t02-armaz"
    ],
    "mostra": "O que é formato, o que é interface e o que é protocolo."
   },
   {
    "id": "hoqEr_HZ_-4",
    "titulo": "HD, SSD e NVMe: diferenças e instalação",
    "canal": "Hardware Redes Brasil",
    "tempo": "12 min",
    "ano": 2026,
    "topicos": [
     "t01-disco",
     "t02-armaz"
    ],
    "mostra": "Compara os três e mostra a instalação de cada um.",
    "falta": "RAID e detalhes do HD"
   }
  ],
  "jaCaiu": [
   {
    "origem": "UFV 2023, Técnico de TI",
    "numero": 1,
    "resumo": "qual computador inicia o sistema mais rápido",
    "fapec": false
   },
   {
    "origem": "IFPB 2019 (Edital 147/2018), Técnico em TI",
    "numero": 31,
    "resumo": "capacidade do Blu-ray de duas camadas",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Células de SSD",
    "pergunta": "Entre os tipos de célula de memória usados em SSDs, o que grava apenas 1 bit por célula, com maior durabilidade e maior custo, é o:",
    "opcoes": [
     "MLC",
     "NVMe",
     "QLC",
     "TLC",
     "SLC"
    ],
    "resposta": 4,
    "porque": "Quanto mais bits por célula, mais barato e menos durável. NVMe é protocolo, não tipo de célula.",
    "fonte": [
     "oficial",
     "Kingston, células SLC, MLC, TLC e QLC",
     "https://www.kingston.com/br/blog/pc-performance/difference-between-slc-mlc-tlc-3d-nand"
    ]
   },
   {
    "resumo": "Disco para banco de dados",
    "pergunta": "Ao escolher o disco de um servidor de banco de dados, que faz muitas leituras e gravações pequenas e aleatórias, o indicador mais importante a comparar é:",
    "opcoes": [
     "RPM do cooler",
     "TDP",
     "IOPS",
     "DPI",
     "resolução"
    ],
    "resposta": 2,
    "porque": "IOPS é o número de operações por segundo. A taxa em MB/s importa mais para arquivos grandes.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, IOPS",
     "https://en.wikipedia.org/wiki/IOPS"
    ]
   },
   {
    "resumo": "Atraso de rotação do HD",
    "pergunta": "Um HD gira a 7.200 rotações por minuto. O tempo médio de espera pela rotação, que equivale a meia volta, é de cerca de:",
    "opcoes": [
     "8,33 ms",
     "4,17 ms",
     "0,42 ms",
     "7,2 ms",
     "41,7 ms"
    ],
    "resposta": 1,
    "porque": "São 7.200 / 60 = 120 voltas por segundo, ou 8,33 ms por volta. Meia volta leva 4,17 ms.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Comando TRIM",
    "pergunta": "Em um SSD, o comando TRIM serve para o sistema operacional:",
    "opcoes": [
     "desfragmentar os arquivos gravados",
     "informar quais blocos não estão mais em uso",
     "aumentar a rotação do disco",
     "criptografar os dados apagados",
     "criar uma cópia de segurança"
    ],
    "resposta": 1,
    "porque": "Sabendo o que é lixo, o SSD não precisa preservar esses blocos na limpeza interna. SSD não tem peça que gira.",
    "fonte": [
     "educação",
     "Universidade de Wisconsin, livro OSTEP, SSDs",
     "https://pages.cs.wisc.edu/~remzi/OSTEP/file-ssd.pdf"
    ]
   },
   {
    "resumo": "NVMe e SATA",
    "pergunta": "A principal razão de um SSD NVMe ser mais rápido que um SSD SATA é que o NVMe:",
    "opcoes": [
     "usa pratos magnéticos mais finos",
     "tem memória volátil",
     "gira em rotação mais alta",
     "dispensa memória flash",
     "usa o barramento PCI Express"
    ],
    "resposta": 4,
    "porque": "Os dois usam flash. O NVMe foi criado para esse tipo de memória e conversa pelo PCIe, bem mais rápido que o SATA.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, NVMe e PCI Express",
     "https://en.wikipedia.org/wiki/NVM_Express"
    ]
   }
  ]
 },
 {
  "id": "t01-placa",
  "nome": "Placa-mãe, interfaces e conectores",
  "nomeCurto": "Placa-mãe",
  "importancia": 7,
  "prioridade": "alta",
  "frase": "A placa-mãe liga todos os componentes, e cada interface é um padrão de conector, protocolo e velocidade para uma finalidade.",
  "explicacao": "\n<p>A <b>placa-mãe</b> não faz contas nem guarda arquivos. A função dela é <b>conectar os componentes e permitir a comunicação entre eles</b>, além de distribuir a energia que vem da fonte. É a cidade com as ruas: não produz nada, mas sem ela ninguém se encontra.</p>\n\n<p>Nela você encontra o <b>soquete</b>, onde encaixa o processador (cada família usa o seu, e não são intercambiáveis), os <b>slots de memória</b>, os <b>slots de expansão</b> PCI Express, os conectores de disco e o <b>chipset</b>, conjunto de circuitos que controla o tráfego e define os recursos disponíveis. Antigamente o chipset tinha dois chips: a <b>ponte norte</b>, para memória e vídeo, e a <b>ponte sul</b>, para dispositivos mais lentos. Hoje a função da ponte norte está dentro do processador.</p>\n<p>Soquete <b>LGA</b> tem os pinos na placa, <b>PGA</b> tem no processador.</p>\n\n<p>Também ficam ali o chip do <b>firmware</b> (BIOS ou UEFI), que inicia a máquina, e a <b>bateria</b>, que mantém relógio e configurações quando o computador está fora da tomada. O tamanho segue padrões chamados <b>fatores de forma</b>: <b>ATX</b>, micro-ATX (menor) e mini-ITX (menor ainda). Montagem, manutenção e firmware são assunto do tema 02.</p>\n<p><b>Formatos</b>: ATX, Micro-ATX e Mini-ITX, do maior para o menor.</p>\n\n<p>As interfaces internas principais são três. <b>PCI Express</b> (PCIe) liga placas de vídeo, de rede e SSDs rápidos. É serial e organizada em <b>vias</b> (x1, x4, x8, x16): quanto mais vias, mais banda. <b>SATA</b> liga HDs e SSDs comuns, com até 6 Gb/s na versão III. <b>M.2</b> é o formato do conector para placas pequenas, e pode levar SATA ou PCIe, por isso M.2 não é sinônimo de NVMe.</p>\n<p><b>PCI Express</b>: cada pista (lane) vale x1. Vídeo usa x16. Cada geração dobra a velocidade da anterior. Conectores de energia: <b>24 pinos</b> na placa, <b>4 ou 8</b> no processador (EPS), <b>6 ou 8</b> no vídeo (PCIe).</p>\n\n<p>Entre as externas, o <b>USB</b> domina: é serial, fornece energia e permite conectar com o computador ligado, recurso chamado <b>hot-plug</b>. O <b>FireWire</b>, ou <b>IEEE 1394</b>, já caiu: também é serial e hot-plug, usado em filmadoras, e perdeu espaço para o USB. Para vídeo, <b>VGA</b> é analógico e só imagem, <b>DVI</b> é digital na maioria dos casos (o DVI-I também leva sinal analógico), e <b>HDMI</b> e <b>DisplayPort</b> levam imagem e som digitais. Para rede, o conector é o <b>RJ-45</b>.</p>\n<p>Vídeo: <b>VGA</b> é analógico. <b>DVI, HDMI e DisplayPort</b> são digitais. HDMI e DisplayPort levam áudio. <b>USB-C</b> é o formato do conector, não a velocidade. <b>Thunderbolt</b> pode usar o mesmo formato.</p>",
  "tabela": {
   "titulo": "Interfaces que caem",
   "colunas": [
    "Interface",
    "Uso",
    "Velocidade máxima nominal"
   ],
   "linhas": [
    [
     "USB 2.0",
     "Periféricos em geral",
     "480 Mb/s"
    ],
    [
     "USB 3.0 (3.2 Gen 1)",
     "Discos externos, pendrives",
     "5 Gb/s"
    ],
    [
     "USB 3.1 Gen 2",
     "Discos rápidos",
     "10 Gb/s"
    ],
    [
     "USB4",
     "Vídeo, dados e energia, em USB-C",
     "40 Gb/s, até 80 Gb/s na versão 2"
    ],
    [
     "FireWire 400 e 800",
     "Filmadoras, discos antigos",
     "400 e 800 Mb/s"
    ],
    [
     "SATA III",
     "HD e SSD internos",
     "6 Gb/s"
    ],
    [
     "PCIe 3.0 x16",
     "Placa de vídeo",
     "Cerca de 16 GB/s por sentido"
    ],
    [
     "PCIe 4.0 x4",
     "SSD NVMe",
     "Cerca de 8 GB/s por sentido"
    ]
   ]
  },
  "exemplo": "\n<p><b>Chegou uma placa de rede PCIe x1 e a placa-mãe só tem um slot x16 livre. Serve?</b></p>\n<p>Serve. No PCI Express, uma placa menor funciona em um slot maior, usando apenas as vias de que precisa. O contrário, uma placa x16 em um slot x1, em geral nem encaixa.</p>\n<p>Já uma placa <b>PCI antiga</b> não entra em slot PCI Express: apesar do nome parecido, o conector e o funcionamento são diferentes (PCI é paralelo, PCIe é serial).</p>",
  "decorar": [
   "Placa-mãe: conecta os componentes e permite a comunicação entre eles.",
   "FireWire = IEEE 1394, serial e hot-plug.",
   "PCI é paralelo. PCI Express, SATA e USB são seriais.",
   "SATA III = 6 Gb/s. USB 2.0 = 480 Mb/s. USB 3.0 = 5 Gb/s.",
   "M.2 é formato. NVMe é protocolo. PCIe é o barramento.",
   "VGA é analógico. HDMI e DisplayPort levam som e imagem.",
   "Conector azul por dentro costuma indicar USB 3.0."
  ],
  "pegadinhas": [
   "Dar à placa-mãe função de outro: processar é da CPU, guardar é do disco, fornecer energia é da fonte.",
   "Dizer que FireWire exige reconfigurar o sistema ao conectar. Ele é hot-plug.",
   "Achar que todo SSD M.2 é NVMe. Existe M.2 SATA.",
   "USB-C é o formato do conector, não a velocidade. Há cabo USB-C que só faz USB 2.0.",
   "SATA de 6 Gb/s não é 6 GB/s. Na prática dá cerca de 600 MB/s.",
   "Processador compatível depende do soquete e também do chipset e do firmware."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Quem faz o quê</figcaption><div class=\"pilha\"><div class=\"\"><b>Placa-mãe</b><span><em>conecta e faz comunicar</em></span></div><div class=\"am\"><b>Processador</b><span><em>calcula e executa</em></span></div><div class=\"vd\"><b>HD ou SSD</b><span><em>guarda os dados</em></span></div><div class=\"rx\"><b>Fonte</b><span><em>fornece energia</em></span></div><div class=\"lj\"><b>Nobreak</b><span><em>protege contra falta de energia</em></span></div></div><p class=\"leg\">É a separação cobrada na questão 18 da UFGD 2025.</p></figure>"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>O que encaixa na placa-mãe</figcaption><div class=\"cards\"><div class=\"cd \"><b>Soquete</b>processador</div><div class=\"cd vd\"><b>Slots DIMM</b>memória RAM</div><div class=\"cd am\"><b>Slots PCIe</b>vídeo, rede, SSD</div><div class=\"cd rx\"><b>SATA e M.2</b>HD e SSD</div></div></figure>"
   ],
   [
    5,
    "<figure class=\"fig\"><figcaption>Vias do PCI Express</figcaption><div class=\"faixa\"><div class=\"cz\" style=\"flex-grow:1\"><b>x1</b><span>rede, som</span></div><div class=\"vd\" style=\"flex-grow:2\"><b>x4</b><span>SSD NVMe</span></div><div class=\"\" style=\"flex-grow:3\"><b>x8</b><span>placas de servidor</span></div><div class=\"am\" style=\"flex-grow:5\"><b>x16</b><span>placa de vídeo</span></div></div><p class=\"leg\">Cada via é uma pista de ida e volta. Placa menor funciona em slot maior.</p></figure>"
   ],
   [
    7,
    "<figure class=\"fig\"><figcaption>USB e FireWire</figcaption><div class=\"cards\"><div class=\"cd vd\"><b>O que têm em comum</b>seriais<br>hot-plug<br>podem alimentar o aparelho</div><div class=\"cd \"><b>USB</b>padrão atual para quase tudo</div><div class=\"cd am\"><b>FireWire</b>IEEE 1394, filmadoras e discos antigos</div></div></figure>"
   ],
   [
    7,
    "<figure class=\"fig\"><figcaption>Conectores de vídeo</figcaption><div class=\"pilha\"><div class=\"cz\"><b>VGA</b><span><em>analógico</em><em>só imagem</em></span></div><div class=\"\"><b>DVI</b><span><em>digital, com versão mista</em><em>imagem</em></span></div><div class=\"vd\"><b>HDMI</b><span><em>digital</em><em>imagem e som</em></span></div><div class=\"vd\"><b>DisplayPort</b><span><em>digital</em><em>imagem e som</em></span></div></div></figure>"
   ],
   [
    7,
    "tab"
   ]
  ],
  "fontes": [
   [
    "educação",
    "Wikipédia em inglês, formatos de placa-mãe",
    "https://en.wikipedia.org/wiki/MicroATX"
   ],
   [
    "educação",
    "Wikipédia, VGA",
    "https://pt.wikipedia.org/wiki/Video_Graphics_Array"
   ],
   [
    "educação",
    "Wikipédia em inglês, DVI",
    "https://en.wikipedia.org/wiki/Digital_Visual_Interface"
   ],
   [
    "educação",
    "Wikipédia, USB",
    "https://pt.wikipedia.org/wiki/USB"
   ],
   [
    "educação",
    "Wikipédia em inglês, PCI Express",
    "https://en.wikipedia.org/wiki/PCI_Express"
   ],
   [
    "educação",
    "Wikipédia em inglês, SATA",
    "https://en.wikipedia.org/wiki/SATA"
   ],
   [
    "educação",
    "Wikipédia em inglês, M.2",
    "https://en.wikipedia.org/wiki/M.2"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "BIOS",
    "programa gravado na placa-mãe que testa as peças e inicia o computador",
    "t02-firmware"
   ]
  ],
  "videos": [
   {
    "id": "E-n0A4txXf4",
    "titulo": "Placa-mãe",
    "canal": "Curso em Vídeo",
    "tempo": "29 min",
    "ano": 2017,
    "topicos": [
     "t01-placa",
     "t02-compat"
    ],
    "mostra": "Os componentes da placa e como ela liga tudo. As peças são de 2017, a ideia é a mesma.",
    "falta": "M.2 e padrões mais novos"
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFGD 2025, Informática (comum aos dois cadernos)",
    "numero": 18,
    "resumo": "função da placa-mãe",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2022, Técnico de TI",
    "numero": 44,
    "resumo": "características do FireWire",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Formatos de placa-mãe",
    "pergunta": "Assinale a alternativa que apresenta os formatos de placa-mãe em ordem do maior para o menor.",
    "opcoes": [
     "ATX, Micro-ATX e Mini-ITX",
     "ATX, Mini-ITX e Micro-ATX",
     "Mini-ITX, ATX e Micro-ATX",
     "Micro-ATX, ATX e Mini-ITX",
     "Mini-ITX, Micro-ATX e ATX"
    ],
    "resposta": 0,
    "porque": "Os nomes ajudam: ATX, depois Micro, depois Mini.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, formatos de placa-mãe",
     "https://en.wikipedia.org/wiki/MicroATX"
    ]
   },
   {
    "resumo": "Conexões de vídeo",
    "pergunta": "Um monitor antigo aceita somente sinal de vídeo analógico. A conexão adequada para ele é:",
    "opcoes": [
     "SATA",
     "HDMI",
     "DisplayPort",
     "VGA",
     "PCI Express x1"
    ],
    "resposta": 3,
    "porque": "VGA é analógica. HDMI e DisplayPort são digitais, SATA é de disco e PCIe é de expansão.",
    "fonte": [
     "educação",
     "Wikipédia, VGA",
     "https://pt.wikipedia.org/wiki/Video_Graphics_Array"
    ]
   },
   {
    "resumo": "Slot da placa de vídeo",
    "pergunta": "Uma placa de vídeo dedicada atual deve ser encaixada, em um computador de mesa, no slot:",
    "opcoes": [
     "DIMM",
     "SATA",
     "PCI Express x16",
     "M.2",
     "PCI Express x1"
    ],
    "resposta": 2,
    "porque": "O x16 tem mais vias e, por isso, mais banda. DIMM é da memória, SATA e M.2 são usados por discos.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, PCI Express",
     "https://en.wikipedia.org/wiki/PCI_Express"
    ]
   },
   {
    "resumo": "Formato M.2",
    "pergunta": "Sobre um SSD no formato M.2, é correto afirmar que ele:",
    "opcoes": [
     "é sempre NVMe",
     "é sempre SATA",
     "usa o mesmo encaixe da memória RAM",
     "precisa de cabo de dados separado",
     "pode usar SATA ou PCI Express, conforme o modelo"
    ],
    "resposta": 4,
    "porque": "M.2 é o formato da peça e do encaixe. O caminho dos dados pode ser SATA ou PCIe, e o NVMe só aparece no segundo caso.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, M.2",
     "https://en.wikipedia.org/wiki/M.2"
    ]
   },
   {
    "resumo": "Taxa útil do SATA III",
    "pergunta": "O SATA III transmite a 6 Gb/s e usa a codificação 8b/10b, em que cada byte ocupa 10 bits na linha. Sua taxa útil máxima é de:",
    "opcoes": [
     "60 MB/s",
     "480 MB/s",
     "600 MB/s",
     "750 MB/s",
     "6.000 MB/s"
    ],
    "resposta": 2,
    "porque": "6.000 Mb/s divididos por 10 bits por byte dão 600 MB/s. O 750 vem de dividir por 8, sem contar a codificação.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, SATA",
     "https://en.wikipedia.org/wiki/SATA"
    ]
   }
  ]
 },
 {
  "id": "t01-es",
  "nome": "Dispositivos de entrada e saída e técnicas de E/S",
  "nomeCurto": "Entrada e saída",
  "importancia": 7,
  "prioridade": "alta",
  "frase": "Entrada leva dado para o computador, saída traz do computador para você, e a CPU tem três jeitos de cuidar disso: perguntar, ser avisada ou delegar.",
  "explicacao": "\n<p>A classificação é sempre do ponto de vista do computador. <b>Entrada</b> manda dados para dentro: teclado, mouse, scanner, microfone, webcam, leitor de código de barras. <b>Saída</b> leva para fora: impressora, projetor, caixa de som, monitor comum. <b>Entrada e saída</b> faz os dois: monitor sensível ao toque, multifuncional, placa de rede, headset com microfone, pendrive e discos.</p>\n<p><b>Impressora 3D</b>, plotter e caixa de som são saída. Scanner, webcam e leitor de código são entrada. <b>Multifuncional</b> e tela sensível ao toque são os dois. <b>DPI</b> é pontos por polegada: mede impressora, scanner e mouse.</p>\n\n<p>O <b>monitor</b> é o ponto polêmico. O monitor comum é de saída, mas existe o monitor touch. Por isso, quando a FAPEC escreveu que \"monitor é um dispositivo somente de saída\", considerou errado. Cuidado com a palavra <b>somente</b>.</p>\n\n<p>Agora, como a CPU conversa com esses dispositivos, que são muito mais lentos que ela? Cada um tem um <b>controlador</b>, com registradores de dados e de <b>status</b>, que informam se está pronto ou com erro. O <b>driver</b> é o programa que ensina o sistema operacional a falar com aquele controlador.</p>\n<p><b>Driver</b> é o programa que ensina o sistema a falar com o dispositivo.</p>\n\n<p>Na primeira técnica, a <b>E/S programada</b> ou <b>polling</b>, a CPU fica <b>perguntando repetidamente</b> ao registrador de status se já terminou. É como abrir o forno de minuto em minuto para ver o bolo: funciona, mas você não faz mais nada. Na segunda, a <b>interrupção</b>, a CPU dá a ordem e vai fazer outra coisa. Quando o dispositivo termina, ele envia um sinal, e a CPU pausa o que fazia, atende e volta. É o timer do forno que apita.</p>\n\n<p>Com interrupção, a CPU ainda precisa copiar os dados. Em um arquivo grande, isso pesa. Na terceira técnica, o <b>DMA</b> (acesso direto à memória), um controlador próprio transfere o bloco inteiro entre o dispositivo e a memória, sem passar pela CPU, que só recebe <b>uma interrupção no final</b>. É pagar alguém para fazer o bolo inteiro e só avisar quando estiver na mesa.</p>\n\n<p>Por último, há duas formas de endereçar dispositivos. Na <b>E/S mapeada em memória</b>, o dispositivo ocupa endereços da própria memória e é acessado com as instruções comuns. Na <b>E/S isolada</b>, há um espaço de endereços separado e instruções especiais.</p>\n<p>Tela: <b>resolução</b> (quantos pixels), <b>taxa de atualização</b> (Hz) e <b>tempo de resposta</b> (ms). <b>Buffer</b> é a área de espera entre quem produz e quem consome, em velocidades diferentes. <b>Spool</b> é a fila em disco.</p>",
  "sequencia": {
   "titulo": "Leitura de um bloco do disco com DMA",
   "atores": [
    "CPU",
    "DMA",
    "Disco",
    "RAM"
   ],
   "msgs": [
    [
     0,
     1,
     "copie este bloco para a RAM"
    ],
    [
     1,
     2,
     "leia o bloco"
    ],
    [
     2,
     3,
     "dados vão direto para a memória"
    ],
    [
     1,
     0,
     "interrupção: terminei"
    ]
   ]
  },
  "tabela": {
   "titulo": "As três técnicas de E/S",
   "colunas": [
    "Técnica",
    "Quem confere",
    "Quem copia os dados",
    "CPU"
   ],
   "linhas": [
    [
     "Polling (programada)",
     "A CPU, perguntando",
     "CPU",
     "Fica presa"
    ],
    [
     "Interrupção",
     "O dispositivo avisa",
     "CPU",
     "Livre na espera"
    ],
    [
     "DMA",
     "O controlador avisa no fim",
     "Controlador de DMA",
     "Livre quase o tempo todo"
    ]
   ]
  },
  "exemplo": "\n<p><b>Você aperta uma tecla. O que acontece?</b></p>\n<p>1. O teclado envia o código da tecla ao controlador.<br>2. O controlador gera uma <b>interrupção</b>.<br>3. A CPU termina a instrução atual, salva onde estava e executa a rotina de tratamento, que faz parte do sistema operacional.<br>4. A rotina lê o código e entrega ao programa em primeiro plano.<br>5. A CPU volta ao que fazia.</p>\n<p>Copiar um filme de 4 GB para o SSD já é trabalho para <b>DMA</b>: seriam interrupções demais se cada pedacinho passasse pela CPU.</p>",
  "decorar": [
   "Entrada: teclado, mouse, scanner, webcam, microfone.",
   "Saída: impressora, projetor, caixa de som.",
   "Entrada e saída: monitor touch, multifuncional, placa de rede, pendrive.",
   "Polling: a CPU verifica periodicamente o registrador de status e perde tempo.",
   "Interrupção: o dispositivo avisa.",
   "DMA: transfere direto com a memória, sem ocupar a CPU, e interrompe uma vez no fim."
  ],
  "pegadinhas": [
   "Monitor \"somente\" de saída foi considerado errado pela FAPEC em 2020, por causa do monitor touch.",
   "Webcam é entrada, porque envia imagem para o computador.",
   "Dizer que no DMA não existe interrupção. Existe uma, no final.",
   "Confundir DMA com MMU. DMA transfere dados, MMU traduz endereços.",
   "Interrupção vem do hardware externo, a qualquer momento. Exceção vem da própria CPU, por erro na instrução, como divisão por zero."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Do ponto de vista do computador</figcaption><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4.500 3.500-7 8-7s8 2.500 8 7\"/></svg><b>Você</b></div><div class=\"setas\"><div class=\"lin d vd\"><span>entrada: teclado, mouse, webcam</span></div><div class=\"lin e am\"><span>saída: impressora, projetor, som</span></div><div class=\"lin d \"><span>tela touch: recebe o toque</span></div><div class=\"lin e \"><span>e mostra a imagem, faz os dois</span></div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><b>Computador</b></div></div></figure>"
   ],
   [
    5,
    "<figure class=\"fig\"><figcaption>Polling e interrupção</figcaption><div class=\"cards\"><div class=\"cd vm\"><b>Polling</b><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"6\" y=\"6\" width=\"12\" height=\"12\" rx=\"1.5\"/><rect x=\"9.500\" y=\"9.500\" width=\"5\" height=\"5\"/><path d=\"M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3\"/></svg><b>CPU</b></div><div class=\"setas\"><div class=\"lin d \"><span>terminou?</span></div><div class=\"lin e vm\"><span>não</span></div><div class=\"lin d \"><span>terminou?</span></div><div class=\"lin e vm\"><span>não</span></div><div class=\"lin d \"><span>terminou?</span></div><div class=\"lin e vd\"><span>sim</span></div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><ellipse cx=\"12\" cy=\"6\" rx=\"8\" ry=\"3\"/><path d=\"M4 6v12c0 1.700 3.600 3 8 3s8-1.300 8-3V6M4 12c0 1.700 3.600 3 8 3s8-1.300 8-3\"/></svg><b>Disco</b></div></div></div><div class=\"cd vd\"><b>Interrupção</b><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"6\" y=\"6\" width=\"12\" height=\"12\" rx=\"1.5\"/><rect x=\"9.500\" y=\"9.500\" width=\"5\" height=\"5\"/><path d=\"M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3\"/></svg><b>CPU</b></div><div class=\"setas\"><div class=\"lin d \"><span>leia isto</span></div><div class=\"meio vd\">CPU faz outras tarefas</div><div class=\"lin e vd\"><span>pronto!</span></div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><ellipse cx=\"12\" cy=\"6\" rx=\"8\" ry=\"3\"/><path d=\"M4 6v12c0 1.700 3.600 3 8 3s8-1.300 8-3V6M4 12c0 1.700 3.600 3 8 3s8-1.300 8-3\"/></svg><b>Disco</b></div></div></div></div></figure>"
   ],
   [
    6,
    "seq"
   ],
   [
    6,
    "tab"
   ]
  ],
  "fontes": [
   [
    "educação",
    "Wikipédia em inglês, spooling",
    "https://en.wikipedia.org/wiki/Spooling"
   ],
   [
    "concurso",
    "Gran Concursos, hardware",
    "https://blog.grancursosonline.com.br/hardware-o-que-e/"
   ],
   [
    "educação",
    "Universidade de Wisconsin, livro OSTEP, polling, interrupções e DMA",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/file-devices.pdf"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "Driver",
    "programa que ensina o sistema a usar uma peça",
    "t02-drivers"
   ]
  ],
  "videos": [
   {
    "id": "gZ_lZZrgEsc",
    "titulo": "Tudo sobre IRQ",
    "canal": "Clube do Hardware",
    "tempo": "16 min",
    "ano": 2025,
    "topicos": [
     "t01-es"
    ],
    "mostra": "Interrupção e varredura: como o processador atende os dispositivos."
   },
   {
    "id": "m2YkrDHFhvU",
    "titulo": "O que é DMA?",
    "canal": "Clube do Hardware",
    "tempo": "14 min",
    "ano": 2025,
    "topicos": [
     "t01-es"
    ],
    "mostra": "Como os dados vão para a memória sem ocupar o processador."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2020, Técnico de TI",
    "numero": 32,
    "resumo": "técnica em que a CPU verifica o status periodicamente",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2020, Técnico de TI",
    "numero": 48,
    "resumo": "classificação de periféricos",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Spool e buffer",
    "pergunta": "Vários usuários mandam imprimir ao mesmo tempo, e os trabalhos ficam guardados em disco, em fila, até a impressora ficar livre. Essa técnica é chamada de:",
    "opcoes": [
     "overclock",
     "spooling",
     "paginação",
     "multiplexação",
     "swapping"
    ],
    "resposta": 1,
    "porque": "Spool é a fila em disco. Buffer é uma área de espera, em geral na memória.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, spooling",
     "https://en.wikipedia.org/wiki/Spooling"
    ]
   },
   {
    "resumo": "Classificação de dispositivos",
    "pergunta": "Assinale a alternativa que apresenta, respectivamente, um dispositivo de entrada, um de saída e um de entrada e saída.",
    "opcoes": [
     "Scanner, plotter e tela sensível ao toque",
     "Caixa de som, impressora 3D e webcam",
     "Webcam, microfone e impressora multifuncional",
     "Plotter, scanner e caixa de som",
     "Leitor de código de barras, mouse e monitor comum"
    ],
    "resposta": 0,
    "porque": "Scanner entra, plotter sai e a tela de toque faz os dois. Microfone e mouse são de entrada.",
    "fonte": [
     "concurso",
     "Gran Concursos, hardware",
     "https://blog.grancursosonline.com.br/hardware-o-que-e/"
    ]
   },
   {
    "resumo": "Acesso direto à memória",
    "pergunta": "Ao copiar um arquivo grande, um controlador transfere os dados entre o disco e a RAM sozinho, e a CPU só é avisada no fim. Essa técnica é:",
    "opcoes": [
     "polling",
     "spooling",
     "pipeline",
     "E/S programada",
     "DMA"
    ],
    "resposta": 4,
    "porque": "No DMA (acesso direto à memória) o controlador faz a cópia e gera uma interrupção ao terminar. A CPU fica livre para outro processo.",
    "fonte": [
     "educação",
     "Universidade de Wisconsin, livro OSTEP, polling, interrupções e DMA",
     "https://pages.cs.wisc.edu/~remzi/OSTEP/file-devices.pdf"
    ]
   },
   {
    "resumo": "Aviso do dispositivo",
    "pergunta": "A CPU executava um programa quando o controlador do disco sinalizou que a leitura pedida tinha terminado. Esse sinal, que evita que a CPU fique perguntando, é:",
    "opcoes": [
     "uma interrupção",
     "um polling",
     "um spooling",
     "um barramento",
     "um refresh"
    ],
    "resposta": 0,
    "porque": "Na interrupção, o dispositivo avisa. No polling, é a CPU que fica verificando.",
    "fonte": [
     "educação",
     "Universidade de Wisconsin, livro OSTEP, polling, interrupções e DMA",
     "https://pages.cs.wisc.edu/~remzi/OSTEP/file-devices.pdf"
    ]
   },
   {
    "resumo": "CPU e DMA",
    "pergunta": "Em uma transferência por DMA, a CPU participa:",
    "opcoes": [
     "em cada byte copiado para a memória",
     "apenas se a memória RAM estiver cheia",
     "verificando o disco sem parar até o término",
     "no início, ao programar o controlador, e no fim, ao ser interrompida",
     "traduzindo os endereços virtuais de cada bloco"
    ],
    "resposta": 3,
    "porque": "O controlador de DMA move os dados sozinho. A CPU só dá a ordem e recebe uma interrupção quando tudo acaba.",
    "fonte": [
     "educação",
     "Universidade de Wisconsin, livro OSTEP, polling, interrupções e DMA",
     "https://pages.cs.wisc.edu/~remzi/OSTEP/file-devices.pdf"
    ]
   }
  ]
 }
];
