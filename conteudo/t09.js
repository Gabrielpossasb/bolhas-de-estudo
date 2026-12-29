// 09. Orientação a Objetos, Bash e PowerShell
window.TOPICOS.t09 = [
 {
  "id": "t09-classes",
  "nome": "Classes, objetos, atributos e métodos",
  "importancia": 8,
  "prioridade": "alta",
  "frase": "A classe é a planta da casa e o objeto é a casa construída. Atributos são as características e métodos são as ações.",
  "tabela": {
   "titulo": "Estruturada e orientada a objetos",
   "colunas": [
    "",
    "Estruturada",
    "Orientada a objetos"
   ],
   "linhas": [
    [
     "Unidade",
     "função",
     "classe e objeto"
    ],
    [
     "Dados",
     "separados das funções",
     "junto com os métodos"
    ],
    [
     "Proteção dos dados",
     "pouca",
     "encapsulamento"
    ],
    [
     "Reuso",
     "chamar funções",
     "herança e composição"
    ],
    [
     "Exemplos",
     "C, Pascal",
     "Java, C++, C#, Python"
    ]
   ]
  },
  "exemplo": "<p>Em um sistema de chamados: <b>Chamado</b> é a classe. O chamado 1023, aberto por Ana às 9h, é um <b>objeto</b>. Número, solicitante e situação são <b>atributos</b>. abrir(), encaminhar() e fechar() são <b>métodos</b>.</p>",
  "decorar": [
   "Classe é o modelo, objeto é a instância.",
   "Atributo é característica, método é ação.",
   "Construtor inicia o objeto, tem o nome da classe e não tem retorno.",
   "static pertence à classe.",
   "new cria o objeto."
  ],
  "pegadinhas": [
   "Dizer que a programação estruturada usa classes.",
   "Trocar classe com objeto na definição.",
   "Dizer que o construtor é chamado toda vez que se usa o objeto. Só na criação.",
   "Dizer que a POO escreve código sem encapsular dados. É o contrário."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Uma classe, dois objetos</figcaption><div class=\"cards\"><div class=\"cd am\"><b>Classe Aluno</b><b>atributos</b>: nome, nota<br><b>métodos</b>: estudar(), aprovado()</div><div class=\"cd vd\"><b>Objeto a1</b>nome = Ana<br>nota = 8</div><div class=\"cd vd\"><b>Objeto a2</b>nome = Beto<br>nota = 5</div></div></figure>"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>Em Java, a linguagem mais usada nas provas de POO</figcaption><pre class=\"cod\">class Aluno {\n    private String nome;             // atributos\n    private double nota;\n\n    public Aluno(String n, double x) {   // construtor\n        this.nome = n;\n        this.nota = x;\n    }\n    public boolean aprovado() {      // método\n        return this.nota &gt;= 6;\n    }\n}\nAluno a1 = new Aluno(\"Ana\", 8);      // instanciar\na1.aprovado();                       // true</pre></figure>"
   ],
   [
    4,
    "tab"
   ]
  ],
  "explicacao": "<p>Na programação estruturada, os dados ficam de um lado e as funções de outro. Na <b>orientação a objetos (POO)</b>, os dois moram juntos. A <b>classe</b> é o modelo, a planta. O <b>objeto</b> é o que se constrói com ela, e cada um tem seus próprios valores. Criar um objeto se chama <b>instanciar</b>.</p>\n\n<p><b>Atributo</b> é o que o objeto <b>tem</b> (variável). <b>Método</b> é o que ele <b>faz</b> (função). O conjunto dos valores em um instante é o <b>estado</b>. Chamar um método é, na linguagem da POO, enviar uma <b>mensagem</b> ao objeto.</p>\n\n<p>O <b>construtor</b> é um método especial chamado na criação do objeto, para iniciar os atributos. Em Java tem o mesmo nome da classe e <b>nenhum tipo de retorno</b>. O <b>this</b> significa \"este objeto\". O destrutor faz o contrário, e em Java o papel é do <b>coletor de lixo</b>.</p>\n<p>No <b>diagrama de classes UML</b>, o retângulo tem três partes: nome, atributos e métodos. O + é público, o - é privado e o # é protegido.</p>\n\n<p>Um membro <b>estático</b> (static) pertence à <b>classe</b>, não a cada objeto. Um contador de quantos alunos foram criados seria estático: existe um só, dividido por todos.</p>\n<p>Os quatro pilares: <b>abstração, encapsulamento, herança e polimorfismo</b>. <b>Abstração</b> é ficar só com o que importa para o problema. Um sistema acadêmico guarda a nota do aluno, não a altura.</p>\n<p>Uma classe pode ter <b>vários construtores</b>, com parâmetros diferentes. <b>Pacote</b> (package) ou namespace agrupa classes.</p>",
  "nomeCurto": "Classes e objetos",
  "fontes": [
   [
    "educação",
    "Microsoft, diagrama de classe UML",
    "https://support.microsoft.com/pt-br/office/criar-um-diagrama-de-classe-uml-de6be927-8a7f-4a79-ae63-90da8f1a8a6b"
   ],
   [
    "educação",
    "Wikipédia em inglês, abstração",
    "https://en.wikipedia.org/wiki/Abstraction_(computer_science)"
   ],
   [
    "oficial",
    "Oracle, tutorial de Java, construtores",
    "https://docs.oracle.com/javase/tutorial/java/javaOO/constructors.html"
   ],
   [
    "oficial",
    "Oracle, tutorial de Java, conceitos de orientação a objetos",
    "https://docs.oracle.com/javase/tutorial/java/concepts/index.html"
   ],
   [
    "oficial",
    "Oracle, tutorial de Java, controle de acesso",
    "https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html"
   ],
   [
    "oficial",
    "Oracle, tutorial de Java, membros estáticos",
    "https://docs.oracle.com/javase/tutorial/java/javaOO/classvars.html"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "Herança",
    "uma classe aproveita o que outra já tem",
    "t09-pilares"
   ]
  ],
  "videos": [
   {
    "id": "J_YxDdQmaEQ",
    "titulo": "Classe, objeto, atributo e método",
    "canal": "Guilherme Constantino",
    "tempo": "7 min",
    "ano": 2020,
    "topicos": [
     "t09-classes"
    ],
    "mostra": "Os quatro conceitos de base, com exemplos."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2020, Técnico de TI",
    "numero": 51,
    "resumo": "Afirmações sobre POO e estruturada",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Símbolos da UML",
    "pergunta": "Em um diagrama de classes UML, o atributo escrito como \"- saldo: double\" tem visibilidade:",
    "opcoes": [
     "pública",
     "estática",
     "privada",
     "protegida",
     "de pacote"
    ],
    "resposta": 2,
    "porque": "O + é público, o - é privado e o # é protegido.",
    "fonte": [
     "educação",
     "Microsoft, diagrama de classe UML",
     "https://support.microsoft.com/pt-br/office/criar-um-diagrama-de-classe-uml-de6be927-8a7f-4a79-ae63-90da8f1a8a6b"
    ]
   },
   {
    "resumo": "Pilar da abstração",
    "pergunta": "Ao modelar um sistema de biblioteca, a equipe guardou do leitor apenas nome, matrícula e e-mail, ignorando altura e peso. Essa escolha representa o pilar da:",
    "opcoes": [
     "abstração",
     "ligação tardia",
     "sobrecarga",
     "composição",
     "herança"
    ],
    "resposta": 0,
    "porque": "Abstrair é ficar só com o que importa para o problema.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, abstração",
     "https://en.wikipedia.org/wiki/Abstraction_(computer_science)"
    ]
   },
   {
    "resumo": "Método construtor",
    "pergunta": "Em Java, sobre o construtor de uma classe, é correto afirmar que ele:",
    "opcoes": [
     "tem sempre o tipo de retorno void",
     "tem o mesmo nome da classe e não declara tipo de retorno",
     "só pode existir um por classe",
     "é chamado quando o objeto é destruído",
     "precisa ser estático"
    ],
    "resposta": 1,
    "porque": "O construtor roda no new e prepara o objeto. Uma classe pode ter vários, desde que os parâmetros sejam diferentes.",
    "fonte": [
     "oficial",
     "Oracle, tutorial de Java, construtores",
     "https://docs.oracle.com/javase/tutorial/java/javaOO/constructors.html"
    ]
   },
   {
    "resumo": "Contador da classe",
    "pergunta": "Em Java, depois de criar três objetos com new Aluno(), o valor de Aluno.total é:<pre class=\"cod\">class Aluno {\n  static int total = 0;\n  Aluno() { total++; }\n}</pre>",
    "opcoes": [
     "0",
     "3",
     "1",
     "2",
     "indefinido, porque cada objeto tem o seu"
    ],
    "resposta": 1,
    "porque": "O atributo static é um só, da classe, e não um por objeto. Cada construção soma 1 nele.",
    "fonte": [
     "oficial",
     "Oracle, tutorial de Java, membros estáticos",
     "https://docs.oracle.com/javase/tutorial/java/javaOO/classvars.html"
    ]
   },
   {
    "resumo": "Classe e objeto",
    "pergunta": "A classe Carro define placa e cor. O carro de placa ABC1D23, na cor branca, é, em relação a ela:",
    "opcoes": [
     "um método",
     "uma superclasse",
     "uma interface",
     "um atributo estático",
     "um objeto, ou instância"
    ],
    "resposta": 4,
    "porque": "A classe é o modelo e o objeto é um exemplar com valores próprios.",
    "fonte": [
     "oficial",
     "Oracle, tutorial de Java, conceitos de orientação a objetos",
     "https://docs.oracle.com/javase/tutorial/java/concepts/index.html"
    ]
   }
  ]
 },
 {
  "id": "t09-pilares",
  "nome": "Encapsulamento, herança e polimorfismo",
  "importancia": 9,
  "prioridade": "alta",
  "frase": "Encapsular protege, herdar reaproveita e o polimorfismo faz o mesmo método agir de formas diferentes.",
  "tabela": {
   "titulo": "Quem enxerga cada membro (Java)",
   "colunas": [
    "Modificador",
    "Própria classe",
    "Mesmo pacote",
    "Subclasse",
    "Qualquer uma"
   ],
   "linhas": [
    [
     "public",
     "sim",
     "sim",
     "sim",
     "sim"
    ],
    [
     "protected",
     "sim",
     "sim",
     "sim",
     "não"
    ],
    [
     "sem nada (pacote)",
     "sim",
     "sim",
     "só no mesmo pacote",
     "não"
    ],
    [
     "private",
     "sim",
     "não",
     "não",
     "não"
    ]
   ]
  },
  "exemplo": "<p>Uma folha de pagamento chama <code>calcularSalario()</code> para cada item de uma lista de Servidor. O técnico calcula de um jeito e o docente de outro, e o laço não precisa de nenhum <b>if</b>. Criou-se um novo cargo? Basta uma nova subclasse. Isso é a vantagem do polimorfismo.</p>",
  "decorar": [
   "Subclasse herda da superclasse, nunca o inverso.",
   "Herança é a relação é um.",
   "Polimorfismo: mesma assinatura, comportamentos diferentes.",
   "Override é entre mãe e filha, overload é na mesma classe.",
   "private só a própria classe enxerga."
  ],
  "pegadinhas": [
   "Dizer que a superclasse herda da subclasse. Caiu em 2022.",
   "Marcar sobrecarga quando a banca descreve polimorfismo entre classes derivadas.",
   "Dizer que encapsular é só deixar tudo privado. É controlar o acesso.",
   "Java não tem herança múltipla de classes. C++ tem."
  ],
  "figuras": [
   [
    0,
    "tab"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>Herança</figcaption><svg class=\"arv\" viewBox=\"0 0 420 196\" role=\"img\" aria-label=\"Árvore: mãe, filhas, netas\"><path class=\"\" d=\"M235 42C235 64 150 62 150 84\"/><path class=\"s\" d=\"M235 42C235 64 310 62 310 84\"/><path class=\"s\" d=\"M310 116C310 138 250 136 250 158\"/><path class=\"\" d=\"M310 116C310 138 365 136 365 158\"/><text class=\"nv\" x=\"0\" y=\"31\">mãe</text><g class=\"s\"><rect x=\"199\" y=\"10\" width=\"72\" height=\"32\" rx=\"7\"/><text x=\"235\" y=\"31\" text-anchor=\"middle\">Pessoa</text></g><text class=\"nv\" x=\"0\" y=\"105\">filhas</text><g class=\"\"><rect x=\"118.5\" y=\"84\" width=\"63\" height=\"32\" rx=\"7\"/><text x=\"150\" y=\"105\" text-anchor=\"middle\">Aluno</text></g><g class=\"s\"><rect x=\"265\" y=\"84\" width=\"90\" height=\"32\" rx=\"7\"/><text x=\"310\" y=\"105\" text-anchor=\"middle\">Servidor</text></g><text class=\"nv\" x=\"0\" y=\"179\">netas</text><g class=\"s\"><rect x=\"209.5\" y=\"158\" width=\"81\" height=\"32\" rx=\"7\"/><text x=\"250\" y=\"179\" text-anchor=\"middle\">Técnico</text></g><g class=\"\"><rect x=\"324.5\" y=\"158\" width=\"81\" height=\"32\" rx=\"7\"/><text x=\"365\" y=\"179\" text-anchor=\"middle\">Docente</text></g></svg><p class=\"leg\">Técnico tem tudo de Servidor e tudo de Pessoa.</p></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>O mesmo comando, resultados diferentes</figcaption><pre class=\"cod\">class Animal           { void som() { print(\"...\"); } }\nclass Cao extends Animal  { void som() { print(\"Au\"); } }\nclass Gato extends Animal { void som() { print(\"Miau\"); } }\n\nAnimal a = new Cao();\na.som();      // Au: vale o objeto real, não o tipo da variável</pre></figure>"
   ],
   [
    5,
    "<figure class=\"fig\"><figcaption>Sobrescrita e sobrecarga</figcaption><div class=\"cards\"><div class=\"cd vd\"><b>Sobrescrita (override)</b>classes diferentes, mãe e filha<br>mesma assinatura<br><code>som()</code> e <code>som()</code></div><div class=\"cd am\"><b>Sobrecarga (overload)</b>mesma classe<br>parâmetros diferentes<br><code>soma(int, int)</code> e <code>soma(double, double)</code></div></div></figure>"
   ]
  ],
  "explicacao": "<p><b>Encapsulamento</b> é esconder o interior e oferecer botões. Você usa um caixa eletrônico sem mexer no cofre. Na prática, os atributos ficam <b>privados</b> e o acesso é feito por métodos públicos, os <b>getters</b> (leem) e <b>setters</b> (alteram, conferindo se o valor é válido).</p>\n\n<p><b>Herança</b> é uma classe receber o que outra já tem. A de cima é a <b>superclasse</b> (mãe, base) e a de baixo é a <b>subclasse</b> (filha, derivada). A subclasse <b>herda</b> atributos e métodos da superclasse, <b>nunca o contrário</b>, e pode acrescentar os seus. O teste é a frase \"<b>é um</b>\": Professor é uma Pessoa.</p>\n<p>O <b>problema do diamante</b> aparece na herança múltipla: a classe recebe o mesmo método de dois caminhos.</p>\n\n<p><b>Polimorfismo</b> quer dizer muitas formas. Classes filhas da mesma mãe têm um método com a <b>mesma assinatura</b> e <b>comportamentos diferentes</b>. Você manda \"emitir som\" e o cão late, o gato mia. Quem chama não precisa saber qual é.</p>\n<p><b>super</b> chama o construtor ou método da classe mãe.</p>\n\n<p>Aqui há dois termos parecidos. <b>Sobrescrita</b> (override): a filha <b>refaz</b> o método da mãe, com a mesma assinatura. É o polimorfismo clássico, resolvido durante a execução. <b>Sobrecarga</b> (overload): na <b>mesma classe</b>, métodos de mesmo nome e <b>parâmetros diferentes</b>, resolvida na compilação.</p>\n<p><b>final</b> em Java: classe final não pode ser herdada, método final não pode ser sobrescrito, variável final é constante. <b>Ligação tardia</b> (dynamic binding) é escolher o método na execução.</p>\n<p>Autores chamam a sobrecarga de <b>polimorfismo estático</b> e a sobrescrita de <b>dinâmico</b>.</p>",
  "nomeCurto": "Os pilares da POO",
  "fontes": [
   [
    "oficial",
    "Oracle, tutorial de Java, final",
    "https://docs.oracle.com/javase/tutorial/java/IandI/final.html"
   ],
   [
    "oficial",
    "Oracle, tutorial de Java, super",
    "https://docs.oracle.com/javase/tutorial/java/IandI/super.html"
   ],
   [
    "oficial",
    "Oracle, tutorial de Java, sobrescrita",
    "https://docs.oracle.com/javase/tutorial/java/IandI/override.html"
   ],
   [
    "oficial",
    "Oracle, tutorial de Java, polimorfismo",
    "https://docs.oracle.com/javase/tutorial/java/IandI/polymorphism.html"
   ],
   [
    "oficial",
    "Oracle, tutorial de Java, encapsulamento e acesso",
    "https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "BzyCOEwkPX0",
    "titulo": "Pilares da orientação a objetos",
    "canal": "Matheus Leandro Ferreira",
    "tempo": "14 min",
    "ano": 2025,
    "topicos": [
     "t09-pilares"
    ],
    "mostra": "Encapsulamento, herança, abstração e polimorfismo em Java."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2018, Técnico de TI",
    "numero": 50,
    "resumo": "Definição de polimorfismo",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2022, Técnico de TI",
    "numero": 50,
    "resumo": "Abstrata, herança e coesão",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Palavra final em Java",
    "pergunta": "Em Java, declarar uma CLASSE como final significa que ela:",
    "opcoes": [
     "é destruída ao fim do programa",
     "não pode ter objetos",
     "não pode ter atributos",
     "só pode ter métodos estáticos",
     "não pode ser herdada"
    ],
    "resposta": 4,
    "porque": "Classe que não pode ter objetos é a abstrata. Método final não pode ser sobrescrito.",
    "fonte": [
     "oficial",
     "Oracle, tutorial de Java, final",
     "https://docs.oracle.com/javase/tutorial/java/IandI/final.html"
    ]
   },
   {
    "resumo": "Super e ligação tardia",
    "pergunta": "Sobre orientação a objetos em Java, analise as afirmativas:<br>I. A palavra super permite chamar o construtor da classe mãe.<br>II. Na ligação tardia, o método sobrescrito é escolhido durante a execução.<br>III. A sobrecarga exige que os métodos tenham a mesma lista de parâmetros.<br>Está correto o que se afirma em:",
    "opcoes": [
     "I, apenas",
     "I e II, apenas",
     "I e III, apenas",
     "II e III, apenas",
     "I, II e III"
    ],
    "resposta": 1,
    "porque": "Na sobrecarga, o nome é igual e os parâmetros são diferentes.",
    "fonte": [
     "oficial",
     "Oracle, tutorial de Java, super",
     "https://docs.oracle.com/javase/tutorial/java/IandI/super.html"
    ]
   },
   {
    "resumo": "Qual método executa",
    "pergunta": "O que o trecho em Java imprime?<pre class=\"cod\">class Animal { void som() { System.out.print(\"...\"); } }\nclass Cao extends Animal {\n  @Override void som() { System.out.print(\"Au\"); }\n}\n// no main:\nAnimal a = new Cao();\na.som();</pre>",
    "opcoes": [
     "...",
     "...Au",
     "Au",
     "Au...",
     "nada, pois ocorre erro de compilação"
    ],
    "resposta": 2,
    "porque": "A variável é do tipo Animal, mas o objeto é um Cao. No polimorfismo, vale o método do objeto real.",
    "fonte": [
     "oficial",
     "Oracle, tutorial de Java, polimorfismo",
     "https://docs.oracle.com/javase/tutorial/java/IandI/polymorphism.html"
    ]
   },
   {
    "resumo": "Saldo protegido",
    "pergunta": "Uma classe Conta deixa o atributo saldo como private e só permite alterá-lo pelos métodos depositar e sacar, que conferem os valores. Essa prática é o:",
    "opcoes": [
     "encapsulamento",
     "polimorfismo",
     "acoplamento",
     "sobrecarga",
     "herança múltipla"
    ],
    "resposta": 0,
    "porque": "O dado fica protegido e só muda pelas regras da própria classe.",
    "fonte": [
     "oficial",
     "Oracle, tutorial de Java, encapsulamento e acesso",
     "https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html"
    ]
   },
   {
    "resumo": "Atributo privado da mãe",
    "pergunta": "Em Java, a classe Pessoa tem o atributo private cpf, e a classe Aluno, em outro arquivo, estende Pessoa. Se um método de Aluno usar this.cpf:",
    "opcoes": [
     "o acesso será permitido, por causa da herança",
     "o valor lido será sempre null",
     "o atributo passará a ser público",
     "haverá erro de compilação",
     "o acesso só funcionará no mesmo pacote"
    ],
    "resposta": 3,
    "porque": "private limita o acesso à própria classe. Para as subclasses, usa-se protected ou um método de acesso.",
    "fonte": [
     "oficial",
     "Oracle, tutorial de Java, encapsulamento e acesso",
     "https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html"
    ]
   }
  ]
 },
 {
  "id": "t09-relacoes",
  "nome": "Classe abstrata, interface, relações e coesão",
  "importancia": 7,
  "prioridade": "alta",
  "frase": "Classe abstrata não cria objeto, interface é um contrato, e o bom projeto tem alta coesão e baixo acoplamento.",
  "tabela": {
   "titulo": "Classe abstrata e interface",
   "colunas": [
    "",
    "Classe abstrata",
    "Interface"
   ],
   "linhas": [
    [
     "Instancia?",
     "não",
     "não"
    ],
    [
     "Atributos",
     "de qualquer tipo",
     "só constantes"
    ],
    [
     "Métodos com corpo",
     "pode ter",
     "só default e static (Java 8+)"
    ],
    [
     "Quantas a classe usa",
     "uma (extends)",
     "várias (implements)"
    ],
    [
     "Ideia",
     "é um tipo de",
     "é capaz de"
    ]
   ]
  },
  "exemplo": "<p>Carro e motor: se o motor é criado com o carro e jogado fora com ele, é <b>composição</b>. Se a oficina guarda o motor e o põe em outro carro, é <b>agregação</b>. Biblioteca e leitor, que só se usam, é <b>associação</b>. Carro e veículo: <b>herança</b>.</p>",
  "decorar": [
   "Classe abstrata não se instancia.",
   "Método abstrato não tem corpo.",
   "Agregação: partes independentes. Composição: partes dependentes.",
   "Alta coesão e baixo acoplamento.",
   "extends herda, implements cumpre a interface."
  ],
  "pegadinhas": [
   "Dizer que método abstrato tem implementação. Caiu em 2020.",
   "Dizer que agregação é feita com herança. É feita com atributo que aponta para outro objeto.",
   "Inverter: alto acoplamento e baixa coesão é o ruim.",
   "Classe abstrata pode ter métodos prontos. Nem tudo nela é abstrato."
  ],
  "figuras": [
   [
    1,
    "tab"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Do laço mais fraco ao mais forte</figcaption><div class=\"faixa\"><div class=\"cz\" style=\"flex-grow:1\"><b>Associação</b><span>usa ou conhece</span></div><div class=\"am\" style=\"flex-grow:1\"><b>Agregação</b><span>o todo tem partes independentes, losango vazio</span></div><div class=\"vm\" style=\"flex-grow:1\"><b>Composição</b><span>a parte morre com o todo, losango cheio</span></div><div class=\"\" style=\"flex-grow:1\"><b>Herança</b><span>é um tipo de, triângulo vazio</span></div></div></figure>"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>O que se busca</figcaption><div class=\"cards\"><div class=\"cd vd\"><b>Bom projeto</b>alta coesão<br>baixo acoplamento<br>mudar é barato</div><div class=\"cd vm\"><b>Projeto ruim</b>baixa coesão<br>alto acoplamento<br>uma mudança espalha defeito</div></div></figure>"
   ]
  ],
  "explicacao": "<p>Alguém já viu um \"animal\" que não fosse de alguma espécie? A <b>classe abstrata</b> é isso: uma ideia geral que <b>não pode ser instanciada</b>, só herdada. Ela pode ter métodos prontos e <b>métodos abstratos</b>, que têm só a assinatura, <b>sem implementação</b>. A primeira filha concreta é obrigada a implementá-los.</p>\n\n<p>A <b>interface</b> é um contrato: diz <b>o que</b> a classe precisa fazer, sem dizer como. Uma classe estende <b>uma</b> mãe, mas pode implementar <b>várias</b> interfaces. Classe concreta é a comum, que pode virar objeto.</p>\n\n<p>As classes também se relacionam sem herança. A <b>associação</b> é uma ligação simples: professor leciona para aluno. A <b>agregação</b> é \"tem um\" fraco: o time tem jogadores, e se o time acaba, eles continuam. A <b>composição</b> é \"tem um\" forte: o pedido tem itens, e sem o pedido eles não existem.</p>\n<p>Prefira composição à herança quando a relação não for claramente é um.</p>\n\n<p>Dois critérios medem a qualidade. <b>Coesão</b> é o quanto a classe se dedica a <b>um só assunto</b>: queremos <b>alta</b>. <b>Acoplamento</b> é o quanto uma classe depende de outra: queremos <b>baixo</b>. Assim, uma mudança em um lugar não quebra os outros.</p>\n<p><b>SOLID</b> são cinco princípios: responsabilidade única, aberto/fechado, substituição de Liskov, segregação de interfaces e inversão de dependência. <b>Padrões de projeto</b> citados: <b>Singleton</b> (um só objeto), <b>Factory</b> (cria objetos), <b>Observer</b> (avisa interessados).</p>\n<p><b>Multiplicidade</b> na UML: 1, 0..1, 1..* e * dizem quantos objetos participam. <b>Exceções</b> tratam erros: <code>try</code> tenta, <code>catch</code> trata, <code>finally</code> executa sempre, <code>throw</code> lança.</p>",
  "nomeCurto": "Abstrata e interface",
  "fontes": [
   [
    "educação",
    "Refactoring Guru, Singleton",
    "https://refactoring.guru/pt-br/design-patterns/singleton"
   ],
   [
    "oficial",
    "Oracle, tutorial de Java, finally",
    "https://docs.oracle.com/javase/tutorial/essential/exceptions/finally.html"
   ],
   [
    "educação",
    "Wikipédia em inglês, relações no diagrama de classes",
    "https://en.wikipedia.org/wiki/Class_diagram"
   ],
   [
    "oficial",
    "Oracle, tutorial de Java, interfaces",
    "https://docs.oracle.com/javase/tutorial/java/IandI/createinterface.html"
   ],
   [
    "oficial",
    "Oracle, tutorial de Java, classes abstratas",
    "https://docs.oracle.com/javase/tutorial/java/IandI/abstract.html"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "zJml-dDGLsI",
    "titulo": "Classe abstrata e interface",
    "canal": "Pisani da ArcH",
    "tempo": "15 min",
    "ano": 2020,
    "topicos": [
     "t09-relacoes"
    ],
    "mostra": "A diferença entre as duas."
   },
   {
    "id": "JPbAUnGUYMY",
    "titulo": "Associação, agregação e composição",
    "canal": "Marcio Petry",
    "tempo": "16 min",
    "ano": 2022,
    "topicos": [
     "t09-relacoes"
    ],
    "mostra": "As relações entre classes."
   },
   {
    "id": "poJhAnAQd4I",
    "titulo": "Acoplamento e coesão",
    "canal": "Código Fonte TV",
    "tempo": "16 min",
    "ano": 2022,
    "topicos": [
     "t09-relacoes"
    ],
    "mostra": "O que é cada um e o que se busca em um bom projeto."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2020, Técnico de TI",
    "numero": 41,
    "resumo": "Abstrata, acoplamento e agregação",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Padrão de projeto",
    "pergunta": "Um sistema deve ter um único objeto de configuração, compartilhado por todas as telas. O padrão de projeto adequado é o:",
    "opcoes": [
     "Iterator",
     "Observer",
     "Singleton",
     "Factory",
     "Adapter"
    ],
    "resposta": 2,
    "porque": "Singleton garante uma só instância. Observer avisa interessados e Factory cria objetos.",
    "fonte": [
     "educação",
     "Refactoring Guru, Singleton",
     "https://refactoring.guru/pt-br/design-patterns/singleton"
    ]
   },
   {
    "resumo": "Tratamento de exceções",
    "pergunta": "Em Java, o bloco executado tanto quando ocorre exceção quanto quando não ocorre, muito usado para fechar recursos, é o:",
    "opcoes": [
     "try",
     "catch",
     "throws",
     "finally",
     "throw"
    ],
    "resposta": 3,
    "porque": "try tenta, catch trata o erro e throw lança uma exceção.",
    "fonte": [
     "oficial",
     "Oracle, tutorial de Java, finally",
     "https://docs.oracle.com/javase/tutorial/essential/exceptions/finally.html"
    ]
   },
   {
    "resumo": "Composição na UML",
    "pergunta": "Em UML, um Prédio é formado por Salas que não existem sem ele. Essa relação é uma composição, desenhada com:",
    "opcoes": [
     "seta tracejada",
     "losango vazio do lado do Prédio",
     "triângulo vazio do lado da Sala",
     "losango preenchido do lado do Prédio",
     "linha dupla"
    ],
    "resposta": 3,
    "porque": "O losango preenchido, do lado do todo, indica que a parte depende dele. O losango vazio é da agregação, em que a parte vive sozinha.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, relações no diagrama de classes",
     "https://en.wikipedia.org/wiki/Class_diagram"
    ]
   },
   {
    "resumo": "Interface em Java",
    "pergunta": "Em Java, uma classe pode:",
    "opcoes": [
     "herdar de várias classes e implementar só uma interface",
     "herdar de uma classe e implementar várias interfaces",
     "implementar interfaces apenas se for abstrata",
     "herdar de uma interface com extends e de várias classes",
     "criar objetos diretamente de uma interface com new"
    ],
    "resposta": 1,
    "porque": "Java não tem herança múltipla de classes. As interfaces permitem assumir vários contratos com implements.",
    "fonte": [
     "oficial",
     "Oracle, tutorial de Java, interfaces",
     "https://docs.oracle.com/javase/tutorial/java/IandI/createinterface.html"
    ]
   },
   {
    "resumo": "Criar objeto de classe abstrata",
    "pergunta": "Em Java, Forma é uma classe abstrata. O comando Forma f = new Forma(); provoca:",
    "opcoes": [
     "a criação de um objeto vazio",
     "erro de compilação, porque classe abstrata não é instanciada",
     "a criação de um objeto com métodos nulos",
     "a conversão de Forma em interface",
     "um aviso, mas o objeto é criado"
    ],
    "resposta": 1,
    "porque": "É preciso criar uma subclasse concreta, como Circulo, e então usar new Circulo().",
    "fonte": [
     "oficial",
     "Oracle, tutorial de Java, classes abstratas",
     "https://docs.oracle.com/javase/tutorial/java/IandI/abstract.html"
    ]
   }
  ]
 },
 {
  "id": "t09-bash",
  "nome": "Bash: variáveis, parâmetros e aspas",
  "importancia": 8,
  "prioridade": "alta",
  "frase": "Um script Bash é uma lista de comandos do terminal em um arquivo. $1 é o primeiro parâmetro e $# diz quantos vieram.",
  "tabela": {
   "titulo": "Variáveis especiais",
   "colunas": [
    "Variável",
    "Guarda"
   ],
   "linhas": [
    [
     "$0",
     "nome do script"
    ],
    [
     "$1, $2 ... $9",
     "parâmetros, na ordem"
    ],
    [
     "$#",
     "quantidade de parâmetros"
    ],
    [
     "$@ e $*",
     "todos os parâmetros"
    ],
    [
     "$?",
     "código de saída do último comando, 0 é sucesso"
    ],
    [
     "$$",
     "PID do próprio script"
    ],
    [
     "$HOME, $USER, $PATH",
     "pasta pessoal, usuário, pastas dos comandos"
    ]
   ]
  },
  "exemplo": "<p>Rodando <code>bash teste.sh azul verde</code>, a linha <code>echo \"$0 recebeu $# e o segundo é $2\"</code> mostra <b>teste.sh recebeu 2 e o segundo é verde</b>. O nome do script não entra na contagem do $#.</p>",
  "decorar": [
   "Sem espaço em volta do = na atribuição.",
   "$# quantidade, $1 o primeiro, $0 o nome, $? o resultado.",
   "Aspas duplas trocam a variável, simples não.",
   "$(comando) guarda a saída, $((conta)) calcula.",
   "Código 0 é sucesso."
  ],
  "pegadinhas": [
   "Escrever nome = \"Ana\", com espaços. O Bash tenta executar um comando chamado nome.",
   "Achar que $# inclui o nome do script.",
   "Texto entre aspas simples não troca as variáveis.",
   "Achar que código de saída 1 é sucesso."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Primeiro script</figcaption><pre class=\"cod\">#!/bin/bash\nnome=\"Ana\"                    # sem espaço em volta do =\nhoje=$(date +%d/%m/%Y)        # guarda a saída de um comando\necho \"Olá, $nome. Hoje é $hoje.\"\nread -p \"Sua idade: \" idade   # lê do teclado\necho \"Ano que vem: $((idade + 1))\"   # conta com inteiros</pre></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Com nome=Ana</figcaption><table class=\"regra\"><tr><th>Comando</th><th>Mostra</th></tr><tr><td>echo \"Oi $nome\"</td><td class=\"x\">Oi Ana</td></tr><tr><td>echo 'Oi $nome'</td><td class=\"x\">Oi $nome</td></tr><tr><td>echo \"Hoje: $(date +%Y)\"</td><td class=\"x\">Hoje: 2026</td></tr></table></figure>"
   ],
   [
    4,
    "tab"
   ]
  ],
  "explicacao": "<p>Em vez de digitar dez comandos toda noite, você os escreve em um arquivo. A primeira linha, <code>#!/bin/bash</code>, é o <b>shebang</b> e diz qual interpretador usar. Para executar há dois caminhos: <code>bash script.sh</code>, ou dar permissão com <code>chmod +x script.sh</code> e chamar <code>./script.sh</code>.</p>\n<p><code>set -e</code> para o script no primeiro erro e <code>bash -x script.sh</code> mostra cada linha executada.</p>\n\n<p>Variável em Bash <b>não tem tipo</b> e não aceita espaço em volta do <b>=</b>. Para usar o valor, ponha <b>$</b> na frente. <code>$(comando)</code> guarda a <b>saída</b> de um comando, e <code>$((conta))</code> faz aritmética com inteiros.</p>\n\n<p>As <b>aspas</b> mudam tudo. Entre aspas <b>duplas</b>, as variáveis são trocadas pelo valor. Entre aspas <b>simples</b>, tudo é texto puro. A <b>crase</b> é a forma antiga de <code>$( )</code>.</p>\n\n<p>Quem chama o script pode passar valores, os <b>parâmetros</b>. Em <code>bash copia.sh notas.txt /backup</code>, o <b>$1</b> é notas.txt e o <b>$2</b> é /backup.</p>\n\n<p>Todo comando devolve um número ao terminar, o <b>código de saída</b>, guardado em <b>$?</b>. <b>Zero é sucesso</b> e qualquer outro valor é erro. É o contrário do C, em que 0 é falso.</p>\n<p><code>export NOME=valor</code> deixa a variável disponível para os programas chamados. <b>env</b> lista as variáveis de ambiente. O <b>~/.bashrc</b> roda ao abrir o terminal.</p>\n<p>Bash só calcula inteiros. Para decimais, use <code>bc</code>: <code>echo \"7/2\" | bc -l</code>. <b>alias</b> cria apelido: <code>alias ll='ls -la'</code>.</p>\n<p><b>Vetor</b>: <code>frutas=(uva maçã)</code>, e o índice começa em 0.</p>",
  "nomeCurto": "Bash: o básico",
  "fontes": [
   [
    "oficial",
    "GNU, manual do Bash",
    "https://www.gnu.org/software/bash/manual/bash.html"
   ],
   [
    "concurso",
    "Gran Concursos, Linux para concursos",
    "https://blog.grancursosonline.com.br/linux-para-concursos-comandos-e-conceitos-mais-cobrados/"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "laFqtoKLhT0",
    "titulo": "Variáveis em shell script",
    "canal": "Bóson Treinamentos",
    "tempo": "11 min",
    "ano": 2013,
    "topicos": [
     "t09-bash"
    ],
    "mostra": "Criar e usar variáveis no Bash."
   },
   {
    "id": "M4BAk-xzxRk",
    "titulo": "Aspas simples e duplas no shell",
    "canal": "Slackjeff",
    "tempo": "4 min",
    "ano": 2022,
    "topicos": [
     "t09-bash"
    ],
    "mostra": "Quando a variável é trocada pelo valor e quando não é."
   },
   {
    "id": "jgtdKoIEwSk",
    "titulo": "Parâmetros de linha de comando",
    "canal": "Bóson Treinamentos",
    "tempo": "11 min",
    "ano": 2013,
    "topicos": [
     "t09-bash"
    ],
    "mostra": "Como o script recebe valores ao ser chamado."
   }
  ],
  "jaCaiu": [],
  "criados": [
   {
    "resumo": "Conta com decimais",
    "pergunta": "No Bash, o comando <code>echo $((7/2))</code> mostra:",
    "opcoes": [
     "3",
     "3.5",
     "7/2",
     "4",
     "um erro de sintaxe"
    ],
    "resposta": 0,
    "porque": "O Bash só calcula inteiros e descarta a parte decimal. Para 3.5, usa-se o bc.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Variável para outros programas",
    "pergunta": "Um script em Bash define uma variável que precisa ser vista por outro programa chamado por ele. O comando correto é:",
    "opcoes": [
     "export PASTA=/dados",
     "echo PASTA=/dados",
     "env -u PASTA",
     "PASTA = /dados",
     "alias PASTA=/dados"
    ],
    "resposta": 0,
    "porque": "Sem export, a variável fica só no shell atual. Com espaço em volta do =, dá erro.",
    "fonte": [
     "oficial",
     "GNU, manual do Bash",
     "https://www.gnu.org/software/bash/manual/bash.html"
    ]
   },
   {
    "resumo": "Argumentos do script",
    "pergunta": "O script foi chamado com <code>./copia.sh fotos backup</code>. Dentro dele, <code>$2</code> e <code>$#</code> valem, respectivamente:",
    "opcoes": [
     "backup e 2",
     "fotos e 2",
     "backup e 3",
     "./copia.sh e 2",
     "fotos e 3"
    ],
    "resposta": 0,
    "porque": "$0 é o nome do script, $1 é fotos e $2 é backup. $# conta só os argumentos, sem o nome do script.",
    "fonte": [
     "oficial",
     "GNU, manual do Bash",
     "https://www.gnu.org/software/bash/manual/bash.html"
    ]
   },
   {
    "resumo": "Teste de arquivo",
    "pergunta": "Em Bash, o teste <code>if [ -f \"$arq\" ]; then</code> é verdadeiro quando:",
    "opcoes": [
     "o arquivo está vazio",
     "$arq é um diretório",
     "$arq existe e é um arquivo comum",
     "o usuário é o root",
     "o arquivo tem permissão de execução"
    ],
    "resposta": 2,
    "porque": "O -d testa diretório, o -x testa execução e o -s testa se o arquivo tem conteúdo.",
    "fonte": [
     "oficial",
     "GNU, manual do Bash",
     "https://www.gnu.org/software/bash/manual/bash.html"
    ]
   },
   {
    "resumo": "Código de saída",
    "pergunta": "Logo após um comando, <code>echo $?</code> mostra 0. Isso significa que o comando:",
    "opcoes": [
     "não foi encontrado",
     "ainda está em execução",
     "não recebeu argumentos",
     "terminou com sucesso",
     "falhou"
    ],
    "resposta": 3,
    "porque": "No shell, 0 é sucesso e qualquer outro valor indica falha. O 127, por exemplo, é comando não encontrado.",
    "fonte": [
     "oficial",
     "GNU, manual do Bash",
     "https://www.gnu.org/software/bash/manual/bash.html"
    ]
   }
  ]
 },
 {
  "id": "t09-bash2",
  "nome": "Bash: condições, laços, funções e arquivos",
  "importancia": 9,
  "prioridade": "alta",
  "frase": "No Bash cada estrutura se fecha com a palavra ao contrário: if com fi, case com esac. Os laços fecham com done.",
  "tabela": {
   "titulo": "Operadores de teste",
   "colunas": [
    "Números",
    "Textos",
    "Arquivos"
   ],
   "linhas": [
    [
     "-eq igual",
     "= igual",
     "-e existe"
    ],
    [
     "-ne diferente",
     "!= diferente",
     "-f é arquivo comum"
    ],
    [
     "-gt maior",
     "-z está vazio",
     "-d é pasta"
    ],
    [
     "-ge maior ou igual",
     "-n não está vazio",
     "-r -w -x permissões"
    ],
    [
     "-lt menor",
     "",
     "-s tem conteúdo"
    ],
    [
     "-le menor ou igual",
     "",
     ""
    ]
   ]
  },
  "exemplo": "<p>O script de 2018: se <code>$#</code> é diferente de 1, mostra como usar. Senão, monta o nome com a data e faz <code>tar -czf $nome $1</code>, que <b>compacta</b> o que foi passado. Se o tar dá certo, escreve OK. Repare que o <b>if</b> testa o próprio comando, pelo código de saída.</p>",
  "decorar": [
   "if fecha com fi, case com esac, laços com done.",
   "-eq -ne -gt -ge -lt -le são para números.",
   "-f arquivo, -d pasta, -e existe.",
   "Espaço dentro dos colchetes é obrigatório.",
   "until repete até ficar verdadeiro."
  ],
  "pegadinhas": [
   "Procurar end, done ou endcase para fechar o case. É esac.",
   "Usar > para comparar número dentro de [ ]. Ele redireciona e cria um arquivo.",
   "Escrever [$n -gt 5] sem espaços. Dá erro.",
   "Um comando entre aspas simples não executa, vira texto. Foi a chave da questão de 2020."
  ],
  "figuras": [
   [
    0,
    "tab"
   ],
   [
    0,
    "<figure class=\"fig\"><figcaption>if e case</figcaption><pre class=\"cod\">if [ $# -ne 1 ]; then\n    echo \"Uso: $0 arquivo\"\nelif [ -f \"$1\" ]; then\n    echo \"É um arquivo\"\nelif [ -d \"$1\" ]; then\n    echo \"É uma pasta\"\nelse\n    echo \"Não existe\"\nfi\n\ncase $opcao in\n    1) echo \"Abrir\"  ;;\n    2) echo \"Salvar\" ;;\n    *) echo \"Opção inválida\" ;;\nesac</pre><p class=\"leg\">O * no case é o resto, como o default do C.</p></figure>"
   ],
   [
    0,
    "<figure class=\"fig\"><figcaption>Como cada estrutura abre e fecha</figcaption><table class=\"regra\"><tr><th>Estrutura</th><th>Abre</th><th>Fecha</th></tr><tr><td>if</td><td>then</td><td class=\"x\">fi</td></tr><tr><td>case</td><td>in</td><td class=\"x\">esac</td></tr><tr><td>for</td><td>do</td><td class=\"x\">done</td></tr><tr><td>while</td><td>do</td><td class=\"x\">done</td></tr><tr><td>until</td><td>do</td><td class=\"x\">done</td></tr><tr><td>função</td><td>{</td><td class=\"x\">}</td></tr></table></figure>"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Laços e função</figcaption><pre class=\"cod\">for i in 1 2 3; do echo \"volta $i\"; done\nfor i in {1..5}; do echo $i; done\nfor arq in *.txt; do echo \"achei $arq\"; done\n\nn=0\nwhile [ $n -lt 3 ]; do\n    echo $n\n    ((n++))\ndone\n\nwhile read linha; do          # lê um arquivo linha a linha\n    echo \"&gt;&gt; $linha\"\ndone &lt; lista.txt\n\nsaudar() { echo \"Oi, $1\"; }   # $1 aqui é o parâmetro da função\nsaudar Ana</pre></figure>"
   ]
  ],
  "explicacao": "<p>O teste fica entre colchetes, <b>com espaço por dentro</b>: <code>[ $n -gt 5 ]</code>. Números são comparados por letras e textos por símbolos. Trocar os dois é o erro mais comum.</p>\n<p>Combinar testes: <code>[ -f a ] &amp;&amp; [ -r a ]</code>, ou <code>-a</code> e <code>-o</code> dentro dos colchetes.</p>\n\n<p>O <code>for</code> percorre uma lista: nomes, números ou arquivos. O <code>while</code> repete <b>enquanto</b> o teste for verdadeiro. O <code>until</code> repete <b>até</b> ele ficar verdadeiro.</p>\n\n<p>Função em Bash não declara parâmetros: usa <b>$1, $2</b>, os dela. O <code>return</code> só devolve número de 0 a 255 (código de saída). Para devolver texto, a função usa <code>echo</code> e quem chama captura com <code>$( )</code>.</p>\n<p><b>[[ ]]</b> é a versão melhorada do Bash: aceita &amp;&amp;, || e padrões. <b>break</b> e <b>continue</b> funcionam como em C.</p>\n<p>O <b>:</b> é um comando que não faz nada e devolve sucesso. <code>exit 1</code> encerra o script com erro.</p>\n<p><code>shift</code> descarta o $1 e empurra os outros para a esquerda. <code>/dev/null</code> joga a saída fora: <code>comando &gt; /dev/null 2&gt;&amp;1</code>.</p>",
  "nomeCurto": "Bash: if, for e case",
  "fontes": [
   [
    "oficial",
    "GNU, manual do Bash",
    "https://www.gnu.org/software/bash/manual/bash.html"
   ],
   [
    "concurso",
    "Gran Concursos, Linux para concursos",
    "https://blog.grancursosonline.com.br/linux-para-concursos-comandos-e-conceitos-mais-cobrados/"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "aJdJFdAeHq0",
    "titulo": "if, then e else no Bash",
    "canal": "Bóson Treinamentos",
    "tempo": "15 min",
    "ano": 2013,
    "topicos": [
     "t09-bash2"
    ],
    "mostra": "Condições e testes."
   },
   {
    "id": "m0XiSjbdqTo",
    "titulo": "Laço for no Bash",
    "canal": "Bóson Treinamentos",
    "tempo": "12 min",
    "ano": 2013,
    "topicos": [
     "t09-bash2"
    ],
    "mostra": "Repetição em scripts."
   },
   {
    "id": "ezLkRswyj3o",
    "titulo": "Funções em shell script",
    "canal": "Slackjeff",
    "tempo": "13 min",
    "ano": 2018,
    "topicos": [
     "t09-bash2"
    ],
    "mostra": "Como criar e chamar funções."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2018, Técnico de TI",
    "numero": 47,
    "resumo": "Interpretar um script",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2020, Técnico de TI",
    "numero": 38,
    "resumo": "O que o script realmente faz",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2020, Técnico de TI",
    "numero": 54,
    "resumo": "Fechar o case",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Descartar a saída",
    "pergunta": "Assinale a alternativa que executa o script e descarta tanto a saída normal quanto as mensagens de erro.",
    "opcoes": [
     "./rotina.sh < /dev/null",
     "./rotina.sh > /dev/null 2>&1",
     "./rotina.sh 2>&1",
     "./rotina.sh > /dev/zero 1>&2",
     "./rotina.sh | /dev/null"
    ],
    "resposta": 1,
    "porque": "A saída 1 vai para /dev/null e a 2 (erros) segue para o mesmo lugar da 1.",
    "fonte": [
     "oficial",
     "GNU, manual do Bash",
     "https://www.gnu.org/software/bash/manual/bash.html"
    ]
   },
   {
    "resumo": "Efeito do shift",
    "pergunta": "Um script foi chamado com <code>./s.sh a b c</code> e executou o comando shift uma vez. Depois disso, o valor de $1 é:",
    "opcoes": [
     "vazio",
     "a",
     "b",
     "./s.sh",
     "c"
    ],
    "resposta": 2,
    "porque": "O shift descarta o primeiro argumento e empurra os outros para a esquerda.",
    "fonte": [
     "oficial",
     "GNU, manual do Bash",
     "https://www.gnu.org/software/bash/manual/bash.html"
    ]
   },
   {
    "resumo": "Laço for no Bash",
    "pergunta": "O que o script imprime, uma saída por linha?<pre class=\"cod\">for i in 1 2 3; do\n  echo $((i * 2))\ndone</pre>",
    "opcoes": [
     "1, 2 e 3",
     "1, 4 e 9",
     "i * 2, três vezes",
     "12, 22 e 32",
     "2, 4 e 6"
    ],
    "resposta": 4,
    "porque": "$(( )) faz a conta com inteiros. A variável i vale 1, depois 2, depois 3.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Testar uma pasta",
    "pergunta": "Em Bash, a condição que verifica se /backup existe E é um diretório é:",
    "opcoes": [
     "[ -f /backup ]",
     "[ -z /backup ]",
     "[ -d /backup ]",
     "[ -x /backup ]",
     "[ -gt /backup ]"
    ],
    "resposta": 2,
    "porque": "O -d testa diretório. O -f testa arquivo comum, o -z testa texto vazio e o -x testa permissão de execução.",
    "fonte": [
     "oficial",
     "GNU, manual do Bash",
     "https://www.gnu.org/software/bash/manual/bash.html"
    ]
   },
   {
    "resumo": "Resultado do comando",
    "pergunta": "Em Bash, logo após um comando terminar com sucesso, o valor da variável $? é:",
    "opcoes": [
     "0",
     "1",
     "-1",
     "true",
     "o número do processo"
    ],
    "resposta": 0,
    "porque": "$? guarda o código de saída do último comando. Zero é sucesso e qualquer outro valor indica falha.",
    "fonte": [
     "oficial",
     "GNU, manual do Bash",
     "https://www.gnu.org/software/bash/manual/bash.html"
    ]
   }
  ]
 },
 {
  "id": "t09-ps",
  "nome": "PowerShell: comandos, objetos e estruturas",
  "importancia": 9,
  "prioridade": "alta",
  "frase": "No PowerShell os comandos têm a forma Verbo-Substantivo, e o pipe passa objetos, não texto.",
  "tabela": {
   "titulo": "Do Bash ao PowerShell",
   "colunas": [
    "Tarefa",
    "Bash",
    "PowerShell"
   ],
   "linhas": [
    [
     "Listar",
     "ls",
     "Get-ChildItem"
    ],
    [
     "Copiar",
     "cp",
     "Copy-Item"
    ],
    [
     "Mover",
     "mv",
     "Move-Item"
    ],
    [
     "Apagar",
     "rm",
     "Remove-Item"
    ],
    [
     "Criar",
     "touch, mkdir",
     "New-Item"
    ],
    [
     "Ler arquivo",
     "cat",
     "Get-Content"
    ],
    [
     "Gravar em arquivo",
     "> e >>",
     "Set-Content, Add-Content"
    ],
    [
     "Buscar texto",
     "grep",
     "Select-String"
    ],
    [
     "Processos",
     "ps, kill",
     "Get-Process, Stop-Process"
    ],
    [
     "Serviços",
     "systemctl",
     "Get-Service, Restart-Service"
    ],
    [
     "Ajuda",
     "man",
     "Get-Help"
    ]
   ]
  },
  "exemplo": "<p>Reiniciar o serviço de impressão se estiver parado: <code>if ((Get-Service spooler).Status -ne \"Running\") { Start-Service spooler }</code>. Repare no <b>.Status</b>: como o resultado é um objeto, basta pedir a propriedade, sem recortar texto.</p>",
  "decorar": [
   "Padrão Verbo-Substantivo.",
   "O pipe passa objetos, e $_ é o item atual.",
   "Get-Help ajuda, Get-Command acha, Get-Member mostra propriedades.",
   "Script tem extensão .ps1.",
   "ConvertTo-Html existe e converte a saída em página."
  ],
  "pegadinhas": [
   "Invoke-MyCommand não existe. O verdadeiro é Invoke-Command.",
   "Dizer que o PowerShell veio do Linux. Nasceu no Windows e depois ganhou versão para Linux e macOS.",
   "Usar == para comparar. É -eq.",
   "Dizer que ele só mostra informações. Ele cria usuários, muda permissões e roda scripts."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Montando um cmdlet</figcaption><div class=\"partes\"><div class=\"am\"><code>Get</code><span>o que fazer: Get, Set, New, Remove, Start, Stop</span></div><div class=\"vd\"><code>-Service</code><span>com o quê: Service, Process, Item, User</span></div><div class=\"rx\"><code>-Name spooler</code><span>parâmetro: qual</span></div></div></figure>"
   ],
   [
    0,
    "tab"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Filtrar, ordenar e escolher</figcaption><pre class=\"cod\">Get-Process |\n    Where-Object { $_.CPU -gt 100 } |\n    Sort-Object CPU -Descending |\n    Select-Object -First 5 Name, CPU</pre><p class=\"leg\">Os 5 processos que mais usaram CPU, entre os que passaram de 100 segundos.</p></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Condição, laço e função</figcaption><pre class=\"cod\">$n = 7\nif ($n -gt 5) { \"maior\" } elseif ($n -eq 5) { \"igual\" } else { \"menor\" }\n\nforeach ($s in \"spooler\", \"w32time\") { Get-Service $s }\nfor ($i = 1; $i -le 3; $i++) { $i }\n\nfunction Get-Dobro($x) { return $x * 2 }\nGet-Dobro 21          # 42, sem parênteses nem vírgula na chamada\n\nGet-Content lista.txt | ForEach-Object { \"linha: $_\" }</pre></figure>"
   ]
  ],
  "explicacao": "<p>O <b>PowerShell</b> é o terminal e a linguagem de automação da Microsoft. Seus comandos, os <b>cmdlets</b>, seguem um padrão que ajuda a adivinhar: <b>Verbo-Substantivo</b>, sempre no singular. Se você sabe o verbo e o assunto, quase sabe o comando.</p>\n<p><b>Aliases</b>: ls, dir, cat, cp e rm funcionam no Windows PowerShell como apelidos dos cmdlets.</p>\n\n<p>A grande diferença para o Bash é o <b>pipe</b>. No Bash passa <b>texto</b>, que você precisa recortar. No PowerShell passa <b>objetos</b>, com propriedades prontas. Dentro do bloco, <b>$_</b> é o item da vez.</p>\n\n<p>Variáveis começam com <b>$</b>, também na criação: <code>$nome = \"Ana\"</code>, e aqui o espaço é permitido. As comparações usam letras: <b>-eq -ne -gt -ge -lt -le</b>, <b>-like</b> para curingas e <b>-match</b> para expressão regular. Valem para números <b>e textos</b>, sem diferenciar maiúsculas.</p>\n\n<p>Por segurança, o Windows de estação vem com a <b>política de execução</b> em <b>Restricted</b>, que não roda scripts <code>.ps1</code>. <code>Set-ExecutionPolicy RemoteSigned</code> libera os locais e exige assinatura dos baixados. Três comandos ensinam o resto: <b>Get-Help</b>, <b>Get-Command</b> e <b>Get-Member</b>.</p>\n<p>O <b>Windows PowerShell 5.1</b> vem no Windows. O <b>PowerShell 7</b> (pwsh) é instalado à parte, livre e multiplataforma. <code>Get-CimInstance -ClassName Win32_LogonSession</code> consulta sessões de logon. O <b>CIM/WMI</b> dá acesso a informações do sistema.</p>\n<p>Exportar: <code>Export-Csv</code>, <code>ConvertTo-Json</code>, <code>Out-File</code>. Erros: <code>try { } catch { }</code> e o parâmetro <code>-ErrorAction Stop</code>.</p>\n<p><b>-WhatIf</b> mostra o que seria feito, sem fazer. Ótimo antes de apagar. Remoto: <code>Invoke-Command -ComputerName PC01 { Get-Service }</code> e <code>Enter-PSSession</code>.</p>",
  "nomeCurto": "PowerShell",
  "fontes": [
   [
    "oficial",
    "Microsoft Learn, Remove-Item e -WhatIf",
    "https://learn.microsoft.com/pt-br/powershell/module/microsoft.powershell.management/remove-item"
   ],
   [
    "oficial",
    "Microsoft Learn, Export-Csv",
    "https://learn.microsoft.com/pt-br/powershell/module/microsoft.powershell.utility/export-csv"
   ],
   [
    "oficial",
    "Microsoft Learn, políticas de execução",
    "https://learn.microsoft.com/pt-br/powershell/module/microsoft.powershell.core/about/about_execution_policies"
   ],
   [
    "oficial",
    "Microsoft Learn, operadores de comparação",
    "https://learn.microsoft.com/pt-br/powershell/module/microsoft.powershell.core/about/about_comparison_operators"
   ],
   [
    "oficial",
    "Microsoft Learn, pipeline",
    "https://learn.microsoft.com/pt-br/powershell/scripting/learn/ps101/04-pipelines"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "xOdfGoJfr9Q",
    "titulo": "PowerShell: primeiros passos",
    "canal": "ProfessorRamos",
    "tempo": "29 min",
    "ano": 2016,
    "topicos": [
     "t09-ps"
    ],
    "mostra": "Os comandos e a ajuda do PowerShell."
   },
   {
    "id": "1LlbPVv4U-U",
    "titulo": "PowerShell: variáveis e tipos de dados",
    "canal": "Bóson Treinamentos",
    "tempo": "18 min",
    "ano": 2015,
    "topicos": [
     "t09-ps"
    ],
    "mostra": "Como criar variáveis e os tipos que elas guardam."
   },
   {
    "id": "Vlsvv0hHYD8",
    "titulo": "PowerShell: if, elseif e else",
    "canal": "Instituto de Script's",
    "tempo": "16 min",
    "ano": 2017,
    "topicos": [
     "t09-ps"
    ],
    "mostra": "Decisões e comparações."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2020, Técnico de TI",
    "numero": 33,
    "resumo": "O que não é comando do PowerShell",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFGD 2025, Téc. TI Suporte",
    "numero": 45,
    "resumo": "O que o PowerShell faz",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Simular antes de apagar",
    "pergunta": "Um administrador quer ver o que um comando Remove-Item apagaria, sem apagar nada. O parâmetro do PowerShell para isso é:",
    "opcoes": [
     "-Confirm:$false",
     "-ErrorAction Stop",
     "-Force",
     "-WhatIf",
     "-Recurse"
    ],
    "resposta": 3,
    "porque": "-WhatIf só mostra. -Force e -Confirm:$false fazem o contrário, tiram a proteção.",
    "fonte": [
     "oficial",
     "Microsoft Learn, Remove-Item e -WhatIf",
     "https://learn.microsoft.com/pt-br/powershell/module/microsoft.powershell.management/remove-item"
    ]
   },
   {
    "resumo": "Exportar para planilha",
    "pergunta": "Assinale a alternativa que grava a lista de serviços do Windows em um arquivo que abre em colunas em uma planilha.",
    "opcoes": [
     "Export-Csv | Get-Service servicos.csv",
     "Get-Process | Out-Null servicos.csv",
     "Get-Service | Stop-Service servicos.csv",
     "Get-Service > Export-Csv servicos.csv",
     "Get-Service | Export-Csv servicos.csv -NoTypeInformation"
    ],
    "resposta": 4,
    "porque": "O pipe envia os objetos do Get-Service para o Export-Csv, que cria as colunas.",
    "fonte": [
     "oficial",
     "Microsoft Learn, Export-Csv",
     "https://learn.microsoft.com/pt-br/powershell/module/microsoft.powershell.utility/export-csv"
    ]
   },
   {
    "resumo": "Política de execução",
    "pergunta": "No PowerShell, a política RemoteSigned:",
    "opcoes": [
     "bloqueia todos os scripts, inclusive os locais",
     "libera tudo sem nenhum aviso",
     "só aceita scripts da Microsoft",
     "criptografa os scripts baixados",
     "roda scripts locais e exige assinatura nos baixados da internet"
    ],
    "resposta": 4,
    "porque": "Ela exige assinatura de um editor confiável no que veio da internet. Restricted é a que impede qualquer script.",
    "fonte": [
     "oficial",
     "Microsoft Learn, políticas de execução",
     "https://learn.microsoft.com/pt-br/powershell/module/microsoft.powershell.core/about/about_execution_policies"
    ]
   },
   {
    "resumo": "Filtrar por valor",
    "pergunta": "No PowerShell, o comando que mostra só os processos com valor da propriedade CPU maior que 100 é:",
    "opcoes": [
     "Get-Process | Where-Object { $_.CPU > 100 }",
     "Get-Process | Where-Object { $_.CPU -lt 100 }",
     "Get-Process | Select-Object { CPU >= 100 }",
     "Get-Process | Where-Object { $_.CPU -gt 100 }",
     "Get-Process -gt 100"
    ],
    "resposta": 3,
    "porque": "A comparação usa -gt (maior que). O sinal > redireciona a saída para um arquivo.",
    "fonte": [
     "oficial",
     "Microsoft Learn, operadores de comparação",
     "https://learn.microsoft.com/pt-br/powershell/module/microsoft.powershell.core/about/about_comparison_operators"
    ]
   },
   {
    "resumo": "O que passa no pipe",
    "pergunta": "Uma diferença entre o pipeline do PowerShell e o do Bash é que, no PowerShell, o que passa de um comando para o outro são:",
    "opcoes": [
     "apenas textos",
     "objetos, com propriedades e métodos",
     "apenas números inteiros",
     "arquivos temporários obrigatórios",
     "páginas HTML"
    ],
    "resposta": 1,
    "porque": "Por isso é possível filtrar por uma propriedade sem recortar texto. No Bash, passa um fluxo de texto.",
    "fonte": [
     "oficial",
     "Microsoft Learn, pipeline",
     "https://learn.microsoft.com/pt-br/powershell/scripting/learn/ps101/04-pipelines"
    ]
   }
  ]
 },
 {
  "id": "t09-autom",
  "nome": "Automação de tarefas de administração",
  "importancia": 6,
  "prioridade": "média",
  "frase": "Automatizar é escrever a tarefa uma vez, testar, agendar e registrar, para que ela rode igual todas as vezes.",
  "tabela": {
   "titulo": "Lendo linhas do cron",
   "colunas": [
    "Linha",
    "Quando roda"
   ],
   "linhas": [
    [
     "0 0 * * *",
     "todo dia à meia-noite"
    ],
    [
     "*/15 * * * *",
     "a cada 15 minutos"
    ],
    [
     "0 8 * * 1-5",
     "8h, de segunda a sexta"
    ],
    [
     "0 3 1 * *",
     "3h do dia 1 de cada mês"
    ],
    [
     "@reboot",
     "ao ligar a máquina"
    ]
   ]
  },
  "exemplo": "<p>Um servidor web cai de vez em quando. Script de vigia, a cada 5 minutos no cron: <code>systemctl is-active --quiet nginx || systemctl restart nginx</code>. O <b>||</b> só executa o segundo se o primeiro falhar. Ele resolve o sintoma, mas a causa ainda precisa ser investigada.</p>",
  "decorar": [
   "cron: minuto, hora, dia do mês, mês, dia da semana.",
   "crontab -e edita, crontab -l lista.",
   "Windows: Agendador de Tarefas, schtasks.",
   "Idempotente: rodar de novo não estraga.",
   "Nunca deixe senha escrita no script."
  ],
  "pegadinhas": [
   "Trocar a ordem: o primeiro campo do cron é o minuto, não a hora.",
   "* * * * * é a cada minuto, não uma vez por dia.",
   "No cron o PATH é reduzido. Use o caminho completo dos comandos.",
   "crontab -r apaga tudo sem perguntar. É vizinho do -e no teclado."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Caminho de uma boa automação</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>Mapear</b><span>fazer à mão e anotar</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>Escrever</b><span>com variáveis, sem senha no código</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>Testar</b><span>em ambiente separado</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>Agendar</b><span>cron ou Agendador</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>Registrar</b><span>log e aviso de falha</span></div></div></div></figure>"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>30 2 * * 1 /scripts/backup.sh</figcaption><div class=\"partes\"><div class=\"am\"><code>30</code><span>minuto, 0 a 59</span></div><div class=\"am\"><code>2</code><span>hora, 0 a 23</span></div><div class=\"cz\"><code>*</code><span>dia do mês, 1 a 31</span></div><div class=\"cz\"><code>*</code><span>mês, 1 a 12</span></div><div class=\"vd\"><code>1</code><span>dia da semana, 0 é domingo</span></div><div class=\"rx\"><code>backup.sh</code><span>o que rodar</span></div></div><p class=\"leg\">Toda segunda-feira, às 2h30. O * significa todos.</p></figure>"
   ],
   [
    2,
    "tab"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Criar contas a partir de uma planilha CSV</figcaption><pre class=\"cod\"># Linux: cada linha do arquivo é login,Nome Completo\nwhile IFS=, read -r login nome; do\n    if id \"$login\" &amp;&gt;/dev/null; then\n        echo \"$login já existe\"\n    else\n        useradd -m -c \"$nome\" \"$login\" &amp;&amp; echo \"$login criado\"\n    fi\ndone &lt; alunos.csv\n\n# Windows com Active Directory: CSV com as colunas login e nome\nImport-Csv alunos.csv | ForEach-Object {\n    New-ADUser -Name $_.nome -SamAccountName $_.login\n}</pre><p class=\"leg\">Conferir se já existe permite rodar o script de novo sem estragar nada.</p></figure>"
   ]
  ],
  "explicacao": "<p>Criar 300 contas à mão leva dias, e alguma sairá errada. Um <b>script</b> faz em minutos, sempre igual. Bons candidatos para automatizar são tarefas <b>repetitivas, com regra clara e sujeitas a erro humano</b>: contas, backup, limpeza de logs, relatórios, reinício de serviço.</p>\n<p>Princípios: <b>menor privilégio</b> (conta de serviço própria), <b>teste antes</b>, <b>log</b>, <b>tratamento de erro</b>, <b>versão no Git</b> e <b>documentação</b>. Rotina de limpeza: <code>find /var/log/app -name \"*.log\" -mtime +30 -delete</code> apaga logs com mais de 30 dias.</p>\n\n<p>No <b>Linux</b> o agendador é o <b>cron</b>. <code>crontab -e</code> edita e <code>crontab -l</code> lista. Cada linha tem <b>cinco campos</b> e o comando.</p>\n\n<p>No <b>Windows</b> é o <b>Agendador de Tarefas</b> (<code>taskschd.msc</code>, ou <code>schtasks</code> no terminal). Ele dispara por horário, ao ligar, ao entrar ou quando ocorre um evento.</p>\n\n<p>Essa qualidade, rodar várias vezes e chegar ao mesmo resultado, se chama <b>idempotência</b>. Ferramentas como <b>Ansible</b>, Puppet e Chef são feitas assim: você descreve o <b>estado desejado</b> e elas ajustam centenas de máquinas.</p>\n<p><b>at</b> agenda uma única vez: <code>at 22:00</code>. <b>systemd timers</b> são a alternativa moderna ao cron. <b>anacron</b> roda tarefas perdidas porque a máquina estava desligada.</p>\n<p>Ansible não precisa de agente nas máquinas: usa SSH, e as receitas (<b>playbooks</b>) são em YAML. Contas de quem sai: primeiro <b>desativar</b>, depois arquivar e só então remover.</p>",
  "nomeCurto": "Automação",
  "fontes": [
   [
    "oficial",
    "Debian, manual do find",
    "https://manpages.debian.org/bookworm/findutils/find.1.en.html"
   ],
   [
    "oficial",
    "Debian, manual do crontab",
    "https://manpages.debian.org/bookworm/cron/crontab.5.en.html"
   ],
   [
    "oficial",
    "Debian, manual do at",
    "https://manpages.debian.org/bookworm/at/at.1.en.html"
   ],
   [
    "oficial",
    "Microsoft Learn, schtasks",
    "https://learn.microsoft.com/pt-br/windows-server/administration/windows-commands/schtasks"
   ],
   [
    "oficial",
    "Ansible, introdução",
    "https://docs.ansible.com/ansible/latest/getting_started/introduction.html"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "fuL4Zx7GZFY",
    "titulo": "Crontab: agendar tarefas no Linux",
    "canal": "Vagner Fonseca",
    "tempo": "21 min",
    "ano": 2022,
    "topicos": [
     "t09-autom"
    ],
    "mostra": "Os campos de minuto, hora, dia e mês."
   },
   {
    "id": "GFcWu8aaG-k",
    "titulo": "Agendar tarefas no Windows",
    "canal": "Giordano Debug",
    "tempo": "5 min",
    "ano": 2023,
    "topicos": [
     "t09-autom"
    ],
    "mostra": "O Agendador de Tarefas na prática."
   }
  ],
  "jaCaiu": [],
  "criados": [
   {
    "resumo": "Limpeza de logs antigos",
    "pergunta": "O comando <code>find /var/log/app -name \"*.log\" -mtime +30 -delete</code> tem o efeito de:",
    "opcoes": [
     "apagar os arquivos .log modificados nos últimos 30 dias",
     "apagar os arquivos .log maiores que 30 MB",
     "apagar os arquivos .log modificados há mais de 30 dias",
     "apagar 30 arquivos .log escolhidos ao acaso",
     "listar 30 arquivos .log sem apagar nada"
    ],
    "resposta": 2,
    "porque": "-mtime trata de dias desde a modificação, e +30 é mais de 30. Teste antes sem o -delete.",
    "fonte": [
     "oficial",
     "Debian, manual do find",
     "https://manpages.debian.org/bookworm/findutils/find.1.en.html"
    ]
   },
   {
    "resumo": "Automação sem agente",
    "pergunta": "Uma equipe precisa configurar 60 servidores Linux por SSH, com receitas em YAML e sem instalar agente neles. A ferramenta que atende é o:",
    "opcoes": [
     "cron",
     "Ansible",
     "anacron",
     "Clonezilla",
     "GLPI"
    ],
    "resposta": 1,
    "porque": "O Ansible usa playbooks em YAML. O cron só agenda tarefas em uma máquina.",
    "fonte": [
     "oficial",
     "Ansible, introdução",
     "https://docs.ansible.com/ansible/latest/getting_started/introduction.html"
    ]
   },
   {
    "resumo": "Leitura do crontab",
    "pergunta": "A linha <code>30 2 * * 1 /usr/local/bin/backup.sh</code> no crontab executa o script:",
    "opcoes": [
     "todo dia às 2h30",
     "às 2h30 de toda segunda-feira",
     "no dia 30 de fevereiro",
     "a cada 30 minutos, às segundas",
     "no dia 1º de cada mês às 2h30"
    ],
    "resposta": 1,
    "porque": "A ordem é minuto, hora, dia do mês, mês e dia da semana. Aqui: minuto 30, hora 2, qualquer dia e mês, segunda (1).",
    "fonte": [
     "oficial",
     "Debian, manual do crontab",
     "https://manpages.debian.org/bookworm/cron/crontab.5.en.html"
    ]
   },
   {
    "resumo": "Tarefa que roda uma vez",
    "pergunta": "No Linux, para executar um comando UMA única vez, hoje às 23h, a ferramenta adequada é o:",
    "opcoes": [
     "cron",
     "watch",
     "at",
     "nice",
     "tail"
    ],
    "resposta": 2,
    "porque": "O at agenda uma execução só. O cron é para o que se repete.",
    "fonte": [
     "oficial",
     "Debian, manual do at",
     "https://manpages.debian.org/bookworm/at/at.1.en.html"
    ]
   },
   {
    "resumo": "Agendar no Windows",
    "pergunta": "O comando do Windows que cria e consulta tarefas agendadas pela linha de comando é o:",
    "opcoes": [
     "schtasks",
     "tasklist",
     "crontab",
     "sfc",
     "netstat"
    ],
    "resposta": 0,
    "porque": "O schtasks usa a mesma base do Agendador de Tarefas. O tasklist só lista os processos em execução.",
    "fonte": [
     "oficial",
     "Microsoft Learn, schtasks",
     "https://learn.microsoft.com/pt-br/windows-server/administration/windows-commands/schtasks"
    ]
   }
  ]
 }
];
