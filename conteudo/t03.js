// 03. SO: Processos, Memória e Sistemas de Arquivos
window.TOPICOS.t03 = [
 {
  "id": "t03-conceitos",
  "nome": "Conceitos: o que faz um sistema operacional",
  "importancia": 9,
  "prioridade": "alta",
  "frase": "O sistema operacional administra o hardware e oferece aos programas uma forma simples de usá-lo.",
  "tabela": {
   "titulo": "Tipos de kernel",
   "colunas": [
    "Tipo",
    "Ideia",
    "Exemplo"
   ],
   "linhas": [
    [
     "Monolítico",
     "tudo roda junto no modo kernel: rápido, mas uma falha derruba tudo",
     "Linux (com módulos)"
    ],
    [
     "Microkernel",
     "só o essencial no kernel, o resto como processos comuns: mais seguro e mais lento",
     "Minix, QNX"
    ],
    [
     "Híbrido",
     "mistura dos dois",
     "Windows NT, macOS"
    ]
   ]
  },
  "exemplo": "<p>Um programa mal escrito tenta escrever na memória de outro. Como roda em <b>modo usuário</b>, o processador barra e avisa o kernel, que encerra só ele. No MS-DOS, sem essa proteção, o computador inteiro travava.</p>",
  "decorar": [
   "Papéis: gerente de recursos e máquina estendida.",
   "Funções: processos, memória, arquivos, dispositivos e segurança.",
   "Kernel é o núcleo, shell é a interface.",
   "Programa pede ao kernel por chamada de sistema.",
   "Linux é monolítico modular, Windows é híbrido."
  ],
  "pegadinhas": [
   "Dizer que o shell é uma interface gráfica como GNOME e KDE. Na questão da FAPEC, shell foi tratado como interpretador de comandos.",
   "Dizer que Linux é o sistema completo. Linux é o kernel, e a distribuição junta os programas (GNU/Linux).",
   "Dizer que navegador ou antivírus faz parte das funções básicas do SO.",
   "Controlar saltos de rede não é função do sistema operacional."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>As camadas</figcaption><div class=\"pilha\"><div class=\"\"><b>Usuário</b><span><em>você</em></span></div><div class=\"vd\"><b>Programas</b><span><em>navegador</em><em>editor</em></span></div><div class=\"am\"><b>Shell e bibliotecas</b><span><em>terminal</em><em>janelas</em></span></div><div class=\"rx\"><b>Kernel</b><span><em>processos</em><em>memória</em><em>arquivos</em><em>dispositivos</em></span></div><div class=\"cz\"><b>Hardware</b><span><em>CPU</em><em>RAM</em><em>disco</em></span></div></div></figure>"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Uma chamada de sistema</figcaption><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><b>Programa</b><span>modo usuário</span></div><div class=\"setas\"><div class=\"lin d \"><span>abra o arquivo X</span></div><div class=\"meio am\">confere se pode</div><div class=\"lin e vd\"><span>aqui está</span></div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"6\" y=\"6\" width=\"12\" height=\"12\" rx=\"1.5\"/><rect x=\"9.500\" y=\"9.500\" width=\"5\" height=\"5\"/><path d=\"M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3\"/></svg><b>Kernel</b><span>modo privilegiado</span></div></div></figure>"
   ],
   [
    4,
    "tab"
   ]
  ],
  "explicacao": "<p>Pense em um prédio com um síndico. Os moradores (programas) não mexem na caixa d'água nem na rede elétrica. Pedem ao síndico, que divide os recursos e evita brigas. O <b>sistema operacional (SO)</b> é esse síndico. Ele tem dois papéis: <b>gerente de recursos</b> (processador, memória, disco, dispositivos) e <b>máquina estendida</b>, que esconde a complexidade do hardware.</p>\n\n<p>O <b>kernel</b> (núcleo) é a parte principal, sempre na memória. O <b>shell</b> é a camada que recebe seus comandos: pode ser de texto (<b>CLI</b>), como Bash e PowerShell, ou gráfica (<b>GUI</b>), como as janelas do Windows, GNOME e KDE.</p>\n\n<p>Para proteger o sistema, o processador tem dois modos. No <b>modo usuário</b>, onde rodam os programas, o acesso é limitado. No <b>modo kernel</b>, tudo é permitido. Quando um programa precisa abrir um arquivo, ele pede por uma <b>chamada de sistema</b> (syscall). O kernel faz o serviço e devolve o resultado.</p>\n<p><b>Interrupção</b> é um aviso do hardware que faz a CPU parar e atender. <b>Exceção</b> (trap) vem do próprio programa, como divisão por zero.</p>\n\n<p>Os sistemas também se classificam. Por quantas tarefas: <b>monotarefa</b> (MS-DOS) ou <b>multitarefa</b>. Por quantas pessoas: monousuário ou <b>multiusuário</b> (Linux). Por finalidade: de <b>tempo compartilhado</b>, de <b>lote</b> (batch), de <b>tempo real</b> (prazo obrigatório, como em um freio de carro), embarcados e distribuídos.</p>\n<p><b>Software básico</b> (SO, drivers) e <b>software aplicativo</b> (editor, navegador) são categorias diferentes. <b>Utilitário</b> ajuda na manutenção. <b>POSIX</b> é o padrão que torna os sistemas tipo Unix parecidos entre si.</p>\n<p>Distribuições: <b>Debian, Ubuntu e Mint</b> usam .deb. <b>Red Hat, Fedora, Rocky e CentOS</b> usam .rpm. Linux tem licença <b>GPL</b>, livre. O Windows é <b>proprietário</b>.</p>",
  "nomeCurto": "Conceitos",
  "fontes": [
   [
    "educação",
    "Universidade de Wisconsin, livro OSTEP, modo usuário, modo kernel e traps",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-mechanisms.pdf"
   ],
   [
    "educação",
    "Wikipédia em inglês, pacotes .rpm",
    "https://en.wikipedia.org/wiki/RPM_Package_Manager"
   ],
   [
    "educação",
    "Wikipédia em inglês, pacotes .deb",
    "https://en.wikipedia.org/wiki/Deb_(file_format)"
   ],
   [
    "educação",
    "Universidade de Wisconsin, livro OSTEP, papel do sistema operacional",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/intro.pdf"
   ],
   [
    "educação",
    "Manual do Administrador Debian, papel do kernel",
    "https://debian-handbook.info/browse/pt-BR/stable/sect.computer-layers.html"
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
    "id": "C6qMnRDKOBc",
    "titulo": "Introdução aos sistemas operacionais",
    "canal": "Prof. Marcel Rios",
    "tempo": "8 min",
    "ano": 2023,
    "topicos": [
     "t03-conceitos"
    ],
    "mostra": "O que é e para que serve um sistema operacional.",
    "falta": "o kernel e os processos"
   },
   {
    "id": "GuBpmasRVus",
    "titulo": "O que é um kernel",
    "canal": "Bóson Treinamentos",
    "tempo": "17 min",
    "ano": 2025,
    "topicos": [
     "t03-conceitos"
    ],
    "mostra": "O núcleo do sistema e a diferença entre monolítico e microkernel."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFGD 2025, Téc. TI Infraestrutura",
    "numero": 45,
    "resumo": "O que não é função do SO",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFGD 2025, Téc. TI Suporte",
    "numero": 29,
    "resumo": "Afirmação errada sobre o Linux",
    "fapec": true,
    "vizinha": "tema 04"
   }
  ],
  "criados": [
   {
    "resumo": "Exceção e interrupção",
    "pergunta": "Durante a execução, um programa tenta dividir um número por zero e o sistema operacional assume o controle. Esse evento, causado pelo próprio programa, é chamado de:",
    "opcoes": [
     "chamada de rede",
     "interrupção de hardware",
     "exceção (trap)",
     "escalonamento",
     "paginação por demanda"
    ],
    "resposta": 2,
    "porque": "A interrupção vem do hardware, como o teclado. A exceção nasce da instrução em execução.",
    "fonte": [
     "educação",
     "Universidade de Wisconsin, livro OSTEP, modo usuário, modo kernel e traps",
     "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-mechanisms.pdf"
    ]
   },
   {
    "resumo": "Distribuições e pacotes",
    "pergunta": "Assinale a alternativa que relaciona corretamente a distribuição Linux ao formato de pacote que ela usa.",
    "opcoes": [
     "Ubuntu usa .rpm e Red Hat usa .deb",
     "Debian usa .rpm e Mint usa .msi",
     "Fedora usa .deb e Rocky usa .exe",
     "Red Hat usa .deb e Ubuntu usa .deb",
     "Debian usa .deb e Fedora usa .rpm"
    ],
    "resposta": 4,
    "porque": "Família Debian: .deb. Família Red Hat: .rpm.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, pacotes .rpm",
     "https://en.wikipedia.org/wiki/RPM_Package_Manager"
    ]
   },
   {
    "resumo": "Chamada de sistema",
    "pergunta": "Um programa em modo usuário precisa ler um arquivo do disco. Para que o kernel faça essa operação por ele, o programa usa:",
    "opcoes": [
     "um desvio direto para o hardware",
     "uma chamada de sistema",
     "um shell script",
     "a memória cache",
     "um arquivo de lote"
    ],
    "resposta": 1,
    "porque": "O modo usuário não acessa o hardware. A chamada de sistema passa o controle ao kernel, que executa e devolve o resultado.",
    "fonte": [
     "educação",
     "Universidade de Wisconsin, livro OSTEP, modo usuário, modo kernel e traps",
     "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-mechanisms.pdf"
    ]
   },
   {
    "resumo": "Função do kernel",
    "pergunta": "Em um sistema operacional, é função do kernel:",
    "opcoes": [
     "editar textos e planilhas",
     "navegar na internet",
     "desenhar os ícones de cada aplicativo",
     "controlar o hardware e dar aos programas uma forma comum de usá-lo",
     "fornecer energia ao processador"
    ],
    "resposta": 3,
    "porque": "O kernel é o núcleo: cuida do hardware, dos processos e dos arquivos, e atende os programas.",
    "fonte": [
     "educação",
     "Manual do Administrador Debian, papel do kernel",
     "https://debian-handbook.info/browse/pt-BR/stable/sect.computer-layers.html"
    ]
   },
   {
    "resumo": "Modo usuário",
    "pergunta": "Um programa comum, em modo usuário, tenta executar uma instrução privilegiada, que mexe direto no hardware. O que ocorre é que:",
    "opcoes": [
     "a instrução é executada normalmente",
     "o processador gera uma exceção e o sistema operacional assume",
     "o programa passa a fazer parte do kernel",
     "o hardware é desligado",
     "a instrução é enviada à memória cache"
    ],
    "resposta": 1,
    "porque": "Só o modo kernel executa instruções privilegiadas. É essa separação que protege o sistema de programas com defeito.",
    "fonte": [
     "educação",
     "Universidade de Wisconsin, livro OSTEP, modo usuário, modo kernel e traps",
     "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-mechanisms.pdf"
    ]
   }
  ]
 },
 {
  "id": "t03-processos",
  "nome": "Processos e threads",
  "importancia": 8,
  "prioridade": "alta",
  "frase": "Processo é um programa em execução, com memória própria. Thread é uma linha de execução dentro dele.",
  "tabela": {
   "titulo": "Comandos de processos",
   "colunas": [
    "Para",
    "Linux",
    "Windows"
   ],
   "linhas": [
    [
     "Listar",
     "ps aux",
     "tasklist, Get-Process"
    ],
    [
     "Ver ao vivo",
     "top, htop",
     "Gerenciador de Tarefas"
    ],
    [
     "Encerrar com educação",
     "kill PID (sinal 15, TERM)",
     "taskkill /PID 123"
    ],
    [
     "Encerrar à força",
     "kill -9 PID (KILL)",
     "taskkill /F /PID 123"
    ],
    [
     "Encerrar pelo nome",
     "pkill, killall",
     "taskkill /IM nome.exe"
    ],
    [
     "Mudar prioridade",
     "nice, renice",
     "Gerenciador, aba Detalhes"
    ],
    [
     "Segundo plano",
     "comando &, bg, fg, jobs",
     "Start-Job"
    ]
   ]
  },
  "exemplo": "<p>O navegador abre cada aba em um <b>processo</b> separado. Se uma página trava, só aquela aba cai, porque a memória é isolada. Dentro da aba, várias <b>threads</b> cuidam de desenhar, tocar o vídeo e baixar imagens ao mesmo tempo.</p>",
  "decorar": [
   "Processo tem memória própria, threads dividem a do processo.",
   "Cada thread tem sua pilha e seus registradores.",
   "Bloqueado volta para pronto, nunca direto para executando.",
   "kill envia sinal 15, kill -9 força.",
   "Zumbi terminou e o pai não leu, órfão perdeu o pai."
  ],
  "pegadinhas": [
   "Dizer que um processo pronto está esperando o disco. Esse é o bloqueado.",
   "Dizer que threads do mesmo processo têm memória totalmente separada.",
   "Dizer que kill -9 dá chance de salvar. O processo não pode tratar esse sinal.",
   "Daemon não é vírus nem erro, é serviço em segundo plano."
  ],
  "figuras": [
   [
    1,
    "<figure class=\"fig\"><figcaption>Processo e threads</figcaption><div class=\"cards\"><div class=\"cd am\"><b>Cada processo tem o seu</b>espaço de memória<br>arquivos abertos<br>PID</div><div class=\"cd vd\"><b>As threads dividem</b>código<br>dados e heap<br>arquivos abertos</div><div class=\"cd \"><b>Cada thread tem a sua</b>pilha<br>registradores<br>contador de programa</div></div></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Os três estados</figcaption><svg viewBox=\"0 0 460 190\" role=\"img\" aria-label=\"Estados de um processo\" style=\"width:100%;max-width:520px;display:block;margin:auto\">\n<defs><marker id=\"setaSO\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path d=\"M0 0L8 4L0 8z\" fill=\"#a99bd3\"/></marker></defs>\n<rect x=\"60\" y=\"25\" width=\"120\" height=\"40\" rx=\"20\" fill=\"#3b3357\"/><text x=\"120\" y=\"50\" fill=\"#fff\" font-size=\"15\" text-anchor=\"middle\">Pronto</text><rect x=\"280\" y=\"25\" width=\"120\" height=\"40\" rx=\"20\" fill=\"#2f4b3a\"/><text x=\"340\" y=\"50\" fill=\"#fff\" font-size=\"15\" text-anchor=\"middle\">Executando</text><rect x=\"170\" y=\"135\" width=\"120\" height=\"40\" rx=\"20\" fill=\"#54303a\"/><text x=\"230\" y=\"160\" fill=\"#fff\" font-size=\"15\" text-anchor=\"middle\">Bloqueado</text>\n<g stroke=\"#a99bd3\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#setaSO)\"><path d=\"M182 36H276\"/><path d=\"M278 56H184\"/><path d=\"M330 67L272 133\"/><path d=\"M190 133L132 67\"/></g>\n<g fill=\"#cfc8e2\" font-size=\"12.5\"><text x=\"230\" y=\"27\" text-anchor=\"middle\">ganha a CPU</text><text x=\"230\" y=\"76\" text-anchor=\"middle\">fim do tempo</text><text x=\"312\" y=\"112\">espera disco</text><text x=\"148\" y=\"112\" text-anchor=\"end\">dado chegou</text></g></svg><p class=\"leg\">Além destes, existem os estados novo e terminado.</p></figure>"
   ],
   [
    5,
    "tab"
   ]
  ],
  "explicacao": "<p>O <b>programa</b> é a receita guardada no livro. O <b>processo</b> é a receita sendo feita, com panela e ingredientes. A mesma receita pode ser feita duas vezes ao mesmo tempo, e são dois processos. Cada um tem um número, o <b>PID</b>, e uma ficha no kernel, o <b>PCB</b> (bloco de controle), com estado, registradores e arquivos abertos.</p>\n\n<p>Dentro do processo podem existir várias <b>threads</b>, como cozinheiros na mesma cozinha. Elas <b>dividem</b> a memória e os arquivos do processo, mas cada uma tem sua própria <b>pilha</b> e seus registradores. Criar uma thread é mais barato que criar um processo. O risco: uma pode estragar o dado da outra.</p>\n<p>Partes da memória de um processo: <b>texto</b> (código), <b>dados</b>, <b>heap</b> (alocação dinâmica) e <b>pilha</b> (chamadas de função).</p>\n\n<p>Um processo passa por <b>estados</b>. <b>Pronto</b>: quer a CPU e espera a vez. <b>Executando</b>: está com ela. <b>Bloqueado</b>: espera algo de fora, como o disco. Repare que um processo bloqueado nunca vai direto para executando: ele volta para a fila de prontos.</p>\n\n<p>Trocar um processo por outro na CPU é a <b>troca de contexto</b>: salva os registradores de um e carrega os do outro. É rápida, mas é tempo perdido, sem trabalho útil.</p>\n\n<p>No Linux, um processo cria outro com <code>fork</code>, formando uma árvore que começa no processo de PID 1 (o <b>systemd</b>, na maioria das distribuições). Processo <b>zumbi</b> já terminou, mas o pai não leu o resultado. <b>Órfão</b> perdeu o pai e é adotado pelo PID 1. <b>Daemon</b> é o que roda em segundo plano, como um servidor web. No Windows o equivalente se chama <b>serviço</b>.</p>\n<p><b>Paralelismo</b> é executar ao mesmo tempo em vários núcleos. <b>Concorrência</b> é alternar rápido, mesmo com um núcleo só. Processos conversam por <b>IPC</b>: pipes, sinais, memória compartilhada, filas de mensagens e sockets.</p>\n<p>A <b>prioridade nice</b> vai de -20 (mais prioridade) a 19 (menos). Só o root diminui o número. Em Linux, <code>systemctl</code> controla os daemons e <code>/proc</code> mostra informações dos processos.</p>",
  "nomeCurto": "Processos",
  "fontes": [
   [
    "oficial",
    "Debian, manual do nice",
    "https://manpages.debian.org/bookworm/coreutils/nice.1.en.html"
   ],
   [
    "educação",
    "Universidade de Wisconsin, livro OSTEP, processos, memória e estados",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-intro.pdf"
   ],
   [
    "educação",
    "Universidade de Wisconsin, livro OSTEP, criação de processos",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-api.pdf"
   ],
   [
    "educação",
    "Universidade de Wisconsin, livro OSTEP, threads",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf"
   ],
   [
    "concurso",
    "Gran Concursos, gerenciamento de processos",
    "https://blog.grancursosonline.com.br/sistemas-operacionais-gerenciamento-de-processos/"
   ],
   [
    "oficial",
    "Debian, manual do sinais",
    "https://manpages.debian.org/bookworm/manpages/signal.7.en.html"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "systemd",
    "programa que inicia e controla os serviços do Linux",
    "t04-prog"
   ],
   [
    "Pilha",
    "estrutura em que o último a entrar é o primeiro a sair",
    "t08-listas"
   ]
  ],
  "videos": [
   {
    "id": "JbDHLaf1c5Y",
    "titulo": "Processos e threads",
    "canal": "Bóson Treinamentos",
    "tempo": "24 min",
    "ano": 2025,
    "topicos": [
     "t03-processos"
    ],
    "mostra": "O que é um processo, o que é uma thread e como se relacionam."
   }
  ],
  "jaCaiu": [
   {
    "origem": "Verbena, IFS 2024, Téc. TI Infraestrutura",
    "numero": 31,
    "resumo": "Para que servem as threads",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Prioridade nice",
    "pergunta": "No Linux, qual dos valores de nice a seguir dá ao processo a MAIOR prioridade de uso da CPU?",
    "opcoes": [
     "19",
     "20",
     "0",
     "-20",
     "10"
    ],
    "resposta": 3,
    "porque": "A escala vai de -20 (mais prioridade) a 19 (menos). Quanto mais \"gentil\", menos CPU o processo pede.",
    "fonte": [
     "oficial",
     "Debian, manual do nice",
     "https://manpages.debian.org/bookworm/coreutils/nice.1.en.html"
    ]
   },
   {
    "resumo": "Concorrência e memória do processo",
    "pergunta": "Sobre processos, analise as afirmativas:<br>I. Pode haver concorrência mesmo em um computador com um único núcleo.<br>II. O heap é a área de memória usada na alocação dinâmica.<br>III. Processos diferentes compartilham por padrão toda a memória, sem precisar de IPC.<br>Está correto o que se afirma em:",
    "opcoes": [
     "I, apenas",
     "I e II, apenas",
     "I e III, apenas",
     "II e III, apenas",
     "I, II e III"
    ],
    "resposta": 1,
    "porque": "Quem divide memória são as threads do mesmo processo. Processos precisam de pipes, sockets e outros meios de IPC.",
    "fonte": [
     "educação",
     "Universidade de Wisconsin, livro OSTEP, processos, memória e estados",
     "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-intro.pdf"
    ]
   },
   {
    "resumo": "Estado do processo",
    "pergunta": "Um processo em execução pede a leitura de um arquivo e precisa esperar o disco responder. Enquanto espera, ele passa para o estado:",
    "opcoes": [
     "pronto",
     "novo",
     "bloqueado",
     "terminado",
     "em execução"
    ],
    "resposta": 2,
    "porque": "Bloqueado (ou em espera) é quem depende de um evento. Quando o disco termina, ele volta para pronto e espera a CPU.",
    "fonte": [
     "educação",
     "Universidade de Wisconsin, livro OSTEP, processos, memória e estados",
     "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-intro.pdf"
    ]
   },
   {
    "resumo": "Encerrar processo travado",
    "pergunta": "No Linux, um processo não responde ao pedido normal de encerramento. O sinal que ele não consegue ignorar nem tratar é o:",
    "opcoes": [
     "SIGTERM (15)",
     "SIGHUP (1)",
     "SIGINT (2)",
     "SIGCONT",
     "SIGKILL (9)"
    ],
    "resposta": 4,
    "porque": "O kill comum envia SIGTERM, que o programa pode tratar. O kill -9 envia SIGKILL e o kernel encerra o processo direto.",
    "fonte": [
     "oficial",
     "Debian, manual do sinais",
     "https://manpages.debian.org/bookworm/manpages/signal.7.en.html"
    ]
   },
   {
    "resumo": "O que as threads dividem",
    "pergunta": "As threads de um mesmo processo:",
    "opcoes": [
     "têm memória totalmente separada umas das outras",
     "compartilham a mesma pilha e os mesmos registradores",
     "só podem ser executadas em computadores diferentes",
     "precisam ter o mesmo contador de programa",
     "compartilham o código e o heap, mas cada uma tem sua pilha"
    ],
    "resposta": 4,
    "porque": "Dividir a memória torna a comunicação entre elas rápida. Pilha, registradores e contador de programa são de cada thread.",
    "fonte": [
     "educação",
     "Universidade de Wisconsin, livro OSTEP, threads",
     "https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf"
    ]
   }
  ]
 },
 {
  "id": "t03-escalon",
  "nome": "Escalonamento, concorrência e deadlock",
  "importancia": 6,
  "prioridade": "média",
  "frase": "O escalonador decide quem usa a CPU agora. Quando dois processos esperam um pelo outro para sempre, há deadlock.",
  "tabela": {
   "titulo": "Algoritmos de escalonamento",
   "colunas": [
    "Algoritmo",
    "Como escolhe",
    "Ponto fraco"
   ],
   "linhas": [
    [
     "FIFO (FCFS)",
     "ordem de chegada",
     "um longo atrasa todos"
    ],
    [
     "SJF",
     "o mais curto primeiro",
     "o longo pode nunca ser atendido"
    ],
    [
     "Round Robin",
     "fatias iguais de tempo (quantum), em círculo",
     "quantum pequeno gasta com trocas"
    ],
    [
     "Prioridade",
     "o mais importante primeiro",
     "starvation dos menos importantes"
    ],
    [
     "Múltiplas filas",
     "filas por tipo, com regras próprias",
     "mais complexo"
    ]
   ]
  },
  "exemplo": "<p>Um processo de baixa prioridade nunca é atendido, porque sempre chega outro mais importante. Isso é <b>starvation</b> (inanição). A solução é o <b>aging</b>: quanto mais ele espera, mais a prioridade sobe.</p>",
  "decorar": [
   "Preemptivo pode tomar a CPU.",
   "Round Robin usa quantum.",
   "SJF dá a menor espera média.",
   "Deadlock: exclusão mútua, posse e espera, não preempção, espera circular.",
   "Starvation se resolve com aging."
  ],
  "pegadinhas": [
   "Confundir deadlock (todos parados para sempre) com starvation (um só esquecido).",
   "Dizer que três das quatro condições já causam deadlock.",
   "Quantum muito grande faz o Round Robin virar FIFO.",
   "Mutex é para um por vez, semáforo pode permitir vários."
  ],
  "figuras": [
   [
    0,
    "tab"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>FIFO e SJF com os mesmos processos</figcaption><div class=\"faixa\"><div class=\"am\" style=\"flex-grow:6\"><b>A</b><span>6 ms</span></div><div class=\"vd\" style=\"flex-grow:3\"><b>B</b><span>3 ms</span></div><div class=\"rx\" style=\"flex-grow:1\"><b>C</b><span>1</span></div></div><br><div class=\"faixa\"><div class=\"rx\" style=\"flex-grow:1\"><b>C</b><span>1</span></div><div class=\"vd\" style=\"flex-grow:3\"><b>B</b><span>3 ms</span></div><div class=\"am\" style=\"flex-grow:6\"><b>A</b><span>6 ms</span></div></div><p class=\"leg\">Em cima, FIFO. Embaixo, SJF: atender os curtos primeiro reduz a espera média.</p></figure>"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>Deadlock em quatro passos</figcaption><table class=\"regra\"><tr><th>Processo 1</th><th>Processo 2</th></tr><tr><td>pega a impressora</td><td>pega o scanner</td></tr><tr><td class=\"x\">pede o scanner e espera</td><td class=\"x\">pede a impressora e espera</td></tr><tr><td>não solta a impressora</td><td>não solta o scanner</td></tr></table><p class=\"leg\">Espera circular: 1 espera 2, que espera 1.</p></figure>"
   ]
  ],
  "explicacao": "<p>Há mais processos prontos que núcleos. O <b>escalonador</b> escolhe quem vai. No modo <b>preemptivo</b>, o sistema pode tirar a CPU de alguém. No <b>não preemptivo</b>, o processo só sai quando termina ou bloqueia. Windows e Linux são preemptivos, por isso um programa travado não congela tudo.</p>\n<p>O Linux usou por muitos anos o <b>CFS</b>, que busca dividir a CPU de forma justa.</p>\n\n<p>Veja a diferença na prática. Chegam juntos A (6 ms), B (3 ms) e C (1 ms). No <b>FIFO</b>, na ordem A, B, C, as esperas são 0, 6 e 9: média 5 ms. No <b>SJF</b>, a ordem vira C, B, A, com esperas 0, 1 e 4: média cerca de 1,7 ms.</p>\n\n<p>Quando dois processos mexem no mesmo dado, a ordem pode mudar o resultado. É a <b>condição de corrida</b>. O trecho que mexe no dado se chama <b>região crítica</b>, e a regra é a <b>exclusão mútua</b>: um de cada vez. Quem garante isso é o <b>mutex</b> (uma chave única) ou o <b>semáforo</b> (um contador de vagas).</p>\n\n<p>O <b>deadlock</b> (impasse) aparece quando cada um segura algo que o outro quer. Imagine dois carros em uma rua estreita, frente a frente, e nenhum dá ré. Para existir, são precisas <b>quatro condições</b> juntas: exclusão mútua, posse e espera, não preempção e espera circular. Quebrar uma basta para evitar.</p>\n<p>Formas de lidar com deadlock: <b>ignorar</b> (algoritmo do avestruz), <b>detectar e recuperar</b>, <b>evitar</b> (algoritmo do banqueiro) e <b>prevenir</b>, quebrando uma condição. <b>SRTF</b> é o SJF preemptivo: se chega um mais curto, troca.</p>\n<p>Medidas: <b>turnaround</b> (da chegada ao fim), <b>espera</b> (na fila), <b>resposta</b> (até a primeira reação) e <b>vazão</b> (processos por tempo). Processos <b>CPU-bound</b> fazem conta. Os <b>I/O-bound</b> passam a vida esperando disco e rede.</p>",
  "nomeCurto": "Escalonamento",
  "fontes": [
   [
    "educação",
    "Universidade de Wisconsin, livro OSTEP, algoritmos de escalonamento",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched.pdf"
   ],
   [
    "educação",
    "Universidade de Wisconsin, livro OSTEP, deadlock",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/threads-bugs.pdf"
   ],
   [
    "educação",
    "Universidade de Wisconsin, livro OSTEP, filas multinível e starvation",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched-mlfq.pdf"
   ],
   [
    "educação",
    "Universidade de Wisconsin, livro OSTEP, semáforos",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/threads-sema.pdf"
   ],
   [
    "concurso",
    "Gran Concursos, gerenciamento de processos",
    "https://blog.grancursosonline.com.br/sistemas-operacionais-gerenciamento-de-processos/"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "3hdU4bEw--c",
    "titulo": "Algoritmos de escalonamento",
    "canal": "Prof. Paulo Vitor",
    "tempo": "12 min",
    "ano": 2020,
    "topicos": [
     "t03-escalon"
    ],
    "mostra": "Como o sistema escolhe quem usa o processador, com prioridade e preempção."
   },
   {
    "id": "SuqbMSnNSEk",
    "titulo": "O que são deadlocks",
    "canal": "Guilherme Bezerra",
    "tempo": "8 min",
    "ano": 2021,
    "topicos": [
     "t03-escalon"
    ],
    "mostra": "Quando processos travam esperando recursos uns dos outros."
   }
  ],
  "jaCaiu": [],
  "criados": [
   {
    "resumo": "SJF preemptivo",
    "pergunta": "Em um escalonador, sempre que chega um processo com tempo restante menor que o do processo em execução, a CPU é passada para o recém-chegado. Esse algoritmo é o:",
    "opcoes": [
     "LRU",
     "SJF não preemptivo",
     "FCFS",
     "Round Robin",
     "SRTF"
    ],
    "resposta": 4,
    "porque": "SRTF é o SJF com preempção. LRU é de substituição de páginas.",
    "fonte": [
     "educação",
     "Universidade de Wisconsin, livro OSTEP, algoritmos de escalonamento",
     "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched.pdf"
    ]
   },
   {
    "resumo": "Tratamento de deadlock",
    "pergunta": "O algoritmo do banqueiro verifica, antes de cada concessão de recurso, se o sistema continua em estado seguro. Ele é uma técnica para:",
    "opcoes": [
     "ignorar deadlock",
     "aumentar a quantidade de recursos físicos",
     "evitar deadlock",
     "detectar deadlock depois que ocorre",
     "recuperar o sistema encerrando processos"
    ],
    "resposta": 2,
    "porque": "Evitar é analisar antes de conceder. Ignorar é o algoritmo do avestruz.",
    "fonte": [
     "educação",
     "Universidade de Wisconsin, livro OSTEP, deadlock",
     "https://pages.cs.wisc.edu/~remzi/OSTEP/threads-bugs.pdf"
    ]
   },
   {
    "resumo": "Tempo médio de espera no FCFS",
    "pergunta": "Três processos chegam juntos e são atendidos por ordem de chegada (FCFS): P1 com 6 ms, P2 com 3 ms e P3 com 1 ms. O tempo médio de espera é de:",
    "opcoes": [
     "5 ms",
     "3,3 ms",
     "10 ms",
     "1,7 ms",
     "7,5 ms"
    ],
    "resposta": 0,
    "porque": "P1 espera 0, P2 espera 6 e P3 espera 9. A média é 15 / 3 = 5 ms. Pelo SJF seria (0 + 1 + 4) / 3 = 1,7 ms.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Condições do deadlock",
    "pergunta": "NÃO é uma das quatro condições necessárias para ocorrer deadlock:",
    "opcoes": [
     "exclusão mútua",
     "posse e espera",
     "preempção dos recursos",
     "espera circular",
     "não preempção"
    ],
    "resposta": 2,
    "porque": "A condição é a NÃO preempção: o recurso não pode ser tomado à força. Se houvesse preempção, o impasse seria desfeito.",
    "fonte": [
     "educação",
     "Universidade de Wisconsin, livro OSTEP, deadlock",
     "https://pages.cs.wisc.edu/~remzi/OSTEP/threads-bugs.pdf"
    ]
   },
   {
    "resumo": "Processo que nunca roda",
    "pergunta": "Em um escalonador por prioridades, um processo de baixa prioridade nunca recebe a CPU, porque sempre chegam outros mais importantes. O problema e uma solução comum são, respectivamente:",
    "opcoes": [
     "deadlock e algoritmo do banqueiro",
     "starvation e aumento gradual da prioridade de quem espera",
     "thrashing e mais threads",
     "overflow e semáforo",
     "fragmentação e paginação"
    ],
    "resposta": 1,
    "porque": "Starvation (inanição) é esperar sem fim. Elevar a prioridade com o tempo, ou de todos de vez em quando, garante que ele rode.",
    "fonte": [
     "educação",
     "Universidade de Wisconsin, livro OSTEP, filas multinível e starvation",
     "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched-mlfq.pdf"
    ]
   }
  ]
 },
 {
  "id": "t03-memoria",
  "nome": "Gerenciamento de memória e memória virtual",
  "importancia": 10,
  "prioridade": "alta",
  "frase": "Cada programa enxerga uma memória só dele. A MMU traduz esse endereço virtual para o lugar real na RAM, ou busca no disco.",
  "tabela": {
   "titulo": "Algoritmos de substituição de página",
   "colunas": [
    "Algoritmo",
    "Quem sai"
   ],
   "linhas": [
    [
     "Ótimo",
     "a que vai demorar mais para ser usada (só teórico)"
    ],
    [
     "FIFO",
     "a mais antiga na memória"
    ],
    [
     "Segunda chance e relógio",
     "a mais antiga, mas poupa a usada há pouco"
    ],
    [
     "LRU",
     "a que está há mais tempo sem uso"
    ],
    [
     "NFU / LFU",
     "a menos usada"
    ]
   ]
  },
  "exemplo": "<p>Um PC com 4 GB de RAM e 30 abas abertas fica lento e a luz do disco não apaga. A memória está em 98%. Cada clique causa <b>page faults</b>. É <b>thrashing</b>. Trocar o processador não ajudaria. Mais RAM, sim.</p>",
  "decorar": [
   "MMU é o hardware que traduz virtual para físico.",
   "TLB é o cache das traduções.",
   "Página é virtual, moldura é física, do mesmo tamanho.",
   "Page fault: página fora da RAM.",
   "Swap no Linux, pagefile.sys no Windows."
  ],
  "pegadinhas": [
   "Dizer que MMU e TLB são a mesma coisa. A MMU traduz, a TLB acelera.",
   "Dizer que page fault é um erro grave. É normal e o sistema resolve.",
   "Dizer que a memória virtual acelera o computador. Ela permite caber mais, mas o disco é lento.",
   "DMA não traduz endereço. Ele transfere dados sem ocupar a CPU."
  ],
  "figuras": [
   [
    2,
    "<figure class=\"fig\"><figcaption>Da página à moldura</figcaption><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><b>Processo</b><span>endereço virtual</span></div><div class=\"setas\"><div class=\"lin d vd\"><span>página 0 está na moldura 5</span></div><div class=\"lin d vd\"><span>página 1 está na moldura 2</span></div><div class=\"lin x vm\"><span>página 2 está no disco</span></div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2.500 7h19v9h-19zM6 16v3M9 16v3M12 16v3M15 16v3M18 16v3\"/><path d=\"M6 10h2.500v3H6zM10.800 10h2.500v3h-2.500zM15.500 10H18v3h-2.500z\"/></svg><b>RAM</b><span>endereço físico</span></div></div></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>O caminho de um acesso</figcaption><div class=\"dec\"><div class=\"pg\"><b>1. A tradução está na TLB?</b></div><div class=\"nao\"><span>não</span>a MMU consulta a <b>tabela de páginas</b></div><div class=\"sim\">sim</div><div class=\"pg\"><b>2. A página está na RAM?</b></div><div class=\"nao\"><span>não</span><b>page fault</b>: o sistema traz do disco</div><div class=\"sim\">sim</div><div class=\"fim\">Acessa o dado</div></div></figure>"
   ],
   [
    4,
    "tab"
   ]
  ],
  "explicacao": "<p>Se cada programa usasse o endereço real da RAM, um pisaria no outro. A solução é a <b>memória virtual</b>: cada processo recebe um espaço próprio, que começa do zero, e o sistema decide onde aquilo fica de verdade. De quebra, a soma dos programas pode ser maior que a RAM, usando um pedaço do disco.</p>\n<p>Escolha de espaço livre: <b>first fit</b> (o primeiro que serve), <b>best fit</b> (o mais justo) e <b>worst fit</b> (o maior).</p>\n\n<p>O espaço virtual é cortado em blocos iguais, as <b>páginas</b>, em geral de 4 KB. A RAM é cortada em blocos do mesmo tamanho, as <b>molduras</b> (frames). A <b>tabela de páginas</b> anota em que moldura cada página está. É como um guarda-volumes: o tíquete é o endereço virtual e a gaveta é o real.</p>\n\n<p>Quem faz a tradução é a <b>MMU</b> (unidade de gerenciamento de memória), um <b>hardware</b> dentro do processador. Consultar a tabela na RAM a cada acesso seria lento, então há um cache das traduções recentes, a <b>TLB</b> (Translation Lookaside Buffer).</p>\n\n<p>Se a página não está na RAM, ocorre a <b>falta de página</b> (page fault). O sistema para o processo, busca no disco e continua. Se a RAM está cheia, alguma página sai. Quem sai é escolhido por um <b>algoritmo de substituição</b>.</p>\n\n<p>A área do disco usada se chama <b>swap</b> no Linux (partição ou arquivo) e <b>arquivo de paginação</b> no Windows (<code>pagefile.sys</code>). Se falta RAM demais, o sistema passa mais tempo trocando páginas que trabalhando. É o <b>thrashing</b>, e o remédio é fechar programas ou pôr mais memória.</p>\n<p><b>Fragmentação interna</b>: sobra dentro do bloco, típica da paginação. <b>Externa</b>: buracos espalhados entre blocos, típica de partição variável e segmentação. <b>Segmentação</b> divide por partes lógicas de tamanhos diferentes (código, dados, pilha). <b>Paginação</b> usa tamanho fixo.</p>\n<p><b>Anomalia de Belady</b>: no FIFO, dar mais molduras pode aumentar as faltas. <b>Swapping</b> move o processo inteiro. <b>Paginação</b> move só páginas.</p>\n<p><b>OOM Killer</b> é o recurso do Linux que encerra processos quando a memória acaba.</p>",
  "nomeCurto": "Memória virtual",
  "fontes": [
   [
    "educação",
    "Universidade de Wisconsin, livro OSTEP, paginação",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf"
   ],
   [
    "educação",
    "Universidade de Wisconsin, livro OSTEP, TLB",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-tlbs.pdf"
   ],
   [
    "educação",
    "Universidade de Wisconsin, livro OSTEP, swap e page fault",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-beyondphys.pdf"
   ],
   [
    "educação",
    "Universidade de Wisconsin, livro OSTEP, substituição de páginas",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-beyondphys-policy.pdf"
   ],
   [
    "educação",
    "Universidade de Wisconsin, livro OSTEP, first fit, best fit e worst fit",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-freespace.pdf"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "Pilha",
    "estrutura em que o último a entrar é o primeiro a sair",
    "t08-listas"
   ]
  ],
  "videos": [
   {
    "id": "19WBGJ1gLzQ",
    "titulo": "Paginação e memória virtual",
    "canal": "Bits Conceituais",
    "tempo": "9 min",
    "ano": 2026,
    "topicos": [
     "t03-memoria"
    ],
    "mostra": "Como o sistema divide e distribui a memória."
   },
   {
    "id": "z11N1DhgYO0",
    "titulo": "Memória virtual",
    "canal": "Dicionário de Informática",
    "tempo": "9 min",
    "ano": 2020,
    "topicos": [
     "t03-memoria"
    ],
    "mostra": "O uso do disco como extensão da memória RAM."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2020, Técnico de TI",
    "numero": 42,
    "resumo": "Cache da tradução de endereços",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2022, Técnico de TI",
    "numero": 42,
    "resumo": "Quem traduz virtual para físico",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Tipos de fragmentação",
    "pergunta": "Um processo precisa de 10 KB e a memória é dividida em páginas de 4 KB. O sistema reserva 3 páginas e sobram 2 KB sem uso na última. Essa sobra é chamada de:",
    "opcoes": [
     "fragmentação interna",
     "swapping",
     "fragmentação externa",
     "segmentação",
     "falta de página"
    ],
    "resposta": 0,
    "porque": "A sobra fica dentro do bloco reservado. A externa são buracos entre blocos.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Escolha do espaço livre",
    "pergunta": "Os espaços livres da memória, na ordem, têm 100 KB, 500 KB, 200 KB, 300 KB e 600 KB. Um processo pede 212 KB. Pelas estratégias first fit, best fit e worst fit, os espaços escolhidos são, respectivamente:",
    "opcoes": [
     "500 KB, 300 KB e 600 KB",
     "500 KB, 200 KB e 600 KB",
     "100 KB, 300 KB e 600 KB",
     "300 KB, 500 KB e 600 KB",
     "600 KB, 300 KB e 500 KB"
    ],
    "resposta": 0,
    "porque": "First: o primeiro que serve (500). Best: o de menor sobra (300). Worst: o maior (600).",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Endereço físico",
    "pergunta": "Em um sistema com páginas de 4.096 bytes, a página virtual 2 está na moldura física 5. O endereço virtual 8.200 corresponde ao endereço físico:",
    "opcoes": [
     "5.008",
     "8.200",
     "20.488",
     "20.480",
     "28.680"
    ],
    "resposta": 2,
    "porque": "8.200 = 2 x 4.096 + 8, ou seja, página 2 e deslocamento 8. O físico é 5 x 4.096 + 8 = 20.488.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Faltas com FIFO",
    "pergunta": "Uma memória com 3 molduras, vazia no início, recebe pedidos às páginas 1, 2, 3, 1, 4, 2, nessa ordem. Com o algoritmo FIFO, o número de faltas de página é:",
    "opcoes": [
     "4",
     "2",
     "3",
     "5",
     "6"
    ],
    "resposta": 0,
    "porque": "Faltam 1, 2 e 3. O segundo pedido da 1 é acerto. A 4 falta e tira a 1, a mais antiga. O último pedido, da 2, é acerto.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Página fora da RAM",
    "pergunta": "Um programa acessa uma página válida que está no disco, e não na RAM. O sistema operacional deve:",
    "opcoes": [
     "encerrar o programa por erro grave",
     "reiniciar o computador",
     "apagar a página do disco",
     "carregar a página na RAM e repetir a instrução",
     "trocar a página pela TLB"
    ],
    "resposta": 3,
    "porque": "É a falta de página (page fault), um evento normal da memória virtual, que o sistema resolve sozinho.",
    "fonte": [
     "educação",
     "Universidade de Wisconsin, livro OSTEP, swap e page fault",
     "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-beyondphys.pdf"
    ]
   }
  ]
 },
 {
  "id": "t03-disp",
  "nome": "Gerenciamento de dispositivos (E/S)",
  "importancia": 5,
  "prioridade": "média",
  "frase": "O sistema conversa com cada aparelho por meio de drivers e usa interrupções e DMA para a CPU não ficar esperando.",
  "tabela": {
   "titulo": "Buffer, cache e spool",
   "colunas": [
    "",
    "Para que serve",
    "Exemplo"
   ],
   "linhas": [
    [
     "Buffer",
     "ajustar velocidades diferentes",
     "vídeo pela internet"
    ],
    [
     "Cache",
     "evitar buscar de novo",
     "páginas visitadas"
    ],
    [
     "Spool",
     "enfileirar para aparelho que atende um por vez",
     "impressora"
    ]
   ]
  },
  "exemplo": "<p>Copiar um arquivo de 10 GB usa pouco processador. É o <b>DMA</b> trabalhando: a CPU só dá a ordem e recebe a interrupção no fim de cada bloco. Sem ele, o processador ficaria a 100% só movendo bytes.</p>",
  "decorar": [
   "Polling pergunta, interrupção avisa, DMA transfere sozinho.",
   "Bloco: disco. Caractere: teclado.",
   "Buffer ajusta, cache repete, spool enfileira.",
   "Dispositivos do Linux ficam em /dev.",
   "sda é o disco, sda1 é a partição."
  ],
  "pegadinhas": [
   "Dizer que no DMA a CPU copia os dados. Ela só configura e é avisada.",
   "Confundir buffer (passagem) com cache (reaproveitar).",
   "Confundir driver (software no sistema) com controladora (hardware).",
   "Plug and play é reconhecer sozinho. Hot plug é ligar com a máquina ligada."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Três formas de fazer E/S</figcaption><div class=\"cards\"><div class=\"cd vm\"><b>E/S programada</b>a CPU pergunta sem parar: já terminou? (<b>polling</b>)</div><div class=\"cd am\"><b>Por interrupção</b>a CPU vai fazer outra coisa e o aparelho <b>avisa</b> quando termina</div><div class=\"cd vd\"><b>DMA</b>uma controladora leva o bloco <b>direto à RAM</b> e avisa só no fim</div></div></figure>"
   ],
   [
    3,
    "tab"
   ]
  ],
  "explicacao": "<p>Dispositivos são lentos perto da CPU. Se ela ficasse esperando a impressora, perderia milhões de instruções. Existem três formas de lidar com isso, da pior para a melhor.</p>\n\n<p>É como esperar uma encomenda. No polling você olha a janela a cada minuto. Na interrupção, a campainha toca. No <b>DMA</b>, o porteiro recebe, põe na sua sala e só então avisa. Cada linha de aviso tem um número, o <b>IRQ</b>.</p>\n\n<p>O sistema separa os dispositivos em dois grupos. Os de <b>bloco</b> guardam dados em pedaços endereçáveis, como HD e SSD: dá para ir direto ao bloco 500. Os de <b>caractere</b> mandam um fluxo, como teclado, mouse e porta serial: não dá para voltar atrás.</p>\n\n<p>Três técnicas suavizam a diferença de velocidade. <b>Buffer</b> é uma área que junta dados enquanto o outro lado se prepara (o vídeo carregando). <b>Cache</b> guarda cópia do que foi usado, para não buscar de novo. <b>Spooling</b> coloca os trabalhos em fila no disco, como na impressora: vários imprimem \"ao mesmo tempo\" e cada um sai inteiro.</p>\n<p><b>Remover com segurança</b> grava o que está no cache de escrita. Puxar o pendrive antes pode perder dados.</p>\n\n<p>No Linux, quase tudo é representado como arquivo. Os dispositivos ficam em <code>/dev</code>: <code>/dev/sda</code> é o primeiro disco, <code>/dev/sda1</code> a primeira partição, <code>/dev/null</code> descarta tudo o que recebe. No Windows, discos e unidades recebem letras, como C:.</p>\n<p>Escalonamento do braço do HD: <b>FCFS</b> (ordem de chegada), <b>SSTF</b> (o mais próximo), <b>SCAN</b> (elevador, vai e volta) e <b>C-SCAN</b> (vai e recomeça). <b>RAID</b> por software é feito pelo sistema. Veja o tema 04.</p>\n<p>Discos NVMe aparecem no Linux como <code>/dev/nvme0n1</code>, e a partição como <code>/dev/nvme0n1p1</code>. <b>Hibernar</b> grava a RAM no disco e desliga. <b>Suspender</b> mantém a RAM ligada, com pouca energia.</p>",
  "nomeCurto": "Dispositivos",
  "fontes": [
   [
    "educação",
    "Universidade de Wisconsin, livro OSTEP, escalonamento de disco",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/file-disks.pdf"
   ],
   [
    "oficial",
    "Microsoft Learn, estados de energia",
    "https://learn.microsoft.com/pt-br/windows/win32/power/system-power-states"
   ],
   [
    "educação",
    "Universidade de Wisconsin, livro OSTEP, dispositivos de E/S",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/file-devices.pdf"
   ],
   [
    "oficial",
    "Debian, manual do udev",
    "https://manpages.debian.org/bookworm/udev/udev.7.en.html"
   ],
   [
    "oficial",
    "Debian, manual do /dev/null",
    "https://manpages.debian.org/bookworm/manpages/null.4.en.html"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "RAID",
    "vários discos trabalhando como um só, para ganhar velocidade ou segurança",
    "t04-discos"
   ]
  ],
  "videos": [
   {
    "id": "GueApywXAxs",
    "titulo": "Gerência de dispositivos",
    "canal": "Prof. Marcel Rios",
    "tempo": "22 min",
    "ano": 2022,
    "topicos": [
     "t03-disp"
    ],
    "mostra": "Drivers, controladores e dispositivos de bloco.",
    "falta": "interrupção e spool"
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFGD 2025, Téc. TI Infraestrutura",
    "numero": 50,
    "resumo": "Afirmação errada sobre o Windows",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Escalonamento do braço do disco",
    "pergunta": "Um algoritmo de escalonamento de disco move o braço em um sentido atendendo os pedidos do caminho e, ao chegar ao fim, inverte o sentido, como um elevador. Trata-se do:",
    "opcoes": [
     "SSTF",
     "FCFS",
     "C-SCAN",
     "SCAN",
     "LRU"
    ],
    "resposta": 3,
    "porque": "O C-SCAN, ao chegar ao fim, volta direto ao início e recomeça no mesmo sentido.",
    "fonte": [
     "educação",
     "Universidade de Wisconsin, livro OSTEP, escalonamento de disco",
     "https://pages.cs.wisc.edu/~remzi/OSTEP/file-disks.pdf"
    ]
   },
   {
    "resumo": "Hibernar e suspender",
    "pergunta": "Um notebook ficará dois dias sem uso e longe da tomada. O usuário quer reabrir os programas como estavam. O modo mais indicado é:",
    "opcoes": [
     "reiniciar, porque a RAM é preservada",
     "bloquear a tela, porque o consumo cai a zero",
     "hibernar, porque grava a RAM no disco e desliga",
     "desligar, porque o Windows salva os programas abertos na BIOS",
     "suspender, porque desliga também a memória RAM"
    ],
    "resposta": 2,
    "porque": "Suspender mantém a RAM ligada e gasta bateria. Hibernar não gasta.",
    "fonte": [
     "oficial",
     "Microsoft Learn, estados de energia",
     "https://learn.microsoft.com/pt-br/windows/win32/power/system-power-states"
    ]
   },
   {
    "resumo": "Vantagem da interrupção",
    "pergunta": "Em relação ao polling, o uso de interrupções na entrada e saída tem a vantagem de:",
    "opcoes": [
     "dispensar o driver do dispositivo",
     "obrigar a CPU a perguntar o tempo todo pelo estado",
     "eliminar a memória RAM",
     "liberar a CPU para outro processo enquanto o dispositivo trabalha",
     "funcionar só com teclado e mouse"
    ],
    "resposta": 3,
    "porque": "Com interrupção, o dispositivo avisa quando termina. No polling, a CPU gasta tempo conferindo o estado repetidamente.",
    "fonte": [
     "educação",
     "Universidade de Wisconsin, livro OSTEP, dispositivos de E/S",
     "https://pages.cs.wisc.edu/~remzi/OSTEP/file-devices.pdf"
    ]
   },
   {
    "resumo": "Arquivos de /dev",
    "pergunta": "No Linux, ao conectar um pendrive, o arquivo correspondente aparece sozinho em /dev. O componente que gerencia esses arquivos de dispositivo é o:",
    "opcoes": [
     "udev",
     "cron",
     "GRUB",
     "fstab",
     "apt"
    ],
    "resposta": 0,
    "porque": "O udev recebe os avisos do kernel e cria ou remove os arquivos em /dev conforme as regras. O fstab trata da montagem dos sistemas de arquivos.",
    "fonte": [
     "oficial",
     "Debian, manual do udev",
     "https://manpages.debian.org/bookworm/udev/udev.7.en.html"
    ]
   },
   {
    "resumo": "Dispositivo /dev/null",
    "pergunta": "No Linux, os dados gravados em /dev/null são:",
    "opcoes": [
     "enviados à impressora",
     "descartados",
     "guardados na área de swap",
     "gravados no log do sistema",
     "copiados para o diretório /tmp"
    ],
    "resposta": 1,
    "porque": "Tudo que se escreve em /dev/null some, e a leitura dele retorna fim de arquivo. Serve para jogar fora uma saída.",
    "fonte": [
     "oficial",
     "Debian, manual do /dev/null",
     "https://manpages.debian.org/bookworm/manpages/null.4.en.html"
    ]
   }
  ]
 },
 {
  "id": "t03-arquivos",
  "nome": "Sistemas de arquivos",
  "importancia": 9,
  "prioridade": "alta",
  "frase": "O sistema de arquivos organiza o disco em arquivos e pastas, e cada um tem limites e recursos diferentes.",
  "tabela": {
   "titulo": "Sistemas de arquivos comparados",
   "colunas": [
    "Sistema",
    "Onde se usa",
    "Maior arquivo",
    "Destaque"
   ],
   "linhas": [
    [
     "FAT32",
     "pendrive, partição EFI",
     "4 GB (menos 1 byte)",
     "funciona em tudo, sem permissões"
    ],
    [
     "exFAT",
     "pendrive e cartão grandes",
     "enorme",
     "sem o limite de 4 GB"
    ],
    [
     "NTFS",
     "Windows",
     "enorme",
     "permissões, journaling, cotas, criptografia"
    ],
    [
     "ReFS",
     "Windows Server",
     "enorme",
     "resistente a corrupção, veio depois do NTFS"
    ],
    [
     "Ext4",
     "Linux, o mais comum",
     "16 TB",
     "journaling, evolução do Ext3"
    ],
    [
     "XFS",
     "Linux, servidores",
     "enorme",
     "bom com arquivos grandes"
    ],
    [
     "Btrfs",
     "Linux",
     "enorme",
     "instantâneos (snapshots)"
    ]
   ]
  },
  "exemplo": "<p>Você tenta copiar um vídeo de 6 GB para um pendrive com 20 GB livres e o Windows diz que não cabe. O pendrive está em <b>FAT32</b>, com limite de 4 GB por arquivo. Formate em <b>exFAT</b> (serve em Windows, Mac e Linux atuais) ou NTFS. Faça cópia antes, porque formatar apaga.</p>",
  "decorar": [
   "FAT32: arquivo de até 4 GB.",
   "NTFS tem permissões e journaling, FAT32 não.",
   "ReFS é da Microsoft e veio depois do NTFS.",
   "Inode guarda tudo, menos o nome.",
   "/etc configurações, /var logs, /home usuários, /dev dispositivos."
  ],
  "pegadinhas": [
   "Dizer que Ext4 é nativo do Windows.",
   "Confundir limite de arquivo (4 GB) com limite de partição no FAT32.",
   "Dizer que journaling é backup. Ele protege a estrutura, não recupera arquivo apagado.",
   "/root é a pasta do administrador, / é a raiz. Não são a mesma coisa."
  ],
  "figuras": [
   [
    1,
    "tab"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Com e sem diário</figcaption><div class=\"cards\"><div class=\"cd vm\"><b>Sem journaling</b>FAT32, exFAT, Ext2<br>depois da queda, verificação longa</div><div class=\"cd vd\"><b>Com journaling</b>NTFS, Ext3, Ext4, XFS<br>recupera rápido</div><div class=\"cd am\"><b>Cópia ao gravar</b>Btrfs, ZFS, ReFS<br>grava em outro lugar antes de trocar</div></div></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>A árvore do Linux</figcaption><table class=\"regra\"><tr><th>Pasta</th><th>O que guarda</th></tr><tr><td>/</td><td>a raiz, início de tudo</td></tr><tr><td class=\"x\">/etc</td><td>arquivos de configuração</td></tr><tr><td class=\"x\">/home</td><td>pastas dos usuários</td></tr><tr><td>/root</td><td>pasta do administrador</td></tr><tr><td class=\"x\">/var</td><td>dados que variam: logs, filas, sites</td></tr><tr><td>/bin e /sbin</td><td>comandos básicos e de administração</td></tr><tr><td>/usr</td><td>programas instalados</td></tr><tr><td class=\"x\">/dev</td><td>dispositivos</td></tr><tr><td>/proc</td><td>informações do kernel e dos processos</td></tr><tr><td>/tmp</td><td>temporários</td></tr><tr><td>/boot</td><td>kernel e carregador</td></tr><tr><td>/mnt e /media</td><td>discos montados</td></tr></table></figure>"
   ]
  ],
  "explicacao": "<p>Sem organização, o disco é só uma sequência enorme de blocos. O <b>sistema de arquivos</b> é o índice da biblioteca: diz o nome de cada arquivo, onde estão os pedaços, de quem é e quem pode ler. <b>Formatar</b> uma partição é criar esse índice.</p>\n\n<p>O menor pedaço que o sistema entrega é o <b>cluster</b> (no Windows) ou <b>bloco</b> (no Linux), em geral de 4 KB. Um arquivo de 1 KB ocupa um cluster inteiro. Essa sobra é a <b>fragmentação interna</b>, e explica a diferença entre tamanho e tamanho em disco.</p>\n\n<p>A grande melhoria dos sistemas modernos é o <b>journaling</b>. Antes de mudar algo, o sistema anota em um <b>diário</b> o que vai fazer. Se a energia cai no meio, ele lê o diário e conserta em segundos, sem varrer o disco todo.</p>\n\n<p>No Linux, os dados <b>sobre</b> o arquivo (dono, permissões, datas, tamanho e posição dos blocos) ficam no <b>inode</b>. O <b>nome não</b> fica no inode, e sim no diretório. Por isso um arquivo pode ter dois nomes: é o <b>link físico</b> (hard link). Já o <b>link simbólico</b> é um atalho que aponta para o caminho.</p>\n<p>Link físico não atravessa partições nem aponta para pasta. Link simbólico pode, e quebra se o original sumir. Comandos: <code>ln</code> e <code>ln -s</code>.</p>\n\n<p>No Windows cada unidade tem uma letra e o caminho usa barra invertida: <code>C:\\Users\\ana</code>. No Linux só há uma árvore. Para usar um disco novo, você o <b>monta</b> em uma pasta, com <code>mount</code>, e as montagens fixas ficam em <code>/etc/fstab</code>. O Linux diferencia maiúsculas de minúsculas, o Windows normalmente não.</p>\n<p>Formas de guardar os pedaços: <b>contígua</b> (rápida, difícil de crescer), <b>encadeada</b> (como a tabela FAT) e <b>indexada</b> (inode). Verificar erros: <code>chkdsk</code> no Windows e <code>fsck</code> no Linux, com a partição desmontada.</p>\n<p>Arquivos ocultos: atributo no Windows, nome começando com ponto no Linux. <b>EFS</b> criptografa arquivos no NTFS. <b>BitLocker</b> criptografa a unidade toda.</p>\n<p>Sistemas em rede: <b>NFS</b> (Linux) e <b>SMB/CIFS</b> (Windows). No Linux, o tipo do arquivo vem do <b>número mágico</b>, bytes no começo do conteúdo. A extensão é só um nome. O comando <code>file</code> lê esse número.</p>",
  "nomeCurto": "Sistemas de arquivos",
  "fontes": [
   [
    "oficial",
    "Debian, manual do ln",
    "https://manpages.debian.org/bookworm/coreutils/ln.1.en.html"
   ],
   [
    "oficial",
    "Debian, manual do file",
    "https://manpages.debian.org/bookworm/file/file.1.en.html"
   ],
   [
    "oficial",
    "Debian, manual do inode",
    "https://manpages.debian.org/bookworm/manpages/inode.7.en.html"
   ],
   [
    "oficial",
    "Microsoft Learn, comparação de sistemas de arquivos",
    "https://learn.microsoft.com/pt-br/windows/win32/fileio/filesystem-functionality-comparison"
   ],
   [
    "oficial",
    "Microsoft Learn, FAT e NTFS",
    "https://learn.microsoft.com/en-us/troubleshoot/windows-client/backup-and-storage/fat-hpfs-and-ntfs-file-systems"
   ],
   [
    "oficial",
    "Microsoft Learn, ReFS",
    "https://learn.microsoft.com/pt-br/windows-server/storage/refs/refs-overview"
   ],
   [
    "oficial",
    "Kernel Linux, ext4",
    "https://docs.kernel.org/admin-guide/ext4.html"
   ],
   [
    "educação",
    "Universidade de Wisconsin, livro OSTEP, journaling",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/file-journaling.pdf"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "SMB",
    "protocolo de compartilhamento de arquivos do Windows",
    "t07-compart"
   ],
   [
    "NFS",
    "protocolo de compartilhamento de arquivos comum no Linux",
    "t07-compart"
   ],
   [
    "Criptografia",
    "embaralhar os dados para que só quem tem a chave consiga ler",
    "t11-cripto"
   ]
  ],
  "videos": [
   {
    "id": "vGNVInvJbyI",
    "titulo": "Sistemas de arquivos em 9 minutos",
    "canal": "DuarttHub",
    "tempo": "9 min",
    "ano": 2026,
    "topicos": [
     "t03-arquivos"
    ],
    "mostra": "NTFS, FAT32 e outros, com limites e journaling."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2022, Técnico de TI",
    "numero": 58,
    "resumo": "Sucessor do NTFS",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Links no Linux",
    "pergunta": "No Linux, um usuário criou um link com <code>ln -s relatorio.txt atalho.txt</code> e depois apagou relatorio.txt. Ao abrir atalho.txt, ele verá:",
    "opcoes": [
     "um arquivo vazio, criado automaticamente pelo sistema",
     "o conteúdo normal, porque o link guarda uma cópia do arquivo",
     "o conteúdo normal, porque os dois nomes usam o mesmo inode",
     "a versão anterior do arquivo, recuperada do journal",
     "um erro, porque o link simbólico aponta para um nome que não existe mais"
    ],
    "resposta": 4,
    "porque": "Com link físico (ln sem -s), o conteúdo continuaria acessível, porque o inode é o mesmo.",
    "fonte": [
     "oficial",
     "Debian, manual do ln",
     "https://manpages.debian.org/bookworm/coreutils/ln.1.en.html"
    ]
   },
   {
    "resumo": "Tipo de arquivo no Linux",
    "pergunta": "Um arquivo chamado foto.txt contém, na verdade, uma imagem PNG. No Linux, o comando que identifica o tipo real pela leitura do conteúdo é:",
    "opcoes": [
     "df foto.txt",
     "file foto.txt",
     "chmod foto.txt",
     "touch foto.txt",
     "ls foto.txt"
    ],
    "resposta": 1,
    "porque": "O file lê o número mágico, no início do arquivo. A extensão é só parte do nome.",
    "fonte": [
     "oficial",
     "Debian, manual do file",
     "https://manpages.debian.org/bookworm/file/file.1.en.html"
    ]
   },
   {
    "resumo": "Arquivo grande no pendrive",
    "pergunta": "Um pendrive de 64 GB vazio, em FAT32, recusa a cópia de um vídeo de 6 GB. Para resolver e continuar usando o pendrive em vários sistemas, o mais indicado é:",
    "opcoes": [
     "formatar de novo em FAT32",
     "apagar arquivos para liberar espaço",
     "ativar o journaling do FAT32",
     "renomear o vídeo com até 8 letras",
     "formatar em exFAT"
    ],
    "resposta": 4,
    "porque": "O FAT32 aceita arquivos de até 4 GB, mesmo que sobre espaço. O exFAT não tem esse limite.",
    "fonte": [
     "oficial",
     "Microsoft Learn, comparação de sistemas de arquivos",
     "https://learn.microsoft.com/pt-br/windows/win32/fileio/filesystem-functionality-comparison"
    ]
   },
   {
    "resumo": "Apagar o nome original",
    "pergunta": "No Linux, criou-se um link físico com ln dados.txt copia.txt e depois dados.txt foi apagado. Ao abrir copia.txt, o usuário:",
    "opcoes": [
     "receberá erro de arquivo inexistente",
     "verá um arquivo vazio",
     "verá o conteúdo normalmente",
     "abrirá a lixeira do sistema",
     "verá apenas o caminho do arquivo original"
    ],
    "resposta": 2,
    "porque": "No link físico, os dois nomes apontam para o mesmo inode. Os dados só são liberados quando o último nome some.",
    "fonte": [
     "oficial",
     "Debian, manual do ln",
     "https://manpages.debian.org/bookworm/coreutils/ln.1.en.html"
    ]
   },
   {
    "resumo": "Conteúdo do inode",
    "pergunta": "No Linux, o inode de um arquivo guarda dono, permissões, tamanho e datas. A informação que NÃO fica no inode é:",
    "opcoes": [
     "o nome do arquivo",
     "o número de links físicos",
     "o grupo do arquivo",
     "a data da última modificação",
     "o tipo do arquivo"
    ],
    "resposta": 0,
    "porque": "O nome fica no diretório, que o associa ao número do inode. Por isso um arquivo pode ter vários nomes.",
    "fonte": [
     "oficial",
     "Debian, manual do inode",
     "https://manpages.debian.org/bookworm/manpages/inode.7.en.html"
    ]
   }
  ]
 }
];
