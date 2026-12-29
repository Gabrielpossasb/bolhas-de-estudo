// 10. Bancos de Dados
window.TOPICOS.t10 = [
 {
  "id": "t10-sgbd",
  "nome": "Banco de dados e SGBD",
  "importancia": 7,
  "prioridade": "alta",
  "frase": "O banco é o conjunto organizado de dados. O SGBD é o programa que guarda, protege e entrega esses dados.",
  "tabela": {
   "titulo": "Modelos de banco",
   "colunas": [
    "Modelo",
    "Organiza em",
    "Exemplo"
   ],
   "linhas": [
    [
     "Hierárquico",
     "árvore, cada filho com um pai",
     "IMS"
    ],
    [
     "Em rede",
     "grafo, vários pais",
     "IDMS"
    ],
    [
     "Relacional",
     "tabelas ligadas por chaves",
     "PostgreSQL, MySQL"
    ],
    [
     "Orientado a objetos",
     "objetos",
     "db4o"
    ],
    [
     "NoSQL",
     "documento, chave-valor, coluna, grafo",
     "MongoDB, Redis, Cassandra, Neo4j"
    ]
   ]
  },
  "exemplo": "<p>Dois atendentes reservam a última vaga no mesmo segundo. Em uma planilha, os dois gravam. No <b>SGBD</b>, o controle de <b>concorrência</b> faz um esperar o outro, e o segundo recebe a resposta de que a vaga acabou.</p>",
  "decorar": [
   "Banco é o conjunto de dados, SGBD é o software.",
   "SGBD controla redundância, concorrência, segurança e recuperação.",
   "Níveis: externo, conceitual e interno.",
   "Metadado é dado sobre dado.",
   "NoSQL: documento, chave-valor, coluna e grafo."
  ],
  "pegadinhas": [
   "Chamar MySQL ou Oracle de banco de dados quando a questão distingue. Eles são SGBDs.",
   "Dizer que o SGBD elimina toda redundância. Ele permite controlar.",
   "SQL é a linguagem, não o banco.",
   "NoSQL costuma ser lido como não apenas SQL, e não como sem dados estruturados."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Ninguém fala direto com os dados</figcaption><div class=\"fluxo\"><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4.500 3.500-7 8-7s8 2.500 8 7\"/></svg><div><b>Usuário</b></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><div><b>Aplicação</b><span>sistema acadêmico</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><div><b>SGBD</b><span>regras, senha, ordem</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><ellipse cx=\"12\" cy=\"6\" rx=\"8\" ry=\"3\"/><path d=\"M4 6v12c0 1.700 3.600 3 8 3s8-1.300 8-3V6M4 12c0 1.700 3.600 3 8 3s8-1.300 8-3\"/></svg><div><b>Banco</b><span>os dados</span></div></div></div></figure>"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>Três níveis</figcaption><div class=\"pilha\"><div class=\"vd\"><b>Externo</b><span><em>visão do aluno</em><em>visão da secretaria</em></span></div><div class=\"am\"><b>Conceitual</b><span><em>todas as tabelas e regras</em></span></div><div class=\"cz\"><b>Interno</b><span><em>arquivos, blocos, índices</em></span></div></div></figure>"
   ],
   [
    4,
    "tab"
   ]
  ],
  "explicacao": "<p>Pense em uma biblioteca. Os livros são o <b>banco de dados</b>. O bibliotecário é o <b>SGBD</b> (sistema gerenciador de banco de dados): ninguém entra no acervo, todos pedem a ele. Exemplos de SGBD: <b>MySQL, MariaDB, PostgreSQL, Oracle, SQL Server</b> e SQLite.</p>\n<p>Portas padrão: MySQL <b>3306</b>, PostgreSQL <b>5432</b>, SQL Server <b>1433</b>, Oracle <b>1521</b>.</p>\n\n<p>Por que não usar planilhas soltas? Porque aparecem problemas que o SGBD resolve: a <b>redundância</b> (o mesmo dado em vários lugares), a <b>inconsistência</b> (um lugar atualizado e outro não), o acesso de <b>muita gente ao mesmo tempo</b>, a segurança e a recuperação após falha.</p>\n\n<p><b>Dado</b> é o valor cru: 38. <b>Informação</b> é o dado com sentido: a temperatura de Ana é 38 graus. <b>Metadado</b> é o dado sobre o dado: a coluna temperatura é numérica. Os metadados ficam no <b>dicionário de dados</b>, ou catálogo.</p>\n\n<p>A arquitetura tem <b>três níveis</b>. O <b>externo</b> é o que cada usuário vê (visões). O <b>conceitual</b> é a estrutura completa (tabelas e relações). O <b>interno</b> é como fica no disco. Separá-los traz <b>independência de dados</b>: mudar o disco não obriga a mudar o programa.</p>\n<p><b>DBA</b> é quem administra: cria contas, cuida de desempenho, backup e segurança. <b>Independência física</b>: mudar o armazenamento sem mudar o conceitual. <b>Lógica</b>: mudar o conceitual sem mudar as visões.</p>\n<p><b>OLTP</b> são as operações do dia a dia. <b>OLAP</b> é análise, com <b>data warehouse</b>. <b>ODBC</b> e <b>JDBC</b> são padrões para programas se conectarem ao SGBD.</p>",
  "nomeCurto": "BD e SGBD",
  "fontes": [
   [
    "oficial",
    "Microsoft Learn, OLTP",
    "https://learn.microsoft.com/pt-br/azure/architecture/data-guide/relational-data/online-transaction-processing"
   ],
   [
    "educação",
    "Wikipédia em inglês, independência de dados",
    "https://en.wikipedia.org/wiki/Data_independence"
   ],
   [
    "oficial",
    "Oracle, o que é um banco de dados",
    "https://www.oracle.com/br/database/what-is-database/"
   ],
   [
    "educação",
    "USP, introdução a bancos de dados",
    "https://www.ime.usp.br/~jef/bd01"
   ],
   [
    "oficial",
    "IBM, banco de dados",
    "https://www.ibm.com/br-pt/think/topics/database"
   ],
   [
    "concurso",
    "Estratégia Concursos, modelos conceitual e lógico",
    "https://www.estrategiaconcursos.com.br/blog/modelo-conceitual-logico-sefaz-sp/"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "2oFepn1KXQM",
    "titulo": "Sistema gerenciador de banco de dados",
    "canal": "Dicionário de Informática",
    "tempo": "27 min",
    "ano": 2024,
    "topicos": [
     "t10-sgbd"
    ],
    "mostra": "O que é o SGBD e o que ele faz."
   }
  ],
  "jaCaiu": [],
  "criados": [
   {
    "resumo": "OLTP e OLAP",
    "pergunta": "O sistema que registra as matrículas dos alunos no dia a dia e o data warehouse que analisa dez anos de matrículas são, respectivamente, exemplos de:",
    "opcoes": [
     "DDL e DML",
     "BASE e ACID",
     "OLAP e OLTP",
     "OLTP e OLAP",
     "ODBC e JDBC"
    ],
    "resposta": 3,
    "porque": "O T é de transação, o dia a dia. O A é de análise.",
    "fonte": [
     "oficial",
     "Microsoft Learn, OLTP",
     "https://learn.microsoft.com/pt-br/azure/architecture/data-guide/relational-data/online-transaction-processing"
    ]
   },
   {
    "resumo": "Independência de dados",
    "pergunta": "O DBA mudou os arquivos do banco para um disco mais rápido e criou índices, sem que as tabelas ou os programas precisassem mudar. Isso é possível pela independência:",
    "opcoes": [
     "física",
     "funcional",
     "transitiva",
     "lógica",
     "relacional"
    ],
    "resposta": 0,
    "porque": "Física: muda o armazenamento sem mexer no conceitual. Lógica: muda o conceitual sem mexer nas visões.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, independência de dados",
     "https://en.wikipedia.org/wiki/Data_independence"
    ]
   },
   {
    "resumo": "Banco e SGBD",
    "pergunta": "Assinale a alternativa que diferencia corretamente banco de dados e SGBD.",
    "opcoes": [
     "os dois termos são sinônimos exatos",
     "o banco é o programa e o SGBD são os dados",
     "o SGBD é o servidor físico",
     "o banco são os dados organizados e o SGBD é o programa que os gerencia",
     "o SGBD só existe em bancos NoSQL"
    ],
    "resposta": 3,
    "porque": "PostgreSQL, MySQL e Oracle são SGBDs. O banco é o conjunto de dados que eles guardam e controlam.",
    "fonte": [
     "oficial",
     "Oracle, o que é um banco de dados",
     "https://www.oracle.com/br/database/what-is-database/"
    ]
   },
   {
    "resumo": "Os três níveis",
    "pergunta": "Na arquitetura de três níveis, a parte do banco que cada grupo de usuários enxerga corresponde ao nível:",
    "opcoes": [
     "externo",
     "interno",
     "conceitual",
     "físico",
     "de rede"
    ],
    "resposta": 0,
    "porque": "O nível externo é o das visões. O conceitual descreve o banco todo e o interno descreve como os dados são gravados.",
    "fonte": [
     "educação",
     "USP, introdução a bancos de dados",
     "https://www.ime.usp.br/~jef/bd01"
    ]
   },
   {
    "resumo": "Vantagem do SGBD",
    "pergunta": "NÃO é uma vantagem de usar um SGBD no lugar de arquivos soltos:",
    "opcoes": [
     "controle de acesso por usuário",
     "controle da gravação simultânea",
     "aumento proposital da redundância dos dados",
     "regras de integridade",
     "recuperação após falhas"
    ],
    "resposta": 2,
    "porque": "O SGBD ajuda a reduzir e controlar a redundância. As outras são funções típicas dele.",
    "fonte": [
     "educação",
     "USP, introdução a bancos de dados",
     "https://www.ime.usp.br/~jef/bd01"
    ]
   }
  ]
 },
 {
  "id": "t10-relacional",
  "nome": "Modelo relacional, chaves e integridade",
  "importancia": 9,
  "prioridade": "alta",
  "frase": "No modelo relacional tudo é tabela. A chave primária identifica a linha e a estrangeira liga uma tabela à outra.",
  "tabela": {
   "titulo": "Tipos de chave",
   "colunas": [
    "Chave",
    "O que é"
   ],
   "linhas": [
    [
     "Superchave",
     "qualquer conjunto que identifica a linha, mesmo com sobra"
    ],
    [
     "Candidata",
     "superchave mínima, poderia ser a primária"
    ],
    [
     "Primária",
     "a candidata escolhida"
    ],
    [
     "Alternativa",
     "a candidata que não foi escolhida"
    ],
    [
     "Estrangeira",
     "aponta para a chave de outra tabela"
    ],
    [
     "Substituta (surrogate)",
     "número artificial criado só para identificar"
    ]
   ]
  },
  "exemplo": "<p>Em aluno existem RGA, CPF e e-mail, todos únicos. Os três são chaves <b>candidatas</b>. Escolhido o RGA como <b>primária</b>, CPF e e-mail viram <b>alternativas</b> e recebem a restrição UNIQUE. RGA + nome é uma <b>superchave</b>, mas não candidata, porque o nome sobra.</p>",
  "decorar": [
   "PK: única, não nula, uma por tabela.",
   "FK pode repetir e pode ser nula.",
   "Tupla é linha, atributo é coluna.",
   "Grau conta colunas, cardinalidade conta linhas.",
   "CASCADE propaga, RESTRICT impede, SET NULL esvazia."
  ],
  "pegadinhas": [
   "Dizer que a FK não pode repetir ou não pode ser nula.",
   "Dizer que a tabela pode ter várias PKs. Pode ter uma PK com várias colunas.",
   "UNIQUE não é igual a PK: aceita nulo na maioria dos SGBDs, e pode haver várias por tabela.",
   "Trocar grau com cardinalidade."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Tabela aluno</figcaption><table class=\"regra\"><tr><th>rga</th><th>nome</th><th>cidade</th><th>curso_id</th></tr><tr><td>1</td><td>Ana</td><td>Campo Grande</td><td>10</td></tr><tr><td>2</td><td>Beto</td><td>Dourados</td><td>20</td></tr><tr><td>3</td><td>Caio</td><td>Campo Grande</td><td>10</td></tr><tr><td>4</td><td>Duda</td><td>Corumbá</td><td>vazio</td></tr></table><p class=\"leg\">Grau 4 e cardinalidade 4. Esta tabela e a de curso serão usadas nos próximos tópicos.</p></figure>"
   ],
   [
    0,
    "<figure class=\"fig\"><figcaption>Tabela curso</figcaption><table class=\"regra\"><tr><th>id</th><th>nome</th></tr><tr><td>10</td><td>Redes</td></tr><tr><td>20</td><td>Sistemas</td></tr><tr><td>30</td><td>Física</td></tr></table></figure>"
   ],
   [
    2,
    "tab"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Apagar o curso 10, que tem Ana e Caio</figcaption><div class=\"cards\"><div class=\"cd am\"><b>RESTRICT</b>o banco recusa</div><div class=\"cd vm\"><b>CASCADE</b>Ana e Caio são apagados também</div><div class=\"cd vd\"><b>SET NULL</b>Ana e Caio ficam sem curso</div></div></figure>"
   ]
  ],
  "explicacao": "<p>O modelo relacional foi proposto por <b>Codd</b> em 1970. Os dados ficam em <b>tabelas</b>, chamadas de <b>relações</b>. Cada linha é uma <b>tupla</b> (registro) e cada coluna é um <b>atributo</b> (campo). O <b>domínio</b> é o conjunto de valores aceitos na coluna. <b>Grau</b> é o número de colunas, e <b>cardinalidade</b> é o número de linhas.</p>\n\n<p>A <b>chave primária (PK)</b> identifica cada linha. Ela é <b>única</b> e <b>não pode ser nula</b>, e há <b>uma só</b> por tabela. Pode ser formada por mais de uma coluna: é a <b>chave composta</b>. Em aluno, a PK é rga.</p>\n\n<p>A <b>chave estrangeira (FK)</b> é uma coluna que aponta para a PK de outra tabela. Em aluno, <code>curso_id</code> aponta para <code>curso.id</code>. Ela <b>pode repetir</b> (vários alunos no mesmo curso) e <b>pode ser nula</b> (Duda ainda sem curso), se a regra permitir.</p>\n\n<p>A <b>integridade referencial</b> garante que a FK sempre aponte para algo que existe. Não dá para pôr um aluno no curso 99, nem apagar o curso 10 com alunos nele. Você decide o que acontece ao apagar: <b>RESTRICT</b> ou NO ACTION impede, <b>CASCADE</b> apaga junto, <b>SET NULL</b> deixa vazio.</p>\n<p><b>NULL</b> é ausência de valor. Não é zero nem texto vazio, e comparar com = não funciona: usa-se IS NULL.</p>\n\n<p>Há outras integridades: de <b>entidade</b> (PK nunca nula), de <b>domínio</b> (valor do tipo e faixa certos) e de <b>chave</b> (sem repetição).</p>\n<p>Uma FK pode apontar para a <b>própria tabela</b>: o chefe de um servidor é outro servidor. Na <b>teoria</b>, uma relação não tem linhas repetidas nem ordem entre as linhas.</p>\n<p>Operações da <b>álgebra relacional</b>: seleção (escolhe linhas), projeção (escolhe colunas), união, diferença, produto cartesiano e junção. <b>Índice</b> acelera a busca, como o de um livro, mas ocupa espaço e deixa a gravação mais lenta.</p>",
  "nomeCurto": "Chaves e integridade",
  "fontes": [
   [
    "oficial",
    "PostgreSQL, comparação com NULL",
    "https://www.postgresql.org/docs/current/functions-comparison.html"
   ],
   [
    "educação",
    "Wikipédia em inglês, álgebra relacional",
    "https://en.wikipedia.org/wiki/Relational_algebra"
   ],
   [
    "oficial",
    "PostgreSQL, chaves e restrições",
    "https://www.postgresql.org/docs/current/ddl-constraints.html"
   ],
   [
    "oficial",
    "IBM, bancos relacionais",
    "https://www.ibm.com/br-pt/think/topics/relational-databases"
   ],
   [
    "concurso",
    "Estratégia Concursos, modelos conceitual e lógico",
    "https://www.estrategiaconcursos.com.br/blog/modelo-conceitual-logico-sefaz-sp/"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "NULL em banco de dados",
    "campo sem valor",
    "t10-ddl"
   ]
  ],
  "videos": [
   {
    "id": "sbIT5UXTEg8",
    "titulo": "Chave primária, estrangeira e outras",
    "canal": "Bóson Treinamentos",
    "tempo": "16 min",
    "ano": 2017,
    "topicos": [
     "t10-relacional"
    ],
    "mostra": "Os tipos de chave.",
    "falta": "a integridade referencial"
   }
  ],
  "jaCaiu": [
   {
    "origem": "UFGD 2021, Técnico de TI",
    "numero": 32,
    "resumo": "Linha, cabeçalho e tabela",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Comparação com NULL",
    "pergunta": "Para listar os alunos SEM telefone cadastrado, em que o campo telefone é nulo, a condição correta em SQL é:",
    "opcoes": [
     "WHERE telefone = 0",
     "WHERE telefone = ''",
     "WHERE telefone LIKE NULL",
     "WHERE telefone = NULL",
     "WHERE telefone IS NULL"
    ],
    "resposta": 4,
    "porque": "NULL é ausência de valor. Comparar com = não devolve verdadeiro, nem quando o campo é nulo.",
    "fonte": [
     "oficial",
     "PostgreSQL, comparação com NULL",
     "https://www.postgresql.org/docs/current/functions-comparison.html"
    ]
   },
   {
    "resumo": "Álgebra relacional",
    "pergunta": "Na álgebra relacional, a operação que escolhe apenas algumas COLUNAS de uma relação é a:",
    "opcoes": [
     "seleção",
     "diferença",
     "junção",
     "projeção",
     "união"
    ],
    "resposta": 3,
    "porque": "Seleção escolhe linhas. Projeção escolhe colunas.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, álgebra relacional",
     "https://en.wikipedia.org/wiki/Relational_algebra"
    ]
   },
   {
    "resumo": "Integridade referencial",
    "pergunta": "Tentar cadastrar uma matrícula com um código de aluno que não existe na tabela aluno viola a:",
    "opcoes": [
     "integridade de domínio",
     "primeira forma normal",
     "atomicidade",
     "independência física",
     "integridade referencial"
    ],
    "resposta": 4,
    "porque": "A chave estrangeira só aceita valores que existem na tabela referenciada, ou nulo quando ele é permitido.",
    "fonte": [
     "oficial",
     "PostgreSQL, chaves e restrições",
     "https://www.postgresql.org/docs/current/ddl-constraints.html"
    ]
   },
   {
    "resumo": "Chave primária",
    "pergunta": "Sobre a chave primária de uma tabela, é correto afirmar que ela:",
    "opcoes": [
     "aceita valores repetidos",
     "não pode repetir nem ser nula, e pode ter mais de uma coluna",
     "precisa ser sempre um número",
     "pode ser nula em uma única linha",
     "pode existir em qualquer quantidade na mesma tabela"
    ],
    "resposta": 1,
    "porque": "Cada tabela tem no máximo uma chave primária, que pode ser composta por várias colunas.",
    "fonte": [
     "oficial",
     "PostgreSQL, chaves e restrições",
     "https://www.postgresql.org/docs/current/ddl-constraints.html"
    ]
   },
   {
    "resumo": "Valores da chave estrangeira",
    "pergunta": "Na tabela servidor, a coluna cod_setor é chave estrangeira para setor, sem outras restrições. Sobre os valores dessa coluna, é correto afirmar que:",
    "opcoes": [
     "não podem se repetir",
     "não podem ser nulos",
     "precisam ser diferentes de todos os códigos de setor",
     "precisam ser números em sequência",
     "podem se repetir e podem ser nulos"
    ],
    "resposta": 4,
    "porque": "Vários servidores podem ser do mesmo setor. Só NOT NULL ou UNIQUE mudariam isso.",
    "fonte": [
     "oficial",
     "PostgreSQL, chaves e restrições",
     "https://www.postgresql.org/docs/current/ddl-constraints.html"
    ]
   }
  ]
 },
 {
  "id": "t10-der",
  "nome": "Modelagem conceitual e lógica, e o DER",
  "importancia": 8,
  "prioridade": "alta",
  "frase": "Primeiro se desenha o mundo real com entidades e relacionamentos, depois se transforma o desenho em tabelas.",
  "tabela": {
   "titulo": "Cardinalidade e onde vai a chave",
   "colunas": [
    "Tipo",
    "Exemplo",
    "Na tabela"
   ],
   "linhas": [
    [
     "1:1",
     "servidor dirige departamento",
     "FK em um dos lados, ou uma tabela só"
    ],
    [
     "1:N",
     "curso tem alunos",
     "FK no lado N (aluno)"
    ],
    [
     "N:M",
     "aluno cursa disciplina",
     "terceira tabela com as duas FKs"
    ]
   ]
  },
  "exemplo": "<p>Regra: \"um técnico atende vários chamados, e cada chamado é de um técnico\". É <b>1:N</b>, e <code>tecnico_id</code> vai na tabela <b>chamado</b>. A regra mudou para \"um chamado pode ter vários técnicos\"? Virou <b>N:M</b>, e é preciso criar a tabela atendimento.</p>",
  "decorar": [
   "Conceitual, lógico, físico, nessa ordem.",
   "Retângulo entidade, elipse atributo, losango relacionamento.",
   "1:N leva a FK para o lado N.",
   "N:M cria uma terceira tabela.",
   "Entidade fraca depende de outra para existir."
  ],
  "pegadinhas": [
   "Pôr a FK no lado 1. Vai no lado N.",
   "Dizer que o modelo conceitual já depende do SGBD. Só o físico depende.",
   "Dizer que atributo multivalorado fica em uma coluna. Vira outra tabela.",
   "Confundir cardinalidade do relacionamento (1:N) com a da tabela (número de linhas)."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>As três etapas</figcaption><div class=\"fluxo\"><div class=\"cx vd\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4.500 3.500-7 8-7s8 2.500 8 7\"/></svg><div><b>Conceitual</b><span>DER, entende o negócio</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 6h6l2 2.500h10V19H3z\"/></svg><div><b>Lógico</b><span>tabelas e chaves</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx rx\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><ellipse cx=\"12\" cy=\"6\" rx=\"8\" ry=\"3\"/><path d=\"M4 6v12c0 1.700 3.600 3 8 3s8-1.300 8-3V6M4 12c0 1.700 3.600 3 8 3s8-1.300 8-3\"/></svg><div><b>Físico</b><span>SQL do SGBD escolhido</span></div></div></div></figure>"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>DER: aluno cursa disciplina</figcaption><svg viewBox=\"0 0 470 200\" role=\"img\" aria-label=\"Diagrama: Aluno cursa Disciplina, muitos para muitos\" style=\"width:100%;max-width:520px;display:block;margin:auto\"><g stroke=\"#a99bd3\" stroke-width=\"2\"><path d=\"M130 100H180M290 100H340M75 80L40 38M75 80L110 38M395 80L360 38M395 80L430 38M235 130V165\"/></g><g font-size=\"14\" fill=\"#fff\" text-anchor=\"middle\"><rect x=\"20\" y=\"80\" width=\"110\" height=\"40\" fill=\"#3b3357\"/><text x=\"75\" y=\"105\">Aluno</text><rect x=\"340\" y=\"80\" width=\"110\" height=\"40\" fill=\"#3b3357\"/><text x=\"395\" y=\"105\">Disciplina</text><path d=\"M235 68L292 100L235 132L178 100z\" fill=\"#5a4526\"/><text x=\"235\" y=\"105\">Cursa</text><ellipse cx=\"40\" cy=\"25\" rx=\"35\" ry=\"16\" fill=\"#2f4b3a\"/><text x=\"40\" y=\"30\" text-decoration=\"underline\">RGA</text><ellipse cx=\"112\" cy=\"25\" rx=\"35\" ry=\"16\" fill=\"#2f4b3a\"/><text x=\"112\" y=\"30\" >nome</text><ellipse cx=\"358\" cy=\"25\" rx=\"35\" ry=\"16\" fill=\"#2f4b3a\"/><text x=\"358\" y=\"30\" text-decoration=\"underline\">código</text><ellipse cx=\"434\" cy=\"25\" rx=\"35\" ry=\"16\" fill=\"#2f4b3a\"/><text x=\"434\" y=\"30\" >título</text><ellipse cx=\"235\" cy=\"178\" rx=\"35\" ry=\"16\" fill=\"#2f4b3a\"/><text x=\"235\" y=\"183\" >nota</text></g><g fill=\"#cfc8e2\" font-size=\"15\"><text x=\"148\" y=\"92\">N</text><text x=\"308\" y=\"92\">M</text></g></svg><p class=\"leg\">Um aluno cursa várias disciplinas e cada disciplina tem vários alunos: N para M.</p></figure>"
   ],
   [
    2,
    "tab"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>O N:M vira três tabelas</figcaption><div class=\"cards\"><div class=\"cd \"><b>aluno</b><b>rga</b> (PK)<br>nome</div><div class=\"cd am\"><b>cursa</b><b>rga</b> (PK, FK)<br><b>codigo</b> (PK, FK)<br>nota</div><div class=\"cd \"><b>disciplina</b><b>codigo</b> (PK)<br>titulo</div></div><p class=\"leg\">A nota fica em cursa, porque depende do aluno e da disciplina juntos.</p></figure>"
   ]
  ],
  "explicacao": "<p>Ninguém constrói um prédio sem planta. O projeto de banco tem três etapas. O <b>modelo conceitual</b> mostra o negócio, sem pensar em tecnologia. O <b>lógico</b> transforma em tabelas, colunas e chaves. O <b>físico</b> define tipos exatos, índices e o SGBD.</p>\n\n<p>O modelo conceitual usa o <b>Diagrama Entidade-Relacionamento (DER)</b>, de Peter Chen. <b>Entidade</b> é algo do mundo real sobre o qual guardamos dados (Aluno): retângulo. <b>Atributo</b> é uma característica (nome): elipse, com o identificador <b>sublinhado</b>. <b>Relacionamento</b> é a ligação (cursa): losango.</p>\n\n<p>A <b>cardinalidade</b> diz quantos de um lado se ligam a quantos do outro. Leia nos dois sentidos: um departamento tem quantos servidores? Vários. Um servidor é de quantos departamentos? Um. Então é <b>1:N</b>.</p>\n\n<p>Ao virar tabela, a regra mais cobrada é a do <b>N:M</b>: ele sempre cria uma <b>terceira tabela</b>, chamada associativa, com as chaves das duas. No <b>1:N</b>, a chave do lado 1 vai como FK para o lado <b>N</b>.</p>\n\n<p>Os atributos têm tipos: <b>simples</b> (idade), <b>composto</b> (endereço: rua, número, bairro), <b>multivalorado</b> (telefones, elipse dupla) e <b>derivado</b> (idade calculada do nascimento, elipse tracejada). <b>Entidade fraca</b> só existe por causa de outra, como o dependente de um servidor: retângulo duplo.</p>\n<p><b>Cardinalidade mínima</b>: (0,N) é participação opcional, (1,N) é obrigatória. Notação <b>pé de galinha</b> (crow's foot): o garfo indica muitos, o traço indica um, o círculo indica zero.</p>\n<p><b>Autorrelacionamento</b>: uma entidade ligada a ela mesma, como servidor chefia servidor. <b>Generalização e especialização</b>: Pessoa se divide em Aluno e Servidor, parecido com herança.</p>\n<p><b>Relacionamento ternário</b> liga três entidades. <b>Agregação</b> trata um relacionamento como entidade. Ferramentas: brModelo, MySQL Workbench, DBeaver, Draw.io.</p>",
  "nomeCurto": "Modelagem e DER",
  "fontes": [
   [
    "educação",
    "USP, modelo entidade-relacionamento",
    "https://www.ime.usp.br/~jef/bd02"
   ],
   [
    "concurso",
    "Estratégia Concursos, modelos conceitual e lógico",
    "https://www.estrategiaconcursos.com.br/blog/modelo-conceitual-logico-sefaz-sp/"
   ],
   [
    "educação",
    "USP, passagem do modelo ER para tabelas",
    "https://www.ime.usp.br/~jef/bd03"
   ],
   [
    "educação",
    "Wikipédia, notação de Chen",
    "https://pt.wikipedia.org/wiki/Modelo_entidade_relacionamento"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "4BkzvLOzIdU",
    "titulo": "Diagrama entidade-relacionamento",
    "canal": "DesCOMPlica, Oliba!",
    "tempo": "15 min",
    "ano": 2021,
    "topicos": [
     "t10-der"
    ],
    "mostra": "Entidades, atributos, relacionamentos e cardinalidade."
   }
  ],
  "jaCaiu": [
   {
    "origem": "UFES 2024, Técnico de TI",
    "numero": 25,
    "resumo": "Aluno, Curso e Matrícula",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Cardinalidade mínima",
    "pergunta": "Em um DER, a cardinalidade (0,N) do lado de Projeto, no relacionamento entre Professor e Projeto, indica que um professor:",
    "opcoes": [
     "pode não participar de nenhum projeto ou participar de vários",
     "participa de pelo menos um projeto",
     "participa de exatamente um projeto",
     "não pode participar de projetos",
     "participa de no máximo um projeto"
    ],
    "resposta": 0,
    "porque": "O zero é o mínimo (opcional) e o N é o máximo (vários).",
    "fonte": [
     "educação",
     "USP, modelo entidade-relacionamento",
     "https://www.ime.usp.br/~jef/bd02"
    ]
   },
   {
    "resumo": "Autorrelacionamento",
    "pergunta": "Em um banco de servidores, cada servidor pode ser chefiado por outro servidor. No modelo entidade-relacionamento, isso é representado por um:",
    "opcoes": [
     "atributo multivalorado",
     "relacionamento entre entidades fracas",
     "atributo derivado",
     "relacionamento ternário",
     "autorrelacionamento"
    ],
    "resposta": 4,
    "porque": "A entidade Servidor se liga a ela mesma. Na tabela, vira uma FK que aponta para a própria tabela.",
    "fonte": [
     "educação",
     "USP, modelo entidade-relacionamento",
     "https://www.ime.usp.br/~jef/bd02"
    ]
   },
   {
    "resumo": "Relacionamento N:M nas tabelas",
    "pergunta": "Na passagem do modelo conceitual para tabelas, um relacionamento N:M entre Autor e Livro é representado por:",
    "opcoes": [
     "uma chave estrangeira em Autor",
     "uma chave estrangeira em Livro",
     "uma tabela nova com as chaves de Autor e de Livro",
     "uma coluna com a lista de autores",
     "a junção das duas entidades em uma tabela única"
    ],
    "resposta": 2,
    "porque": "A tabela nova recebe as duas chaves como estrangeiras, e juntas elas costumam formar a chave primária.",
    "fonte": [
     "educação",
     "USP, passagem do modelo ER para tabelas",
     "https://www.ime.usp.br/~jef/bd03"
    ]
   },
   {
    "resumo": "Símbolo do atributo derivado",
    "pergunta": "Na notação de Chen, a idade, calculada pela data de nascimento, é um atributo derivado. Ele é desenhado com:",
    "opcoes": [
     "elipse tracejada",
     "elipse dupla",
     "retângulo duplo",
     "losango",
     "nome sublinhado"
    ],
    "resposta": 0,
    "porque": "Elipse dupla é atributo multivalorado, retângulo duplo é entidade fraca, losango é relacionamento e sublinhado é a chave.",
    "fonte": [
     "educação",
     "Wikipédia, notação de Chen",
     "https://pt.wikipedia.org/wiki/Modelo_entidade_relacionamento"
    ]
   },
   {
    "resumo": "Chave no relacionamento 1:N",
    "pergunta": "Um setor tem vários servidores, e cada servidor pertence a um setor. Na passagem para tabelas, a chave estrangeira deve ficar:",
    "opcoes": [
     "na tabela setor",
     "nas duas tabelas",
     "na tabela servidor",
     "em uma terceira tabela obrigatória",
     "em nenhuma tabela"
    ],
    "resposta": 2,
    "porque": "Em 1:N, a chave vai para o lado N. No setor, seriam precisos vários valores em uma só coluna.",
    "fonte": [
     "educação",
     "USP, passagem do modelo ER para tabelas",
     "https://www.ime.usp.br/~jef/bd03"
    ]
   }
  ]
 },
 {
  "id": "t10-normal",
  "nome": "Normalização: 1FN, 2FN e 3FN",
  "importancia": 9,
  "prioridade": "alta",
  "frase": "Normalizar é dividir tabelas para que cada informação fique em um lugar só.",
  "tabela": {
   "titulo": "Resultado na 3FN",
   "colunas": [
    "Tabela",
    "Campos (chave em primeiro)"
   ],
   "linhas": [
    [
     "aluno",
     "rga, nome, curso"
    ],
    [
     "telefone",
     "rga + numero"
    ],
    [
     "disciplina",
     "cod_disc, titulo"
    ],
    [
     "matricula",
     "rga + cod_disc, nota"
    ],
    [
     "curso",
     "curso, coordenador"
    ]
   ]
  },
  "exemplo": "<p>Tabela <code>item(pedido, produto, qtd, preco_produto)</code>, chave (pedido, produto). O preço de tabela depende só do produto, que é <b>parte</b> da chave: viola a <b>2FN</b>. Tabela <code>funcionario(id, nome, setor, ramal_do_setor)</code>, chave id: o ramal depende do setor, que não é chave: viola a <b>3FN</b>.</p>",
  "decorar": [
   "1FN: valores atômicos.",
   "2FN: sem dependência parcial da chave composta.",
   "3FN: sem dependência transitiva.",
   "Cada forma exige a anterior.",
   "Chave simples e 1FN já garantem a 2FN."
  ],
  "pegadinhas": [
   "Trocar parcial (2FN) com transitiva (3FN).",
   "Dizer que tabela com chave de uma coluna pode violar a 2FN.",
   "Dizer que normalizar deixa toda consulta mais rápida. Reduz redundância, mas exige mais junções.",
   "Uma tabela na 3FN está também na 1FN e na 2FN."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Tabela sem normalizar</figcaption><table class=\"regra\"><tr><th>rga</th><th>nome</th><th>telefones</th><th>cod_disc</th><th>titulo</th><th>nota</th><th>curso</th><th>coordenador</th></tr><tr><td>1</td><td>Ana</td><td class=\"x\">9911, 9922</td><td>BD1</td><td class=\"x\">Banco</td><td>8</td><td>Redes</td><td class=\"x\">Lima</td></tr><tr><td>1</td><td>Ana</td><td class=\"x\">9911, 9922</td><td>SO1</td><td>Sistemas</td><td>7</td><td>Redes</td><td class=\"x\">Lima</td></tr><tr><td>2</td><td>Beto</td><td>9933</td><td>BD1</td><td class=\"x\">Banco</td><td>6</td><td>Física</td><td>Souza</td></tr></table></figure>"
   ],
   [
    5,
    "<figure class=\"fig\"><figcaption>Que dependência está errada</figcaption><div class=\"dec\"><div class=\"pg\"><b>1. Cada campo tem um valor só?</b><code>1FN</code></div><div class=\"nao\"><span>não</span>separe os valores repetidos em outra tabela</div><div class=\"sim\">sim</div><div class=\"pg\"><b>2. Todo campo depende da chave inteira?</b><code>2FN</code></div><div class=\"nao\"><span>não</span>leve o que depende de parte da chave</div><div class=\"sim\">sim</div><div class=\"pg\"><b>3. Nenhum campo comum depende de outro comum?</b><code>3FN</code></div><div class=\"nao\"><span>não</span>crie uma tabela para esse outro campo</div><div class=\"sim\">sim</div><div class=\"fim\">Está na 3FN</div></div></figure>"
   ],
   [
    6,
    "tab"
   ]
  ],
  "explicacao": "<p>Veja uma tabela que mistura tudo. O título da disciplina se repete a cada matrícula. Se ele mudar, será preciso alterar várias linhas, e esquecer uma cria contradição. São as <b>anomalias</b> de inserção, atualização e exclusão. A <b>normalização</b> elimina isso em etapas.</p>\n<p>Anomalias: <b>inserção</b> (não dá para cadastrar disciplina sem aluno), <b>atualização</b> (mudar em vários lugares) e <b>exclusão</b> (apagar o último aluno e perder a disciplina).</p>\n\n<p><b>1FN</b>: cada campo guarda <b>um só valor</b> (atômico), sem listas nem grupos repetidos. A coluna telefones tem dois números, então está fora. Solução: criar a tabela <b>telefone</b> (rga, numero).</p>\n\n<p><b>2FN</b>: estar na 1FN e não ter <b>dependência parcial</b>. Só importa quando a chave é <b>composta</b>. Aqui a chave é (rga, cod_disc). O título depende só de cod_disc, e o nome depende só de rga: são partes da chave. Solução: tabelas <b>disciplina</b> (cod_disc, titulo) e <b>aluno</b> (rga, nome, curso, coordenador).</p>\n<p><b>Dependência funcional</b> A → B: sabendo A, sei B. RGA → nome.</p>\n\n<p><b>3FN</b>: estar na 2FN e não ter <b>dependência transitiva</b>, isto é, um campo comum que depende de outro campo comum. O coordenador depende do <b>curso</b>, e o curso depende do rga. Solução: tabela <b>curso</b> (curso, coordenador).</p>\n\n<p>Uma frase resume tudo: cada campo deve depender <b>da chave (1FN), da chave inteira (2FN) e de nada além da chave (3FN)</b>.</p>\n<p><b>FNBC</b> (Boyce-Codd): todo determinante é chave candidata. É uma 3FN mais rígida. <b>4FN</b> trata dependência multivalorada e <b>5FN</b> dependência de junção.</p>\n<p><b>Desnormalizar</b> é repetir dado de propósito para ganhar velocidade, comum em relatórios e data warehouse.</p>",
  "nomeCurto": "Normalização",
  "fontes": [
   [
    "educação",
    "Wikipédia em inglês, FNBC",
    "https://en.wikipedia.org/wiki/Boyce%E2%80%93Codd_normal_form"
   ],
   [
    "oficial",
    "Microsoft Learn, normalização",
    "https://learn.microsoft.com/pt-br/troubleshoot/microsoft-365-apps/access/database-normalization-description"
   ],
   [
    "educação",
    "Wikipédia, anomalias e formas normais",
    "https://pt.wikipedia.org/wiki/Normaliza%C3%A7%C3%A3o_de_dados"
   ],
   [
    "concurso",
    "Estratégia Concursos, modelos conceitual e lógico",
    "https://www.estrategiaconcursos.com.br/blog/modelo-conceitual-logico-sefaz-sp/"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "TOFZQ5wm1UI",
    "titulo": "Normalização: 1FN, 2FN e 3FN",
    "canal": "DesCOMPlica, Oliba!",
    "tempo": "17 min",
    "ano": 2020,
    "topicos": [
     "t10-normal"
    ],
    "mostra": "Cada forma normal aplicada em um exemplo."
   }
  ],
  "jaCaiu": [
   {
    "origem": "UFGD 2021, Técnico de TI",
    "numero": 30,
    "resumo": "Definição da 1FN",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Tipo de anomalia",
    "pergunta": "Uma tabela única guarda alunos e disciplinas. Ao apagar o último aluno de uma disciplina, os dados da disciplina também somem. Trata-se de anomalia de:",
    "opcoes": [
     "consulta",
     "junção",
     "exclusão",
     "inserção",
     "atualização"
    ],
    "resposta": 2,
    "porque": "De inserção seria não conseguir cadastrar uma disciplina sem aluno.",
    "fonte": [
     "educação",
     "Wikipédia, anomalias e formas normais",
     "https://pt.wikipedia.org/wiki/Normaliza%C3%A7%C3%A3o_de_dados"
    ]
   },
   {
    "resumo": "Forma normal de Boyce-Codd",
    "pergunta": "Uma relação está na Forma Normal de Boyce-Codd (FNBC) quando:",
    "opcoes": [
     "todo atributo depende de parte da chave",
     "todo determinante é chave candidata",
     "apenas não há atributos com vários valores",
     "todas as colunas aceitam NULL",
     "existe ao menos uma chave estrangeira"
    ],
    "resposta": 1,
    "porque": "É uma 3FN mais rígida. Só evitar valores múltiplos é a 1FN.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, FNBC",
     "https://en.wikipedia.org/wiki/Boyce%E2%80%93Codd_normal_form"
    ]
   },
   {
    "resumo": "Dependência parcial",
    "pergunta": "Na tabela ITEM (<u>pedido</u>, <u>produto</u>, quantidade, nome_produto), o nome do produto depende só de produto, que é parte da chave. A primeira forma normal violada é a:",
    "opcoes": [
     "1FN",
     "2FN",
     "3FN",
     "FNBC",
     "4FN"
    ],
    "resposta": 1,
    "porque": "A 2FN proíbe que um atributo dependa de apenas parte da chave composta. A solução é uma tabela PRODUTO com código e nome.",
    "fonte": [
     "oficial",
     "Microsoft Learn, normalização",
     "https://learn.microsoft.com/pt-br/troubleshoot/microsoft-365-apps/access/database-normalization-description"
    ]
   },
   {
    "resumo": "Dependência transitiva",
    "pergunta": "Na tabela SERVIDOR (<u>matricula</u>, nome, cod_setor, nome_setor), o nome_setor depende de cod_setor, que não é chave. A tabela está na 2FN, mas viola a:",
    "opcoes": [
     "1FN",
     "integridade referencial",
     "2FN",
     "3FN",
     "atomicidade"
    ],
    "resposta": 3,
    "porque": "É uma dependência transitiva: matricula leva a cod_setor, que leva a nome_setor. A 3FN pede uma tabela SETOR separada.",
    "fonte": [
     "oficial",
     "Microsoft Learn, normalização",
     "https://learn.microsoft.com/pt-br/troubleshoot/microsoft-365-apps/access/database-normalization-description"
    ]
   },
   {
    "resumo": "Dois telefones no campo",
    "pergunta": "A tabela contato guarda, em uma única coluna, valores como \"9999-1111, 9999-2222\". Essa tabela viola:",
    "opcoes": [
     "a primeira forma normal",
     "apenas a segunda forma normal",
     "apenas a terceira forma normal",
     "apenas a forma normal de Boyce-Codd",
     "nenhuma forma normal"
    ],
    "resposta": 0,
    "porque": "A 1FN exige um valor por campo. A solução é uma tabela de telefones ligada ao contato.",
    "fonte": [
     "oficial",
     "Microsoft Learn, normalização",
     "https://learn.microsoft.com/pt-br/troubleshoot/microsoft-365-apps/access/database-normalization-description"
    ]
   }
  ]
 },
 {
  "id": "t10-ddl",
  "nome": "SQL: criar tabelas e alterar registros",
  "importancia": 9,
  "prioridade": "alta",
  "frase": "DDL mexe na estrutura (CREATE, ALTER, DROP). DML mexe nos dados (INSERT, UPDATE, DELETE).",
  "tabela": {
   "titulo": "Grupos de comandos SQL",
   "colunas": [
    "Grupo",
    "Para que",
    "Comandos"
   ],
   "linhas": [
    [
     "DDL, definição",
     "estrutura",
     "CREATE, ALTER, DROP, TRUNCATE"
    ],
    [
     "DML, manipulação",
     "dados",
     "INSERT, UPDATE, DELETE"
    ],
    [
     "DQL, consulta",
     "ler (muitos autores põem em DML)",
     "SELECT"
    ],
    [
     "DCL, controle",
     "permissões",
     "GRANT, REVOKE"
    ],
    [
     "TCL, transação",
     "confirmar ou desfazer",
     "COMMIT, ROLLBACK, SAVEPOINT"
    ]
   ]
  },
  "exemplo": "<p>O pedido era dar 1 ponto aos alunos de Redes. O estagiário escreveu <code>UPDATE aluno SET nota = nota + 1;</code> e a universidade toda ganhou ponto. O certo: <code>UPDATE aluno SET nota = nota + 1 WHERE curso_id = 10;</code>.</p>",
  "decorar": [
   "DDL: CREATE, ALTER, DROP, TRUNCATE.",
   "DML: INSERT, UPDATE, DELETE.",
   "DCL: GRANT e REVOKE. TCL: COMMIT e ROLLBACK.",
   "UPDATE e DELETE sem WHERE atingem tudo.",
   "DROP apaga a tabela, DELETE apaga linhas."
  ],
  "pegadinhas": [
   "Dizer que DELETE apaga a estrutura. Quem apaga é DROP.",
   "Escrever DELETE * FROM. O padrão é DELETE FROM, sem asterisco.",
   "Usar ALTER para mudar dados. Ele muda estrutura, UPDATE muda dados.",
   "Usar MODIFY ou CHANGE como se fosse padrão em todos os SGBDs. Varia."
  ],
  "figuras": [
   [
    0,
    "tab"
   ],
   [
    0,
    "<figure class=\"fig\"><figcaption>Criando as tabelas (DDL)</figcaption><pre class=\"cod\">CREATE TABLE curso (\n    id    INT PRIMARY KEY,\n    nome  VARCHAR(50) NOT NULL UNIQUE\n);\nCREATE TABLE aluno (\n    rga       INT PRIMARY KEY,\n    nome      VARCHAR(80) NOT NULL,\n    cidade    VARCHAR(40) DEFAULT 'Campo Grande',\n    nota      DECIMAL(4,2) CHECK (nota BETWEEN 0 AND 10),\n    curso_id  INT,\n    FOREIGN KEY (curso_id) REFERENCES curso(id)\n);</pre><p class=\"leg\">A tabela curso vem primeiro, porque aluno aponta para ela.</p></figure>"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>Alterando a estrutura (DDL)</figcaption><pre class=\"cod\">ALTER TABLE aluno ADD email VARCHAR(100);      -- nova coluna\nALTER TABLE aluno DROP COLUMN email;           -- tira a coluna\nDROP TABLE aluno;                              -- apaga a tabela toda</pre></figure>"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>Mexendo nos dados (DML)</figcaption><pre class=\"cod\">INSERT INTO curso (id, nome) VALUES (10, 'Redes'), (20, 'Sistemas');\nUPDATE aluno SET cidade = 'Dourados' WHERE rga = 2;\nDELETE FROM aluno WHERE rga = 4;</pre></figure>"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>DELETE, TRUNCATE e DROP</figcaption><table class=\"regra\"><tr><th></th><th>DELETE</th><th>TRUNCATE</th><th>DROP</th></tr><tr><td>Tipo</td><td>DML</td><td>DDL</td><td>DDL</td></tr><tr><td>Apaga</td><td>linhas escolhidas</td><td>todas as linhas</td><td class=\"x\">linhas e estrutura</td></tr><tr><td>Aceita WHERE</td><td class=\"x\">sim</td><td>não</td><td>não</td></tr><tr><td>A tabela continua</td><td>sim</td><td>sim</td><td class=\"x\">não</td></tr><tr><td>Velocidade</td><td>linha por linha</td><td>rápido</td><td>rápido</td></tr></table></figure>"
   ]
  ],
  "explicacao": "<p>A <b>SQL</b> é a linguagem padrão dos bancos relacionais. Você diz <b>o que</b> quer, e o SGBD decide como fazer. Os comandos se dividem em grupos, e a classificação cai muito.</p>\n\n<p>As palavras depois do tipo são <b>restrições</b> (constraints). <b>NOT NULL</b> obriga a preencher, <b>UNIQUE</b> impede repetir, <b>CHECK</b> confere uma regra, <b>DEFAULT</b> dá um valor padrão. <code>DECIMAL(4,2)</code> tem 4 dígitos no total, sendo 2 depois da vírgula.</p>\n\n<p>O perigo está no <b>WHERE</b>. Sem ele, <code>UPDATE</code> muda <b>todas</b> as linhas e <code>DELETE</code> apaga <b>todas</b>. Hábito que salva: rode antes um SELECT com o mesmo WHERE e veja o que será atingido.</p>\n<p><b>CHAR(10)</b> sempre ocupa 10. <b>VARCHAR(10)</b> ocupa o necessário, até 10. Outros tipos: DATE, TIMESTAMP, BOOLEAN, TEXT. Número automático: <b>AUTO_INCREMENT</b> (MySQL), <b>SERIAL</b> ou IDENTITY (PostgreSQL), IDENTITY (SQL Server).</p>\n<p><b>VIEW</b> é uma consulta com nome, usada como tabela: <code>CREATE VIEW v AS SELECT ...</code>. <b>Stored procedure</b> é um programa guardado no banco. <b>Trigger</b> dispara sozinho em um INSERT, UPDATE ou DELETE.</p>\n<p><code>CREATE INDEX i ON aluno(nome);</code> acelera a busca por nome. <code>ON DELETE CASCADE</code> vai junto da FOREIGN KEY.</p>",
  "nomeCurto": "SQL: CREATE e INSERT",
  "fontes": [
   [
    "oficial",
    "PostgreSQL, triggers",
    "https://www.postgresql.org/docs/current/sql-createtrigger.html"
   ],
   [
    "oficial",
    "PostgreSQL, chave estrangeira e CASCADE",
    "https://www.postgresql.org/docs/current/ddl-constraints.html"
   ],
   [
    "oficial",
    "PostgreSQL, TRUNCATE",
    "https://www.postgresql.org/docs/current/sql-truncate.html"
   ],
   [
    "oficial",
    "PostgreSQL, UPDATE",
    "https://www.postgresql.org/docs/current/sql-update.html"
   ],
   [
    "oficial",
    "PostgreSQL, tipos de texto",
    "https://www.postgresql.org/docs/current/datatype-character.html"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "WHERE",
    "em SQL, o filtro que escolhe os registros",
    "t10-select"
   ],
   [
    "COMMIT",
    "confirma as mudanças feitas no banco",
    "t10-trans"
   ]
  ],
  "videos": [
   {
    "id": "H1_3ttK2Wbw",
    "titulo": "MySQL: CREATE TABLE",
    "canal": "Bóson Treinamentos",
    "tempo": "7 min",
    "ano": 2013,
    "topicos": [
     "t10-ddl"
    ],
    "mostra": "Criar tabelas e definir a chave."
   },
   {
    "id": "ONfaKQOyjH4",
    "titulo": "MySQL: INSERT INTO",
    "canal": "Bóson Treinamentos",
    "tempo": "11 min",
    "ano": 2013,
    "topicos": [
     "t10-ddl"
    ],
    "mostra": "Inserir dados."
   },
   {
    "id": "0n8_RS-iNr0",
    "titulo": "MySQL: UPDATE",
    "canal": "Bóson Treinamentos",
    "tempo": "6 min",
    "ano": 2013,
    "topicos": [
     "t10-ddl"
    ],
    "mostra": "Alterar registros."
   },
   {
    "id": "f-r0VqSuT58",
    "titulo": "MySQL: DELETE e TRUNCATE",
    "canal": "Bóson Treinamentos",
    "tempo": "7 min",
    "ano": 2013,
    "topicos": [
     "t10-ddl"
    ],
    "mostra": "Apagar registros e a diferença entre os dois."
   }
  ],
  "jaCaiu": [
   {
    "origem": "UFGD 2021, Técnico de TI",
    "numero": 31,
    "resumo": "Excluir um registro",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Disparo automático",
    "pergunta": "A cada alteração na tabela nota, o banco deve gravar sozinho uma linha na tabela auditoria. O objeto de banco adequado é:",
    "opcoes": [
     "trigger",
     "index",
     "view",
     "primary key",
     "sequence"
    ],
    "resposta": 0,
    "porque": "O trigger dispara em INSERT, UPDATE ou DELETE. A stored procedure precisa ser chamada.",
    "fonte": [
     "oficial",
     "PostgreSQL, triggers",
     "https://www.postgresql.org/docs/current/sql-createtrigger.html"
    ]
   },
   {
    "resumo": "Exclusão em cascata",
    "pergunta": "Em uma chave estrangeira criada com ON DELETE CASCADE, ao apagar uma linha da tabela pai:",
    "opcoes": [
     "a exclusão é sempre recusada",
     "as linhas filhas são copiadas para outra tabela",
     "as linhas filhas ligadas a ela também são apagadas",
     "a tabela filha inteira é removida",
     "a chave das linhas filhas vira zero"
    ],
    "resposta": 2,
    "porque": "Só saem as linhas ligadas ao pai apagado, não a tabela inteira.",
    "fonte": [
     "oficial",
     "PostgreSQL, chave estrangeira e CASCADE",
     "https://www.postgresql.org/docs/current/ddl-constraints.html"
    ]
   },
   {
    "resumo": "DELETE, TRUNCATE e DROP",
    "pergunta": "Para apagar TODAS as linhas de uma tabela de forma rápida, mantendo a estrutura dela, o comando é:",
    "opcoes": [
     "DROP TABLE",
     "ALTER TABLE",
     "REVOKE",
     "UPDATE",
     "TRUNCATE TABLE"
    ],
    "resposta": 4,
    "porque": "O TRUNCATE esvazia a tabela sem percorrer linha por linha. O DROP remove também a estrutura.",
    "fonte": [
     "oficial",
     "PostgreSQL, TRUNCATE",
     "https://www.postgresql.org/docs/current/sql-truncate.html"
    ]
   },
   {
    "resumo": "UPDATE sem WHERE",
    "pergunta": "O comando <code>UPDATE servidor SET setor = 'TI';</code> foi executado sem WHERE. O resultado é que:",
    "opcoes": [
     "nada acontece",
     "ocorre erro de sintaxe",
     "todos os servidores passam para o setor TI",
     "só a primeira linha é alterada",
     "é criada uma linha nova"
    ],
    "resposta": 2,
    "porque": "Sem WHERE, a alteração vale para a tabela inteira. O mesmo cuidado vale para o DELETE.",
    "fonte": [
     "oficial",
     "PostgreSQL, UPDATE",
     "https://www.postgresql.org/docs/current/sql-update.html"
    ]
   },
   {
    "resumo": "CHAR e VARCHAR",
    "pergunta": "No PostgreSQL, ao gravar o texto 'TI' em uma coluna CHAR(10) e em outra VARCHAR(10), a diferença é que:",
    "opcoes": [
     "a VARCHAR completa com zeros até 10",
     "a CHAR recusa textos com menos de 10 letras",
     "a VARCHAR aceita mais de 10 letras",
     "a CHAR completa com espaços até 10, e a VARCHAR guarda só o texto",
     "as duas guardam sempre 10 letras diferentes de espaço"
    ],
    "resposta": 3,
    "porque": "O 10 é tamanho fixo na CHAR e limite máximo na VARCHAR.",
    "fonte": [
     "oficial",
     "PostgreSQL, tipos de texto",
     "https://www.postgresql.org/docs/current/datatype-character.html"
    ]
   }
  ]
 },
 {
  "id": "t10-select",
  "nome": "SQL: consultas, filtros e ordenação",
  "importancia": 10,
  "prioridade": "alta",
  "frase": "SELECT escolhe colunas, FROM diz a tabela, WHERE filtra linhas e ORDER BY ordena o resultado.",
  "tabela": {
   "titulo": "Operadores do WHERE",
   "colunas": [
    "Operador",
    "Exemplo",
    "Traz"
   ],
   "linhas": [
    [
     "BETWEEN",
     "nota BETWEEN 6 AND 8",
     "de 6 a 8, com as pontas"
    ],
    [
     "IN",
     "cidade IN ('Dourados', 'Corumbá')",
     "qualquer um da lista"
    ],
    [
     "LIKE",
     "nome LIKE 'A%'",
     "começa com A"
    ],
    [
     "IS NULL",
     "curso_id IS NULL",
     "sem curso"
    ],
    [
     "<>",
     "cidade <> 'Dourados'",
     "diferente"
    ],
    [
     "NOT",
     "NOT IN, NOT LIKE",
     "o contrário"
    ]
   ]
  },
  "exemplo": "<p>Alunos de Campo Grande ou Dourados com curso definido: <code>WHERE (cidade = 'Campo Grande' OR cidade = 'Dourados') AND curso_id IS NOT NULL</code>. Os <b>parênteses</b> importam, porque o AND é avaliado antes do OR. Resultado: Ana, Beto e Caio.</p>",
  "decorar": [
   "SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY é a ordem de escrita.",
   "% é qualquer quantidade, _ é um caractere.",
   "BETWEEN inclui as duas pontas.",
   "Nulo se testa com IS NULL.",
   "DISTINCT tira repetidos, ASC é o padrão."
  ],
  "pegadinhas": [
   "Usar = NULL.",
   "Usar * no lugar de % dentro do LIKE.",
   "Esquecer que AND vem antes de OR.",
   "Pôr ORDER BY antes do WHERE. Dá erro de sintaxe."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Consulta básica</figcaption><pre class=\"cod\">SELECT nome, cidade\nFROM aluno\nWHERE cidade = 'Campo Grande'\nORDER BY nome DESC;</pre><p class=\"leg\">Com os dados do tópico de chaves: Caio e depois Ana.</p></figure>"
   ],
   [
    1,
    "tab"
   ],
   [
    6,
    "<figure class=\"fig\"><figcaption>A ordem em que o banco executa</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>FROM</b><span>e JOIN</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>WHERE</b><span>filtra linhas</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx \"><div><b>GROUP BY</b><span>agrupa</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>HAVING</b><span>filtra grupos</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>SELECT</b><span>escolhe colunas</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx rx\"><div><b>ORDER BY</b><span>ordena</span></div></div></div></figure>"
   ]
  ],
  "explicacao": "<p>Toda consulta responde a três perguntas: <b>quais colunas</b> (SELECT), <b>de onde</b> (FROM) e <b>quais linhas</b> (WHERE). O <b>*</b> traz todas as colunas.</p>\n\n<p>O WHERE aceita comparações (= &lt;&gt; &lt; &gt; &lt;= &gt;=), os lógicos <b>AND, OR e NOT</b> e alguns operadores próprios da SQL.</p>\n\n<p>No <b>LIKE</b>, o <b>%</b> vale qualquer quantidade de caracteres, até nenhum, e o <b>_</b> vale exatamente um. <code>'A%'</code> começa com A, <code>'%a'</code> termina com a, <code>'%an%'</code> tem an em qualquer lugar e <code>'_e%'</code> tem e na segunda letra.</p>\n\n<p>Para valor vazio, use <b>IS NULL</b> ou <b>IS NOT NULL</b>. Escrever <code>= NULL</code> nunca dá verdadeiro, porque nulo é desconhecido, e não se sabe se dois desconhecidos são iguais.</p>\n\n<p>O <b>ORDER BY</b> ordena de forma crescente (<b>ASC</b>, padrão) ou decrescente (<b>DESC</b>). Com duas colunas, a segunda desempata. O <b>DISTINCT</b> remove linhas repetidas do resultado.</p>\n<p>Limitar linhas: <b>LIMIT 10</b> (MySQL, PostgreSQL), <b>TOP 10</b> (SQL Server), <b>FETCH FIRST 10 ROWS ONLY</b> (padrão e Oracle).</p>\n\n<p>Você escreve em uma ordem e o banco executa em outra. Isso explica por que um apelido criado no SELECT em geral não funciona no WHERE: ele ainda não existe nesse momento.</p>\n<p><b>AS</b> dá apelido: <code>SELECT nome AS estudante</code>. <b>Subconsulta</b>: <code>WHERE nota &gt; (SELECT AVG(nota) FROM aluno)</code>.</p>\n<p><b>EXISTS</b> confere se a subconsulta traz algo. <b>UNION</b> junta resultados sem repetir, <b>UNION ALL</b> mantém repetidos. Texto vai entre aspas simples. As palavras da SQL não diferenciam maiúsculas.</p>\n<p><b>SQL injection</b>: o atacante escreve SQL em um campo do site. Defesa: consultas parametrizadas.</p>",
  "nomeCurto": "SQL: SELECT e WHERE",
  "fontes": [
   [
    "oficial",
    "PostgreSQL, agregação e subconsulta",
    "https://www.postgresql.org/docs/current/tutorial-agg.html"
   ],
   [
    "oficial",
    "PostgreSQL, UNION",
    "https://www.postgresql.org/docs/current/queries-union.html"
   ],
   [
    "oficial",
    "PostgreSQL, LIKE",
    "https://www.postgresql.org/docs/current/functions-matching.html"
   ],
   [
    "oficial",
    "PostgreSQL, BETWEEN e NULL",
    "https://www.postgresql.org/docs/current/functions-comparison.html"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "5sTFJHOSDvg",
    "titulo": "MySQL: SELECT",
    "canal": "Bóson Treinamentos",
    "tempo": "7 min",
    "ano": 2013,
    "topicos": [
     "t10-select"
    ],
    "mostra": "Consultas simples."
   },
   {
    "id": "XytX5Ok9qGU",
    "titulo": "MySQL: WHERE",
    "canal": "Bóson Treinamentos",
    "tempo": "5 min",
    "ano": 2013,
    "topicos": [
     "t10-select"
    ],
    "mostra": "Filtrar o resultado."
   },
   {
    "id": "qAtiTGjxrcA",
    "titulo": "MySQL: ORDER BY",
    "canal": "Bóson Treinamentos",
    "tempo": "5 min",
    "ano": 2013,
    "topicos": [
     "t10-select"
    ],
    "mostra": "Ordem crescente e decrescente."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FUNDEP, UFOP 2024, Técnico de TI",
    "numero": 11,
    "resumo": "Erro de sintaxe",
    "fapec": false
   },
   {
    "origem": "FUNDEP, UFOP 2024, Técnico de TI",
    "numero": 20,
    "resumo": "Ordem decrescente",
    "fapec": false
   },
   {
    "origem": "UFES 2023, Técnico em TI",
    "numero": 30,
    "resumo": "Forma básica da consulta",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Subconsulta com média",
    "pergunta": "Assinale a alternativa que lista os alunos com nota ACIMA da média da turma.",
    "opcoes": [
     "SELECT AVG(nome) FROM aluno WHERE nota > nota;",
     "SELECT nome FROM aluno HAVING nota > AVG;",
     "SELECT nome, AVG(nota) FROM aluno ORDER BY nota;",
     "SELECT nome FROM aluno WHERE nota > (SELECT AVG(nota) FROM aluno);",
     "SELECT nome FROM aluno WHERE nota > AVG(nota);"
    ],
    "resposta": 3,
    "porque": "Função de agregação não pode ficar direto no WHERE. A subconsulta calcula a média antes.",
    "fonte": [
     "oficial",
     "PostgreSQL, agregação e subconsulta",
     "https://www.postgresql.org/docs/current/tutorial-agg.html"
    ]
   },
   {
    "resumo": "UNION e UNION ALL",
    "pergunta": "A consulta A devolve 4 linhas e a B devolve 3, cada uma sem repetição interna. Duas linhas são iguais nas duas. O número de linhas de A UNION B e de A UNION ALL B é, respectivamente:",
    "opcoes": [
     "2 e 7",
     "5 e 5",
     "7 e 5",
     "7 e 7",
     "5 e 7"
    ],
    "resposta": 4,
    "porque": "UNION tira as repetidas: 4 + 3 - 2 = 5. UNION ALL mantém tudo: 7.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Segunda letra",
    "pergunta": "A tabela aluno tem os nomes Carlos, Maria, Ana, Paulo e Bruno. O número de linhas devolvidas é:<pre class=\"cod\">SELECT nome FROM aluno WHERE nome LIKE '_a%';</pre>",
    "opcoes": [
     "1",
     "3",
     "2",
     "4",
     "5"
    ],
    "resposta": 1,
    "porque": "O _ vale exatamente um caractere, então a segunda letra deve ser a: Carlos, Maria e Paulo.",
    "fonte": [
     "oficial",
     "PostgreSQL, LIKE",
     "https://www.postgresql.org/docs/current/functions-matching.html"
    ]
   },
   {
    "resumo": "Pontas do BETWEEN",
    "pergunta": "A coluna nota tem os valores 5, 6, 7, 8 e 9. A condição WHERE nota BETWEEN 6 AND 8 seleciona:",
    "opcoes": [
     "somente 7",
     "6 e 7",
     "7 e 8",
     "5, 6, 7, 8 e 9",
     "6, 7 e 8"
    ],
    "resposta": 4,
    "porque": "O BETWEEN inclui as duas pontas. É igual a nota >= 6 AND nota <= 8.",
    "fonte": [
     "oficial",
     "PostgreSQL, BETWEEN e NULL",
     "https://www.postgresql.org/docs/current/functions-comparison.html"
    ]
   },
   {
    "resumo": "AND antes de OR",
    "pergunta": "A consulta abaixo devolve:<pre class=\"cod\">SELECT nome FROM pessoa\nWHERE cidade = 'Dourados' OR cidade = 'Corumbá' AND idade &gt; 30;</pre>",
    "opcoes": [
     "só os maiores de 30 anos das duas cidades",
     "todos das duas cidades",
     "todos de Dourados e, de Corumbá, só os maiores de 30 anos",
     "todos de Corumbá e, de Dourados, só os maiores de 30 anos",
     "nenhuma linha, por erro de sintaxe"
    ],
    "resposta": 2,
    "porque": "O AND é avaliado antes do OR. Para filtrar a idade nas duas cidades, é preciso usar parênteses.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   }
  ]
 },
 {
  "id": "t10-group",
  "nome": "SQL: agregação e agrupamento",
  "importancia": 8,
  "prioridade": "alta",
  "frase": "Funções de agregação resumem várias linhas em um número. GROUP BY faz esse resumo por grupo e HAVING filtra os grupos.",
  "tabela": {
   "titulo": "WHERE e HAVING",
   "colunas": [
    "",
    "WHERE",
    "HAVING"
   ],
   "linhas": [
    [
     "Filtra",
     "linhas",
     "grupos"
    ],
    [
     "Quando",
     "antes de agrupar",
     "depois de agrupar"
    ],
    [
     "Aceita COUNT, SUM, AVG",
     "não",
     "sim"
    ],
    [
     "Precisa de GROUP BY",
     "não",
     "em geral sim"
    ]
   ]
  },
  "exemplo": "<p>Cursos com média acima de 7, contando só aprovados: <code>SELECT curso_id, AVG(nota) FROM aluno WHERE nota >= 6 GROUP BY curso_id HAVING AVG(nota) > 7;</code>. Primeiro o WHERE tira os reprovados, depois agrupa, e só então o HAVING olha a média.</p>",
  "decorar": [
   "COUNT, SUM, AVG, MAX, MIN.",
   "COUNT(*) conta tudo, COUNT(coluna) ignora NULL.",
   "WHERE antes do grupo, HAVING depois.",
   "Coluna fora da função vai no GROUP BY.",
   "COUNT(DISTINCT x) conta valores diferentes."
  ],
  "pegadinhas": [
   "Escrever WHERE COUNT(*) > 2. O certo é HAVING.",
   "Confundir COUNT (quantas linhas) com SUM (soma dos valores).",
   "Achar que AVG trata NULL como zero. Ele ignora.",
   "GROUP BY não garante ordem. Para ordenar, use ORDER BY."
  ],
  "figuras": [
   [
    2,
    "<figure class=\"fig\"><figcaption>Tabela aluno</figcaption><table class=\"regra\"><tr><th>rga</th><th>nome</th><th>cidade</th><th>curso_id</th></tr><tr><td>1</td><td>Ana</td><td>Campo Grande</td><td>10</td></tr><tr><td>2</td><td>Beto</td><td>Dourados</td><td>20</td></tr><tr><td>3</td><td>Caio</td><td>Campo Grande</td><td>10</td></tr><tr><td>4</td><td>Duda</td><td>Corumbá</td><td>vazio</td></tr></table></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Quantos alunos por cidade</figcaption><pre class=\"cod\">SELECT cidade, COUNT(*) AS total\nFROM aluno\nGROUP BY cidade\nHAVING COUNT(*) &gt;= 2\nORDER BY total DESC;</pre></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>O que acontece passo a passo</figcaption><div class=\"cards\"><div class=\"cd am\"><b>Depois do GROUP BY</b>Campo Grande: 2<br>Dourados: 1<br>Corumbá: 1</div><div class=\"cd vd\"><b>Depois do HAVING</b>Campo Grande: 2</div></div></figure>"
   ],
   [
    4,
    "tab"
   ]
  ],
  "explicacao": "<p>Às vezes você não quer a lista, quer o total. São as <b>funções de agregação</b>: <b>COUNT</b> conta, <b>SUM</b> soma, <b>AVG</b> dá a média, <b>MAX</b> o maior e <b>MIN</b> o menor.</p>\n<p>MAX e MIN servem também para texto e data.</p>\n\n<p>Há uma sutileza com o vazio. <code>COUNT(*)</code> conta <b>todas</b> as linhas. <code>COUNT(curso_id)</code> conta só as que têm valor, ignorando NULL. Na nossa tabela, o primeiro dá <b>4</b> e o segundo dá <b>3</b>, porque Duda não tem curso. AVG e SUM também ignoram NULL.</p>\n\n<p>O <b>GROUP BY</b> separa as linhas em montes antes de contar, como separar moedas por valor. Cada monte vira <b>uma linha</b> no resultado.</p>\n\n<p><b>WHERE</b> filtra <b>linhas</b>, antes de agrupar, e não aceita função de agregação. <b>HAVING</b> filtra <b>grupos</b>, depois de agrupar. Os dois podem aparecer juntos.</p>\n\n<p>Regra de ouro: toda coluna do SELECT que <b>não</b> está em uma função de agregação precisa estar no <b>GROUP BY</b>. Pedir nome junto com COUNT por cidade não faz sentido: qual dos nomes apareceria?</p>\n<p>Agrupar por duas colunas cria um grupo por <b>combinação</b>: GROUP BY cidade, curso_id. Sem GROUP BY, a agregação trata a tabela inteira como um grupo só.</p>\n<p><b>Funções de janela</b> resumem sem juntar as linhas: <code>RANK() OVER (ORDER BY nota DESC)</code>. Funções escalares agem linha a linha: UPPER, LOWER, ROUND, LENGTH, COALESCE (troca NULL por outro valor).</p>",
  "nomeCurto": "SQL: GROUP BY",
  "fontes": [
   [
    "oficial",
    "PostgreSQL, agregação, WHERE e HAVING",
    "https://www.postgresql.org/docs/current/tutorial-agg.html"
   ],
   [
    "oficial",
    "PostgreSQL, COALESCE",
    "https://www.postgresql.org/docs/current/functions-conditional.html"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "RMv2V6RG4vw",
    "titulo": "MySQL: MAX, MIN, AVG, COUNT e SUM",
    "canal": "Bóson Treinamentos",
    "tempo": "7 min",
    "ano": 2013,
    "topicos": [
     "t10-group"
    ],
    "mostra": "As funções de agregação."
   },
   {
    "id": "RIOTRrTmDwA",
    "titulo": "MySQL: GROUP BY",
    "canal": "Bóson Treinamentos",
    "tempo": "12 min",
    "ano": 2013,
    "topicos": [
     "t10-group"
    ],
    "mostra": "Agrupar registros."
   },
   {
    "id": "W526HRx84oE",
    "titulo": "MySQL: HAVING",
    "canal": "Bóson Treinamentos",
    "tempo": "9 min",
    "ano": 2013,
    "topicos": [
     "t10-group"
    ],
    "mostra": "Filtrar os grupos."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FUNDEP, UFOP 2024, Técnico de TI",
    "numero": 13,
    "resumo": "Total de uma coluna",
    "fapec": false
   },
   {
    "origem": "UFES 2022, Técnico de TI",
    "numero": 38,
    "resumo": "Média em SQL",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Agregação sem GROUP BY",
    "pergunta": "A tabela aluno tem 50 linhas. O comando <code>SELECT COUNT(*), MAX(nota) FROM aluno;</code> devolve:",
    "opcoes": [
     "um erro, por faltar o GROUP BY",
     "1 linha",
     "50 linhas",
     "nenhuma linha",
     "2 linhas"
    ],
    "resposta": 1,
    "porque": "Sem GROUP BY, a tabela inteira é um grupo só, e cada grupo gera uma linha.",
    "fonte": [
     "oficial",
     "PostgreSQL, agregação, WHERE e HAVING",
     "https://www.postgresql.org/docs/current/tutorial-agg.html"
    ]
   },
   {
    "resumo": "Trocar NULL por valor",
    "pergunta": "Um relatório deve mostrar 0 quando o campo falta estiver nulo. A função SQL indicada é:",
    "opcoes": [
     "COUNT(falta, 0)",
     "MAX(falta) = 0",
     "COALESCE(falta, 0)",
     "UPPER(falta, 0)",
     "LENGTH(falta)"
    ],
    "resposta": 2,
    "porque": "COALESCE devolve o primeiro valor que não é nulo.",
    "fonte": [
     "oficial",
     "PostgreSQL, COALESCE",
     "https://www.postgresql.org/docs/current/functions-conditional.html"
    ]
   },
   {
    "resumo": "Filtro de grupos",
    "pergunta": "Para listar só os setores com MAIS de 10 servidores, a consulta correta é:",
    "opcoes": [
     "SELECT setor FROM servidor WHERE COUNT(*) &gt; 10 GROUP BY setor",
     "SELECT setor FROM servidor GROUP BY setor HAVING COUNT(*) &gt; 10",
     "SELECT setor FROM servidor HAVING setor &gt; 10",
     "SELECT COUNT(setor) FROM servidor WHERE setor &gt; 10",
     "SELECT setor FROM servidor ORDER BY COUNT(*) &gt; 10"
    ],
    "resposta": 1,
    "porque": "O WHERE filtra linhas antes do agrupamento e não aceita função de agregação. O HAVING filtra os grupos já formados.",
    "fonte": [
     "oficial",
     "PostgreSQL, agregação, WHERE e HAVING",
     "https://www.postgresql.org/docs/current/tutorial-agg.html"
    ]
   },
   {
    "resumo": "Média com nulo",
    "pergunta": "A coluna nota tem três linhas, com os valores 8, NULL e 4. O resultado de SELECT AVG(nota) é:",
    "opcoes": [
     "6",
     "3",
     "4",
     "12",
     "NULL"
    ],
    "resposta": 0,
    "porque": "As funções de agregação ignoram o nulo: (8 + 4) / 2 = 6. Dividir por 3 daria 4, que é o erro comum.",
    "fonte": [
     "oficial",
     "PostgreSQL, agregação, WHERE e HAVING",
     "https://www.postgresql.org/docs/current/tutorial-agg.html"
    ]
   },
   {
    "resumo": "Contar diferentes",
    "pergunta": "A coluna curso tem cinco linhas: TI, ADM, TI, NULL e ADM. O comando SELECT COUNT(DISTINCT curso) devolve:",
    "opcoes": [
     "1",
     "3",
     "4",
     "2",
     "5"
    ],
    "resposta": 3,
    "porque": "São contados os valores diferentes e não nulos: TI e ADM. O COUNT(*) devolveria 5.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   }
  ]
 },
 {
  "id": "t10-join",
  "nome": "SQL: junções (JOIN)",
  "importancia": 9,
  "prioridade": "alta",
  "frase": "JOIN junta tabelas pela coluna em comum. INNER traz só os pares, LEFT traz todos da esquerda.",
  "tabela": {
   "titulo": "Tipos de junção",
   "colunas": [
    "Junção",
    "Traz"
   ],
   "linhas": [
    [
     "INNER JOIN (ou só JOIN)",
     "só o que combina nos dois lados"
    ],
    [
     "LEFT [OUTER] JOIN",
     "tudo da esquerda, com NULL onde não há par"
    ],
    [
     "RIGHT [OUTER] JOIN",
     "tudo da direita, com NULL onde não há par"
    ],
    [
     "FULL [OUTER] JOIN",
     "tudo dos dois lados"
    ],
    [
     "CROSS JOIN",
     "todas as combinações"
    ],
    [
     "SELF JOIN",
     "a tabela com ela mesma, usando dois apelidos"
    ]
   ]
  },
  "exemplo": "<p>Quantos alunos por curso, <b>mostrando também os vazios</b>: <code>SELECT c.nome, COUNT(a.rga) FROM curso c LEFT JOIN aluno a ON a.curso_id = c.id GROUP BY c.nome;</code>. Sai Redes 2, Sistemas 1, <b>Física 0</b>. Com INNER, Física sumiria. Com COUNT(*), ela contaria 1, o que estaria errado.</p>",
  "decorar": [
   "INNER: só pares. LEFT: todos da esquerda.",
   "Esquerda é a tabela escrita antes do JOIN.",
   "Sem par, a coluna vem NULL.",
   "CROSS JOIN multiplica as linhas.",
   "LEFT JOIN com IS NULL acha quem não tem par."
  ],
  "pegadinhas": [
   "Dizer que LEFT JOIN traz só o que não combina. Traz tudo da esquerda, com e sem par.",
   "Trocar esquerda e direita.",
   "Dizer que JOIN só funciona com FK declarada. Basta a condição.",
   "Filtrar a tabela da direita no WHERE transforma o LEFT em INNER sem perceber."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>aluno, à esquerda</figcaption><table class=\"regra\"><tr><th>rga</th><th>nome</th><th>cidade</th><th>curso_id</th></tr><tr><td>1</td><td>Ana</td><td>Campo Grande</td><td>10</td></tr><tr><td>2</td><td>Beto</td><td>Dourados</td><td>20</td></tr><tr><td>3</td><td>Caio</td><td>Campo Grande</td><td>10</td></tr><tr><td>4</td><td>Duda</td><td>Corumbá</td><td>vazio</td></tr></table></figure>"
   ],
   [
    0,
    "<figure class=\"fig\"><figcaption>curso, à direita</figcaption><table class=\"regra\"><tr><th>id</th><th>nome</th></tr><tr><td>10</td><td>Redes</td></tr><tr><td>20</td><td>Sistemas</td></tr><tr><td>30</td><td>Física</td></tr></table><p class=\"leg\">Duda não tem curso. Física não tem aluno. São esses dois que mostram a diferença entre as junções.</p></figure>"
   ],
   [
    0,
    "<figure class=\"fig\"><figcaption>A junção mais comum</figcaption><pre class=\"cod\">SELECT a.nome, c.nome\nFROM aluno a\nINNER JOIN curso c ON a.curso_id = c.id;</pre><p class=\"leg\">a e c são apelidos das tabelas.</p></figure>"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>Resultado de cada junção</figcaption><table class=\"regra\"><tr><th>aluno</th><th>curso</th><th>INNER</th><th>LEFT</th><th>RIGHT</th><th>FULL</th></tr><tr><td>Ana</td><td>Redes</td><td class=\"x\">sim</td><td class=\"x\">sim</td><td class=\"x\">sim</td><td class=\"x\">sim</td></tr><tr><td>Beto</td><td>Sistemas</td><td class=\"x\">sim</td><td class=\"x\">sim</td><td class=\"x\">sim</td><td class=\"x\">sim</td></tr><tr><td>Caio</td><td>Redes</td><td class=\"x\">sim</td><td class=\"x\">sim</td><td class=\"x\">sim</td><td class=\"x\">sim</td></tr><tr><td>Duda</td><td>NULL</td><td>não</td><td class=\"x\">sim</td><td>não</td><td class=\"x\">sim</td></tr><tr><td>NULL</td><td>Física</td><td>não</td><td>não</td><td class=\"x\">sim</td><td class=\"x\">sim</td></tr><tr><td>linhas</td><td></td><td>3</td><td>4</td><td>4</td><td>5</td></tr></table></figure>"
   ],
   [
    1,
    "tab"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Alunos sem curso</figcaption><pre class=\"cod\">SELECT a.nome\nFROM aluno a LEFT JOIN curso c ON a.curso_id = c.id\nWHERE c.id IS NULL;</pre><p class=\"leg\">Resultado: Duda.</p></figure>"
   ]
  ],
  "explicacao": "<p>Os dados foram separados na normalização. O <b>JOIN</b> os reúne na hora da consulta. A condição, depois do <b>ON</b>, quase sempre é FK = PK.</p>\n\n<p>O <b>INNER JOIN</b> traz só quem tem par dos dois lados: Ana, Beto e Caio. O <b>LEFT JOIN</b> traz <b>todos da esquerda</b>: Duda aparece com o curso NULL. O <b>RIGHT JOIN</b> traz <b>todos da direita</b>: Física aparece com o aluno NULL. O <b>FULL JOIN</b> traz os dois casos.</p>\n<p>Forma antiga da INNER: <code>FROM aluno a, curso c WHERE a.curso_id = c.id</code>. O MySQL não tem FULL JOIN. Usa-se LEFT com UNION e RIGHT.</p>\n\n<p>Um uso esperto do LEFT: achar <b>quem não tem par</b>. Basta filtrar o lado direito vazio. O <b>CROSS JOIN</b> não tem condição e combina todos com todos, o <b>produto cartesiano</b>: 4 alunos x 3 cursos = 12 linhas. Esquecer a condição da junção causa isso sem querer.</p>\n<p><b>NATURAL JOIN</b> usa as colunas de mesmo nome sozinho. É arriscado: aqui juntaria por nome. <b>USING (coluna)</b> serve quando a coluna tem o mesmo nome nas duas tabelas.</p>\n<p>Três tabelas: encadeie os JOINs. Para N:M, passa-se pela tabela do meio.</p>",
  "nomeCurto": "SQL: JOIN",
  "fontes": [
   [
    "oficial",
    "PostgreSQL, junções",
    "https://www.postgresql.org/docs/current/queries-table-expressions.html"
   ],
   [
    "oficial",
    "MySQL, sintaxe do JOIN",
    "https://dev.mysql.com/doc/refman/8.4/en/join.html"
   ],
   [
    "oficial",
    "PostgreSQL, UNION",
    "https://www.postgresql.org/docs/current/queries-union.html"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "C_OpAzDImfI",
    "titulo": "MySQL: INNER JOIN",
    "canal": "Bóson Treinamentos",
    "tempo": "13 min",
    "ano": 2013,
    "topicos": [
     "t10-join"
    ],
    "mostra": "Juntar tabelas pelo que há em comum."
   },
   {
    "id": "4m3HNtsFRoI",
    "titulo": "MySQL: LEFT e RIGHT JOIN",
    "canal": "Bóson Treinamentos",
    "tempo": "15 min",
    "ano": 2013,
    "topicos": [
     "t10-join"
    ],
    "mostra": "Manter as linhas sem par de um dos lados."
   }
  ],
  "jaCaiu": [
   {
    "origem": "UFV 2023, Técnico de TI",
    "numero": 19,
    "resumo": "Todos os funcionários, com ou sem telefone",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Junção de N:M",
    "pergunta": "Alunos e disciplinas têm relacionamento N:M, guardado na tabela matricula. Para listar o nome do aluno e o da disciplina, a consulta precisa:",
    "opcoes": [
     "usar apenas a tabela matricula",
     "usar UNION entre aluno e disciplina",
     "usar GROUP BY no lugar do JOIN",
     "juntar aluno com matricula e matricula com disciplina",
     "juntar aluno direto com disciplina pelo nome"
    ],
    "resposta": 3,
    "porque": "A tabela do meio tem as duas chaves estrangeiras, então são dois JOINs.",
    "fonte": [
     "oficial",
     "PostgreSQL, junções",
     "https://www.postgresql.org/docs/current/queries-table-expressions.html"
    ]
   },
   {
    "resumo": "Junção completa no MySQL",
    "pergunta": "No MySQL, que não tem FULL OUTER JOIN, o mesmo resultado pode ser obtido com:",
    "opcoes": [
     "INNER JOIN seguido de ORDER BY",
     "NATURAL JOIN com HAVING",
     "CROSS JOIN com LIMIT",
     "dois INNER JOIN seguidos",
     "LEFT JOIN e RIGHT JOIN unidos por UNION"
    ],
    "resposta": 4,
    "porque": "O LEFT traz todos da esquerda, o RIGHT todos da direita, e o UNION tira as repetições.",
    "fonte": [
     "oficial",
     "MySQL, sintaxe do JOIN",
     "https://dev.mysql.com/doc/refman/8.4/en/join.html"
    ]
   },
   {
    "resumo": "Quantidade de linhas do CROSS JOIN",
    "pergunta": "A tabela cor tem 4 linhas e a tabela tamanho tem 5 linhas. <code>SELECT * FROM cor CROSS JOIN tamanho;</code> devolve:",
    "opcoes": [
     "20 linhas",
     "9 linhas",
     "5 linhas",
     "4 linhas",
     "1 linha"
    ],
    "resposta": 0,
    "porque": "O CROSS JOIN é o produto cartesiano: cada linha de uma com todas da outra, 4 x 5 = 20.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Quem não tem par",
    "pergunta": "Para listar os clientes que NUNCA fizeram pedido, a consulta adequada é:",
    "opcoes": [
     "cliente INNER JOIN pedido",
     "cliente CROSS JOIN pedido",
     "cliente LEFT JOIN pedido, com WHERE pedido.id IS NOT NULL",
     "cliente LEFT JOIN pedido, com WHERE pedido.id IS NULL",
     "cliente RIGHT JOIN pedido, com WHERE cliente.id IS NULL"
    ],
    "resposta": 3,
    "porque": "O LEFT JOIN mantém todos os clientes e preenche com NULL quando falta pedido. Filtrar por esse NULL deixa só quem não tem par.",
    "fonte": [
     "oficial",
     "PostgreSQL, junções",
     "https://www.postgresql.org/docs/current/queries-table-expressions.html"
    ]
   },
   {
    "resumo": "Linhas do LEFT JOIN",
    "pergunta": "A tabela cliente tem os códigos 1, 2 e 3. A tabela pedido tem três pedidos: dois do cliente 1 e um do cliente 3. Ligando cliente LEFT JOIN pedido pelo código do cliente, o resultado tem:",
    "opcoes": [
     "2 linhas",
     "4 linhas",
     "3 linhas",
     "6 linhas",
     "9 linhas"
    ],
    "resposta": 1,
    "porque": "O cliente 1 aparece duas vezes, o 3 uma vez e o 2 uma vez, com os campos do pedido nulos. O INNER JOIN daria 3.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   }
  ]
 },
 {
  "id": "t10-trans",
  "nome": "Transações e propriedades ACID",
  "importancia": 7,
  "prioridade": "alta",
  "frase": "Transação é um conjunto de comandos que vale por inteiro ou não vale nada.",
  "tabela": {
   "titulo": "ACID",
   "colunas": [
    "Letra",
    "Nome",
    "Garante"
   ],
   "linhas": [
    [
     "A",
     "Atomicidade",
     "tudo ou nada"
    ],
    [
     "C",
     "Consistência",
     "as regras do banco continuam valendo"
    ],
    [
     "I",
     "Isolamento",
     "uma transação não atrapalha a outra"
    ],
    [
     "D",
     "Durabilidade",
     "depois do COMMIT não se perde, mesmo com queda"
    ]
   ]
  },
  "exemplo": "<p>Matrícula: gravar o aluno na turma e diminuir uma vaga. O segundo comando falha porque a vaga ficaria negativa, e isso viola um CHECK (<b>consistência</b>). O sistema dá <b>ROLLBACK</b> e a matrícula também é desfeita (<b>atomicidade</b>).</p>",
  "decorar": [
   "ACID: atomicidade, consistência, isolamento, durabilidade.",
   "COMMIT confirma, ROLLBACK desfaz.",
   "Atomicidade é tudo ou nada.",
   "Durabilidade vale depois do COMMIT.",
   "SERIALIZABLE é o nível mais rígido."
  ],
  "pegadinhas": [
   "Trocar consistência (regras) com isolamento (concorrência).",
   "Dizer que ROLLBACK funciona depois do COMMIT.",
   "O D não é disponibilidade. É durabilidade.",
   "Muitos SGBDs têm autocommit: cada comando avulso já é confirmado."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Uma transferência</figcaption><pre class=\"cod\">BEGIN;                                               -- começa\nUPDATE conta SET saldo = saldo - 100 WHERE id = 1;\nUPDATE conta SET saldo = saldo + 100 WHERE id = 2;\nCOMMIT;                                              -- confirma tudo\n-- se algo desse errado: ROLLBACK;  desfaz tudo</pre></figure>"
   ],
   [
    0,
    "<figure class=\"fig\"><figcaption>Dois finais possíveis</figcaption><div class=\"cards\"><div class=\"cd vd\"><b>COMMIT</b>grava de vez<br>os outros passam a ver</div><div class=\"cd vm\"><b>ROLLBACK</b>volta ao que era antes do BEGIN</div><div class=\"cd am\"><b>SAVEPOINT</b>marca um ponto no meio, para desfazer só uma parte</div></div></figure>"
   ],
   [
    1,
    "tab"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Níveis de isolamento (padrão SQL)</figcaption><table class=\"regra\"><tr><th>Nível</th><th>Suja</th><th>Não repetível</th><th>Fantasma</th></tr><tr><td>READ UNCOMMITTED</td><td class=\"x\">pode</td><td class=\"x\">pode</td><td class=\"x\">pode</td></tr><tr><td>READ COMMITTED</td><td>não</td><td class=\"x\">pode</td><td class=\"x\">pode</td></tr><tr><td>REPEATABLE READ</td><td>não</td><td>não</td><td class=\"x\">pode</td></tr><tr><td>SERIALIZABLE</td><td>não</td><td>não</td><td>não</td></tr></table><p class=\"leg\">Quanto mais isolado, mais seguro e mais lento.</p></figure>"
   ]
  ],
  "explicacao": "<p>Transferir 100 reais tem dois passos: tirar de uma conta e pôr na outra. Se a energia cair no meio, o dinheiro some. A <b>transação</b> une os dois: ou acontecem ambos, ou nenhum.</p>\n\n<p>As garantias de uma transação formam a sigla <b>ACID</b>.</p>\n\n<p>O <b>isolamento</b> é o mais difícil, porque muita gente usa o banco ao mesmo tempo. O SGBD controla com <b>bloqueios</b> (locks): o <b>compartilhado</b> deixa vários lerem, e o <b>exclusivo</b> deixa um só gravar. Se dois esperam um pelo outro, ocorre <b>deadlock</b>, e o SGBD cancela um deles.</p>\n\n<p>Sem isolamento suficiente surgem três fenômenos. <b>Leitura suja</b>: ler o que o outro ainda não confirmou. <b>Leitura não repetível</b>: ler a mesma linha duas vezes e achar valores diferentes. <b>Leitura fantasma</b>: repetir a consulta e aparecerem linhas novas.</p>\n<p>O <b>log de transações</b> (WAL) é gravado antes dos dados. É ele que permite recuperar após uma queda. Estados: ativa, parcialmente confirmada, confirmada, falha e abortada.</p>\n<p><b>Bloqueio em duas fases</b> (2PL): primeiro só pega bloqueios, depois só solta. <b>MVCC</b> guarda versões da linha: quem lê não bloqueia quem grava. Usado no PostgreSQL.</p>\n<p>Em NoSQL fala-se em <b>BASE</b> e no <b>teorema CAP</b>: consistência, disponibilidade e tolerância a partição, sem ter as três completas ao mesmo tempo.</p>",
  "nomeCurto": "Transações",
  "fontes": [
   [
    "oficial",
    "PostgreSQL, log de escrita antecipada (WAL)",
    "https://www.postgresql.org/docs/current/wal-intro.html"
   ],
   [
    "oficial",
    "PostgreSQL, MVCC",
    "https://www.postgresql.org/docs/current/mvcc-intro.html"
   ],
   [
    "oficial",
    "PostgreSQL, níveis de isolamento",
    "https://www.postgresql.org/docs/current/transaction-iso.html"
   ],
   [
    "oficial",
    "PostgreSQL, transações",
    "https://www.postgresql.org/docs/current/tutorial-transactions.html"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "iFmL8Ys46Z0",
    "titulo": "Transações e ACID",
    "canal": "DesCOMPlica, Oliba!",
    "tempo": "8 min",
    "ano": 2021,
    "topicos": [
     "t10-trans"
    ],
    "mostra": "As quatro propriedades, com COMMIT, ROLLBACK e SAVEPOINT."
   }
  ],
  "jaCaiu": [
   {
    "origem": "UFV 2023, Técnico de TI",
    "numero": 18,
    "resumo": "O que é ACID",
    "fapec": false
   },
   {
    "origem": "UFGD 2021, Técnico de TI",
    "numero": 26,
    "resumo": "Propriedades no PostgreSQL",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Registro antes do dado",
    "pergunta": "Para recuperar um banco após queda de energia, muitos SGBDs gravam a mudança no log ANTES de gravá-la nos arquivos de dados. Essa técnica é o:",
    "opcoes": [
     "WAL (write-ahead logging)",
     "CAP",
     "2PL (bloqueio em duas fases)",
     "OLAP",
     "MVCC"
    ],
    "resposta": 0,
    "porque": "Write-ahead é escrever antes. 2PL e MVCC tratam de concorrência.",
    "fonte": [
     "oficial",
     "PostgreSQL, log de escrita antecipada (WAL)",
     "https://www.postgresql.org/docs/current/wal-intro.html"
    ]
   },
   {
    "resumo": "Leitura sem bloqueio",
    "pergunta": "Um SGBD guarda versões das linhas, de modo que quem lê não bloqueia quem grava. Esse controle de concorrência é o:",
    "opcoes": [
     "WAL",
     "MVCC",
     "RAID",
     "GROUP BY",
     "ODBC"
    ],
    "resposta": 1,
    "porque": "MVCC é o controle por múltiplas versões, usado no PostgreSQL.",
    "fonte": [
     "oficial",
     "PostgreSQL, MVCC",
     "https://www.postgresql.org/docs/current/mvcc-intro.html"
    ]
   },
   {
    "resumo": "Leitura suja",
    "pergunta": "Uma transação leu um valor alterado por outra que ainda não tinha dado COMMIT, e essa outra fez ROLLBACK. O problema é a:",
    "opcoes": [
     "leitura fantasma",
     "leitura não repetível",
     "atomicidade",
     "leitura suja",
     "durabilidade"
    ],
    "resposta": 3,
    "porque": "Leitura suja é ler dado não confirmado. O nível READ COMMITTED já impede esse problema.",
    "fonte": [
     "oficial",
     "PostgreSQL, níveis de isolamento",
     "https://www.postgresql.org/docs/current/transaction-iso.html"
    ]
   },
   {
    "resumo": "Queda no meio da transferência",
    "pergunta": "Em uma transferência bancária, o débito foi feito e o sistema caiu antes do crédito e do COMMIT. Ao voltar, o banco desfez o débito. A propriedade que garante isso é a:",
    "opcoes": [
     "durabilidade",
     "disponibilidade",
     "cardinalidade",
     "redundância",
     "atomicidade"
    ],
    "resposta": 4,
    "porque": "A transação é tudo ou nada. A durabilidade só vale depois do COMMIT.",
    "fonte": [
     "oficial",
     "PostgreSQL, transações",
     "https://www.postgresql.org/docs/current/tutorial-transactions.html"
    ]
   },
   {
    "resumo": "Efeito do ROLLBACK",
    "pergunta": "O saldo de uma conta é 100. Depois dos comandos abaixo, o saldo é:<pre class=\"cod\">BEGIN;\nUPDATE conta SET saldo = 50 WHERE id = 1;\nROLLBACK;</pre>",
    "opcoes": [
     "0",
     "50",
     "100",
     "150",
     "NULL"
    ],
    "resposta": 2,
    "porque": "O ROLLBACK desfaz tudo desde o BEGIN. Com COMMIT no lugar, o saldo seria 50.",
    "fonte": [
     "oficial",
     "PostgreSQL, transações",
     "https://www.postgresql.org/docs/current/tutorial-transactions.html"
    ]
   }
  ]
 },
 {
  "id": "t10-admin",
  "nome": "Controle de acesso, backup e restauração",
  "importancia": 7,
  "prioridade": "alta",
  "frase": "GRANT dá permissão, REVOKE tira. Backup só vale depois que a restauração foi testada.",
  "tabela": {
   "titulo": "Comandos de cópia e restauração",
   "colunas": [
    "SGBD",
    "Copiar",
    "Restaurar"
   ],
   "linhas": [
    [
     "MySQL",
     "mysqldump -u root -p banco > b.sql",
     "mysql -u root -p banco < b.sql"
    ],
    [
     "PostgreSQL",
     "pg_dump banco > b.sql",
     "psql banco < b.sql, ou pg_restore"
    ],
    [
     "SQL Server",
     "BACKUP DATABASE banco TO DISK = 'b.bak'",
     "RESTORE DATABASE banco FROM DISK = 'b.bak'"
    ],
    [
     "Oracle",
     "expdp, RMAN",
     "impdp, RMAN"
    ]
   ]
  },
  "exemplo": "<p>O sistema do site só consulta notícias, mas usa a conta <b>root</b> do banco. Uma falha de SQL injection permitiria apagar tudo. Com uma conta que só tem <b>SELECT</b> na tabela noticia, o mesmo ataque causaria muito menos estrago.</p>",
  "decorar": [
   "GRANT ... TO, REVOKE ... FROM.",
   "WITH GRANT OPTION permite repassar.",
   "mysqldump e pg_dump fazem backup lógico.",
   "Quente é com o banco no ar, frio é com ele parado.",
   "Restaurar de teste faz parte do backup."
  ],
  "pegadinhas": [
   "Escrever GRANT ... FROM ou REVOKE ... TO.",
   "Dizer que replicação é backup. Um DELETE errado se replica também.",
   "Copiar os arquivos com o banco ligado e confiar na cópia.",
   "GRANT é DCL, não DDL."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Permissões (DCL)</figcaption><pre class=\"cod\">CREATE USER secretaria IDENTIFIED BY 'senha_forte';\nGRANT SELECT, INSERT ON aluno TO secretaria;     -- pode ler e incluir\nREVOKE INSERT ON aluno FROM secretaria;          -- deixa de incluir\nGRANT SELECT ON aluno TO chefe WITH GRANT OPTION; -- pode repassar</pre><p class=\"leg\">Repare: GRANT usa TO e REVOKE usa FROM. A criação de usuário varia conforme o SGBD.</p></figure>"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>Papéis no lugar de pessoas</figcaption><div class=\"fluxo\"><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4.500 3.500-7 8-7s8 2.500 8 7\"/></svg><div><b>Ana e Beto</b><span>atendentes</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"9\" r=\"6\"/><path d=\"m9.500 9 1.800 1.800L15 7.500M8.500 14 7 21.500l5-2.500 5 2.500-1.500-7.500\"/></svg><div><b>Papel atendente</b><span>recebe as permissões</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><ellipse cx=\"12\" cy=\"6\" rx=\"8\" ry=\"3\"/><path d=\"M4 6v12c0 1.700 3.600 3 8 3s8-1.300 8-3V6M4 12c0 1.700 3.600 3 8 3s8-1.300 8-3\"/></svg><div><b>Tabelas</b><span>SELECT e INSERT</span></div></div></div></figure>"
   ],
   [
    2,
    "tab"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>Voltando ao minuto certo</figcaption><div class=\"faixa\"><div class=\"vd\" style=\"flex-grow:2\"><b>00h</b><span>backup completo</span></div><div class=\"am\" style=\"flex-grow:5\"><b>logs</b><span>tudo que mudou até 14h32</span></div><div class=\"vm\" style=\"flex-grow:1\"><b>14h33</b><span>DROP TABLE</span></div></div></figure>"
   ]
  ],
  "explicacao": "<p>Nem todos devem ver ou mudar tudo. O SGBD tem as próprias contas, e o DBA distribui <b>privilégios</b> sobre cada tabela. A regra é o <b>menor privilégio</b>: dar só o necessário.</p>\n\n<p>Com muita gente, cria-se um <b>papel</b> (role): dá-se a permissão ao papel e o papel às pessoas. Trocou de função? Troca-se o papel. Outra ferramenta é a <b>visão</b> (view): o usuário consulta uma visão sem a coluna salário e nunca acessa a tabela real.</p>\n\n<p>O <b>backup</b> do banco pode ser <b>lógico</b> ou <b>físico</b>. O lógico gera um arquivo com comandos SQL que recriam tudo: é portátil e mais lento. O físico copia os arquivos do banco: é rápido e preso àquela versão. Pode ser <b>a quente</b> (banco no ar) ou <b>a frio</b> (banco parado).</p>\n\n<p>Copiar a pasta do banco com ele funcionando gera cópia <b>inconsistente</b>, pois parte dos dados ainda está na memória. Use a ferramenta do SGBD.</p>\n\n<p>Para perder o mínimo, junta-se o backup completo com os <b>logs de transação</b>. Assim dá para voltar a um instante exato, como 14h32, um minuto antes de alguém apagar a tabela. É a recuperação <b>point-in-time</b>.</p>\n<p><b>Replicação</b>: o servidor primário envia as mudanças às réplicas. Serve para disponibilidade e para dividir leituras. <b>RPO</b> é quanto dado se aceita perder. <b>RTO</b> é em quanto tempo precisa voltar.</p>\n<p><b>DENY</b>, no SQL Server, proíbe de forma explícita e vence o GRANT. <b>Auditoria</b> registra quem fez o quê. Útil também para a LGPD.</p>\n<p>Criptografia: <b>em trânsito</b> (TLS na conexão) e <b>em repouso</b> (arquivos no disco). Tipos completo, incremental e diferencial estão no tema 11.</p>",
  "nomeCurto": "Acesso e backup",
  "fontes": [
   [
    "oficial",
    "PostgreSQL, cópia física de arquivos",
    "https://www.postgresql.org/docs/current/backup-file.html"
   ],
   [
    "oficial",
    "PostgreSQL, pg_dump",
    "https://www.postgresql.org/docs/current/backup-dump.html"
   ],
   [
    "oficial",
    "PostgreSQL, recuperação em um ponto no tempo",
    "https://www.postgresql.org/docs/current/continuous-archiving.html"
   ],
   [
    "oficial",
    "PostgreSQL, GRANT",
    "https://www.postgresql.org/docs/current/sql-grant.html"
   ],
   [
    "oficial",
    "NIST SP 800-34, RPO e RTO",
    "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf"
   ],
   [
    "oficial",
    "Microsoft Learn, DENY",
    "https://learn.microsoft.com/pt-br/sql/t-sql/statements/deny-transact-sql"
   ],
   [
    "oficial",
    "PostgreSQL, REVOKE",
    "https://www.postgresql.org/docs/current/sql-revoke.html"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "Criptografia",
    "embaralhar os dados para que só quem tem a chave consiga ler",
    "t11-cripto"
   ],
   [
    "Tipos de backup",
    "completo copia tudo, incremental e diferencial copiam só o que mudou",
    "t11-backup"
   ],
   [
    "LGPD",
    "lei brasileira de proteção de dados pessoais",
    "t11-lgpd1"
   ]
  ],
  "videos": [
   {
    "id": "Bi_HAkg_n1Q",
    "titulo": "MySQL: GRANT e REVOKE",
    "canal": "Bóson Treinamentos",
    "tempo": "19 min",
    "ano": 2016,
    "topicos": [
     "t10-admin"
    ],
    "mostra": "Dar e retirar privilégios."
   },
   {
    "id": "0dR1tURsfrM",
    "titulo": "MySQL: backup com mysqldump",
    "canal": "Bóson Treinamentos",
    "tempo": "9 min",
    "ano": 2013,
    "topicos": [
     "t10-admin"
    ],
    "mostra": "Copiar e restaurar o banco."
   }
  ],
  "jaCaiu": [],
  "criados": [
   {
    "resumo": "RPO e RTO",
    "pergunta": "Um banco faz backup a cada 4 horas, e a direção exige que o sistema volte em até 1 hora depois de uma falha. As 4 horas de perda máxima e a 1 hora de retorno são, respectivamente:",
    "opcoes": [
     "RPO e RTO",
     "CapEx e OpEx",
     "RTO e RPO",
     "MTBF e MTTR",
     "SLA e SLO"
    ],
    "resposta": 0,
    "porque": "RPO é quanto dado se aceita perder. RTO é em quanto tempo precisa voltar.",
    "fonte": [
     "oficial",
     "NIST SP 800-34, RPO e RTO",
     "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf"
    ]
   },
   {
    "resumo": "DENY e GRANT",
    "pergunta": "No SQL Server, uma usuária recebeu GRANT SELECT em uma tabela por um grupo e DENY SELECT na mesma tabela por outro grupo. Ao consultar a tabela, ela:",
    "opcoes": [
     "receberá automaticamente permissão de administrador",
     "terá acesso só às linhas que criou",
     "terá acesso até o fim da sessão",
     "terá acesso, porque o GRANT prevalece",
     "terá o acesso negado, porque o DENY prevalece"
    ],
    "resposta": 4,
    "porque": "A proibição explícita vence a permissão recebida por grupo.",
    "fonte": [
     "oficial",
     "Microsoft Learn, DENY",
     "https://learn.microsoft.com/pt-br/sql/t-sql/statements/deny-transact-sql"
    ]
   },
   {
    "resumo": "Restaurar até um instante",
    "pergunta": "Um DELETE errado foi executado às 10h15. Para voltar o banco PostgreSQL ao estado das 10h14, é preciso ter:",
    "opcoes": [
     "apenas o comando EXPLAIN",
     "um índice em cada tabela",
     "um backup base e os arquivos de log (WAL) arquivados desde então",
     "somente a cópia da estrutura",
     "uma visão materializada"
    ],
    "resposta": 2,
    "porque": "A recuperação em um ponto no tempo parte do backup base e reaplica o log até o instante escolhido.",
    "fonte": [
     "oficial",
     "PostgreSQL, recuperação em um ponto no tempo",
     "https://www.postgresql.org/docs/current/continuous-archiving.html"
    ]
   },
   {
    "resumo": "Retirar permissão",
    "pergunta": "O comando SQL que retira de um usuário uma permissão concedida antes com GRANT é:",
    "opcoes": [
     "REVOKE",
     "DROP USER",
     "ROLLBACK",
     "DELETE",
     "TRUNCATE"
    ],
    "resposta": 0,
    "porque": "GRANT concede e REVOKE retira. ROLLBACK desfaz uma transação, e não tem relação direta com permissões.",
    "fonte": [
     "oficial",
     "PostgreSQL, GRANT",
     "https://www.postgresql.org/docs/current/sql-grant.html"
    ]
   },
   {
    "resumo": "Backup lógico",
    "pergunta": "Uma ferramenta como o pg_dump gera um arquivo com os comandos para recriar as tabelas e os dados, com o banco em uso. Esse backup é classificado como:",
    "opcoes": [
     "físico e a frio",
     "lógico e a quente",
     "incremental e a frio",
     "físico e a quente",
     "espelhamento"
    ],
    "resposta": 1,
    "porque": "É lógico porque guarda comandos e dados, e não os arquivos do disco. É a quente porque o banco continua atendendo.",
    "fonte": [
     "oficial",
     "PostgreSQL, pg_dump",
     "https://www.postgresql.org/docs/current/backup-dump.html"
    ]
   }
  ]
 }
];
