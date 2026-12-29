// Matérias e temas do edital. "filhos" com o código do tema aponta para conteudo/<tema>.js.
window.TOPICOS = {};
window.CONTEUDO = [
 {
  "id": "ti",
  "nome": "Conhecimentos Específicos de TI",
  "nomeCurto": "TI",
  "pontos": 40,
  "questoesProva": 20,
  "cor": "#5a4b85",
  "resumo": "Vale 40 dos 100 pontos, mais que qualquer outra área, e cada questão vale 2 pontos. O edital divide o conteúdo em 8 itens. Nas provas anteriores a FAPEC cobrou muito arquitetura, redes e serviços de rede. Banco de dados nunca apareceu nas 5 provas, mas é um item inteiro do edital, então não dá para ignorar.",
  "filhos": [
   {
    "id": "ti-hw",
    "nome": "Arquitetura de Computadores e Hardware",
    "nomeCurto": "Hardware",
    "filhos": [
     {
      "id": "t01",
      "nome": "01. Organização, Arquitetura e Sistemas de Numeração",
      "nomeCurto": "Arquitetura e bases",
      "resumo": "É parte do item 1 do edital, com conteúdo completo neste mapa. A FAPEC cobrou 18 questões em 4 provas, e o assunto mais repetido é conversão entre bases (5), seguido de processador e memórias (3 cada). São contas curtas e conceitos diretos, ou seja, pontos rápidos. Contas com sinal, overflow e 32 ou 64 bits estão no edital, mas ainda não caíram nas provas analisadas.",
      "edital": "Sistemas de numeração e conversão entre bases; representação e codificação de dados; operações binárias, inteiros com sinal e overflow; processadores, memórias, placas-mãe, barramentos, interfaces, E/S e armazenamento; núcleos, frequência, cache, 32 e 64 bits.",
      "caiu": {
       "UFMS 2018": [
        51,
        52,
        54
       ],
       "UFMS 2020": [
        31,
        32,
        44,
        46,
        48,
        49
       ],
       "UFMS 2022": [
        41,
        44,
        45,
        46
       ],
       "UFGD 2025 Infra": [
        18,
        41,
        42,
        43,
        47
       ]
      },
      "cobertura": [
       [
        "Sistemas de numeração e conversão",
        "t01-bases"
       ],
       [
        "Representação e codificação de dados",
        "t01-dados"
       ],
       [
        "Operações binárias, inteiros com sinal e overflow",
        "t01-binario"
       ],
       [
        "Componentes e organização do computador",
        "t01-org",
        "t01-placa"
       ],
       [
        "Processadores: núcleos, frequência",
        "t01-cpu"
       ],
       [
        "Cache e memórias",
        "t01-mem"
       ],
       [
        "Arquiteturas de 32 e 64 bits",
        "t01-64"
       ],
       [
        "Dispositivos de entrada e saída",
        "t01-es"
       ],
       [
        "Armazenamento",
        "t01-disco"
       ]
      ],
      "partes": [
       {
        "nome": "Números e dados",
        "topicos": [
         "t01-bases",
         "t01-dados",
         "t01-binario"
        ]
       },
       {
        "nome": "Processador e memória",
        "topicos": [
         "t01-org",
         "t01-cpu",
         "t01-mem",
         "t01-64"
        ]
       },
       {
        "nome": "Discos, placa-mãe e entrada e saída",
        "topicos": [
         "t01-disco",
         "t01-placa",
         "t01-es"
        ]
       }
      ],
      "filhos": "t01"
     },
     {
      "id": "t02",
      "nome": "02. Hardware, Montagem, Manutenção e Firmware",
      "nomeCurto": "Montagem e firmware",
      "edital": "Instalação, montagem, configuração e manutenção preventiva e corretiva de computadores e periféricos; diagnóstico de falhas; drivers e atualização de firmware; eletricidade estática e segurança na manutenção.",
      "caiu": {
       "UFMS 2018": [
        41
       ],
       "UFMS 2022": [
        43
       ],
       "UFGD 2025 Infra": [
        28,
        49
       ]
      },
      "resumo": "É a parte prática do item 1 do edital. A FAPEC cobrou 4 questões, sobre memória, compatibilidade e firmware. Montagem, manutenção, estática e diagnóstico são citados pelo nome no edital e ainda não caíram, então merecem a mesma atenção.",
      "cobertura": [
       [
        "Instalação e montagem de computadores",
        "t02-montagem",
        "t02-compat",
        "t02-armaz"
       ],
       [
        "Configuração de computadores",
        "t02-firmware",
        "t02-montagem"
       ],
       [
        "Periféricos",
        "t02-perif"
       ],
       [
        "Manutenção preventiva e corretiva",
        "t02-manut"
       ],
       [
        "Diagnóstico de falhas",
        "t02-diag"
       ],
       [
        "Instalação de drivers",
        "t02-drivers"
       ],
       [
        "Atualização de firmware",
        "t02-drivers",
        "t02-firmware"
       ],
       [
        "Cuidados com eletricidade estática",
        "t02-esd"
       ],
       [
        "Segurança na manutenção",
        "t02-esd"
       ]
      ],
      "partes": [
       {
        "nome": "Peças e periféricos",
        "topicos": [
         "t02-compat",
         "t02-armaz",
         "t02-perif"
        ]
       },
       {
        "nome": "Montagem segura",
        "topicos": [
         "t02-esd",
         "t02-montagem"
        ]
       },
       {
        "nome": "Firmware e drivers",
        "topicos": [
         "t02-firmware",
         "t02-drivers"
        ]
       },
       {
        "nome": "Manutenção e defeitos",
        "topicos": [
         "t02-manut",
         "t02-diag"
        ]
       }
      ],
      "filhos": "t02"
     }
    ]
   },
   {
    "id": "t03",
    "nome": "03. SO: Processos, Memória e Sistemas de Arquivos",
    "nomeCurto": "Conceitos de SO",
    "edital": "Conceitos de sistemas operacionais; gerenciamento de processos, memória, dispositivos e sistemas de arquivos.",
    "caiu": {
     "UFMS 2020": [
      42
     ],
     "UFMS 2022": [
      42,
      58
     ],
     "UFGD 2025 Infra": [
      45,
      50
     ]
    },
    "resumo": "É a primeira parte do item 2 do edital. A FAPEC cobrou 5 questões, com memória virtual em duas provas seguidas. Escalonamento, deadlock, estados do processo e E/S são o miolo clássico de sistemas operacionais e ainda não caíram.",
    "cobertura": [
     [
      "Conceitos de sistemas operacionais",
      "t03-conceitos"
     ],
     [
      "Gerenciamento de processos",
      "t03-processos",
      "t03-escalon"
     ],
     [
      "Gerenciamento de memória",
      "t03-memoria"
     ],
     [
      "Gerenciamento de dispositivos",
      "t03-disp"
     ],
     [
      "Gerenciamento de sistemas de arquivos",
      "t03-arquivos"
     ]
    ],
    "partes": [
     {
      "nome": "O sistema e os programas",
      "topicos": [
       "t03-conceitos",
       "t03-processos",
       "t03-escalon"
      ]
     },
     {
      "nome": "Memória, dispositivos e arquivos",
      "topicos": [
       "t03-memoria",
       "t03-disp",
       "t03-arquivos"
      ]
     }
    ],
    "filhos": "t03"
   },
   {
    "id": "ti-redes",
    "nome": "Redes de Computadores e Conectividade",
    "nomeCurto": "Redes",
    "filhos": [
     {
      "id": "t05",
      "nome": "05. Topologias, Cabeamento, OSI/TCP-IP e Equipamentos",
      "nomeCurto": "OSI, TCP/IP e equipamentos",
      "edital": "Tipos e topologias de redes; meios de transmissão; cabeamento metálico e óptico; switches, roteadores e pontos de acesso; modelos OSI e TCP/IP, protocolos e funções das camadas.",
      "caiu": {
       "UFMS 2018": [
        42,
        43,
        44,
        53,
        55,
        56
       ],
       "UFMS 2020": [
        39,
        40,
        57,
        58,
        59
       ],
       "UFMS 2022": [
        54
       ],
       "UFGD 2025 Infra": [
        34
       ]
      },
      "resumo": "É a primeira metade do item 3 do edital. A FAPEC cobrou 13 questões, com equipamentos (5) e topologias (3) na frente. Os tópicos de tipos de redes, fibra e Ethernet quase não caíram, mas estão no edital, então foram explicados do mesmo jeito.",
      "cobertura": [
       [
        "Tipos de redes",
        "t05-tipos"
       ],
       [
        "Topologias de redes",
        "t05-topologias"
       ],
       [
        "Meios de transmissão",
        "t05-cobre",
        "t05-fibra"
       ],
       [
        "Cabeamento metálico",
        "t05-cobre"
       ],
       [
        "Cabeamento óptico",
        "t05-fibra"
       ],
       [
        "Equipamentos de interconexão: switches, roteadores e pontos de acesso",
        "t05-equip"
       ],
       [
        "Modelo OSI e funções das camadas",
        "t05-osi"
       ],
       [
        "Modelo TCP/IP e funções das camadas",
        "t05-tcpip"
       ],
       [
        "Protocolos das camadas",
        "t05-transporte",
        "t05-ethernet",
        "t05-tcpip"
       ]
      ],
      "partes": [
       {
        "nome": "Como as redes conversam",
        "topicos": [
         "t05-tipos",
         "t05-osi",
         "t05-tcpip"
        ]
       },
       {
        "nome": "Transporte e Ethernet",
        "topicos": [
         "t05-transporte",
         "t05-ethernet"
        ]
       },
       {
        "nome": "Equipamentos e cabos",
        "topicos": [
         "t05-equip",
         "t05-topologias",
         "t05-cobre",
         "t05-fibra"
        ]
       }
      ],
      "filhos": "t05"
     },
     {
      "id": "t06",
      "nome": "06. IPv4/IPv6, Sub-redes, Roteamento, VLAN, NAT, VPN e Wi-Fi",
      "nomeCurto": "IP, sub-redes e Wi-Fi",
      "edital": "Endereçamento IPv4 e IPv6; máscaras, prefixos e cálculo de sub-redes; noções de roteamento, VLAN, NAT e VPN; IEEE 802.11, configuração e segurança WPA2/WPA3; diagnóstico de conectividade.",
      "caiu": {
       "UFMS 2018": [
        46,
        58
       ],
       "UFMS 2020": [
        34,
        47
       ],
       "UFMS 2022": [
        55,
        60
       ],
       "UFGD 2025 Infra": [
        30,
        32,
        38,
        40
       ]
      },
      "resumo": "É a segunda metade do item 3 do edital. A FAPEC cobrou 10 questões, e metade é conta de sub-rede ou reconhecimento de IP. IPv6, VLAN e diagnóstico de conectividade ainda não caíram nas provas analisadas, mas são citados pelo nome no edital, então estão explicados por completo.",
      "cobertura": [
       [
        "Endereçamento IPv4",
        "t06-ipv4"
       ],
       [
        "Endereçamento IPv6",
        "t06-ipv6"
       ],
       [
        "Máscaras e prefixos",
        "t06-mascara"
       ],
       [
        "Cálculo de sub-redes IPv4",
        "t06-sub"
       ],
       [
        "Noções de roteamento",
        "t06-rotas"
       ],
       [
        "Noções de VLAN",
        "t06-vlan"
       ],
       [
        "Noções de NAT e VPN",
        "t06-natvpn"
       ],
       [
        "Fundamentos dos padrões IEEE 802.11",
        "t06-wifi"
       ],
       [
        "Parâmetros de configuração do Wi-Fi",
        "t06-wifi",
        "t06-wifiseg"
       ],
       [
        "Segurança WPA2 e WPA3",
        "t06-wifiseg"
       ],
       [
        "Ferramentas e procedimentos de diagnóstico de conectividade",
        "t06-diag"
       ]
      ],
      "partes": [
       {
        "nome": "IPv4 e sub-redes",
        "topicos": [
         "t06-ipv4",
         "t06-mascara",
         "t06-sub"
        ]
       },
       {
        "nome": "Caminho entre redes",
        "topicos": [
         "t06-rotas",
         "t06-natvpn"
        ]
       },
       {
        "nome": "IPv6 e VLAN",
        "topicos": [
         "t06-ipv6",
         "t06-vlan"
        ]
       },
       {
        "nome": "Wi-Fi e diagnóstico",
        "topicos": [
         "t06-wifi",
         "t06-wifiseg",
         "t06-diag"
        ]
       }
      ],
      "filhos": "t06"
     }
    ]
   },
   {
    "id": "t04",
    "nome": "04. Administração Windows/Linux, Diretórios, Virtualização e Nuvem",
    "nomeCurto": "Windows, Linux e nuvem",
    "edital": "Instalação e configuração de Windows e Linux; particionamento e formatação; usuários, grupos, permissões e compartilhamentos; serviços e registros de eventos; domínio, serviços de diretório e políticas; acesso remoto; virtualização; IaaS, PaaS e SaaS.",
    "caiu": {
     "UFMS 2018": [
      59
     ],
     "UFMS 2020": [
      37,
      53,
      55
     ],
     "UFMS 2022": [
      59
     ],
     "UFGD 2025 Infra": [
      27,
      29,
      39
     ],
     "UFGD 2025 Sup": [
      29,
      48,
      50
     ]
    },
    "resumo": "É a segunda parte do item 2 do edital e a mais extensa de TI. A FAPEC cobrou 10 questões, com permissões do Linux na frente. Permissões NTFS, acesso remoto, virtualização e nuvem são citados pelo nome no edital e ainda não caíram, então são fortes candidatos.",
    "cobertura": [
     [
      "Instalação e configuração de Windows e Linux, em estações e servidores",
      "t04-inst",
      "t04-terminal"
     ],
     [
      "Particionamento, formatação e gerenciamento de armazenamento",
      "t04-discos"
     ],
     [
      "Usuários, grupos e permissões",
      "t04-permlinux",
      "t04-permwin"
     ],
     [
      "Compartilhamentos",
      "t04-permwin"
     ],
     [
      "Instalação e atualização de programas",
      "t04-prog"
     ],
     [
      "Serviços e registros de eventos",
      "t04-prog"
     ],
     [
      "Domínio e serviços de diretório",
      "t04-dominio"
     ],
     [
      "Autenticação centralizada e políticas de acesso",
      "t04-dominio"
     ],
     [
      "Acesso remoto",
      "t04-remoto"
     ],
     [
      "Virtualização",
      "t04-virt"
     ],
     [
      "Computação em nuvem: IaaS, PaaS e SaaS",
      "t04-nuvem"
     ]
    ],
    "partes": [
     {
      "nome": "Instalação e discos",
      "topicos": [
       "t04-inst",
       "t04-discos"
      ]
     },
     {
      "nome": "Linux no terminal",
      "topicos": [
       "t04-terminal",
       "t04-permlinux"
      ]
     },
     {
      "nome": "Programas, serviços e contas",
      "topicos": [
       "t04-prog",
       "t04-permwin"
      ]
     },
     {
      "nome": "Servidores, domínio e nuvem",
      "topicos": [
       "t04-virt",
       "t04-dominio",
       "t04-remoto",
       "t04-nuvem"
      ]
     }
    ],
    "filhos": "t04"
   },
   {
    "id": "t07",
    "nome": "07. Serviços de Rede",
    "nomeCurto": "Serviços de rede",
    "edital": "Conceitos, funcionamento, parâmetros básicos de configuração e diagnóstico de DNS, DHCP, HTTP/HTTPS, correio eletrônico, SSH e transferência de arquivos por FTP e SFTP; protocolos SMTP, POP3 e IMAP; compartilhamento de arquivos e impressoras; controle de acesso a recursos de rede; noções de monitoramento.",
    "caiu": {
     "UFMS 2018": [
      45,
      57,
      60
     ],
     "UFMS 2020": [
      36,
      56,
      60
     ],
     "UFMS 2022": [
      53,
      56,
      57
     ],
     "UFGD 2025 Infra": [
      15,
      33,
      37
     ],
     "UFGD 2025 Sup": [
      36
     ]
    },
    "resumo": "É o item 4 do edital, com conteúdo completo neste mapa. A FAPEC cobrou 13 questões em 5 provas, com DNS (5) e HTTP/HTTPS (4) na frente. Ela gosta de três coisas: associar protocolo com camada ou porta, julgar afirmativas I, II e III, e achar o item que NÃO pertence ao grupo.",
    "cobertura": [
     [
      "DNS",
      "t07-dns"
     ],
     [
      "DHCP",
      "t07-dhcp"
     ],
     [
      "HTTP e HTTPS",
      "t07-http"
     ],
     [
      "Correio eletrônico: SMTP, POP3 e IMAP",
      "t07-email"
     ],
     [
      "SSH",
      "t07-ssh"
     ],
     [
      "FTP e SFTP",
      "t07-ftp"
     ],
     [
      "Compartilhamento de arquivos e impressoras",
      "t07-compart"
     ],
     [
      "Controle de acesso",
      "t07-acesso"
     ],
     [
      "Monitoramento de disponibilidade",
      "t07-monitor"
     ],
     [
      "Portas e camadas (base de todos)",
      "t07-portas"
     ]
    ],
    "partes": [
     {
      "nome": "Portas, nomes e endereços",
      "topicos": [
       "t07-portas",
       "t07-dns",
       "t07-dhcp"
      ]
     },
     {
      "nome": "Web e e-mail",
      "topicos": [
       "t07-http",
       "t07-email"
      ]
     },
     {
      "nome": "Acesso remoto e arquivos",
      "topicos": [
       "t07-ssh",
       "t07-ftp",
       "t07-compart"
      ]
     },
     {
      "nome": "Controle e monitoramento",
      "topicos": [
       "t07-acesso",
       "t07-monitor"
      ]
     }
    ],
    "filhos": "t07"
   },
   {
    "id": "ti-prog",
    "nome": "Algoritmos, Programação e Automação",
    "nomeCurto": "Programação",
    "filhos": [
     {
      "id": "t08",
      "nome": "08. Algoritmos, Estruturas de Dados e Linguagem C",
      "nomeCurto": "Algoritmos e C",
      "edital": "Lógica, algoritmos, pseudocódigo e fluxogramas; tipos, variáveis, operadores, condicionais e repetição; funções e arquivos; vetores, matrizes, listas, pilhas e filas; programação estruturada em C.",
      "caiu": {
       "UFMS 2018": [
        48,
        49
       ],
       "UFMS 2020": [
        35,
        43,
        45,
        50
       ],
       "UFMS 2022": [
        47,
        48,
        49,
        51,
        52
       ]
      },
      "resumo": "É a primeira parte do item 5 do edital. A FAPEC cobrou 11 questões, quase todas de duas formas: descobrir o que o código imprime ou reconhecer uma estrutura de dados. Pratique o teste de mesa. Vetores, laços e arquivos em C estão no edital e ainda não caíram sozinhos.",
      "cobertura": [
       [
        "Lógica de programação e algoritmos",
        "t08-logica"
       ],
       [
        "Pseudocódigo e fluxogramas",
        "t08-logica"
       ],
       [
        "Tipos de dados, variáveis, constantes, operadores e expressões",
        "t08-tipos"
       ],
       [
        "Estruturas condicionais e de repetição",
        "t08-controle"
       ],
       [
        "Funções e parâmetros",
        "t08-funcoes"
       ],
       [
        "Manipulação de arquivos",
        "t08-carq"
       ],
       [
        "Vetores e matrizes",
        "t08-vetores"
       ],
       [
        "Listas, pilhas e filas",
        "t08-listas"
       ],
       [
        "C: entrada e saída, operadores e estruturas de controle",
        "t08-cbase",
        "t08-controle"
       ],
       [
        "C: funções, vetores e matrizes",
        "t08-funcoes",
        "t08-vetores",
        "t08-ponteiros"
       ],
       [
        "C: arquivos",
        "t08-carq"
       ],
       [
        "Fora do edital, mas já cobrado: árvores e grafos",
        "t08-arvores"
       ]
      ],
      "partes": [
       {
        "nome": "Base da programação",
        "topicos": [
         "t08-logica",
         "t08-tipos",
         "t08-cbase"
        ]
       },
       {
        "nome": "Controle e funções",
        "topicos": [
         "t08-controle",
         "t08-funcoes"
        ]
       },
       {
        "nome": "Vetores e ponteiros",
        "topicos": [
         "t08-vetores",
         "t08-ponteiros"
        ]
       },
       {
        "nome": "Estruturas de dados e arquivos",
        "topicos": [
         "t08-listas",
         "t08-arvores",
         "t08-carq"
        ]
       }
      ],
      "filhos": "t08"
     },
     {
      "id": "t09",
      "nome": "09. Orientação a Objetos, Bash e PowerShell",
      "nomeCurto": "POO e scripts",
      "edital": "Classes, objetos, atributos, métodos, encapsulamento, herança e polimorfismo; scripts em Bash e PowerShell; automação de tarefas de administração.",
      "caiu": {
       "UFMS 2018": [
        47,
        50
       ],
       "UFMS 2020": [
        33,
        38,
        41,
        51,
        54
       ],
       "UFMS 2022": [
        50
       ],
       "UFGD 2025 Sup": [
        45
       ]
      },
      "resumo": "É a segunda parte do item 5 do edital. A FAPEC cobrou 9 questões válidas. O gosto da banca é julgar frases sobre POO e ler scripts curtos. Automação de usuários e serviços está escrita no edital e ainda não caiu.",
      "cobertura": [
       [
        "Classes, objetos, atributos e métodos",
        "t09-classes"
       ],
       [
        "Encapsulamento, herança e polimorfismo",
        "t09-pilares",
        "t09-relacoes"
       ],
       [
        "Bash: variáveis e operadores",
        "t09-bash",
        "t09-bash2"
       ],
       [
        "Bash: condicionais, repetição e funções",
        "t09-bash2"
       ],
       [
        "PowerShell: variáveis, operadores, estruturas e funções",
        "t09-ps"
       ],
       [
        "Manipulação de arquivos e execução de comandos",
        "t09-ps",
        "t09-bash2"
       ],
       [
        "Automação da administração de usuários e serviços",
        "t09-autom"
       ]
      ],
      "partes": [
       {
        "nome": "Orientação a objetos",
        "topicos": [
         "t09-classes",
         "t09-pilares",
         "t09-relacoes"
        ]
       },
       {
        "nome": "Bash",
        "topicos": [
         "t09-bash",
         "t09-bash2"
        ]
       },
       {
        "nome": "PowerShell e automação",
        "topicos": [
         "t09-ps",
         "t09-autom"
        ]
       }
      ],
      "filhos": "t09"
     }
    ]
   },
   {
    "id": "t10",
    "nome": "10. Bancos de Dados",
    "nomeCurto": "Banco de dados",
    "edital": "SGBD; modelo relacional; entidades, atributos, relacionamentos, chaves; integridade referencial; 1FN, 2FN e 3FN; modelagem conceitual e lógica; SQL: tabelas, registros, filtros, ordenação, agrupamento, agregação e junções; transações, controle de acesso, cópia de segurança e restauração.",
    "caiu": {},
    "resumo": "É o item 6 inteiro do edital. Nenhuma das 5 provas da FAPEC analisadas cobrou banco de dados, mas ele ganhou um item só para ele no edital de 2026, então a chance de cair é alta. O maior rendimento está em SQL (SELECT, JOIN e GROUP BY), chaves e normalização.",
    "cobertura": [
     [
      "Conceitos de banco de dados e SGBD",
      "t10-sgbd"
     ],
     [
      "Modelo relacional",
      "t10-relacional"
     ],
     [
      "Entidades, atributos e relacionamentos",
      "t10-der"
     ],
     [
      "Chaves primárias e estrangeiras",
      "t10-relacional"
     ],
     [
      "Integridade referencial",
      "t10-relacional"
     ],
     [
      "Normalização: 1FN, 2FN e 3FN",
      "t10-normal"
     ],
     [
      "Modelagem conceitual e lógica",
      "t10-der"
     ],
     [
      "Diagrama entidade-relacionamento",
      "t10-der"
     ],
     [
      "SQL: criar e alterar tabelas, inserir, atualizar e excluir",
      "t10-ddl"
     ],
     [
      "SQL: filtros e ordenação",
      "t10-select"
     ],
     [
      "SQL: agrupamento e agregação",
      "t10-group"
     ],
     [
      "SQL: junções",
      "t10-join"
     ],
     [
      "Transações",
      "t10-trans"
     ],
     [
      "Controle de acesso, cópia e restauração",
      "t10-admin"
     ]
    ],
    "partes": [
     {
      "nome": "Modelagem do banco",
      "topicos": [
       "t10-sgbd",
       "t10-relacional",
       "t10-der",
       "t10-normal"
      ]
     },
     {
      "nome": "Linguagem SQL",
      "topicos": [
       "t10-ddl",
       "t10-select",
       "t10-group",
       "t10-join"
      ]
     },
     {
      "nome": "Transações e administração",
      "topicos": [
       "t10-trans",
       "t10-admin"
      ]
     }
    ],
    "filhos": "t10"
   },
   {
    "id": "t11",
    "nome": "11. Segurança da Informação e LGPD",
    "nomeCurto": "Segurança e LGPD",
    "edital": "Confidencialidade, integridade, disponibilidade e autenticidade; ameaças, malware, phishing e engenharia social; antivírus e firewall; MFA, senhas e menor privilégio; criptografia e certificados; backup; incidentes; Lei nº 13.709/2018.",
    "caiu": {
     "UFGD 2025 Infra": [
      31,
      35
     ],
     "UFGD 2025 Sup": [
      37,
      43,
      44
     ]
    },
    "resumo": "É o item 7 inteiro do edital. A FAPEC cobrou 5 questões, todas em 2025, então o assunto está em alta. Nelas só apareceram pilares, classificação, hash, autenticação e credenciais. Malware, phishing, firewall, backup e LGPD estão escritos no edital, são os preferidos de outras bancas e ainda não caíram aqui.",
    "cobertura": [
     [
      "Confidencialidade, integridade, disponibilidade e autenticidade",
      "t11-pilares"
     ],
     [
      "Ameaças e vulnerabilidades",
      "t11-pilares",
      "t11-golpes"
     ],
     [
      "Códigos maliciosos",
      "t11-malware"
     ],
     [
      "Phishing e engenharia social",
      "t11-golpes"
     ],
     [
      "Atualizações, antivírus e firewall",
      "t11-defesa"
     ],
     [
      "Proteção de dispositivos",
      "t11-defesa"
     ],
     [
      "Autenticação multifator e senhas",
      "t11-acesso"
     ],
     [
      "Controle de acesso e menor privilégio",
      "t11-acesso"
     ],
     [
      "Criptografia, certificados digitais e conexões seguras",
      "t11-cripto"
     ],
     [
      "Backup: tipos, periodicidade, armazenamento e testes de restauração",
      "t11-backup"
     ],
     [
      "Identificação, registro e encaminhamento de incidentes",
      "t11-incidentes"
     ],
     [
      "LGPD: princípios e bases legais",
      "t11-lgpd1"
     ],
     [
      "LGPD: tratamento de dados pessoais e sensíveis",
      "t11-lgpd1"
     ],
     [
      "LGPD: controle de acesso, compartilhamento e segurança",
      "t11-lgpd2"
     ]
    ],
    "partes": [
     {
      "nome": "Princípios e ameaças",
      "topicos": [
       "t11-pilares",
       "t11-malware",
       "t11-golpes"
      ]
     },
     {
      "nome": "Proteção",
      "topicos": [
       "t11-defesa",
       "t11-acesso",
       "t11-cripto"
      ]
     },
     {
      "nome": "Backup e incidentes",
      "topicos": [
       "t11-backup",
       "t11-incidentes"
      ]
     },
     {
      "nome": "LGPD",
      "topicos": [
       "t11-lgpd1",
       "t11-lgpd2"
      ]
     }
    ],
    "filhos": "t11"
   },
   {
    "id": "t12",
    "nome": "12. Suporte Técnico e Organização dos Serviços de TI",
    "nomeCurto": "Suporte e chamados",
    "edital": "Atendimento ao usuário; incidente e requisição de serviço; registro, priorização e escalonamento de chamados; ferramentas de suporte e acesso remoto; inventário; licenças; documentação; base de conhecimento; problemas, mudanças e níveis de serviço.",
    "caiu": {
     "UFGD 2025 Sup": [
      38,
      39,
      40,
      41,
      42
     ]
    },
    "resumo": "É o item 8 inteiro do edital. A FAPEC cobrou 5 questões, todas em 2025, sobre atendimento, treinamento e chamados, e nelas as alternativas erradas costumam ter palavras absolutas. Incidente e requisição, SLA, problemas, mudanças e licenças estão no edital com esses nomes e ainda não caíram.",
    "cobertura": [
     [
      "Atendimento ao usuário, comunicação e orientação técnica",
      "t12-atend"
     ],
     [
      "Incidente e requisição de serviço",
      "t12-tipos"
     ],
     [
      "Registro, classificação, priorização e acompanhamento de chamados",
      "t12-chamado"
     ],
     [
      "Solução e escalonamento de chamados",
      "t12-chamado"
     ],
     [
      "Ferramentas de suporte e acesso remoto",
      "t12-ferr"
     ],
     [
      "Diagnóstico de hardware, software e conectividade",
      "t12-ferr"
     ],
     [
      "Inventário de equipamentos",
      "t12-invent"
     ],
     [
      "Licenças de software",
      "t12-invent"
     ],
     [
      "Documentação técnica",
      "t12-doc"
     ],
     [
      "Bases de conhecimento",
      "t12-doc"
     ],
     [
      "Gestão de problemas e mudanças",
      "t12-probmud"
     ],
     [
      "Níveis de serviço",
      "t12-sla"
     ]
    ],
    "partes": [
     {
      "nome": "Atendimento e tipos de chamado",
      "topicos": [
       "t12-atend",
       "t12-tipos"
      ]
     },
     {
      "nome": "Chamados, prazos e mudanças",
      "topicos": [
       "t12-chamado",
       "t12-sla",
       "t12-probmud"
      ]
     },
     {
      "nome": "Documentação, inventário e ferramentas",
      "topicos": [
       "t12-doc",
       "t12-invent",
       "t12-ferr"
      ]
     }
    ],
    "filhos": "t12"
   }
  ]
 },
 {
  "id": "rl",
  "nome": "Raciocínio Lógico",
  "nomeCurto": "Raciocínio lógico",
  "pontos": 20,
  "questoesProva": 10,
  "cor": "#6b5c94",
  "resumo": "São 10 questões de 2 pontos. Só as provas da UFMS de 2018 e 2022 tiveram essa área. Porcentagem, proporção e sequências dominaram, e lógica proposicional cresceu em 2022.",
  "filhos": [
   {
    "id": "t20",
    "nome": "20. Lógica Proposicional e Tabelas-Verdade",
    "nomeCurto": "Tabela-verdade",
    "edital": "Proposições, valores lógicos, sentenças abertas, conectivos, tabelas-verdade, tautologia, contradição e contingência.",
    "caiu": {
     "UFMS 2022": [
      32,
      35,
      36
     ]
    },
    "resumo": "Este tema é a base de Raciocínio Lógico: negação, equivalências e argumentos usam tudo daqui. Na FAPEC, a UFMS 2022 trouxe 3 questões: quantificadores, tabela-verdade e valor de proposições compostas. Se o tempo for curto, comece pelo condicional e por montar a tabela.",
    "cobertura": [
     [
      "Proposições e valores lógicos",
      "t20-prop"
     ],
     [
      "Sentenças abertas",
      "t20-aberta"
     ],
     [
      "Conectivos lógicos, símbolos e tradução",
      "t20-simples"
     ],
     [
      "Negação, conjunção e disjunções",
      "t20-eou"
     ],
     [
      "Condicional",
      "t20-cond"
     ],
     [
      "Bicondicional",
      "t20-bic"
     ],
     [
      "Tabelas-verdade",
      "t20-tabela"
     ],
     [
      "Valor lógico de proposições compostas",
      "t20-valor"
     ],
     [
      "Tautologia, contradição e contingência",
      "t20-tauto"
     ]
    ],
    "partes": [
     {
      "nome": "Proposições",
      "topicos": [
       "t20-prop",
       "t20-aberta",
       "t20-simples"
      ]
     },
     {
      "nome": "Conectivos",
      "topicos": [
       "t20-eou",
       "t20-cond",
       "t20-bic"
      ]
     },
     {
      "nome": "Tabela-verdade",
      "topicos": [
       "t20-tabela",
       "t20-valor",
       "t20-tauto"
      ]
     }
    ],
    "filhos": "t20"
   },
   {
    "id": "t21",
    "nome": "21. Negação, Equivalências e Implicações",
    "nomeCurto": "Negação e equivalência",
    "edital": "Negação de proposições. Equivalências e implicações lógicas.",
    "caiu": {
     "UFMS 2018": [
      23
     ]
    },
    "resumo": "Aqui se aprende a dizer o contrário de uma frase (negação) e a dizer o mesmo com outras palavras (equivalência). Na FAPEC, a UFMS 2018 cobrou a negação de um \"e\". Se o tempo for curto, decore três coisas: De Morgan, a negação do \"se, então\" e a contrapositiva.",
    "cobertura": [
     [
      "Negação de proposições simples",
      "t21-simples"
     ],
     [
      "Negação de proposições compostas com e, ou",
      "t21-morgan"
     ],
     [
      "Negação do condicional",
      "t21-cond"
     ],
     [
      "Negação do bicondicional e do ou exclusivo",
      "t21-bic"
     ],
     [
      "Negação de proposições com quantificadores",
      "t21-quant"
     ],
     [
      "Equivalências lógicas, definição e propriedades",
      "t21-equiv"
     ],
     [
      "Equivalências do condicional",
      "t21-contra"
     ],
     [
      "Demais equivalências",
      "t21-outras"
     ],
     [
      "Implicações lógicas",
      "t21-impl"
     ]
    ],
    "partes": [
     {
      "nome": "Primeiras regras",
      "topicos": [
       "t21-simples",
       "t21-equiv"
      ]
     },
     {
      "nome": "Negações",
      "topicos": [
       "t21-morgan",
       "t21-cond",
       "t21-bic",
       "t21-quant"
      ]
     },
     {
      "nome": "Equivalências e implicação",
      "topicos": [
       "t21-contra",
       "t21-outras",
       "t21-impl"
      ]
     }
    ],
    "filhos": "t21"
   },
   {
    "id": "t22",
    "nome": "22. Argumentação Lógica e Inferências",
    "nomeCurto": "Argumentos",
    "edital": "Validade de argumentos, inferências e conclusões.",
    "caiu": {}
   },
   {
    "id": "t23",
    "nome": "23. Diagramas Lógicos e Conjuntos",
    "nomeCurto": "Conjuntos",
    "edital": "Diagramas lógicos e operações com conjuntos.",
    "caiu": {
     "UFMS 2018": [
      24
     ]
    }
   },
   {
    "id": "t24",
    "nome": "24. Sequências, Orientação e Associação",
    "nomeCurto": "Sequências",
    "edital": "Sequências numéricas, alfabéticas e figurais. Orientação espacial e temporal. Relações entre pessoas, objetos, lugares e situações.",
    "caiu": {
     "UFMS 2018": [
      19,
      20,
      22
     ],
     "UFMS 2022": [
      33
     ]
    }
   },
   {
    "id": "t25",
    "nome": "25. Contagem e Análise Combinatória",
    "nomeCurto": "Combinatória",
    "edital": "Princípio fundamental da contagem. Arranjos, permutações e combinações.",
    "caiu": {
     "UFMS 2022": [
      34
     ]
    }
   },
   {
    "id": "t26",
    "nome": "26. Probabilidade, Proporção e Porcentagem",
    "nomeCurto": "Porcentagem e proporção",
    "resumo": "É o tema de Raciocínio Lógico que mais caiu: 8 questões da FAPEC em 2 provas, 5 em 2018 e 3 em 2022. Comece por aumentos e descontos, porcentagem e regra de três. Probabilidade caiu uma vez, com conjuntos, e as outras regras dela estão no edital. Aqui também há 10 questões de outras federais para treinar.",
    "edital": "Probabilidade. Razões, proporções e porcentagem.",
    "caiu": {
     "UFMS 2018": [
      16,
      17,
      18,
      21,
      25
     ],
     "UFMS 2022": [
      37,
      39,
      40
     ]
    },
    "cobertura": [
     [
      "Porcentagem",
      "t26-porc",
      "t26-var",
      "t26-juros"
     ],
     [
      "Razões",
      "t26-razao",
      "t26-unid"
     ],
     [
      "Proporções",
      "t26-prop",
      "t26-regra"
     ],
     [
      "Probabilidade",
      "t26-prob",
      "t26-eou",
      "t26-comb"
     ]
    ],
    "partes": [
     {
      "nome": "Razão, proporção e unidades",
      "topicos": [
       "t26-razao",
       "t26-prop",
       "t26-regra",
       "t26-unid"
      ]
     },
     {
      "nome": "Porcentagem e juros",
      "topicos": [
       "t26-porc",
       "t26-var",
       "t26-juros"
      ]
     },
     {
      "nome": "Probabilidade",
      "topicos": [
       "t26-prob",
       "t26-eou",
       "t26-comb"
      ]
     }
    ],
    "filhos": "t26"
   }
  ]
 },
 {
  "id": "leg",
  "nome": "Legislação",
  "nomeCurto": "Legislação",
  "pontos": 20,
  "questoesProva": 10,
  "cor": "#4c4070",
  "resumo": "São 10 questões de 2 pontos. A Lei 8.112 e as normas internas da UFMS concentram quase tudo que já caiu. Atenção: as provas antigas usaram versões anteriores do Estatuto, do Regimento e do Código de Ética, então estude sempre pelo texto atual.",
  "filhos": [
   {
    "id": "t13",
    "nome": "13. Constituição Federal, arts. 37 a 41",
    "nomeCurto": "CF arts. 37 a 41",
    "edital": "Constituição de 1988: Administração Pública (arts. 37 a 41).",
    "caiu": {
     "UFMS 2018, Assistente em Administração": [
      44,
      48
     ]
    },
    "resumo": "O edital pede os arts. 37 a 41 inteiros. As provas de TI da FAPEC não cobraram, mas a prova de Assistente em Administração da UFMS 2018 trouxe duas: mandato eletivo e acumulação de cargos. O texto mudou bastante em 2025 e 2026, então desconfie de material antigo. Esta explicação usa a Constituição como estava no Planalto em 28/12/2026.",
    "cobertura": [
     [
      "Princípios e publicidade oficial (art. 37, caput e § 1º)",
      "t13-princ"
     ],
     [
      "Acesso, concurso, confiança, comissão e temporários (art. 37, I a V, VIII, IX e § 2º)",
      "t13-ingresso"
     ],
     [
      "Sindicato e greve (art. 37, VI e VII)",
      "t13-ingresso"
     ],
     [
      "Remuneração e teto (art. 37, X a XV, §§ 9º, 11 e 12)",
      "t13-remun"
     ],
     [
      "Acumulação de cargos (art. 37, XVI, XVII e § 10)",
      "t13-acum"
     ],
     [
      "Entidades, licitação e administração tributária (art. 37, XVIII a XXII)",
      "t13-entid"
     ],
     [
      "Usuário, contrato de metas, avaliação de políticas e serviços compartilhados (art. 37, §§ 3º, 7º, 8º, 16 e 19)",
      "t13-entid"
     ],
     [
      "Improbidade, prescrição e responsabilidade civil (art. 37, §§ 4º a 6º)",
      "t13-resp"
     ],
     [
      "Readaptação (art. 37, § 13)",
      "t13-regime"
     ],
     [
      "Mandato eletivo (art. 38)",
      "t13-mandato"
     ],
     [
      "Política de pessoal, subsídio e direitos (art. 39)",
      "t13-regime"
     ],
     [
      "Previdência do servidor (art. 40 e art. 37, §§ 14 e 15)",
      "t13-prev"
     ],
     [
      "Estabilidade (art. 41)",
      "t13-estab"
     ]
    ],
    "partes": [
     {
      "nome": "Princípios e estrutura",
      "topicos": [
       "t13-princ",
       "t13-entid"
      ]
     },
     {
      "nome": "O servidor e o cargo",
      "topicos": [
       "t13-ingresso",
       "t13-estab",
       "t13-regime"
      ]
     },
     {
      "nome": "Remuneração, acumulação e mandato",
      "topicos": [
       "t13-remun",
       "t13-acum",
       "t13-mandato"
      ]
     },
     {
      "nome": "Previdência e responsabilidade",
      "topicos": [
       "t13-prev",
       "t13-resp"
      ]
     }
    ],
    "filhos": "t13"
   },
   {
    "id": "t14",
    "nome": "14. Regime Jurídico Único, Lei nº 8.112/1990",
    "nomeCurto": "Lei 8.112",
    "edital": "Regime Jurídico dos Servidores Públicos Civis da União, das Autarquias e das Fundações Públicas Federais, e suas alterações.",
    "caiu": {
     "UFMS 2018": [
      33,
      36,
      37
     ],
     "UFMS 2020": [
      21,
      25
     ],
     "UFMS 2022": [
      16,
      17
     ],
     "UFGD 2025 Infra": [
      11,
      12
     ]
    }
   },
   {
    "id": "t15",
    "nome": "15. Processo Administrativo, Lei nº 9.784/1999",
    "nomeCurto": "Lei 9.784",
    "edital": "Processo Administrativo no âmbito da Administração Pública Federal, e suas alterações.",
    "caiu": {
     "UFGD 2025 Infra": [
      13
     ]
    }
   },
   {
    "id": "t16",
    "nome": "16. Marco Legal de CT&I, Decreto nº 9.283/2018",
    "nomeCurto": "Marco de CT&I",
    "edital": "Marco Legal de Ciência, Tecnologia e Inovação, e suas alterações.",
    "caiu": {}
   },
   {
    "id": "t17",
    "nome": "17. Estatuto da UFMS, Resolução nº 93-Coun/2021",
    "nomeCurto": "Estatuto UFMS",
    "edital": "Estatuto da Universidade Federal de Mato Grosso do Sul (PDF na pasta do projeto).",
    "caiu": {
     "UFMS 2018": [
      31
     ],
     "UFMS 2020": [
      29,
      30
     ],
     "UFMS 2022": [
      19,
      20,
      21
     ]
    }
   },
   {
    "id": "t18",
    "nome": "18. Regimento Geral da UFMS, Resolução nº 137-Coun/2021",
    "nomeCurto": "Regimento UFMS",
    "edital": "Regimento Geral da UFMS (PDF na pasta do projeto).",
    "caiu": {
     "UFMS 2018": [
      38
     ],
     "UFMS 2020": [
      22,
      28
     ],
     "UFMS 2022": [
      22
     ]
    }
   },
   {
    "id": "t19",
    "nome": "19. Código de Ética dos Servidores da UFMS",
    "nomeCurto": "Código de Ética",
    "edital": "O edital cita \"Resolução nº 426-Coun/UFMS, de 1º de abril de 2026\". A versão que consultei é a Resolução nº 496. Confira qual vale antes de estudar.",
    "caiu": {
     "UFMS 2018": [
      32
     ],
     "UFMS 2020": [
      23,
      24
     ],
     "UFMS 2022": [
      23,
      24,
      25
     ]
    }
   }
  ]
 },
 {
  "id": "pt",
  "nome": "Língua Portuguesa",
  "nomeCurto": "Português",
  "pontos": 15,
  "questoesProva": 15,
  "cor": "#41375f",
  "resumo": "São 15 questões de 1 ponto. Concordância, regência e crase lideram com folga, seguidas de interpretação. A FAPEC costuma misturar vários assuntos na mesma questão.",
  "filhos": [
   {
    "id": "t27",
    "nome": "27. Interpretação, Gêneros e Funções da Linguagem",
    "nomeCurto": "Interpretação",
    "edital": "Compreensão e interpretação de textos. Gêneros e tipos textuais. Funções da linguagem.",
    "caiu": {
     "UFMS 2018": [
      1
     ],
     "UFMS 2020": [
      1,
      2,
      12,
      14,
      15
     ],
     "UFMS 2022": [
      1,
      2,
      3
     ],
     "UFGD 2025 Infra": [
      5
     ]
    }
   },
   {
    "id": "t28",
    "nome": "28. Coesão, Coerência e Semântica",
    "nomeCurto": "Coesão e semântica",
    "edital": "Coesão e coerência. Sinonímia, antonímia, polissemia, paronímia, homonímia. Sentido próprio e figurado.",
    "caiu": {
     "UFMS 2018": [
      6,
      11
     ],
     "UFMS 2020": [
      4,
      9
     ],
     "UFMS 2022": [
      4,
      6
     ],
     "UFGD 2025 Infra": [
      1,
      3
     ]
    }
   },
   {
    "id": "t29",
    "nome": "29. Ortografia e Acentuação",
    "nomeCurto": "Ortografia e acentos",
    "edital": "Ortografia oficial, hífen, maiúsculas e minúsculas, conforme o Acordo Ortográfico. Acentuação gráfica.",
    "caiu": {
     "UFMS 2018": [
      9,
      10
     ],
     "UFMS 2020": [
      5,
      18,
      20
     ],
     "UFMS 2022": [
      5
     ],
     "UFGD 2025 Infra": [
      7
     ]
    }
   },
   {
    "id": "t30",
    "nome": "30. Formação de Palavras e Classes Gramaticais",
    "nomeCurto": "Classes de palavras",
    "edital": "Classes de palavras: identificação, classificação, flexão e emprego. Estrutura e formação de palavras.",
    "caiu": {
     "UFMS 2018": [
      4,
      5
     ],
     "UFMS 2020": [
      3
     ],
     "UFMS 2022": [
      7
     ],
     "UFGD 2025 Infra": [
      4
     ]
    }
   },
   {
    "id": "t31",
    "nome": "31. Sintaxe da Oração e do Período",
    "nomeCurto": "Sintaxe",
    "edital": "Termos da oração. Coordenação e subordinação. Orações reduzidas.",
    "caiu": {
     "UFMS 2018": [
      2,
      7
     ],
     "UFMS 2020": [
      8
     ],
     "UFMS 2022": [
      8,
      15
     ]
    }
   },
   {
    "id": "t32",
    "nome": "32. Concordância, Regência e Crase",
    "nomeCurto": "Concordância e crase",
    "edital": "Concordância verbal e nominal. Regência verbal e nominal. Emprego do sinal indicativo de crase.",
    "caiu": {
     "UFMS 2018": [
      3,
      8,
      12,
      13,
      15
     ],
     "UFMS 2020": [
      6,
      7,
      11,
      17,
      19
     ],
     "UFMS 2022": [
      9,
      10,
      11,
      12
     ],
     "UFGD 2025 Infra": [
      6
     ]
    }
   },
   {
    "id": "t33",
    "nome": "33. Verbos, Colocação Pronominal e Pontuação",
    "nomeCurto": "Verbos e pontuação",
    "edital": "Emprego dos tempos e modos verbais. Colocação pronominal. Pontuação.",
    "caiu": {
     "UFMS 2018": [
      14
     ],
     "UFMS 2020": [
      10,
      13,
      16
     ],
     "UFMS 2022": [
      13,
      14
     ],
     "UFGD 2025 Infra": [
      2
     ]
    }
   }
  ]
 },
 {
  "id": "en",
  "nome": "Língua Inglesa",
  "nomeCurto": "Inglês",
  "pontos": 5,
  "questoesProva": 5,
  "cor": "#372f4f",
  "resumo": "São 5 questões de 1 ponto. Vale pouco, mas zerar elimina. Só a prova UFMS 2022 cobrou inglês, com um texto e 5 questões.",
  "filhos": [
   {
    "id": "t34",
    "nome": "34. Interpretação de Textos em Inglês",
    "nomeCurto": "Leitura",
    "edital": "Sentido global do texto, localização de determinada ideia, palavras cognatas.",
    "caiu": {
     "UFMS 2022": [
      26,
      27
     ]
    }
   },
   {
    "id": "t35",
    "nome": "35. Vocabulário e Gramática Funcional",
    "nomeCurto": "Vocabulário e gramática",
    "edital": "Vocabulário fundamental e aspectos gramaticais em nível funcional, como acessório à compreensão.",
    "caiu": {
     "UFMS 2022": [
      28,
      29,
      30
     ]
    }
   }
  ]
 }
];
