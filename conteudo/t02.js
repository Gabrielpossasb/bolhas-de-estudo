// 02. Hardware, Montagem, Manutenção e Firmware
window.TOPICOS.t02 = [
 {
  "id": "t02-compat",
  "nome": "Peças do computador e compatibilidade",
  "importancia": 9,
  "prioridade": "alta",
  "frase": "Uma peça só funciona se o encaixe, a tensão e o que a placa-mãe suporta combinarem.",
  "tabela": {
   "titulo": "Gerações de memória DDR para computador de mesa",
   "colunas": [
    "Geração",
    "Tensão",
    "Pinos do DIMM",
    "Taxa padrão"
   ],
   "linhas": [
    [
     "DDR2",
     "1,8 V",
     "240",
     "400 a 1.066 MT/s"
    ],
    [
     "DDR3",
     "1,5 V",
     "240",
     "800 a 2.133 MT/s"
    ],
    [
     "DDR4",
     "1,2 V",
     "288",
     "1.600 a 3.200 MT/s"
    ],
    [
     "DDR5",
     "1,1 V",
     "288",
     "a partir de 4.800 MT/s"
    ]
   ]
  },
  "exemplo": "<p>Um PC tem um pente DDR4 de 2.400 e recebe outro DDR4 de 3.200. Os dois funcionam, mas a <b>2.400</b>, a menor. Se o pente novo fosse DDR5, nem encaixaria, mesmo tendo os mesmos 288 pinos.</p>",
  "decorar": [
   "Intel e AMD têm soquetes diferentes.",
   "Cada geração DDR tem encaixe próprio e gasta menos energia que a anterior.",
   "DDR3 tem 240 pinos, DDR4 e DDR5 têm 288.",
   "Frequências misturadas: todos trabalham na menor.",
   "DIMM é de mesa, SO-DIMM é de notebook, ECC corrige erro."
  ],
  "pegadinhas": [
   "Dizer que DDR3 cabe em slot DDR4 se a frequência for menor. Não cabe.",
   "Dizer que toda fonte tem conectores universais. É preciso conferir.",
   "SRAM não é tipo de pente de memória. É a memória do cache.",
   "DDR3 não tem mais pinos que DDR4. Tem menos."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>O que a placa-mãe impõe a cada peça</figcaption><div class=\"partes\"><div class=\"am\"><code>Processador</code><span>mesmo soquete, chipset compatível e BIOS que o reconheça</span></div><div class=\"vd\"><code>Memória</code><span>mesma geração DDR, capacidade e frequência suportadas</span></div><div class=\"rx\"><code>Placa de vídeo</code><span>slot PCIe x16, espaço e fonte suficientes</span></div><div class=\"lj\"><code>Disco</code><span>porta SATA ou slot M.2 do tipo certo</span></div><div class=\"cz\"><code>Gabinete</code><span>ATX, Micro-ATX ou Mini-ITX</span></div></div></figure>"
   ],
   [
    4,
    "tab"
   ]
  ],
  "explicacao": "<p>A <b>placa-mãe</b> decide quase tudo. Ela define qual processador entra (pelo <b>soquete</b> e pelo <b>chipset</b>), qual memória aceita, quantos discos liga e o tamanho do gabinete. Antes de comprar qualquer peça, abra o manual dela.</p>\n<p><b>VRM</b> é o circuito da placa-mãe que ajusta a tensão do processador.</p>\n\n<p>Processadores <b>Intel e AMD usam soquetes diferentes</b> e não são trocáveis entre si. Mesmo dentro da mesma marca, cada geração pode ter soquete próprio. No tipo <b>PGA</b> os pinos ficam no processador, e no <b>LGA</b> ficam na placa.</p>\n<p><b>XMP</b> (Intel) e <b>EXPO</b> (AMD) são perfis na BIOS que ativam a frequência anunciada da memória.</p>\n\n<p>A <b>memória RAM</b> muda de encaixe a cada geração. O corte (chanfro) fica em outra posição, então um pente DDR3 <b>não entra</b> em slot DDR4. A frequência é mais flexível: um pente mais rápido trabalha na velocidade que a placa e os outros pentes aguentam, ou seja, na <b>menor</b>.</p>\n\n<p>Computadores de mesa usam módulos <b>DIMM</b>. Notebooks usam <b>SO-DIMM</b>, mais curtos. Servidores usam memória <b>ECC</b>, que corrige erros de um bit. Com dois pentes iguais nos slots certos, a placa ativa o <b>dual channel</b> e acessa os dois ao mesmo tempo.</p>\n\n<p>As placas de expansão entram em slots <b>PCI Express (PCIe)</b>, com tamanhos x1, x4, x8 e x16. Quanto mais vias, mais dados por segundo. Uma placa x1 funciona em um slot x16. A placa de vídeo costuma usar o x16.</p>\n<p><b>TDP</b> indica o calor que o cooler precisa dissipar. Processador forte com cooler fraco reduz a velocidade para não queimar. Um sistema de <b>32 bits</b> usa em geral até 4 GB de RAM. Instalar mais não ajuda se o sistema não for de 64 bits.</p>\n<p>Trocar o processador pode exigir <b>atualizar a BIOS antes</b>, com o processador antigo ainda na placa.</p>",
  "nomeCurto": "Compatibilidade",
  "fontes": [
   [
    "oficial",
    "Intel, perfil XMP de memória",
    "https://www.intel.com/content/www/us/en/gaming/extreme-memory-profile-xmp.html"
   ],
   [
    "educação",
    "Wikipédia em inglês, atualização da BIOS e microcódigo",
    "https://en.wikipedia.org/wiki/BIOS"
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
    "educação",
    "Wikipédia em inglês, eficiência de fontes 80 Plus",
    "https://en.wikipedia.org/wiki/80_Plus"
   ],
   [
    "oficial",
    "Intel, montagem de um computador",
    "https://www.intel.com/content/www/us/en/gaming/resources/how-to-build-a-gaming-pc.html"
   ],
   [
    "educação",
    "Wikipédia em inglês, pasta térmica",
    "https://en.wikipedia.org/wiki/Thermal_paste"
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
   },
   {
    "id": "pFTgWgb5wiM",
    "titulo": "Todas as peças do computador",
    "canal": "DuarttHub",
    "tempo": "8 min",
    "ano": 2025,
    "topicos": [
     "t02-compat"
    ],
    "mostra": "Visão geral rápida de cada componente."
   },
   {
    "id": "30BVkuex2Xo",
    "titulo": "Processador e placa-mãe são compatíveis?",
    "canal": "MW Informática",
    "tempo": "17 min",
    "ano": 2024,
    "topicos": [
     "t02-compat"
    ],
    "mostra": "Como conferir a compatibilidade antes de trocar ou comprar."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2018, Técnico de TI",
    "numero": 41,
    "resumo": "DDR3 e DDR4",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFGD 2025, Téc. TI Infraestrutura",
    "numero": 49,
    "resumo": "Compatibilidade de componentes",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Perfil de memória",
    "pergunta": "Um pente anunciado como DDR4 de 3600 MT/s aparece funcionando a 2133 MT/s em um computador compatível. Para usar a velocidade anunciada, o técnico deve:",
    "opcoes": [
     "substituir a bateria CR2032 por outra de maior tensão",
     "trocar o sistema de arquivos para NTFS",
     "formatar o SSD e reinstalar o sistema",
     "instalar um segundo cooler no gabinete",
     "ativar o perfil XMP na configuração da BIOS/UEFI"
    ],
    "resposta": 4,
    "porque": "Sem o perfil XMP (ou EXPO, na AMD), a memória usa a velocidade padrão, mais baixa.",
    "fonte": [
     "oficial",
     "Intel, perfil XMP de memória",
     "https://www.intel.com/content/www/us/en/gaming/extreme-memory-profile-xmp.html"
    ]
   },
   {
    "resumo": "Processador novo que não liga",
    "pergunta": "Uma placa-mãe tem o soquete certo para um processador recém-lançado, mas não liga com ele. Com o processador antigo, liga normalmente. A providência mais indicada é:",
    "opcoes": [
     "instalar o driver de vídeo mais recente no Windows",
     "converter o disco de MBR para GPT",
     "atualizar a BIOS usando o processador antigo e depois instalar o novo",
     "trocar a memória RAM por outra de geração diferente",
     "aumentar a tensão da fonte manualmente"
    ],
    "resposta": 2,
    "porque": "A BIOS antiga não conhece o processador novo. Por isso a atualização é feita antes da troca.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, atualização da BIOS e microcódigo",
     "https://en.wikipedia.org/wiki/BIOS"
    ]
   },
   {
    "resumo": "Tensão da DDR5",
    "pergunta": "A cada geração, a memória DDR trabalha com tensão menor. A tensão padrão da DDR4 é de 1,2 V, e a da DDR5 é de:",
    "opcoes": [
     "1,35 V",
     "1,5 V",
     "1,1 V",
     "1,8 V",
     "2,5 V"
    ],
    "resposta": 2,
    "porque": "A DDR5 baixou para 1,1 V. A DDR3 usa 1,5 V e a DDR2 usa 1,8 V.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, memória DDR5",
     "https://en.wikipedia.org/wiki/DDR5_SDRAM"
    ]
   },
   {
    "resumo": "Eficiência da fonte",
    "pergunta": "As peças de um computador consomem 400 W, e a fonte trabalha com 80% de eficiência nessa carga. A potência retirada da tomada é de:",
    "opcoes": [
     "500 W",
     "320 W",
     "400 W",
     "480 W",
     "720 W"
    ],
    "resposta": 0,
    "porque": "400 / 0,8 = 500 W. Os 100 W de diferença viram calor na fonte.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, eficiência de fontes 80 Plus",
     "https://en.wikipedia.org/wiki/80_Plus"
    ]
   },
   {
    "resumo": "Pasta térmica",
    "pergunta": "Na montagem de um computador, a pasta térmica é aplicada entre o processador e o dissipador para:",
    "opcoes": [
     "colar o processador no soquete",
     "isolar o processador do dissipador",
     "conduzir energia da fonte para a CPU",
     "melhorar a passagem de calor entre as duas peças",
     "aumentar a frequência do processador"
    ],
    "resposta": 3,
    "porque": "Ela preenche as pequenas falhas entre as superfícies, onde ficaria ar, que conduz mal o calor.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, pasta térmica",
     "https://en.wikipedia.org/wiki/Thermal_paste"
    ]
   }
  ]
 },
 {
  "id": "t02-armaz",
  "nome": "Armazenamento: HD, SSD e interfaces",
  "importancia": 6,
  "prioridade": "média",
  "frase": "O HD grava em discos que giram e o SSD grava em chips, por isso é muito mais rápido e não teme queda.",
  "tabela": {
   "titulo": "Interfaces de armazenamento",
   "colunas": [
    "Interface",
    "Onde se usa",
    "Limite aproximado"
   ],
   "linhas": [
    [
     "IDE / PATA",
     "antiga, cabo largo, mestre e escravo",
     "133 MB/s"
    ],
    [
     "SATA III",
     "HD e SSD comuns",
     "6 Gb/s, cerca de 600 MB/s"
    ],
    [
     "SAS",
     "servidores, aceita discos SATA",
     "12 Gb/s ou mais"
    ],
    [
     "NVMe sobre PCIe",
     "SSD rápido, M.2 ou placa",
     "de 3.500 MB/s para cima"
    ]
   ]
  },
  "exemplo": "<p>Um PC antigo demora 3 minutos para ligar. Tem 8 GB de RAM e HD. A troca por um <b>SSD SATA</b> costuma ser a melhoria mais sentida, mesmo sem mexer no processador, porque o sistema lê milhares de arquivos pequenos ao iniciar.</p>",
  "decorar": [
   "M.2 é formato, NVMe é protocolo, SATA e PCIe são interfaces.",
   "SATA III: 6 Gb/s.",
   "HD se desfragmenta, SSD recebe TRIM.",
   "S.M.A.R.T. avisa sobre falha próxima.",
   "SAS aceita disco SATA, mas SATA não aceita disco SAS."
  ],
  "pegadinhas": [
   "Dizer que todo M.2 é NVMe.",
   "Recomendar desfragmentar SSD.",
   "Dizer que SSD é memória volátil. Ele guarda os dados sem energia.",
   "Trocar 6 Gb/s (bits) com 6 GB/s (bytes)."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Velocidade de leitura típica</figcaption><div class=\"barras\"><div class=\"cz\"><span>HD SATA</span><div><i style=\"width:3%\"></i></div><b>150 MB/s</b></div><div class=\"am\"><span>SSD SATA</span><div><i style=\"width:9%\"></i></div><b>550 MB/s</b></div><div class=\"vd\"><span>NVMe PCIe 3.0</span><div><i style=\"width:48%\"></i></div><b>3.500 MB/s</b></div><div class=\"\"><span>NVMe PCIe 4.0</span><div><i style=\"width:100%\"></i></div><b>7.000 MB/s</b></div></div><p class=\"leg\">Valores aproximados de leitura em sequência.</p></figure>"
   ],
   [
    6,
    "tab"
   ]
  ],
  "explicacao": "<p>O <b>HD</b> tem pratos magnéticos que giram a 5.400 ou 7.200 rotações por minuto e uma cabeça que se move para achar o dado, como um toca-discos. Esse movimento gasta tempo e quebra com impacto. O <b>SSD</b> usa memória <b>flash NAND</b>, sem peças móveis: é silencioso, resistente e acha qualquer dado quase na hora.</p>\n<p><b>Partes do HD</b>: prato, eixo, cabeça, braço, trilhas, setores e cilindros. O setor tem 512 bytes ou 4 KB.</p>\n\n<p>Não confunda três palavras. <b>SATA</b> e <b>PCIe</b> são interfaces, o caminho por onde o dado passa. <b>NVMe</b> é o protocolo feito para SSD sobre PCIe. <b>M.2</b> é só o formato físico da plaquinha, e ela pode ser SATA <b>ou</b> NVMe. Por isso um SSD M.2 pode encaixar e não funcionar, se o slot aceitar só o outro tipo.</p>\n\n<p>O SSD tem número limitado de gravações, medido em <b>TBW</b>. Para durar mais, a controladora espalha as gravações por todas as células (<b>wear leveling</b>). O comando <b>TRIM</b> avisa quais blocos foram apagados e mantém a velocidade.</p>\n\n<p>O HD sofre com <b>fragmentação</b>: pedaços do arquivo espalhados obrigam a cabeça a pular. Por isso se <b>desfragmenta</b> HD. No SSD isso não traz ganho e ainda gasta as células. No Windows, a ferramenta de otimizar unidades faz desfragmentação no HD e TRIM no SSD.</p>\n<p>Um HD de 1 TB aparece como 931 GB no Windows, porque o fabricante conta de 1.000 em 1.000 e o sistema de 1.024 em 1.024.</p>\n\n<p>Os discos se vigiam por meio do <b>S.M.A.R.T.</b>, que conta setores realocados, horas de uso e temperatura. Aviso de S.M.A.R.T. significa fazer cópia dos dados e trocar o disco, não esperar.</p>\n<p>Células do SSD: <b>SLC</b> (1 bit, dura mais), <b>MLC</b> (2), <b>TLC</b> (3) e <b>QLC</b> (4, mais barata e menos durável). <b>Hot swap</b> é trocar o disco com a máquina ligada, comum em servidores.</p>\n<p><b>Fita LTO</b> ainda é usada em backup, por ser barata e ficar desligada da rede.</p>",
  "nomeCurto": "HD e SSD",
  "fontes": [
   [
    "oficial",
    "NIST, prefixos binários e decimais",
    "https://physics.nist.gov/cuu/Units/binary.html"
   ],
   [
    "oficial",
    "Kingston, células SLC, MLC, TLC e QLC",
    "https://www.kingston.com/br/blog/pc-performance/difference-between-slc-mlc-tlc-3d-nand"
   ],
   [
    "oficial",
    "Kingston, NVMe e SATA",
    "https://www.kingston.com/br/blog/pc-performance/nvme-vs-sata"
   ],
   [
    "oficial",
    "Kingston, tipos de SSD M.2",
    "https://www.kingston.com/br/blog/pc-performance/two-types-m2-vs-ssd"
   ],
   [
    "educação",
    "Wikipédia em inglês, SATA e suas velocidades",
    "https://en.wikipedia.org/wiki/SATA"
   ],
   [
    "educação",
    "Universidade de Wisconsin, livro OSTEP, SSDs e TRIM",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/file-ssd.pdf"
   ],
   [
    "concurso",
    "Gran Concursos, DAS, NAS e SAN",
    "https://blog.grancursosonline.com.br/meios-de-armazenamento-das-nas-e-san/"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "Swap",
    "parte do disco usada quando a RAM não é suficiente",
    "t03-memoria"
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
  "jaCaiu": [],
  "criados": [
   {
    "resumo": "Espaço que parece faltar",
    "pergunta": "Um usuário reclama que comprou um HD de 1 TB e o Windows mostra cerca de 931 GB. A explicação correta é:",
    "opcoes": [
     "a tabela de partição GPT ocupa esse espaço",
     "o Windows reserva 7% do disco para a memória virtual",
     "o HD veio com setores defeituosos já isolados de fábrica",
     "o fabricante conta em potências de 1.000 e o Windows em potências de 1.024",
     "o disco foi formatado em FAT32, que limita o tamanho"
    ],
    "resposta": 3,
    "porque": "1.000.000.000.000 de bytes divididos por 1.024 três vezes dá cerca de 931.",
    "fonte": [
     "oficial",
     "NIST, prefixos binários e decimais",
     "https://physics.nist.gov/cuu/Units/binary.html"
    ]
   },
   {
    "resumo": "Discos e fitas",
    "pergunta": "Sobre dispositivos de armazenamento, analise as afirmativas:<br>I. Entre os SSDs, a célula QLC é mais durável que a SLC.<br>II. Hot swap é a troca do disco com o equipamento ligado, comum em servidores.<br>III. A fita LTO ainda é usada em backup por ter baixo custo por terabyte e poder ficar desligada da rede.<br>Está correto o que se afirma em:",
    "opcoes": [
     "I, apenas",
     "I e II, apenas",
     "I e III, apenas",
     "II e III, apenas",
     "I, II e III"
    ],
    "resposta": 3,
    "porque": "A I inverte: SLC dura mais, QLC é mais barata.",
    "fonte": [
     "oficial",
     "Kingston, células SLC, MLC, TLC e QLC",
     "https://www.kingston.com/br/blog/pc-performance/difference-between-slc-mlc-tlc-3d-nand"
    ]
   },
   {
    "resumo": "SSD M.2 não reconhecido",
    "pergunta": "Um SSD M.2 encaixou na placa-mãe, mas não é reconhecido. O SSD usa a interface SATA, e o manual informa que o slot aceita apenas PCIe (NVMe). A conclusão correta é:",
    "opcoes": [
     "todo M.2 é NVMe, então o SSD está com defeito",
     "o SSD precisa de um cabo de energia SATA",
     "M.2 é o formato da peça, e a interface do SSD não é aceita por esse slot",
     "basta formatar o SSD em NTFS",
     "o slot M.2 é exclusivo para memória RAM"
    ],
    "resposta": 2,
    "porque": "M.2 é só o formato. Por dentro, o SSD pode ser SATA ou NVMe, e o slot precisa aceitar a interface dele.",
    "fonte": [
     "oficial",
     "Kingston, tipos de SSD M.2",
     "https://www.kingston.com/br/blog/pc-performance/two-types-m2-vs-ssd"
    ]
   },
   {
    "resumo": "Velocidade do SATA III",
    "pergunta": "O limite do SATA III é de 6 Gb/s. Descontada a codificação usada no cabo, a taxa máxima de dados fica em torno de:",
    "opcoes": [
     "6.000 MB/s",
     "60 MB/s",
     "750 GB/s",
     "600 MB/s",
     "3.500 MB/s"
    ],
    "resposta": 3,
    "porque": "O cabo transmite 10 bits para cada byte de dados: 6.000 / 10 = 600 MB/s. Os 3.500 MB/s são de SSDs NVMe.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, SATA e suas velocidades",
     "https://en.wikipedia.org/wiki/SATA"
    ]
   },
   {
    "resumo": "Função do TRIM",
    "pergunta": "O comando TRIM, enviado pelo sistema operacional a um SSD, serve para:",
    "opcoes": [
     "informar quais blocos não têm mais dados válidos",
     "desfragmentar os arquivos do SSD",
     "aumentar a rotação do disco",
     "criptografar o conteúdo do SSD",
     "converter o SSD de SATA para NVMe"
    ],
    "resposta": 0,
    "porque": "Sabendo o que já foi apagado, o SSD não precisa copiar dados inúteis na limpeza interna, o que ajuda no desempenho e no desgaste.",
    "fonte": [
     "educação",
     "Universidade de Wisconsin, livro OSTEP, SSDs e TRIM",
     "https://pages.cs.wisc.edu/~remzi/OSTEP/file-ssd.pdf"
    ]
   }
  ]
 },
 {
  "id": "t02-perif",
  "nome": "Periféricos, conectores e impressoras",
  "importancia": 5,
  "prioridade": "média",
  "frase": "Periférico é tudo que põe dados para dentro ou para fora do computador, e cada um tem seu conector e seus defeitos típicos.",
  "tabela": {
   "titulo": "Versões do USB",
   "colunas": [
    "Versão",
    "Velocidade máxima"
   ],
   "linhas": [
    [
     "USB 1.1",
     "12 Mb/s"
    ],
    [
     "USB 2.0",
     "480 Mb/s"
    ],
    [
     "USB 3.0 (3.2 Gen 1)",
     "5 Gb/s"
    ],
    [
     "USB 3.1 (3.2 Gen 2)",
     "10 Gb/s"
    ],
    [
     "USB 3.2 Gen 2x2",
     "20 Gb/s"
    ],
    [
     "USB4",
     "40 Gb/s ou mais"
    ]
   ]
  },
  "exemplo": "<p>A impressora laser solta uma mancha que se repete a cada 7 centímetros na folha. Mancha em <b>intervalo regular</b> é sinal de peça redonda com defeito: o <b>cilindro</b>, um rolo do toner ou o <b>fusor</b>. O intervalo é igual à volta completa da peça, e a tabela do manual mostra qual delas tem essa medida.</p>",
  "decorar": [
   "Tela touch e multifuncional são de entrada e saída.",
   "USB 2.0 é 480 Mb/s e USB 3.0 é 5 Gb/s.",
   "VGA é analógico. HDMI e DisplayPort levam som.",
   "Laser usa toner e fusor. Jato usa tinta. Matricial usa fita.",
   "Matricial é a que imprime em via carbonada."
  ],
  "pegadinhas": [
   "Dizer que USB-C é uma velocidade. É só o formato do conector.",
   "Dizer que o FireWire exige reiniciar ou reconfigurar o sistema. Ele aceita hot plug.",
   "Pôr papel de jato de tinta ou etiqueta comum na laser: o calor do fusor pode derreter.",
   "Resolução em DPI é qualidade, PPM é velocidade em páginas por minuto."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Sentido do dado</figcaption><div class=\"cards\"><div class=\"cd vd\"><b>Entrada</b>teclado, mouse, scanner, microfone, webcam</div><div class=\"cd am\"><b>Saída</b>monitor comum, impressora, projetor</div><div class=\"cd \"><b>Entrada e saída</b>tela touch, multifuncional, headset, pendrive</div></div></figure>"
   ],
   [
    2,
    "tab"
   ],
   [
    5,
    "<figure class=\"fig\"><figcaption>Como a laser imprime</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>Carga</b><span>o cilindro recebe carga elétrica</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>Laser</b><span>desenha a página apagando pontos</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>Toner</b><span>o pó gruda no desenho</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx \"><div><b>Transferência</b><span>o pó passa ao papel</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vm\"><div><b>Fusor</b><span>calor e pressão fixam</span></div></div></div><p class=\"leg\">Se o pó sai ao passar o dedo, o defeito está no fusor.</p></figure>"
   ]
  ],
  "explicacao": "<p>Os periféricos se dividem pelo sentido do dado. De <b>entrada</b>: teclado, mouse, scanner, microfone, webcam, leitor de código de barras. De <b>saída</b>: monitor, impressora, caixa de som, projetor. De <b>entrada e saída</b> (mistos): tela sensível ao toque, multifuncional, headset, pendrive.</p>\n<p><b>KVM</b> é o aparelho que usa um teclado, vídeo e mouse para vários computadores.</p>\n\n<p>O <b>USB</b> liga quase tudo. Ele é <b>plug and play</b> (o sistema reconhece sozinho), aceita <b>hot plug</b> (ligar com a máquina ligada) e fornece energia. O formato do conector (A, B, micro, C) é uma coisa e a versão, que dá a velocidade, é outra. O <b>USB-C</b> encaixa dos dois lados e pode levar vídeo e carregar notebook.</p>\n<p><b>PS/2</b> é o conector redondo antigo: roxo para teclado e verde para mouse. Não aceita bem troca com a máquina ligada.</p>\n\n<p>Para vídeo: <b>VGA</b> é analógico e só imagem. <b>DVI</b> é digital na maioria dos casos e não costuma levar som. <b>HDMI</b> e <b>DisplayPort</b> são digitais e levam imagem e som. O <b>FireWire</b> (IEEE 1394) foi um concorrente serial do USB, usado em filmadoras.</p>\n\n<p>Entre as <b>impressoras</b>, a <b>matricial</b> bate agulhas em uma fita, faz barulho e imprime em papel com cópia carbono. A <b>jato de tinta</b> borrifa gotas, tem custo baixo na compra e alto por página, e entope parada. A <b>laser</b> usa pó (<b>toner</b>), é rápida e barata por página. A <b>térmica</b> aquece papel especial, como em cupom.</p>\n<p><b>Fila de impressão</b> travada no Windows: parar o serviço <b>Spooler de Impressão</b>, limpar a pasta de spool e iniciar de novo. Linguagens de impressora: <b>PCL</b> e <b>PostScript</b>. Driver errado imprime símbolos sem sentido.</p>\n<p>Monitor: <b>resolução</b> (Full HD 1920 x 1080), <b>taxa de atualização</b> em Hz e <b>tempo de resposta</b> em ms. Painéis <b>IPS</b>, <b>VA</b> e <b>TN</b>.</p>",
  "nomeCurto": "Periféricos",
  "fontes": [
   [
    "oficial",
    "Microsoft, problemas de impressão e spooler",
    "https://support.microsoft.com/pt-br/windows/corrigir-problemas-de-conex%C3%A3o-e-impress%C3%A3o-da-impressora-no-windows-fb830bff-7702-6349-33cd-9443fe987f73"
   ],
   [
    "educação",
    "Wikipédia em inglês, linguagem PCL",
    "https://en.wikipedia.org/wiki/Printer_Command_Language"
   ],
   [
    "educação",
    "Wikipédia em inglês, impressão a laser",
    "https://en.wikipedia.org/wiki/Laser_printing"
   ],
   [
    "educação",
    "Wikipédia, USB",
    "https://pt.wikipedia.org/wiki/USB"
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
    "Driver",
    "programa que ensina o sistema a usar uma peça",
    "t02-drivers"
   ]
  ],
  "videos": [
   {
    "id": "xqIPFxfR9gc",
    "titulo": "Periféricos de entrada e saída",
    "canal": "Dicionário de Informática",
    "tempo": "9 min",
    "ano": 2020,
    "topicos": [
     "t02-perif"
    ],
    "mostra": "Quais são de entrada, de saída e dos dois tipos.",
    "falta": "os conectores de vídeo"
   },
   {
    "id": "ZH-tR3oO1xQ",
    "titulo": "Impressoras jato de tinta, laser e matricial",
    "canal": "Dicionário de Informática",
    "tempo": "20 min",
    "ano": 2023,
    "topicos": [
     "t02-perif"
    ],
    "mostra": "Como cada uma imprime e quando usar."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2022, Técnico de TI",
    "numero": 44,
    "resumo": "Interface FireWire",
    "fapec": true,
    "vizinha": "tema 01"
   }
  ],
  "criados": [
   {
    "resumo": "Fila de impressão travada",
    "pergunta": "No Windows, um documento ficou preso na fila e nenhum outro é impresso. Cancelar pela janela da fila não resolveu. O procedimento adequado é:",
    "opcoes": [
     "desativar o firewall do computador durante a impressão",
     "parar o serviço Spooler de Impressão, limpar a pasta da fila e iniciar o serviço",
     "trocar o cabo de rede da impressora por um cruzado",
     "reinstalar o Windows e restaurar o backup",
     "executar ipconfig /flushdns e reiniciar a impressora"
    ],
    "resposta": 1,
    "porque": "A fila é mantida pelo Spooler. Com ele parado, os arquivos presos podem ser apagados.",
    "fonte": [
     "oficial",
     "Microsoft, problemas de impressão e spooler",
     "https://support.microsoft.com/pt-br/windows/corrigir-problemas-de-conex%C3%A3o-e-impress%C3%A3o-da-impressora-no-windows-fb830bff-7702-6349-33cd-9443fe987f73"
    ]
   },
   {
    "resumo": "Símbolos sem sentido na impressão",
    "pergunta": "Após a troca de uma impressora, as páginas saem com símbolos sem sentido, embora o papel e o toner estejam bons. A causa mais provável é:",
    "opcoes": [
     "resolução do monitor diferente da usada na impressora",
     "falta de memória virtual no computador do usuário",
     "papel com gramatura abaixo da recomendada",
     "endereço MAC duplicado na rede",
     "driver incompatível com a linguagem da impressora, como PCL ou PostScript"
    ],
    "resposta": 4,
    "porque": "A impressora recebe comandos em uma linguagem que não entende e os imprime como texto.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, linguagem PCL",
     "https://en.wikipedia.org/wiki/Printer_Command_Language"
    ]
   },
   {
    "resumo": "Toner que solta do papel",
    "pergunta": "Em uma impressora laser, o texto sai nítido, mas borra e solta do papel quando se passa o dedo. A peça mais provável de estar com defeito é:",
    "opcoes": [
     "o fusor",
     "o scanner",
     "a bandeja de papel",
     "o cabo de rede",
     "o cabeçote de tinta"
    ],
    "resposta": 0,
    "porque": "O fusor usa calor e pressão para fixar o toner. Se ele não aquece direito, o pó fica solto sobre a folha.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, impressão a laser",
     "https://en.wikipedia.org/wiki/Laser_printing"
    ]
   },
   {
    "resumo": "Taxa do USB 2.0",
    "pergunta": "O USB 2.0 tem taxa máxima de 480 Mb/s. Em megabytes por segundo, esse limite é de:",
    "opcoes": [
     "480 MB/s",
     "48 MB/s",
     "3.840 MB/s",
     "240 MB/s",
     "60 MB/s"
    ],
    "resposta": 4,
    "porque": "Um byte tem 8 bits: 480 / 8 = 60 MB/s. Na prática, a taxa real é menor.",
    "fonte": [
     "educação",
     "Wikipédia, USB",
     "https://pt.wikipedia.org/wiki/USB"
    ]
   },
   {
    "resumo": "USB 3.0 e USB 2.0",
    "pergunta": "O USB 3.0 tem taxa máxima de 5 Gb/s, e o USB 2.0, de 480 Mb/s. Em valores nominais, o USB 3.0 é cerca de:",
    "opcoes": [
     "2 vezes mais rápido",
     "10 vezes mais rápido",
     "5 vezes mais rápido",
     "50 vezes mais rápido",
     "100 vezes mais rápido"
    ],
    "resposta": 1,
    "porque": "5 Gb/s são 5.000 Mb/s. 5.000 / 480 dá cerca de 10,4.",
    "fonte": [
     "educação",
     "Wikipédia, USB",
     "https://pt.wikipedia.org/wiki/USB"
    ]
   }
  ]
 },
 {
  "id": "t02-esd",
  "nome": "Eletricidade estática e segurança elétrica",
  "importancia": 7,
  "prioridade": "média",
  "frase": "A descarga estática que você nem sente já queima um chip, então iguale sua carga com a do gabinete antes de tocar nas peças.",
  "tabela": {
   "titulo": "Tipos de nobreak",
   "colunas": [
    "Tipo",
    "Como funciona",
    "Uso"
   ],
   "linhas": [
    [
     "Offline (standby)",
     "só passa para a bateria quando a energia cai",
     "computador comum"
    ],
    [
     "Interativo",
     "também corrige pequenas variações",
     "escritório, pequenos servidores"
    ],
    [
     "Online (dupla conversão)",
     "a carga sempre vem do inversor, sem tempo de troca",
     "servidores e data center"
    ]
   ]
  },
  "exemplo": "<p>Sem pulseira à mão, o técnico toca a parte metálica sem pintura do gabinete a cada poucos minutos antes de pegar a memória. Não é o ideal, mas <b>iguala o potencial</b>. Já trabalhar com a máquina <b>ligada na tomada</b> para ter terra não é recomendado: a placa continua recebendo a tensão de espera de 5 V.</p>",
  "decorar": [
   "ESD danifica abaixo do que você sente.",
   "Dano latente aparece depois.",
   "Pulseira tem resistor de cerca de 1 megaohm.",
   "Segure placas pelas bordas.",
   "Nobreak online não tem tempo de transferência."
  ],
  "pegadinhas": [
   "Usar pulseira antiestática ao abrir fonte ou monitor de tubo. Ali ela aumenta o risco, porque liga você ao terra.",
   "Pôr a placa sobre o saco antiestático ligada. O lado de fora do saco pode conduzir.",
   "Dizer que estabilizador mantém a máquina ligada sem energia. Só o nobreak mantém.",
   "Umidade baixa aumenta a estática, não diminui."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>O que você sente e o que queima</figcaption><div class=\"barras\"><div class=\"vm\"><span>Danifica chip sensível</span><div><i style=\"width:4%\"></i></div><b>menos de 100 V</b></div><div class=\"am\"><span>Você começa a sentir</span><div><i style=\"width:45%\"></i></div><b>cerca de 3.000 V</b></div><div class=\"cz\"><span>Faísca visível</span><div><i style=\"width:100%\"></i></div><b>acima de 8.000 V</b></div></div><p class=\"leg\">Valores aproximados. O dano começa muito antes da sensação.</p></figure>"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Antes de abrir</figcaption><div class=\"fluxo\"><div class=\"cx vm\"><div><b>Desligue</b><span>e tire da tomada</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>Descarregue</b><span>aperte o botão de ligar por alguns segundos</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4.500 3.500-7 8-7s8 2.500 8 7\"/></svg><div><b>Aterre-se</b><span>pulseira ou toque no metal</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"1.500\"/><rect x=\"6\" y=\"6\" width=\"6\" height=\"6\"/><path d=\"M15 6v7M18 6v7M6 15h12M6 18h8\"/></svg><div><b>Segure pela borda</b><span>sem tocar nos contatos</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>Guarde</b><span>saco antiestático</span></div></div></div></figure>"
   ],
   [
    4,
    "tab"
   ]
  ],
  "explicacao": "<p>Ao andar em carpete, seu corpo acumula carga elétrica. Ao tocar uma peça, ela passa de uma vez: é a <b>ESD</b> (descarga eletrostática). Uma pessoa só percebe o choque acima de uns 3.000 volts, mas um chip pode ser danificado com <b>menos de 100</b>. Ou seja, você estraga a peça sem notar.</p>\n\n<p>O dano pode ser <b>imediato</b>, quando a peça para, ou <b>latente</b>, quando ela funciona hoje e falha semanas depois. O latente é o pior, porque ninguém liga o defeito à manutenção.</p>\n\n<p>A proteção se baseia em <b>igualar o potencial</b>. A <b>pulseira antiestática</b> liga seu pulso ao aterramento ou à parte metálica do gabinete. Ela tem um resistor de cerca de <b>1 megaohm</b>, que protege você em caso de contato com energia. Completam o conjunto a <b>manta</b>, os <b>sacos antiestáticos</b> e o pulso limpo e sem roupa de lã.</p>\n\n<p>Sobre a segurança <b>sua</b>: nunca abra a <b>fonte</b> nem monitor de tubo. Os <b>capacitores</b> guardam carga perigosa mesmo fora da tomada. Tire anéis e relógio. O <b>aterramento</b> da tomada, o terceiro pino, desvia a fuga de corrente. Cortar esse pino elimina a proteção.</p>\n\n<p>Para a energia da rede há três aparelhos. O <b>filtro de linha</b> tem fusível e filtra ruído, com pouca proteção. O <b>estabilizador</b> tenta corrigir a tensão. O <b>nobreak</b> (UPS) tem <b>bateria</b> e mantém a máquina ligada para salvar e desligar com calma.</p>\n<p>Umidade recomendada em sala de equipamentos: em torno de <b>40% a 60%</b>. Seca demais gera estática, úmida demais causa corrosão. <b>DPS</b> é o dispositivo que desvia surtos, como os de raio. <b>Disjuntor</b> protege contra sobrecarga e curto. <b>DR</b> protege a pessoa contra fuga de corrente.</p>\n<p><b>Autonomia</b> do nobreak depende da carga ligada. A potência vem em <b>VA</b>, e watts = VA x fator de potência. Incêndio em equipamento energizado é <b>classe C</b>: use CO2 ou pó químico, nunca água.</p>\n<p><b>NR-10</b> trata de segurança em eletricidade e <b>NR-17</b> de ergonomia. Impressora laser tem fusor quente e alta tensão interna: desligue e espere esfriar.</p>",
  "nomeCurto": "Estática e segurança",
  "fontes": [
   [
    "educação",
    "Wikipédia em inglês, extintores",
    "https://en.wikipedia.org/wiki/Fire_extinguisher"
   ],
   [
    "educação",
    "Wikipédia em inglês, dispositivo DR",
    "https://en.wikipedia.org/wiki/Residual-current_device"
   ],
   [
    "oficial",
    "ESD Association, introdução à descarga eletrostática",
    "https://www.esda.org/esd-overview/esd-fundamentals/part-1-an-introduction-to-esd/"
   ],
   [
    "oficial",
    "ESD Association, pulseira e bancada",
    "https://www.esda.org/esd-overview/esd-fundamentals/part-3-basic-esd-control-procedures-and-materials/"
   ],
   [
    "educação",
    "Wikipédia em inglês, tipos de nobreak",
    "https://en.wikipedia.org/wiki/Uninterruptible_power_supply"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "HCyU9CGZ0qw",
    "titulo": "Eletricidade estática",
    "canal": "AndreCisp",
    "tempo": "13 min",
    "ano": 2016,
    "topicos": [
     "t02-esd"
    ],
    "mostra": "O que ela causa e como usar pulseira, manta e luva.",
    "falta": "a segurança com a rede elétrica"
   }
  ],
  "jaCaiu": [],
  "criados": [
   {
    "resumo": "Incêndio em equipamento ligado",
    "pergunta": "Houve um princípio de incêndio em um nobreak ainda ligado à energia. O extintor adequado é o de:",
    "opcoes": [
     "água",
     "CO2",
     "água pressurizada com aditivo",
     "espuma mecânica",
     "qualquer tipo, desde que a sala esteja ventilada"
    ],
    "resposta": 1,
    "porque": "Equipamento energizado é classe C. Água e espuma conduzem eletricidade.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, extintores",
     "https://en.wikipedia.org/wiki/Fire_extinguisher"
    ]
   },
   {
    "resumo": "Proteção elétrica",
    "pergunta": "Assinale a alternativa que relaciona corretamente o dispositivo à sua função principal.",
    "opcoes": [
     "Nobreak: detectar fuga de corrente para a terra",
     "DR: desligar o circuito em caso de fuga de corrente, protegendo pessoas",
     "Disjuntor: desviar surtos causados por raios",
     "Aterramento: aumentar a tensão da rede",
     "DPS: manter o computador ligado na falta de energia"
    ],
    "resposta": 1,
    "porque": "DPS desvia surtos, disjuntor age em sobrecarga e curto, e nobreak dá autonomia.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, dispositivo DR",
     "https://en.wikipedia.org/wiki/Residual-current_device"
    ]
   },
   {
    "resumo": "Dano que aparece depois",
    "pergunta": "Um técnico tocou em um pente de memória sem proteção antiestática. O pente funcionou no teste, mas passou a falhar semanas depois. Sobre a descarga eletrostática, é correto afirmar que ela:",
    "opcoes": [
     "só danifica peças quando a faísca é visível",
     "só afeta equipamentos ligados na tomada",
     "nunca atinge memórias",
     "queima a peça na hora ou não causa dano algum",
     "pode causar um defeito latente, que só aparece com o tempo"
    ],
    "resposta": 4,
    "porque": "A descarga pode enfraquecer o componente sem queimá-lo na hora. A pessoa muitas vezes nem percebe o choque.",
    "fonte": [
     "oficial",
     "ESD Association, introdução à descarga eletrostática",
     "https://www.esda.org/esd-overview/esd-fundamentals/part-1-an-introduction-to-esd/"
    ]
   },
   {
    "resumo": "Pulseira antiestática",
    "pergunta": "A função da pulseira antiestática durante a manutenção é:",
    "opcoes": [
     "medir a tensão da fonte",
     "manter a pessoa ligada ao terra, escoando a carga do corpo de forma controlada",
     "aumentar a resistência do corpo ao choque de 220 V",
     "substituir o aterramento da tomada",
     "impedir que o equipamento seja ligado"
    ],
    "resposta": 1,
    "porque": "A pulseira iguala o potencial da pessoa ao da bancada. Ela protege a peça e não serve de proteção contra choque da rede elétrica.",
    "fonte": [
     "oficial",
     "ESD Association, pulseira e bancada",
     "https://www.esda.org/esd-overview/esd-fundamentals/part-3-basic-esd-control-procedures-and-materials/"
    ]
   },
   {
    "resumo": "Nobreak sem interrupção",
    "pergunta": "Para um servidor que não pode sofrer nenhuma interrupção na passagem para a bateria, o nobreak indicado é o do tipo:",
    "opcoes": [
     "offline (standby)",
     "estabilizador comum",
     "filtro de linha",
     "online de dupla conversão",
     "régua com fusível"
    ],
    "resposta": 3,
    "porque": "No online de dupla conversão a carga é alimentada o tempo todo pelo inversor, sem tempo de troca. No offline há uma breve comutação.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, tipos de nobreak",
     "https://en.wikipedia.org/wiki/Uninterruptible_power_supply"
    ]
   }
  ]
 },
 {
  "id": "t02-montagem",
  "nome": "Montagem e configuração do computador",
  "importancia": 6,
  "prioridade": "média",
  "frase": "Monte fora do gabinete o que for delicado, confira os conectores de energia e só ligue depois de revisar tudo.",
  "tabela": {
   "titulo": "Conectores da fonte",
   "colunas": [
    "Conector",
    "Alimenta"
   ],
   "linhas": [
    [
     "ATX de 24 pinos",
     "placa-mãe"
    ],
    [
     "EPS de 4 ou 8 pinos",
     "processador"
    ],
    [
     "PCIe de 6 ou 8 pinos",
     "placa de vídeo"
    ],
    [
     "SATA de 15 pinos",
     "HD e SSD SATA, unidade óptica"
    ],
    [
     "Molex de 4 pinos",
     "peças antigas e ventoinhas"
    ]
   ]
  },
  "exemplo": "<p>PC recém-montado: as ventoinhas giram, mas não há imagem. Antes de culpar a placa, confira: o cabo de <b>energia do processador</b> (EPS) está ligado? A memória fez o clique? O monitor está na <b>placa de vídeo</b> e não na saída da placa-mãe? Esses três esquecimentos são os mais comuns.</p>",
  "decorar": [
   "Pasta térmica: camada fina entre processador e cooler.",
   "Espaçadores evitam curto na placa-mãe.",
   "24 pinos é da placa-mãe, 4 ou 8 é do processador.",
   "Fonte: CA vira CC em 12, 5 e 3,3 V.",
   "Instale o driver do chipset primeiro."
  ],
  "pegadinhas": [
   "Dizer que a pasta térmica cola o cooler. Ela conduz calor, quem prende é a trava.",
   "O conector EPS (processador) e o PCIe (vídeo) de 8 pinos se parecem, mas não são iguais.",
   "Dizer que potência maior na fonte gasta mais energia. Ela só entrega o que as peças pedem.",
   "80 Plus mede eficiência, não potência."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Ordem de montagem</figcaption><div class=\"fluxo\"><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"6\" y=\"6\" width=\"12\" height=\"12\" rx=\"1.5\"/><rect x=\"9.500\" y=\"9.500\" width=\"5\" height=\"5\"/><path d=\"M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3\"/></svg><div><b>1. Processador</b><span>na trava do soquete</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>2. Pasta e cooler</b><span>calor sai por aqui</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2.500 7h19v9h-19zM6 16v3M9 16v3M12 16v3M15 16v3M18 16v3\"/><path d=\"M6 10h2.500v3H6zM10.800 10h2.500v3h-2.500zM15.500 10H18v3h-2.500z\"/></svg><div><b>3. Memória</b><span>até as travas fecharem</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"1.500\"/><rect x=\"6\" y=\"6\" width=\"6\" height=\"6\"/><path d=\"M15 6v7M18 6v7M6 15h12M6 18h8\"/></svg><div><b>4. Placa-mãe</b><span>sobre os espaçadores</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>5. Fonte e cabos</b><span>24 pinos e CPU</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><ellipse cx=\"12\" cy=\"6\" rx=\"8\" ry=\"3\"/><path d=\"M4 6v12c0 1.700 3.600 3 8 3s8-1.300 8-3V6M4 12c0 1.700 3.600 3 8 3s8-1.300 8-3\"/></svg><div><b>6. Disco e vídeo</b><span>e a primeira ligada</span></div></div></div></figure>"
   ],
   [
    3,
    "tab"
   ]
  ],
  "explicacao": "<p>A ordem de montagem existe para facilitar o acesso e proteger as peças. O processador e a memória entram com a placa-mãe ainda fora do gabinete, sobre uma superfície que não conduz.</p>\n\n<p>O processador tem uma marca, um triângulo no canto, que deve bater com a do soquete. Ele <b>desce sem força</b>. Entre ele e o cooler vai a <b>pasta térmica</b>, uma camada fina que preenche os poros e conduz o calor. Pasta demais atrapalha. Sem ela, a máquina superaquece e desliga.</p>\n\n<p>Os <b>espaçadores</b> metálicos no gabinete são essenciais: sem eles, a parte de baixo da placa encosta na chapa e dá curto. O cooler do processador vai ligado no conector <b>CPU_FAN</b>. Sem ele girando, muitas placas nem deixam iniciar.</p>\n\n<p>A <b>fonte</b> transforma a corrente alternada da tomada em contínua, nas tensões <b>12 V, 5 V e 3,3 V</b>. A potência, em watts, deve cobrir a soma das peças com folga. O selo <b>80 Plus</b> indica eficiência: quanto da energia puxada vira energia útil, e não calor.</p>\n\n<p>Na primeira ligada, o <b>POST</b> testa as peças. Entre no setup, confira se a memória e o disco aparecem, ajuste data e hora e a ordem de inicialização. Depois instale o sistema e os drivers, começando pelo chipset.</p>\n<p>Formatos de placa-mãe, do maior para o menor: <b>E-ATX, ATX, Micro-ATX, Mini-ITX</b>. O <b>painel frontal</b> tem os fios do botão de ligar, do reset e dos LEDs. LED tem polaridade, botão não.</p>\n<p>Fonte <b>modular</b> permite tirar os cabos que não usa. <b>Chave 110/220 V</b> errada: em 220 V na posição 110 a fonte queima. Fontes com <b>PFC ativo</b> costumam ser bivolt automáticas.</p>\n<p>Fluxo de ar: entra frio pela frente e por baixo, sai quente por trás e por cima.</p>",
  "nomeCurto": "Montagem",
  "fontes": [
   [
    "educação",
    "Wikipédia em inglês, polaridade do LED",
    "https://en.wikipedia.org/wiki/Light-emitting_diode"
   ],
   [
    "educação",
    "Wikipédia em inglês, fonte e seleção de tensão",
    "https://en.wikipedia.org/wiki/Power_supply_unit_(computer)"
   ],
   [
    "oficial",
    "Intel, montagem de um computador",
    "https://www.intel.com/content/www/us/en/gaming/resources/how-to-build-a-gaming-pc.html"
   ],
   [
    "oficial",
    "ESD Association, controle da eletricidade estática",
    "https://www.esda.org/esd-overview/esd-fundamentals/part-3-basic-esd-control-procedures-and-materials/"
   ],
   [
    "educação",
    "Wikipédia em inglês, dual channel",
    "https://en.wikipedia.org/wiki/Multi-channel_memory_architecture"
   ],
   [
    "educação",
    "Wikipédia em inglês, POST e códigos de bipe",
    "https://en.wikipedia.org/wiki/Power-on_self-test"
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
    "id": "BBWiEfuhz1c",
    "titulo": "Montando um computador, parte 1",
    "canal": "Curso em Vídeo",
    "tempo": "30 min",
    "ano": 2018,
    "topicos": [
     "t02-montagem"
    ],
    "mostra": "Processador, cooler e memória na placa-mãe."
   },
   {
    "id": "PMPo5rxeGEo",
    "titulo": "Montando um computador, parte 2",
    "canal": "Curso em Vídeo",
    "tempo": "22 min",
    "ano": 2018,
    "topicos": [
     "t02-montagem"
    ],
    "mostra": "Placa-mãe, fonte e discos dentro do gabinete."
   }
  ],
  "jaCaiu": [],
  "criados": [
   {
    "resumo": "Painel frontal",
    "pergunta": "Ao ligar os fios do painel frontal na placa-mãe, o técnico deve ter atenção especial à polaridade:",
    "opcoes": [
     "dos LEDs, porque só acendem com os polos na posição correta",
     "de nenhum fio, porque LEDs e botões não têm polaridade",
     "de todos os botões, porque são componentes polarizados",
     "do botão de ligar, porque invertido ele queima a placa",
     "do botão de reset, porque invertido ele apaga a BIOS"
    ],
    "resposta": 0,
    "porque": "Botão é só um contato que fecha, funciona nos dois sentidos. LED só conduz em um sentido.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, polaridade do LED",
     "https://en.wikipedia.org/wiki/Light-emitting_diode"
    ]
   },
   {
    "resumo": "Tensão da fonte",
    "pergunta": "Uma fonte com chave seletora estava na posição 110 V e foi ligada em uma tomada de 220 V. O resultado mais provável é:",
    "opcoes": [
     "a perda da configuração da BIOS, sem outro dano",
     "a queima da fonte, por receber tensão acima da esperada",
     "a conversão automática da tensão pela placa-mãe",
     "o computador ligar mais devagar, com metade da potência",
     "o funcionamento normal, porque toda fonte é bivolt automática"
    ],
    "resposta": 1,
    "porque": "Só as fontes bivolt automáticas (full range) dispensam a chave.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, fonte e seleção de tensão",
     "https://en.wikipedia.org/wiki/Power_supply_unit_(computer)"
    ]
   },
   {
    "resumo": "Pasta térmica",
    "pergunta": "Na montagem, a pasta térmica é aplicada entre o processador e o dissipador para:",
    "opcoes": [
     "colar o processador no soquete",
     "melhorar a passagem de calor, preenchendo as pequenas falhas entre as superfícies",
     "isolar o processador de choques elétricos",
     "conduzir energia da placa-mãe ao cooler",
     "impedir que a ventoinha gire rápido demais"
    ],
    "resposta": 1,
    "porque": "As duas superfícies parecem lisas, mas têm falhas com ar, que conduz mal o calor. A pasta ocupa esse espaço.",
    "fonte": [
     "oficial",
     "Intel, montagem de um computador",
     "https://www.intel.com/content/www/us/en/gaming/resources/how-to-build-a-gaming-pc.html"
    ]
   },
   {
    "resumo": "Escolha da fonte",
    "pergunta": "Um computador consome no máximo 125 W no processador, 220 W na placa de vídeo e 75 W no restante. Deixando 30% de folga, a MENOR fonte suficiente entre as opções é a de:",
    "opcoes": [
     "400 W",
     "450 W",
     "500 W",
     "550 W",
     "750 W"
    ],
    "resposta": 3,
    "porque": "O consumo é 125 + 220 + 75 = 420 W. Com 30% de folga: 420 x 1,3 = 546 W. A de 550 W atende.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Bipes ao ligar",
    "pergunta": "Ao ser ligado, um computador recém-montado não mostra imagem e emite uma sequência de bipes. Esses bipes são:",
    "opcoes": [
     "um aviso de vírus no disco",
     "o som normal da instalação do Windows",
     "um código do POST, o teste inicial, que indica uma falha de hardware",
     "o sinal de que a internet caiu",
     "o ruído do HD ao gravar"
    ],
    "resposta": 2,
    "porque": "O POST testa o hardware antes do sistema. Sem vídeo, o erro é informado por bipes, e o significado está no manual da placa-mãe.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, POST e códigos de bipe",
     "https://en.wikipedia.org/wiki/Power-on_self-test"
    ]
   }
  ]
 },
 {
  "id": "t02-firmware",
  "nome": "Firmware, BIOS e UEFI",
  "importancia": 9,
  "prioridade": "alta",
  "frase": "Firmware é o programa gravado na própria peça. Na placa-mãe ele é a BIOS ou a UEFI, que acorda a máquina e chama o sistema.",
  "tabela": {
   "titulo": "BIOS e UEFI",
   "colunas": [
    "",
    "BIOS",
    "UEFI"
   ],
   "linhas": [
    [
     "Interface",
     "texto, teclado",
     "gráfica, aceita mouse"
    ],
    [
     "Tabela do disco",
     "MBR, até 2 TB",
     "GPT, muito acima de 2 TB"
    ],
    [
     "Onde fica o carregador",
     "primeiro setor do disco",
     "partição EFI (ESP), em FAT32"
    ],
    [
     "Secure Boot",
     "não",
     "sim"
    ],
    [
     "Inicialização",
     "mais lenta",
     "mais rápida"
    ]
   ]
  },
  "exemplo": "<p>O computador mostra 01/01/2009 e os sites acusam certificado inválido. O certificado está bom, a <b>data</b> é que está errada. Trocar a <b>bateria CR2032</b> e acertar o relógio resolve os dois problemas.</p>",
  "decorar": [
   "Firmware fica em EEPROM ou flash, não volátil.",
   "POST é o teste ao ligar.",
   "Bateria CR2032 mantém relógio e CMOS.",
   "UEFI usa GPT, BIOS usa MBR.",
   "Secure Boot só inicia o que tem assinatura válida."
  ],
  "pegadinhas": [
   "Dizer que o Secure Boot criptografa o disco. Isso é o BitLocker.",
   "Confundir BIOS (o programa) com CMOS (a memória das configurações) e setup (a tela).",
   "Dizer que o firmware fica na DRAM. Ela apaga sem energia.",
   "Um Windows instalado em modo Legacy pode não iniciar se você mudar para UEFI."
  ],
  "figuras": [
   [
    1,
    "<figure class=\"fig\"><figcaption>Do botão até o sistema</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>Liga</b><span>a fonte estabiliza</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"6\" y=\"6\" width=\"12\" height=\"12\" rx=\"1.5\"/><rect x=\"9.500\" y=\"9.500\" width=\"5\" height=\"5\"/><path d=\"M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3\"/></svg><div><b>POST</b><span>testa as peças</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><ellipse cx=\"12\" cy=\"6\" rx=\"8\" ry=\"3\"/><path d=\"M4 6v12c0 1.700 3.600 3 8 3s8-1.300 8-3V6M4 12c0 1.700 3.600 3 8 3s8-1.300 8-3\"/></svg><div><b>Procura o boot</b><span>segue a ordem do setup</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx \"><div><b>Carregador</b><span>GRUB ou Gerenciador do Windows</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><div><b>Sistema</b><span>o kernel assume</span></div></div></div></figure>"
   ],
   [
    4,
    "tab"
   ]
  ],
  "explicacao": "<p><b>Firmware</b> é um software gravado no hardware, que o faz funcionar. Fica em memória que não apaga sem energia, como <b>EEPROM</b> ou <b>flash</b>. Existe na placa-mãe, no SSD, no roteador, na impressora. Ele fica entre o hardware puro e o sistema operacional.</p>\n\n<p>Na placa-mãe, o firmware antigo é a <b>BIOS</b>. Ao ligar, ela faz o <b>POST</b>, um teste rápido de memória, vídeo e teclado, e depois procura um disco para iniciar. O <b>setup</b> é a tela em que se mudam as opções, aberta com Del, F2 ou outra tecla.</p>\n<p><b>Senha de supervisor</b> protege o setup, e a <b>de usuário</b> impede ligar. Para o Hyper-V, VMware ou VirtualBox, é preciso ligar no setup o <b>Intel VT-x</b> ou <b>AMD-V</b>.</p>\n\n<p>As configurações ficam em uma pequena memória chamada <b>CMOS</b>, mantida por uma <b>bateria CR2032</b>, que também alimenta o relógio. Se a data volta sempre para o passado e o setup se perde, a bateria acabou. Tirar a bateria por alguns minutos ou usar o jumper <b>Clear CMOS</b> restaura o padrão.</p>\n\n<p>A <b>UEFI</b> é a sucessora. Tem interface gráfica, usa mouse, inicia mais rápido e trabalha com discos no padrão <b>GPT</b>, acima de 2 TB. Para sistemas antigos existe o modo de compatibilidade, chamado <b>CSM</b> ou Legacy.</p>\n\n<p>O <b>Secure Boot</b> é um recurso da UEFI: só deixa iniciar programas com assinatura digital reconhecida. Assim impede um <b>bootkit</b>, malware que carrega antes do sistema. O <b>TPM</b> é um chip que guarda chaves de criptografia, usado pelo BitLocker. O Windows 11 pede TPM 2.0 e máquina com UEFI capaz de Secure Boot.</p>\n<p><b>Bipes</b> e LEDs do POST indicam a peça com defeito, mas o código muda com o fabricante. Consulte o manual. <b>PXE</b> é a opção de iniciar pela rede, usada para instalar muitos computadores.</p>\n<p><b>Wake-on-LAN</b> liga o computador por um pacote de rede.</p>",
  "nomeCurto": "BIOS e UEFI",
  "fontes": [
   [
    "oficial",
    "Microsoft Learn, inicialização PXE",
    "https://learn.microsoft.com/pt-br/troubleshoot/mem/configmgr/os-deployment/understand-pxe-boot"
   ],
   [
    "oficial",
    "Microsoft Learn, virtualização na BIOS ou UEFI",
    "https://learn.microsoft.com/pt-br/windows-server/virtualization/hyper-v/host-hardware-requirements"
   ],
   [
    "oficial",
    "Microsoft Learn, Secure Boot",
    "https://learn.microsoft.com/pt-br/windows-hardware/design/device-experiences/oem-secure-boot"
   ],
   [
    "oficial",
    "Microsoft Learn, modos UEFI e BIOS",
    "https://learn.microsoft.com/pt-br/windows-hardware/manufacture/desktop/boot-to-uefi-mode-or-legacy-bios-mode"
   ],
   [
    "oficial",
    "Microsoft Learn, GPT e MBR",
    "https://learn.microsoft.com/pt-br/windows-server/storage/disk-management/initialize-new-disks"
   ],
   [
    "educação",
    "Wikipédia em inglês, BIOS",
    "https://en.wikipedia.org/wiki/BIOS"
   ],
   [
    "oficial",
    "Microsoft Learn, partição de sistema EFI",
    "https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/configure-uefigpt-based-hard-drive-partitions"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "Kernel",
    "núcleo do sistema operacional, que controla o hardware",
    "t03-conceitos"
   ],
   [
    "FAT32",
    "sistema de arquivos antigo e muito compatível, comum em pendrives",
    "t03-arquivos"
   ],
   [
    "Roteador",
    "equipamento que liga redes diferentes",
    "t05-equip"
   ],
   [
    "LAN",
    "rede local, de um prédio ou uma casa",
    "t05-tipos"
   ],
   [
    "Malware",
    "qualquer programa malicioso",
    "t11-malware"
   ],
   [
    "Criptografia",
    "embaralhar os dados para que só quem tem a chave consiga ler",
    "t11-cripto"
   ]
  ],
  "videos": [
   {
    "id": "1uTsfN4pu8Q",
    "titulo": "BIOS e UEFI: diferenças",
    "canal": "JAPA Informática",
    "tempo": "4 min",
    "ano": 2024,
    "topicos": [
     "t02-firmware"
    ],
    "mostra": "O que muda entre as duas, com GPT e limite de 2 TB."
   },
   {
    "id": "U3wn7mxtHQg",
    "titulo": "Como atualizar a BIOS da placa-mãe",
    "canal": "soutechoficial",
    "tempo": "5 min",
    "ano": 2024,
    "topicos": [
     "t02-firmware",
     "t02-drivers"
    ],
    "mostra": "O passo a passo da atualização de firmware."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2022, Técnico de TI",
    "numero": 43,
    "resumo": "Memória que guarda firmware",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFGD 2025, Téc. TI Infraestrutura",
    "numero": 28,
    "resumo": "Inicialização segura",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Instalar por rede",
    "pergunta": "Um laboratório tem 40 computadores sem sistema e o técnico quer iniciar todos pela rede para instalar uma imagem. O recurso de firmware usado para isso é o:",
    "opcoes": [
     "SMART",
     "ACPI",
     "PXE",
     "TPM",
     "POST"
    ],
    "resposta": 2,
    "porque": "PXE inicia pela placa de rede. TPM guarda chaves, POST testa o hardware e SMART avalia o disco.",
    "fonte": [
     "oficial",
     "Microsoft Learn, inicialização PXE",
     "https://learn.microsoft.com/pt-br/troubleshoot/mem/configmgr/os-deployment/understand-pxe-boot"
    ]
   },
   {
    "resumo": "Virtualização desativada",
    "pergunta": "Ao criar uma máquina virtual, o programa avisa que a virtualização por hardware está desativada. O técnico deve:",
    "opcoes": [
     "entrar no setup e ativar o Intel VT-x ou o AMD-V",
     "converter o sistema de arquivos para ext4",
     "ativar o Wake-on-LAN na placa de rede",
     "trocar o processador por outro com mais núcleos",
     "entrar no setup e desativar o Secure Boot"
    ],
    "resposta": 0,
    "porque": "As extensões VT-x e AMD-V costumam vir desligadas no firmware.",
    "fonte": [
     "oficial",
     "Microsoft Learn, virtualização na BIOS ou UEFI",
     "https://learn.microsoft.com/pt-br/windows-server/virtualization/hyper-v/host-hardware-requirements"
    ]
   },
   {
    "resumo": "Disco maior que 2 TB",
    "pergunta": "Um técnico vai instalar o Windows em um disco de 4 TB e quer usar todo o espaço, iniciando por ele. A combinação adequada é:",
    "opcoes": [
     "BIOS legada com MBR",
     "UEFI com GPT",
     "UEFI com FAT16",
     "BIOS legada com exFAT",
     "qualquer firmware com MBR"
    ],
    "resposta": 1,
    "porque": "A MBR, com setores de 512 bytes, só endereça até 2 TB. A GPT passa disso, e o Windows inicia por ela em modo UEFI.",
    "fonte": [
     "oficial",
     "Microsoft Learn, GPT e MBR",
     "https://learn.microsoft.com/pt-br/windows-server/storage/disk-management/initialize-new-disks"
    ]
   },
   {
    "resumo": "Bateria da placa-mãe",
    "pergunta": "Um computador de mesa antigo perde a data, a hora e as configurações do setup sempre que fica fora da tomada. A providência adequada é:",
    "opcoes": [
     "trocar a memória RAM",
     "reinstalar o sistema operacional",
     "formatar o disco em GPT",
     "atualizar o driver de vídeo",
     "trocar a bateria da placa-mãe"
    ],
    "resposta": 4,
    "porque": "A bateria, em geral uma CR2032, mantém o relógio e a memória CMOS quando não há energia.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, BIOS",
     "https://en.wikipedia.org/wiki/BIOS"
    ]
   },
   {
    "resumo": "Partição EFI",
    "pergunta": "Em um computador que inicia o Windows no modo UEFI, os arquivos de inicialização ficam:",
    "opcoes": [
     "no primeiro setor de um disco MBR",
     "na memória RAM",
     "na partição de sistema EFI, formatada em FAT32",
     "em uma partição de swap",
     "na bateria CMOS"
    ],
    "resposta": 2,
    "porque": "A partição EFI (ESP) usa FAT32. O primeiro setor do disco é o lugar do carregador no modo BIOS.",
    "fonte": [
     "oficial",
     "Microsoft Learn, partição de sistema EFI",
     "https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/configure-uefigpt-based-hard-drive-partitions"
    ]
   }
  ]
 },
 {
  "id": "t02-drivers",
  "nome": "Drivers e atualização de firmware",
  "importancia": 6,
  "prioridade": "média",
  "frase": "O driver é o tradutor entre o sistema e a peça. O firmware vive dentro da peça, e atualizar errado pode inutilizá-la.",
  "exemplo": "<p>Depois do Windows Update, o Wi-Fi do notebook sumiu. No Gerenciador de Dispositivos a placa está com triângulo amarelo. O caminho mais curto é <b>Reverter Driver</b>. Se o botão estiver apagado, baixe o driver do site do fabricante em outra máquina e leve no pendrive.</p>",
  "decorar": [
   "Driver depende do modelo, do sistema e da arquitetura.",
   "Amarelo no Gerenciador é problema, seta para baixo é desativado.",
   "Reverter Driver volta à versão anterior.",
   "Linux: lspci, lsusb, lsmod e modprobe.",
   "Nunca interromper a gravação do firmware."
  ],
  "pegadinhas": [
   "Dizer que driver e firmware são iguais. Driver roda no sistema, firmware roda na peça.",
   "Usar driver de 32 bits em sistema de 64 bits. Não funciona.",
   "Dizer que o firmware deve ser atualizado toda semana. Só quando há motivo.",
   "Formatar o disco não apaga a BIOS, pois ela fica em outro chip."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Quem fala com quem</figcaption><div class=\"pilha\"><div class=\"\"><b>Programa</b><span><em>imprima</em></span></div><div class=\"am\"><b>Sistema operacional</b><span><em>ordem genérica</em></span></div><div class=\"vd\"><b>Driver</b><span><em>tradução para aquele modelo</em></span></div><div class=\"rx\"><b>Firmware</b><span><em>roda dentro da peça</em></span></div><div class=\"cz\"><b>Hardware</b><span><em>motor, chip, sensor</em></span></div></div></figure>"
   ],
   [
    5,
    "<figure class=\"fig\"><figcaption>Atualizando a BIOS com segurança</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>Conferir</b><span>modelo exato e versão atual</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>Baixar</b><span>só do site do fabricante</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>Proteger</b><span>nobreak ou bateria cheia</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vm\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M8 3h8v7H8zM6 10h12v7a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4zM10.500 6.500h.01M13.500 6.500h.01\"/></svg><div><b>Gravar</b><span>pendrive FAT32, sem desligar</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>Verificar</b><span>refazer as opções do setup</span></div></div></div></figure>"
   ]
  ],
  "explicacao": "<p>O sistema operacional não conhece todos os aparelhos do mundo. Ele dá uma ordem genérica, como \"imprima\", e o <b>driver</b> traduz para a linguagem daquela impressora. Por isso o driver depende de três coisas: o <b>modelo</b> da peça, o <b>sistema operacional</b> e a <b>arquitetura</b> (32 ou 64 bits).</p>\n\n<p>No Windows, os drivers aparecem no <b>Gerenciador de Dispositivos</b> (<code>devmgmt.msc</code>). Um <b>ponto de exclamação amarelo</b> indica problema ou falta de driver. Uma <b>seta para baixo</b> indica dispositivo desativado. Dispositivo desconhecido se identifica pelo <b>ID de hardware</b>, na aba Detalhes, com fabricante (VEN) e modelo (DEV).</p>\n\n<p>A fonte certa é o <b>site do fabricante</b> ou o Windows Update. Fuja de programas que prometem atualizar todos os drivers. Se um driver novo causar problema, use <b>Reverter Driver</b>, que volta ao anterior. Se o sistema nem abre, entre em <b>modo de segurança</b>, que carrega só o básico, e remova.</p>\n\n<p>No Linux, a maioria dos drivers já vem no <b>kernel</b>, como <b>módulos</b>. O comando <code>lsmod</code> lista os carregados, <code>modprobe</code> carrega um, <code>lspci</code> mostra as placas e <code>lsusb</code> mostra o que está no USB.</p>\n<p>No Linux, <code>dmesg</code> mostra as mensagens do kernel sobre dispositivos e <code>fwupd</code> atualiza firmware.</p>\n\n<p>Atualizar <b>firmware</b> é mais arriscado. Se a energia cair no meio, a peça pode não ligar mais. Só atualize quando houver motivo: falha de segurança, defeito conhecido ou suporte a uma peça nova.</p>\n<p><b>Assinatura de driver</b>: o Windows de 64 bits exige driver assinado, para impedir código malicioso no kernel. <b>Tela azul</b> (BSOD) quase sempre é driver ou hardware. O código de parada e o arquivo de despejo (minidump) ajudam a achar o culpado.</p>\n<p>Algumas placas têm <b>Dual BIOS</b> ou <b>BIOS Flashback</b>, que salvam uma gravação que deu errado. O <b>driver genérico</b> da Microsoft faz o vídeo aparecer, mas sem aceleração.</p>",
  "nomeCurto": "Drivers",
  "fontes": [
   [
    "oficial",
    "Microsoft Learn, despejo de memória pequeno",
    "https://learn.microsoft.com/pt-br/windows-hardware/drivers/debugger/small-memory-dump"
   ],
   [
    "oficial",
    "Microsoft Learn, política de assinatura de drivers",
    "https://learn.microsoft.com/pt-br/windows-hardware/drivers/install/kernel-mode-code-signing-policy--windows-vista-and-later-"
   ],
   [
    "oficial",
    "Microsoft Learn, ID de hardware",
    "https://learn.microsoft.com/pt-br/windows-hardware/drivers/install/hardware-ids"
   ],
   [
    "oficial",
    "Microsoft, atualizar e reverter drivers",
    "https://support.microsoft.com/pt-br/windows/atualizar-drivers-pelo-gerenciador-de-dispositivos-no-windows-ec62f46c-ff14-c91d-eead-d7126dc1f7b6"
   ],
   [
    "oficial",
    "Debian, manual do modprobe",
    "https://manpages.debian.org/bookworm/kmod/modprobe.8.en.html"
   ],
   [
    "oficial",
    "Debian, manual do lsmod",
    "https://manpages.debian.org/bookworm/kmod/lsmod.8.en.html"
   ],
   [
    "oficial",
    "Debian, manual do lspci",
    "https://manpages.debian.org/bookworm/pciutils/lspci.8.en.html"
   ],
   [
    "oficial",
    "Microsoft Learn, códigos de parada",
    "https://learn.microsoft.com/pt-br/troubleshoot/windows-client/performance/stop-code-error-troubleshooting"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "Kernel",
    "núcleo do sistema operacional, que controla o hardware",
    "t03-conceitos"
   ],
   [
    "FAT32",
    "sistema de arquivos antigo e muito compatível, comum em pendrives",
    "t03-arquivos"
   ]
  ],
  "videos": [
   {
    "id": "U3wn7mxtHQg",
    "titulo": "Como atualizar a BIOS da placa-mãe",
    "canal": "soutechoficial",
    "tempo": "5 min",
    "ano": 2024,
    "topicos": [
     "t02-firmware",
     "t02-drivers"
    ],
    "mostra": "O passo a passo da atualização de firmware."
   },
   {
    "id": "OgrTMZFZ8SM",
    "titulo": "Como instalar drivers do jeito certo",
    "canal": "Hardware Redes Brasil",
    "tempo": "14 min",
    "ano": 2026,
    "topicos": [
     "t02-drivers"
    ],
    "mostra": "O que é driver e como instalar os da placa-mãe e da placa de vídeo."
   }
  ],
  "jaCaiu": [
   {
    "origem": "UFGD 2021, Técnico de TI",
    "numero": 37,
    "resumo": "Ver driver ativo no Linux",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Tela azul",
    "pergunta": "Um computador com Windows apresenta tela azul com frequência. Para identificar o componente culpado, a ação mais útil é:",
    "opcoes": [
     "desfragmentar o SSD e repetir o teste",
     "apagar a pasta Documentos e reiniciar",
     "trocar o papel de parede e desativar os efeitos visuais",
     "anotar o código de parada e analisar o arquivo de despejo (minidump)",
     "aumentar o brilho do monitor e atualizar o navegador"
    ],
    "resposta": 3,
    "porque": "A tela azul costuma vir de driver ou hardware, e o despejo mostra qual módulo falhou.",
    "fonte": [
     "oficial",
     "Microsoft Learn, despejo de memória pequeno",
     "https://learn.microsoft.com/pt-br/windows-hardware/drivers/debugger/small-memory-dump"
    ]
   },
   {
    "resumo": "Assinatura de driver",
    "pergunta": "O Windows de 64 bits recusou a instalação de um driver por falta de assinatura digital. Essa exigência existe para:",
    "opcoes": [
     "acelerar a cópia dos arquivos na instalação",
     "permitir que o mesmo driver funcione no Linux",
     "reduzir o espaço ocupado em disco",
     "garantir que o driver seja gratuito",
     "impedir que código adulterado ou malicioso rode no kernel"
    ],
    "resposta": 4,
    "porque": "O driver roda com alto privilégio. A assinatura prova a origem e a integridade.",
    "fonte": [
     "oficial",
     "Microsoft Learn, política de assinatura de drivers",
     "https://learn.microsoft.com/pt-br/windows-hardware/drivers/install/kernel-mode-code-signing-policy--windows-vista-and-later-"
    ]
   },
   {
    "resumo": "Dispositivo desconhecido",
    "pergunta": "No Gerenciador de Dispositivos do Windows aparece um \"dispositivo desconhecido\". Para descobrir o fabricante e o modelo e achar o driver certo, o técnico deve consultar:",
    "opcoes": [
     "o endereço IP da máquina",
     "o número de série do Windows",
     "o ID de hardware do dispositivo",
     "a letra da unidade",
     "o tamanho da memória RAM"
    ],
    "resposta": 2,
    "porque": "O ID de hardware traz os códigos do fabricante e do produto. É com ele que o Windows encontra o driver correspondente.",
    "fonte": [
     "oficial",
     "Microsoft Learn, ID de hardware",
     "https://learn.microsoft.com/pt-br/windows-hardware/drivers/install/hardware-ids"
    ]
   },
   {
    "resumo": "Carregar módulo no Linux",
    "pergunta": "No Linux, o comando que carrega um módulo do kernel (driver) junto com os módulos de que ele depende é:",
    "opcoes": [
     "lsmod",
     "lspci",
     "dmesg",
     "modprobe",
     "uname"
    ],
    "resposta": 3,
    "porque": "O modprobe resolve as dependências. O lsmod só lista os módulos carregados e o lspci lista os dispositivos PCI.",
    "fonte": [
     "oficial",
     "Debian, manual do modprobe",
     "https://manpages.debian.org/bookworm/kmod/modprobe.8.en.html"
    ]
   },
   {
    "resumo": "Voltar o driver",
    "pergunta": "Logo após a atualização do driver de vídeo no Windows, a tela passou a piscar. Antes da atualização tudo funcionava. A primeira medida indicada é:",
    "opcoes": [
     "usar Reverter Driver no Gerenciador de Dispositivos",
     "trocar a placa-mãe",
     "formatar o computador",
     "atualizar o firmware do disco",
     "desativar o firewall"
    ],
    "resposta": 0,
    "porque": "A opção volta ao driver anterior, que funcionava. É a medida mais simples e ligada à causa provável.",
    "fonte": [
     "oficial",
     "Microsoft, atualizar e reverter drivers",
     "https://support.microsoft.com/pt-br/windows/atualizar-drivers-pelo-gerenciador-de-dispositivos-no-windows-ec62f46c-ff14-c91d-eead-d7126dc1f7b6"
    ]
   }
  ]
 },
 {
  "id": "t02-manut",
  "nome": "Manutenção preventiva, preditiva e corretiva",
  "importancia": 6,
  "prioridade": "média",
  "frase": "Preventiva evita o defeito, preditiva percebe que ele vem e corretiva conserta depois que ele aconteceu.",
  "tabela": {
   "titulo": "Materiais do técnico",
   "colunas": [
    "Material",
    "Uso",
    "Cuidado"
   ],
   "linhas": [
    [
     "Álcool isopropílico",
     "contatos e placas",
     "deixar secar"
    ],
    [
     "Pincel antiestático",
     "soltar poeira",
     "não usar o de náilon comum"
    ],
    [
     "Ar comprimido",
     "ventoinhas e dissipadores",
     "travar a hélice"
    ],
    [
     "Pasta térmica",
     "processador e cooler",
     "limpar a antiga antes"
    ],
    [
     "Multímetro",
     "medir tensão da fonte",
     "conferir a escala"
    ],
    [
     "Limpa-contato",
     "slots e potenciômetros",
     "máquina desligada"
    ]
   ]
  },
  "exemplo": "<p>A UFMS programa, nas férias, limpeza de 200 computadores: é <b>preventiva</b>. Durante o serviço, o S.M.A.R.T. de um HD mostra setores realocados crescendo e o técnico troca antes de falhar: é <b>preditiva</b>. Em agosto uma fonte queima e é trocada: é <b>corretiva</b>.</p>",
  "decorar": [
   "Preventiva segue calendário, preditiva segue medidas, corretiva segue a falha.",
   "Álcool isopropílico, nunca o comum.",
   "Travar a ventoinha ao soprar ar.",
   "Limpar a pasta térmica velha antes da nova.",
   "Poeira segura calor."
  ],
  "pegadinhas": [
   "Trocar preditiva por preventiva. A preditiva depende de monitoramento.",
   "Dizer que a corretiva é sempre de emergência. Ela pode ser programada.",
   "Achar que preventiva elimina falhas. Ela reduz.",
   "Aspirador comum gera eletricidade estática perto das placas."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Quando cada uma acontece</figcaption><div class=\"faixa\"><div class=\"vd\" style=\"flex-grow:1\"><b>Preventiva</b><span>por calendário, sem defeito</span></div><div class=\"am\" style=\"flex-grow:1\"><b>Preditiva</b><span>por medida, quando há sinais</span></div><div class=\"vm\" style=\"flex-grow:1\"><b>Corretiva</b><span>depois da falha</span></div></div></figure>"
   ],
   [
    2,
    "tab"
   ]
  ],
  "explicacao": "<p>Pense no carro. Trocar o óleo a cada 10 mil quilômetros é <b>preventiva</b>: tem data, com ou sem defeito. Medir o desgaste da pastilha e trocar quando chegar perto do fim é <b>preditiva</b>: segue sinais. Trocar o pneu que furou é <b>corretiva</b>.</p>\n\n<p>A preventiva de um computador inclui limpar a poeira, trocar a pasta térmica, conferir cabos e ventoinhas, atualizar sistema e antivírus, checar espaço em disco e testar o backup. A poeira é inimiga porque funciona como um <b>cobertor</b>: segura o calor. E o calor encurta a vida de tudo.</p>\n\n<p>A corretiva pode ser <b>planejada</b> (a peça está ruim e a troca é marcada) ou <b>não planejada</b>, também chamada de emergencial, que é a mais cara, porque para o trabalho de surpresa.</p>\n\n<p>Na limpeza, use <b>ar comprimido</b> com a máquina desligada e fora da tomada, segurando a ventoinha para ela não girar solta. Para placas e contatos, <b>álcool isopropílico</b>, que evapora rápido e quase não tem água. Nada de álcool comum, água ou pano molhado. Em tela, pano de microfibra levemente úmido, sem borrifar direto.</p>\n<p><b>MTBF</b> é o tempo médio entre falhas e <b>MTTR</b> é o tempo médio para reparar. Disponibilidade = MTBF / (MTBF + MTTR). <b>Checklist</b> e registro do que foi feito permitem repetir o serviço e achar equipamento que sempre quebra.</p>\n<p>Equipamento na <b>garantia</b>: abrir pode cancelar a cobertura. Verifique antes. <b>Lixo eletrônico</b>: pilhas, baterias e placas têm metais pesados e devem ir para descarte próprio, com logística reversa.</p>\n<p>Ao descartar um disco, apague com segurança ou destrua: formatação rápida não elimina os dados.</p>",
  "nomeCurto": "Tipos de manutenção",
  "fontes": [
   [
    "oficial",
    "NIST SP 800-88, limpeza de mídias",
    "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r1.pdf"
   ],
   [
    "oficial",
    "IBM, MTBF",
    "https://www.ibm.com/br-pt/think/topics/mtbf"
   ],
   [
    "oficial",
    "IBM, manutenção preditiva, preventiva e reativa",
    "https://www.ibm.com/br-pt/think/topics/predictive-maintenance"
   ],
   [
    "oficial",
    "Atlassian, MTBF e MTTR",
    "https://www.atlassian.com/br/incident-management/kpis/common-metrics"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "JTByB_sUn6Y",
    "titulo": "Os 3 tipos de manutenção",
    "canal": "ARPLAC",
    "tempo": "5 min",
    "ano": 2023,
    "topicos": [
     "t02-manut"
    ],
    "mostra": "Preventiva, preditiva e corretiva. Os exemplos são da indústria, o conceito é o mesmo."
   },
   {
    "id": "F_k8Gd1Wa8s",
    "titulo": "Manutenção preventiva e corretiva em computadores",
    "canal": "Wiliam Ricardo Correia Dias",
    "tempo": "38 min",
    "ano": 2020,
    "topicos": [
     "t02-manut"
    ],
    "mostra": "Aula para uma turma do IFMS: limpeza, ferramentas e cuidados."
   }
  ],
  "jaCaiu": [],
  "criados": [
   {
    "resumo": "Cálculo de disponibilidade",
    "pergunta": "Um servidor tem MTBF de 990 horas e MTTR de 10 horas. A disponibilidade desse servidor é de:",
    "opcoes": [
     "99%",
     "99,9%",
     "1%",
     "90%",
     "98%"
    ],
    "resposta": 0,
    "porque": "Disponibilidade = MTBF / (MTBF + MTTR) = 990 / 1000 = 99%.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Descarte de disco",
    "pergunta": "Antes de doar computadores, um órgão precisa garantir que ninguém recupere os dados dos discos. A medida adequada é:",
    "opcoes": [
     "apagar os atalhos da área de trabalho",
     "esvaziar a Lixeira de cada usuário",
     "fazer a sobrescrita segura dos dados ou destruir o disco",
     "fazer uma formatação rápida",
     "renomear as pastas com nomes aleatórios"
    ],
    "resposta": 2,
    "porque": "A formatação rápida só recria os índices. Os dados continuam no disco e podem ser recuperados.",
    "fonte": [
     "oficial",
     "NIST SP 800-88, limpeza de mídias",
     "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r1.pdf"
    ]
   },
   {
    "resumo": "Troca com base em medição",
    "pergunta": "Um programa acompanha a temperatura e os setores realocados dos discos e avisa quando os valores indicam falha próxima. O disco é trocado antes de parar. Essa manutenção é:",
    "opcoes": [
     "preditiva",
     "corretiva",
     "evolutiva",
     "corretiva emergencial",
     "adaptativa"
    ],
    "resposta": 0,
    "porque": "A preditiva decide pela medição do estado do equipamento. A preventiva seguiria um calendário e a corretiva viria depois da falha.",
    "fonte": [
     "oficial",
     "IBM, manutenção preditiva, preventiva e reativa",
     "https://www.ibm.com/br-pt/think/topics/predictive-maintenance"
    ]
   },
   {
    "resumo": "Cálculo do MTBF",
    "pergunta": "Um equipamento somou 1.200 horas de funcionamento em um período e apresentou 4 falhas. O MTBF dele é de:",
    "opcoes": [
     "1.204 horas",
     "4.800 horas",
     "300 horas",
     "240 horas",
     "1.196 horas"
    ],
    "resposta": 2,
    "porque": "MTBF é o tempo total em operação dividido pelo número de falhas: 1.200 / 4 = 300 horas.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Limpeza por calendário",
    "pergunta": "Uma equipe limpa os computadores de todos os laboratórios a cada seis meses, mesmo que não apresentem defeito. Esse serviço é um exemplo de manutenção:",
    "opcoes": [
     "corretiva",
     "preditiva",
     "reativa",
     "preventiva",
     "emergencial"
    ],
    "resposta": 3,
    "porque": "O que define é o cronograma fixo, sem esperar o defeito e sem depender de medição.",
    "fonte": [
     "oficial",
     "IBM, manutenção preditiva, preventiva e reativa",
     "https://www.ibm.com/br-pt/think/topics/predictive-maintenance"
    ]
   }
  ]
 },
 {
  "id": "t02-diag",
  "nome": "Diagnóstico de falhas",
  "importancia": 8,
  "prioridade": "alta",
  "frase": "Diagnosticar é testar uma hipótese por vez, do mais simples para o mais caro, e anotar o que mudou.",
  "tabela": {
   "titulo": "Sintoma e causa mais provável",
   "colunas": [
    "Sintoma",
    "Suspeite de"
   ],
   "linhas": [
    [
     "Não dá sinal nenhum",
     "tomada, cabo, fonte"
    ],
    [
     "Liga, bipa e não tem imagem",
     "memória mal encaixada, vídeo"
    ],
    [
     "Desliga sozinho após minutos",
     "superaquecimento, cooler, pasta"
    ],
    [
     "Reinicia sob esforço",
     "fonte fraca, calor"
    ],
    [
     "Tela azul em momentos variados",
     "memória ou driver"
    ],
    [
     "Estalos e lentidão ao abrir arquivos",
     "HD com defeito"
    ],
    [
     "Data errada a cada ligada",
     "bateria CR2032"
    ],
    [
     "Disco de boot não encontrado",
     "ordem de boot, cabo, disco"
    ],
    [
     "Riscos na tela já no POST",
     "placa de vídeo ou monitor"
    ]
   ]
  },
  "exemplo": "<p>O PC desliga após 10 minutos de uso, sempre. Se religa logo, desliga em 2. Esse padrão, que piora quente e melhora frio, aponta para <b>temperatura</b>. Ao abrir: cooler tomado por poeira e pasta seca. Limpar e trocar a pasta resolve. Formatar não resolveria.</p>",
  "decorar": [
   "Pergunte o que mudou.",
   "Do simples ao complexo, uma mudança por vez.",
   "Liga, imagem, POST, sistema: ache a etapa que falha.",
   "Live USB separa hardware de software.",
   "Documente no fim."
  ],
  "pegadinhas": [
   "Começar por formatar. É a última saída, e só com backup.",
   "Dizer que tela azul é sempre hardware. Driver é uma causa comum.",
   "Trocar várias peças ao mesmo tempo. Você não descobre qual era.",
   "Desligar sozinho sem aviso é calor ou fonte, dificilmente vírus."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Os seis passos</figcaption><div class=\"fluxo\"><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4.500 3.500-7 8-7s8 2.500 8 7\"/></svg><div><b>1. Identificar</b><span>o que mudou? quando começou?</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>2. Hipótese</b><span>a mais provável primeiro</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>3. Testar</b><span>uma coisa por vez</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx \"><div><b>4. Corrigir</b><span>com plano e backup</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>5. Verificar</b><span>tudo voltou a funcionar?</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>6. Documentar</b><span>causa e solução</span></div></div></div></figure>"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>Onde o processo para</figcaption><div class=\"dec\"><div class=\"pg\"><b>1. Acende alguma luz ou gira ventoinha?</b></div><div class=\"nao\"><span>não</span>tomada, cabo, fonte ou botão</div><div class=\"sim\">sim</div><div class=\"pg\"><b>2. Aparece imagem?</b></div><div class=\"nao\"><span>não</span>memória, vídeo, monitor ou processador</div><div class=\"sim\">sim</div><div class=\"pg\"><b>3. Passa do POST e acha o disco?</b></div><div class=\"nao\"><span>não</span>cabo, disco ou ordem de boot</div><div class=\"sim\">sim</div><div class=\"pg\"><b>4. O sistema carrega?</b></div><div class=\"nao\"><span>não</span>arquivos do sistema, driver ou disco com erro</div><div class=\"sim\">sim</div><div class=\"pg\"><b>5. Funciona sem travar?</b></div><div class=\"nao\"><span>não</span>calor, memória, malware ou disco</div><div class=\"sim\">sim</div><div class=\"fim\">Hardware bom: olhe o programa ou o uso</div></div></figure>"
   ],
   [
    2,
    "tab"
   ]
  ],
  "explicacao": "<p>Trocar peças no chute pode até funcionar, mas gasta dinheiro e não ensina a causa. O método clássico tem seis passos.</p>\n\n<p>A primeira pergunta que elimina caminhos é: a máquina <b>liga</b>? E em seguida: dá <b>imagem</b>? Passa do <b>POST</b>? Carrega o <b>sistema</b>? Cada etapa vencida inocenta as peças anteriores.</p>\n\n<p>Duas técnicas ajudam muito. A <b>substituição</b> troca a peça suspeita por uma que você sabe que é boa. A <b>montagem mínima</b> deixa só placa, processador, um pente de memória e fonte. Se funcionar, vá devolvendo as peças até achar a culpada.</p>\n\n<p>Descubra também se o defeito é de <b>hardware ou de software</b>. Inicie por um <b>pendrive com outro sistema</b> (live). Se o problema some, a causa está no sistema instalado. Se continua, é hardware.</p>\n<p>Ferramentas do Windows: <code>mdsched</code> (memória), <code>chkdsk</code> (disco), <code>sfc /scannow</code> e <code>DISM</code> (arquivos do sistema), <code>perfmon</code> e Monitor de Confiabilidade. Ferramentas do Linux: <code>smartctl</code> (disco), <code>memtest86+</code> (memória), <code>sensors</code> (temperatura), <code>dmesg</code> e <code>journalctl</code>.</p>\n<p><b>Teste da fonte</b>: com multímetro, os fios amarelos dão 12 V, vermelhos 5 V e laranja 3,3 V, com tolerância de 5%. <b>Capacitor estufado</b> ou vazando na placa é defeito visível a olho nu.</p>\n<p><b>Defeito intermitente</b>: tente reproduzir e anote horário, temperatura e o que estava aberto.</p>",
  "nomeCurto": "Diagnóstico",
  "fontes": [
   [
    "oficial",
    "Microsoft, verificador de arquivos do sistema (sfc)",
    "https://support.microsoft.com/pt-br/topic/use-a-ferramenta-verificador-de-arquivos-do-sistema-para-reparar-arquivos-de-sistema-ausentes-ou-corrompidos-79aa86cb-ca52-166a-92a3-966e85d4094e"
   ],
   [
    "educação",
    "Wikipédia em inglês, cores e tensões da fonte",
    "https://en.wikipedia.org/wiki/Power_supply_unit_(computer)"
   ],
   [
    "oficial",
    "Microsoft Learn, chkdsk",
    "https://learn.microsoft.com/pt-br/windows-server/administration/windows-commands/chkdsk"
   ],
   [
    "educação",
    "Wikipédia em inglês, POST e códigos de bipe",
    "https://en.wikipedia.org/wiki/Power-on_self-test"
   ],
   [
    "oficial",
    "MemTest86, teste de memória",
    "https://www.memtest86.com/"
   ],
   [
    "oficial",
    "Microsoft Learn, tela azul",
    "https://learn.microsoft.com/pt-br/troubleshoot/windows-client/performance/stop-code-error-troubleshooting"
   ],
   [
    "educação",
    "Arch Wiki, SMART",
    "https://wiki.archlinux.org/title/S.M.A.R.T."
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "Malware",
    "qualquer programa malicioso",
    "t11-malware"
   ]
  ],
  "videos": [
   {
    "id": "0Ds3XgGrLkE",
    "titulo": "PC liga, mas não dá vídeo: diagnóstico",
    "canal": "Giordano Debug",
    "tempo": "16 min",
    "ano": 2023,
    "topicos": [
     "t02-diag"
    ],
    "mostra": "A ordem dos testes: cabos, memória, bateria e placa de vídeo."
   },
   {
    "id": "F_qtZwGZr1s",
    "titulo": "PC não liga: simulador de defeitos",
    "canal": "Hardware Redes Brasil",
    "tempo": "17 min",
    "ano": 2026,
    "topicos": [
     "t02-diag"
    ],
    "mostra": "Bipes e defeitos de fonte, memória e placa de vídeo, na prática."
   }
  ],
  "jaCaiu": [],
  "criados": [
   {
    "resumo": "Verificar arquivos do Windows",
    "pergunta": "Após um desligamento inesperado, o Windows apresenta erros em arquivos do próprio sistema. O comando indicado para verificar e reparar esses arquivos é:",
    "opcoes": [
     "sfc /scannow",
     "chkdsk /?",
     "mdsched",
     "ipconfig /renew",
     "diskpart clean"
    ],
    "resposta": 0,
    "porque": "O sfc repara arquivos do sistema. O mdsched testa memória, e o diskpart clean apagaria o disco.",
    "fonte": [
     "oficial",
     "Microsoft, verificador de arquivos do sistema (sfc)",
     "https://support.microsoft.com/pt-br/topic/use-a-ferramenta-verificador-de-arquivos-do-sistema-para-reparar-arquivos-de-sistema-ausentes-ou-corrompidos-79aa86cb-ca52-166a-92a3-966e85d4094e"
    ]
   },
   {
    "resumo": "Tensões da fonte",
    "pergunta": "Com um multímetro, um técnico mede os fios de uma fonte ATX. Os valores esperados para os fios amarelo, vermelho e laranja são, respectivamente:",
    "opcoes": [
     "12 V, 3,3 V e 5 V",
     "3,3 V, 5 V e 12 V",
     "5 V, 3,3 V e 12 V",
     "12 V, 5 V e 3,3 V",
     "5 V, 12 V e 3,3 V"
    ],
    "resposta": 3,
    "porque": "Amarelo 12, vermelho 5 e laranja 3,3, com tolerância de 5%.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, cores e tensões da fonte",
     "https://en.wikipedia.org/wiki/Power_supply_unit_(computer)"
    ]
   },
   {
    "resumo": "Setores defeituosos",
    "pergunta": "No Windows, um disco apresenta erros de leitura. O comando que localiza setores defeituosos e tenta recuperar os dados legíveis é:",
    "opcoes": [
     "chkdsk /r",
     "sfc /scannow",
     "ipconfig /release",
     "diskpart clean",
     "gpupdate /force"
    ],
    "resposta": 0,
    "porque": "O /r inclui o que o /f faz e ainda procura setores ruins. O sfc verifica arquivos do sistema e o clean do diskpart apaga as partições.",
    "fonte": [
     "oficial",
     "Microsoft Learn, chkdsk",
     "https://learn.microsoft.com/pt-br/windows-server/administration/windows-commands/chkdsk"
    ]
   },
   {
    "resumo": "Alerta do SMART",
    "pergunta": "O SMART de um HD mostra que a quantidade de setores realocados cresce a cada semana. A atitude correta é:",
    "opcoes": [
     "ignorar, porque o disco ainda funciona",
     "desfragmentar o disco todos os dias",
     "trocar o cabo de vídeo",
     "fazer backup logo e programar a troca do disco",
     "aumentar a memória virtual"
    ],
    "resposta": 3,
    "porque": "Setor realocado é setor que falhou e foi substituído pela reserva. Se o número cresce, o disco está se degradando.",
    "fonte": [
     "educação",
     "Arch Wiki, SMART",
     "https://wiki.archlinux.org/title/S.M.A.R.T."
    ]
   },
   {
    "resumo": "Suspeita de memória",
    "pergunta": "Um computador trava em momentos aleatórios, em programas diferentes, mesmo após reinstalar o sistema. Para testar a hipótese de defeito na RAM, a ferramenta adequada é:",
    "opcoes": [
     "CrystalDiskInfo",
     "MemTest86",
     "Clonezilla",
     "Wireshark",
     "PuTTY"
    ],
    "resposta": 1,
    "porque": "O MemTest86 inicia fora do sistema e grava e confere padrões em toda a RAM. As outras ferramentas tratam de disco, rede e acesso remoto.",
    "fonte": [
     "oficial",
     "MemTest86, teste de memória",
     "https://www.memtest86.com/"
    ]
   }
  ]
 }
];
