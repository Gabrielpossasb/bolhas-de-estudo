// 05. Topologias, Cabeamento, OSI/TCP-IP e Equipamentos
window.TOPICOS.t05 = [
 {
  "id": "t05-tipos",
  "nome": "Tipos de redes e formas de comunicação",
  "importancia": 5,
  "prioridade": "média",
  "frase": "As redes são classificadas pelo tamanho da área que cobrem, por quem pode usar e pela forma como os dados andam nelas.",
  "exemplo": "<p>A UFMS tem uma <b>LAN</b> em cada prédio. Os prédios do mesmo campus formam uma rede de campus (CAN). Campo Grande e Corumbá são ligadas por <b>WAN</b>. O sistema que só servidor acessa está na <b>intranet</b>. Se um fornecedor entra em uma parte dele, isso é <b>extranet</b>.</p>",
  "decorar": [
   "Tamanho: PAN, LAN, MAN, WAN, do menor para o maior.",
   "SAN é rede de armazenamento, não é tamanho de área.",
   "Simplex só vai, half um por vez, full ao mesmo tempo.",
   "Unicast 1, multicast grupo, broadcast todos, anycast o mais próximo.",
   "Banda é quantidade por segundo, latência é demora."
  ],
  "pegadinhas": [
   "Dizer que intranet não usa TCP/IP nem navegador. Usa os mesmos protocolos da internet, só o acesso é restrito.",
   "Trocar 100 Mb/s (megabits) por 100 MB/s (megabytes). Um byte tem 8 bits, então 100 Mb/s dão 12,5 MB/s.",
   "Anycast é forma de endereçar, não é topologia."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Do bolso ao planeta</figcaption><div class=\"faixa\"><div class=\"cz\" style=\"flex-grow:1\"><b>PAN</b><span>metros</span></div><div class=\"vd\" style=\"flex-grow:2\"><b>LAN</b><span>sala ou prédio</span></div><div class=\"am\" style=\"flex-grow:3\"><b>MAN</b><span>cidade</span></div><div class=\"\" style=\"flex-grow:4\"><b>WAN</b><span>países</span></div></div><p class=\"leg\">Quanto maior a área, em geral maior o atraso e menor o controle de quem administra.</p></figure>"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>Sentido da transmissão</figcaption><div class=\"cards\"><div class=\"cd \"><b>Simplex</b><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><b>A</b></div><div class=\"setas\"><div class=\"lin d \"><span>só vai</span></div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><b>B</b></div></div></div><div class=\"cd \"><b>Half-duplex</b><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><b>A</b></div><div class=\"setas\"><div class=\"lin d am\"><span>agora eu</span></div><div class=\"lin e am\"><span>agora você</span></div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><b>B</b></div></div></div><div class=\"cd \"><b>Full-duplex</b><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><b>A</b></div><div class=\"setas\"><div class=\"lin d vd\"><span>ao mesmo tempo</span></div><div class=\"lin e vd\"><span>ao mesmo tempo</span></div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><b>B</b></div></div></div></div></figure>"
   ]
  ],
  "explicacao": "<p>A primeira classificação é pelo <b>alcance</b>. A <b>PAN</b> é a rede pessoal, de poucos metros, como o fone Bluetooth. A <b>LAN</b> é a rede local, de uma sala ou prédio. A <b>MAN</b> cobre uma cidade, como a rede que liga os prédios de uma prefeitura. A <b>WAN</b> liga cidades e países, e a internet é o maior exemplo.</p>\n\n<p>Um <b>W</b> na frente indica sem fio: <b>WLAN</b> é a LAN por Wi-Fi e WPAN é a PAN sem fio. Já a <b>SAN</b> (Storage Area Network) é outra coisa: uma rede dedicada a ligar servidores a discos de armazenamento.</p>\n\n<p>A segunda classificação é por <b>quem usa</b>. A <b>intranet</b> usa as mesmas tecnologias da internet, mas só para quem é da organização. A <b>extranet</b> abre parte da intranet para parceiros de fora, como fornecedores. A <b>internet</b> é pública.</p>\n\n<p>Também importa <b>quem oferece os serviços</b>. No modelo <b>cliente-servidor</b> há uma máquina central que atende as outras. No <b>ponto a ponto</b> (peer-to-peer) todas as máquinas pedem e oferecem ao mesmo tempo, o que é simples e barato, mas difícil de administrar quando a rede cresce.</p>\n\n<p>Sobre o sentido da conversa: <b>simplex</b> só vai (rádio FM), <b>half-duplex</b> vai e volta, um de cada vez (walkie-talkie), e <b>full-duplex</b> vai e volta ao mesmo tempo (telefone). Sobre o destino: <b>unicast</b> é para um, <b>multicast</b> para um grupo, <b>broadcast</b> para todos da rede e <b>anycast</b> para o mais próximo de um grupo.</p>\n\n<p>Por fim, duas medidas que se confundem. A <b>largura de banda</b> é quanto cabe por segundo, em bits por segundo (a largura da estrada). A <b>latência</b> é quanto tempo demora para chegar, em milissegundos (o tempo da viagem). O <b>jitter</b> é a variação da latência, e atrapalha muito voz e vídeo. O <b>throughput</b> (vazão) é a taxa que você consegue de verdade, sempre menor que a contratada.</p>\n<p><b>Comutação de circuitos</b> reserva um caminho só para a conversa (telefonia antiga). <b>Comutação de pacotes</b> divide os dados em pacotes que podem seguir caminhos diferentes (internet). <b>QoS</b> é dar prioridade a certos tráfegos, como voz, quando a rede está cheia.</p>\n<p><b>Broadcast</b> não atravessa roteador. É por isso que se divide uma rede grande em redes menores. IPv6 não tem broadcast, usa multicast no lugar.</p>",
  "nomeCurto": "Tipos de redes",
  "fontes": [
   [
    "educação",
    "Wikipédia em inglês, comutação de pacotes e de circuitos",
    "https://en.wikipedia.org/wiki/Packet_switching"
   ],
   [
    "oficial",
    "RFC 2475, serviços diferenciados (QoS)",
    "https://www.rfc-editor.org/rfc/rfc2475"
   ],
   [
    "oficial",
    "RFC 3393, variação do atraso",
    "https://www.rfc-editor.org/rfc/rfc3393"
   ],
   [
    "concurso",
    "Estratégia Concursos, tipos de redes",
    "https://www.estrategiaconcursos.com.br/blog/tipos-redes-concurso-pf"
   ],
   [
    "educação",
    "UFPE, introdução às redes (livro Kurose e Ross)",
    "https://www.cin.ufpe.br/~kld/slides/cap1-br.pdf"
   ],
   [
    "oficial",
    "RFC 4291, anycast e multicast",
    "https://www.rfc-editor.org/rfc/rfc4291"
   ],
   [
    "concurso",
    "Estratégia Concursos, conceitos básicos de redes",
    "https://www.estrategiaconcursos.com.br/blog/conceitos-basicos-redes-cnu/"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "Roteador",
    "equipamento que liga redes diferentes",
    "t05-equip"
   ],
   [
    "IPv6",
    "versão nova do endereço IP, com 128 bits",
    "t06-ipv6"
   ],
   [
    "WPA2 e WPA3",
    "proteções da rede Wi-Fi",
    "t06-wifiseg"
   ]
  ],
  "videos": [
   {
    "id": "efGBoJ-f_2Y",
    "titulo": "Componentes de uma rede, LAN e WAN",
    "canal": "Bóson Treinamentos",
    "tempo": "14 min",
    "ano": 2013,
    "topicos": [
     "t05-tipos"
    ],
    "mostra": "O que forma uma rede e a diferença entre LAN e WAN."
   },
   {
    "id": "Xz5xF5mv_iY",
    "titulo": "Unicast, multicast, broadcast e anycast",
    "canal": "Professor Alê",
    "tempo": "8 min",
    "ano": 2023,
    "topicos": [
     "t05-tipos"
    ],
    "mostra": "As quatro formas de entregar uma mensagem, para concursos."
   }
  ],
  "jaCaiu": [],
  "criados": [
   {
    "resumo": "Comutação de circuitos e de pacotes",
    "pergunta": "Na internet, uma mensagem é dividida em partes que podem seguir caminhos diferentes e são remontadas no destino, sem reservar uma linha exclusiva. Essa técnica é a comutação de:",
    "opcoes": [
     "pacotes",
     "circuitos",
     "VLANs",
     "canais dedicados",
     "portas"
    ],
    "resposta": 0,
    "porque": "A comutação de circuitos reserva um caminho inteiro, como na telefonia antiga.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, comutação de pacotes e de circuitos",
     "https://en.wikipedia.org/wiki/Packet_switching"
    ]
   },
   {
    "resumo": "Prioridade para a voz",
    "pergunta": "Em uma rede congestionada, as ligações por telefone IP começaram a falhar. O recurso que dá prioridade ao tráfego de voz sobre os downloads é o:",
    "opcoes": [
     "NAT",
     "QoS",
     "DNS",
     "RAID",
     "broadcast"
    ],
    "resposta": 1,
    "porque": "QoS (qualidade de serviço) define quais tráfegos passam na frente.",
    "fonte": [
     "oficial",
     "RFC 2475, serviços diferenciados (QoS)",
     "https://www.rfc-editor.org/rfc/rfc2475"
    ]
   },
   {
    "resumo": "Variação do atraso",
    "pergunta": "Em uma chamada de vídeo, os pacotes chegam com atrasos muito diferentes entre si, e a voz sai picotada. Essa variação do atraso é chamada de:",
    "opcoes": [
     "largura de banda",
     "throughput",
     "jitter",
     "broadcast",
     "full-duplex"
    ],
    "resposta": 2,
    "porque": "Latência é o atraso. Jitter é o quanto ele varia de um pacote para outro, o que atrapalha voz e vídeo ao vivo.",
    "fonte": [
     "oficial",
     "RFC 3393, variação do atraso",
     "https://www.rfc-editor.org/rfc/rfc3393"
    ]
   },
   {
    "resumo": "Tempo de download",
    "pergunta": "Em uma conexão que entrega 100 Mb/s de forma constante, baixar um arquivo de 500 MB leva:",
    "opcoes": [
     "5 segundos",
     "40 segundos",
     "50 segundos",
     "4 segundos",
     "62,5 segundos"
    ],
    "resposta": 1,
    "porque": "500 megabytes são 500 x 8 = 4.000 megabits. 4.000 / 100 = 40 segundos. Quem esquece de trocar byte por bit responde 5.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Destino mais próximo",
    "pergunta": "Vários servidores no mundo usam o mesmo endereço IP, e o roteamento entrega o pacote ao mais próximo do usuário. Essa forma de comunicação é o:",
    "opcoes": [
     "unicast",
     "broadcast",
     "multicast",
     "anycast",
     "simplex"
    ],
    "resposta": 3,
    "porque": "No anycast um grupo divide o endereço e só um membro recebe. No multicast todos os membros do grupo recebem.",
    "fonte": [
     "oficial",
     "RFC 4291, anycast e multicast",
     "https://www.rfc-editor.org/rfc/rfc4291"
    ]
   }
  ]
 },
 {
  "id": "t05-osi",
  "nome": "Modelo OSI e suas 7 camadas",
  "importancia": 9,
  "prioridade": "alta",
  "frase": "O OSI divide a comunicação em 7 camadas, e cada uma resolve um problema e entrega o resultado para a vizinha.",
  "exemplo": "<p>O usuário não abre um site. A luz da placa acende (camada 1 boa), o ping no gateway responde (2 e 3 boas) e o ping em 8.8.8.8 também. A porta 443 do site não abre. O problema está da <b>camada 4</b> para cima: firewall ou serviço parado.</p>",
  "decorar": [
   "De cima para baixo: Aplicação, Apresentação, Sessão, Transporte, Rede, Enlace, Física.",
   "Frase para a ordem de baixo para cima (F E R T S A A): Fui Encontrar Rita, Todo Sábado Ama Açaí.",
   "PDU: segmento 4, pacote 3, quadro 2, bit 1.",
   "Enlace usa MAC, rede usa IP, transporte usa porta.",
   "Criptografia e compressão são da apresentação."
  ],
  "pegadinhas": [
   "Dizer que o roteamento é da camada de transporte. É da de rede.",
   "Dizer que o endereço físico é da camada física. O MAC é da camada de enlace.",
   "Trocar sessão com apresentação: formato e criptografia são da apresentação, diálogo é da sessão.",
   "Entrega de ponta a ponta é do transporte. Entrega ao próximo nó é do enlace."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>As 7 camadas, de cima para baixo</figcaption><div class=\"pilha\"><div class=\"\"><b>7 Aplicação</b><span><em>HTTP</em><em>DNS</em><em>SMTP</em><em>FTP</em></span></div><div class=\"\"><b>6 Apresentação</b><span><em>criptografia</em><em>compressão</em><em>formato</em></span></div><div class=\"\"><b>5 Sessão</b><span><em>abre, mantém e fecha a conversa</em></span></div><div class=\"am\"><b>4 Transporte</b><span><em>TCP</em><em>UDP</em><em>portas</em></span></div><div class=\"vd\"><b>3 Rede</b><span><em>IP</em><em>ICMP</em><em>rotas</em></span></div><div class=\"rx\"><b>2 Enlace</b><span><em>Ethernet</em><em>MAC</em><em>switch</em></span></div><div class=\"cz\"><b>1 Física</b><span><em>cabo</em><em>sinal</em><em>hub</em></span></div></div></figure>"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>Encapsulamento: cada camada põe o seu envelope</figcaption><table class=\"regra\"><tr><th>Camada</th><th>O que viaja</th><th>Nome (PDU)</th></tr><tr><td>7 a 5</td><td>dados</td><td>dados</td></tr><tr><td>4</td><td class=\"x\">TCP + dados</td><td>segmento</td></tr><tr><td>3</td><td class=\"x\">IP + TCP + dados</td><td>pacote</td></tr><tr><td>2</td><td class=\"x\">Ethernet + IP + TCP + dados + FCS</td><td>quadro</td></tr><tr><td>1</td><td>0110100...</td><td>bits</td></tr></table><p class=\"leg\">O FCS é o código no fim do quadro que serve para detectar erro.</p></figure>"
   ]
  ],
  "explicacao": "<p>Pense em enviar uma encomenda. Um escreve a carta, outro embala, outro põe o endereço, outro dirige o caminhão. Ninguém precisa saber o trabalho do outro, só passar adiante. O <b>modelo OSI</b>, criado pela ISO, organiza a rede assim, em <b>7 camadas</b>. É um modelo de <b>referência</b>: serve para estudar, projetar e achar defeitos.</p>\n\n<p>As três de cima cuidam do <b>programa</b>. <b>Aplicação</b> é o serviço usado pelo programa, como HTTP e DNS. <b>Apresentação</b> cuida do formato: criptografa, comprime e converte códigos de caracteres. <b>Sessão</b> abre, sincroniza e encerra o diálogo.</p>\n\n<p>A de <b>transporte</b> liga um programa ao outro, de ponta a ponta: divide os dados, numera, controla o fluxo e usa portas. A de <b>rede</b> escolhe o caminho entre redes diferentes, com endereço lógico (IP). A de <b>enlace</b> entrega ao vizinho no mesmo trecho, com endereço físico (MAC), e detecta erros. A <b>física</b> transforma bits em sinal elétrico, luz ou rádio.</p>\n<p>Detecção de erros: <b>paridade</b>, <b>checksum</b> (IP, TCP, UDP) e <b>CRC</b> (Ethernet).</p>\n\n<p>Em cada camada o pacote de dados muda de nome, a chamada <b>PDU</b>. Na 4 é <b>segmento</b> (ou datagrama, no UDP), na 3 é <b>pacote</b>, na 2 é <b>quadro</b> (frame) e na 1 são <b>bits</b>. Ao descer, cada camada acrescenta o próprio cabeçalho. Isso é o <b>encapsulamento</b>. Quem recebe faz o contrário.</p>\n<p><b>Controle de fluxo</b> evita afogar quem recebe. <b>Controle de congestionamento</b> evita afogar a rede.</p>\n\n<p>No dia a dia o modelo ajuda a achar defeitos de baixo para cima. O cabo está ligado (1)? A placa e o switch se enxergam (2)? O IP está certo e o ping responde (3)? A porta do serviço está aberta (4)? O programa responde (7)?</p>\n<p>A camada de enlace é dividida em duas: <b>LLC</b> (conversa com a camada de cima) e <b>MAC</b> (controla o acesso ao meio). Camadas <b>iguais</b> de máquinas diferentes conversam por <b>protocolos</b>. Camadas <b>vizinhas</b> da mesma máquina conversam por <b>interfaces</b>.</p>\n<p>O TLS costuma ser citado entre transporte e aplicação, ou na apresentação do OSI. Veja o que a questão adota.</p>",
  "nomeCurto": "Modelo OSI",
  "fontes": [
   [
    "educação",
    "Wikipédia em inglês, subcamadas LLC e MAC",
    "https://en.wikipedia.org/wiki/Data_link_layer"
   ],
   [
    "oficial",
    "RFC 5681, controle de congestionamento",
    "https://www.rfc-editor.org/rfc/rfc5681"
   ],
   [
    "oficial",
    "Microsoft Learn, modelo OSI",
    "https://learn.microsoft.com/pt-br/windows-hardware/drivers/network/windows-network-architecture-and-the-osi-model"
   ],
   [
    "oficial",
    "Cloudflare, modelo OSI",
    "https://www.cloudflare.com/pt-br/learning/ddos/glossary/open-systems-interconnection-model-osi/"
   ],
   [
    "concurso",
    "Gran Concursos, modelo OSI",
    "https://blog.grancursosonline.com.br/modelo-osi/"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "Switch",
    "equipamento que liga os aparelhos da mesma rede local",
    "t05-equip"
   ],
   [
    "TCP",
    "transporte com confirmação de entrega",
    "t05-transporte"
   ],
   [
    "UDP",
    "transporte rápido, sem confirmação de entrega",
    "t05-transporte"
   ],
   [
    "Endereço MAC",
    "identificação da placa de rede, usada dentro da rede local",
    "t05-ethernet"
   ],
   [
    "Gateway",
    "a saída da rede local para as outras redes, em geral o roteador",
    "t06-rotas"
   ],
   [
    "ping",
    "comando que testa se um endereço responde",
    "t06-diag"
   ],
   [
    "Porta",
    "número que indica qual serviço do computador deve receber os dados",
    "t07-portas"
   ],
   [
    "DNS",
    "transforma nomes de sites em endereços IP",
    "t07-dns"
   ],
   [
    "HTTP e HTTPS",
    "protocolos das páginas da web. O HTTPS é o protegido",
    "t07-http"
   ],
   [
    "TLS",
    "camada que protege a conexão, usada no HTTPS",
    "t07-http"
   ],
   [
    "SMTP",
    "protocolo que envia e-mail",
    "t07-email"
   ],
   [
    "FTP",
    "protocolo de transferência de arquivos",
    "t07-ftp"
   ],
   [
    "Firewall",
    "filtro que libera ou bloqueia o tráfego de rede",
    "t11-defesa"
   ],
   [
    "Criptografia",
    "embaralhar os dados para que só quem tem a chave consiga ler",
    "t11-cripto"
   ]
  ],
  "videos": [
   {
    "id": "rkKTGpqizZU",
    "titulo": "Introdução ao modelo OSI",
    "canal": "Bóson Treinamentos",
    "tempo": "20 min",
    "ano": 2017,
    "topicos": [
     "t05-osi"
    ],
    "mostra": "As camadas e a função de cada uma."
   },
   {
    "id": "c5vfwNBbl4g",
    "titulo": "OSI e TCP/IP",
    "canal": "Professora Nattane",
    "tempo": "9 min",
    "ano": 2023,
    "topicos": [
     "t05-osi",
     "t05-tcpip"
    ],
    "mostra": "Os dois modelos lado a lado."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2018, Técnico de TI",
    "numero": 43,
    "resumo": "Protocolo, endereço e camada",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Subcamadas do enlace",
    "pergunta": "No modelo IEEE 802, a camada de enlace é dividida em duas subcamadas. A que controla o acesso ao meio físico e usa o endereço de 48 bits é a:",
    "opcoes": [
     "LLC",
     "IP",
     "MAC",
     "PHY",
     "TCP"
    ],
    "resposta": 2,
    "porque": "A LLC conversa com a camada de cima. PHY é da camada física.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, subcamadas LLC e MAC",
     "https://en.wikipedia.org/wiki/Data_link_layer"
    ]
   },
   {
    "resumo": "Controle de fluxo e de congestionamento",
    "pergunta": "Assinale a alternativa que diferencia corretamente controle de fluxo e controle de congestionamento.",
    "opcoes": [
     "O de fluxo criptografa e o de congestionamento compacta os dados",
     "O de fluxo protege a rede e o de congestionamento protege o receptor",
     "O de fluxo escolhe a rota e o de congestionamento traduz nomes",
     "Os dois são funções da camada física",
     "O de fluxo protege o receptor e o de congestionamento protege a rede"
    ],
    "resposta": 4,
    "porque": "Fluxo: não enviar mais do que o destino aguenta. Congestionamento: não enviar mais do que a rede aguenta.",
    "fonte": [
     "oficial",
     "RFC 5681, controle de congestionamento",
     "https://www.rfc-editor.org/rfc/rfc5681"
    ]
   },
   {
    "resumo": "Nome dos dados em cada camada",
    "pergunta": "No modelo OSI, os dados recebem, nas camadas de transporte, rede e enlace, respectivamente, os nomes de:",
    "opcoes": [
     "pacote, segmento e quadro",
     "quadro, pacote e segmento",
     "segmento, quadro e pacote",
     "segmento, pacote e quadro",
     "bit, quadro e pacote"
    ],
    "resposta": 3,
    "porque": "De cima para baixo: segmento na 4, pacote na 3, quadro na 2 e bit na 1.",
    "fonte": [
     "concurso",
     "Gran Concursos, modelo OSI",
     "https://blog.grancursosonline.com.br/modelo-osi/"
    ]
   },
   {
    "resumo": "Criptografia e compressão",
    "pergunta": "No modelo OSI, traduzir formatos de dados, comprimir e criptografar são funções da camada de:",
    "opcoes": [
     "sessão",
     "apresentação",
     "transporte",
     "rede",
     "enlace"
    ],
    "resposta": 1,
    "porque": "A apresentação cuida da forma dos dados. A sessão cuida do diálogo entre os programas.",
    "fonte": [
     "oficial",
     "Cloudflare, modelo OSI",
     "https://www.cloudflare.com/pt-br/learning/ddos/glossary/open-systems-interconnection-model-osi/"
    ]
   },
   {
    "resumo": "Cabo rompido",
    "pergunta": "Um computador perdeu a rede porque o cabo foi cortado. No modelo OSI, essa falha está na camada:",
    "opcoes": [
     "de enlace",
     "de rede",
     "de transporte",
     "de aplicação",
     "física"
    ],
    "resposta": 4,
    "porque": "Cabos, conectores e sinais são da camada 1. O endereço MAC já é da camada de enlace.",
    "fonte": [
     "oficial",
     "Microsoft Learn, modelo OSI",
     "https://learn.microsoft.com/pt-br/windows-hardware/drivers/network/windows-network-architecture-and-the-osi-model"
    ]
   }
  ]
 },
 {
  "id": "t05-tcpip",
  "nome": "Arquitetura TCP/IP e comparação com o OSI",
  "importancia": 8,
  "prioridade": "alta",
  "frase": "O TCP/IP é o conjunto de protocolos que a internet usa de verdade, organizado em 4 camadas que correspondem às 7 do OSI.",
  "exemplo": "<p>Você acessa um site: o navegador cria um pedido <b>HTTP</b> (aplicação), o <b>TCP</b> numera e põe a porta 443 (transporte), o <b>IP</b> põe os endereços de origem e destino (internet) e a placa monta o quadro <b>Ethernet</b> com os MACs (acesso à rede). Em cada roteador o quadro é trocado, mas os IPs continuam os mesmos, a não ser que haja NAT.</p>",
  "decorar": [
   "TCP/IP tem 4 camadas, OSI tem 7.",
   "Aplicação do TCP/IP junta 5, 6 e 7 do OSI.",
   "IP: sem conexão, sem garantia, melhor esforço.",
   "ICMP avisa, ARP acha o MAC, IGMP cuida de multicast.",
   "TTL diminui 1 a cada roteador."
  ],
  "pegadinhas": [
   "Falar em camada 7 ou camada de sessão do TCP/IP. Não existem nele.",
   "Dizer que a camada 1 do TCP/IP é a de transporte.",
   "Dizer que o IP garante a entrega em ordem. Isso é do TCP.",
   "O ARP aparece na camada de internet em alguns livros e entre enlace e rede em outros. Olhe as outras alternativas antes de marcar."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>OSI e TCP/IP lado a lado</figcaption><table class=\"regra\"><tr><th>OSI</th><th>TCP/IP</th><th>Exemplos</th></tr><tr><td>7 Aplicação<br>6 Apresentação<br>5 Sessão</td><td class=\"x\">Aplicação</td><td>HTTP, DNS, SMTP, SSH, DHCP</td></tr><tr><td>4 Transporte</td><td class=\"x\">Transporte</td><td>TCP, UDP</td></tr><tr><td>3 Rede</td><td class=\"x\">Internet</td><td>IP, ICMP, IGMP, ARP</td></tr><tr><td>2 Enlace<br>1 Física</td><td class=\"x\">Acesso à rede</td><td>Ethernet, Wi-Fi, PPP</td></tr></table><p class=\"leg\">Sessão e apresentação não existem como camadas no TCP/IP. O próprio programa resolve isso.</p></figure>"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>O TTL no caminho</figcaption><div class=\"fluxo\"><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><div><b>Origem</b><span>TTL 64</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"12\" width=\"18\" height=\"8\" rx=\"1.5\"/><path d=\"M7 16h.01M11 16h.01M8 12V6M16 12V6M5 5a4 4 0 0 1 6 0M13 5a4 4 0 0 1 6 0\"/></svg><div><b>Roteador 1</b><span>TTL 63</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"12\" width=\"18\" height=\"8\" rx=\"1.5\"/><path d=\"M7 16h.01M11 16h.01M8 12V6M16 12V6M5 5a4 4 0 0 1 6 0M13 5a4 4 0 0 1 6 0\"/></svg><div><b>Roteador 2</b><span>TTL 62</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><div><b>Destino</b><span>recebe com 62</span></div></div></div><p class=\"leg\">O traceroute usa isso: envia com TTL 1, 2, 3 e cada roteador que zera se identifica.</p></figure>"
   ]
  ],
  "explicacao": "<p>Enquanto o OSI é o mapa teórico, o <b>TCP/IP</b> é a estrada que existe. Ele tem <b>4 camadas</b>: aplicação, transporte, internet (ou inter-redes) e acesso à rede (ou enlace, ou host/rede). Alguns livros usam uma versão didática com 5, separando a física do enlace.</p>\n\n<p>O coração é o <b>IP</b>. Ele leva cada pacote de forma independente, sem criar conexão e sem garantir entrega. É o chamado serviço de <b>melhor esforço</b>. Se precisa de garantia, quem dá é o TCP, na camada de cima.</p>\n\n<p>Em volta do IP há ajudantes. O <b>ICMP</b> leva avisos e erros, como o do ping e do traceroute. O <b>ARP</b> descobre o MAC a partir do IP dentro da rede local. O <b>IGMP</b> cuida dos grupos de multicast. Todo pacote IP tem um <b>TTL</b>, um contador que cai 1 a cada roteador. Ao chegar a zero o pacote é descartado, para não rodar para sempre.</p>\n<p>No caminho entre redes, o <b>MAC muda a cada salto</b> e o <b>IP de destino não muda</b>. <b>RARP</b> fazia o inverso do ARP (do MAC para o IP). Foi substituído por BOOTP e depois DHCP.</p>\n\n<p>Existem outras diferenças: no OSI o modelo veio antes dos protocolos, no TCP/IP foi o contrário. E os <b>padrões da internet</b> são documentos públicos chamados <b>RFC</b>.</p>\n<p><b>MTU</b> é o maior pacote que cabe no enlace: 1.500 bytes na Ethernet. Pacote maior é <b>fragmentado</b> no IPv4. No IPv6 só a origem pode fragmentar. <b>Socket</b> é o par endereço IP mais porta, como 10.0.0.5:443.</p>\n<p>Órgãos: <b>IETF</b> faz as RFCs, <b>IANA</b> administra números e portas, <b>IEEE</b> faz os padrões 802.</p>",
  "nomeCurto": "TCP/IP",
  "fontes": [
   [
    "oficial",
    "RFC 1812, encaminhamento em roteadores",
    "https://www.rfc-editor.org/rfc/rfc1812"
   ],
   [
    "oficial",
    "RFC 8200, fragmentação no IPv6",
    "https://www.rfc-editor.org/rfc/rfc8200"
   ],
   [
    "oficial",
    "RFC 791, protocolo IP e fragmentação",
    "https://www.rfc-editor.org/rfc/rfc791"
   ],
   [
    "oficial",
    "RFC 826, ARP",
    "https://www.rfc-editor.org/rfc/rfc826"
   ],
   [
    "oficial",
    "RFC 1122, camadas do TCP/IP",
    "https://www.rfc-editor.org/rfc/rfc1122"
   ],
   [
    "oficial",
    "RFC 792, ICMP",
    "https://www.rfc-editor.org/rfc/rfc792"
   ],
   [
    "concurso",
    "Estratégia Concursos, modelo TCP/IP",
    "https://concursos.estrategia.com/portal/modelo-tcp-ip-pf/"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "Roteador",
    "equipamento que liga redes diferentes",
    "t05-equip"
   ],
   [
    "TCP",
    "transporte com confirmação de entrega",
    "t05-transporte"
   ],
   [
    "UDP",
    "transporte rápido, sem confirmação de entrega",
    "t05-transporte"
   ],
   [
    "Endereço MAC",
    "identificação da placa de rede, usada dentro da rede local",
    "t05-ethernet"
   ],
   [
    "ARP",
    "descobre o endereço MAC de quem tem certo endereço IP",
    "t05-ethernet"
   ],
   [
    "Endereço IP (IPv4)",
    "número que identifica o aparelho na rede, como 192.168.0.10",
    "t06-ipv4"
   ],
   [
    "IPv6",
    "versão nova do endereço IP, com 128 bits",
    "t06-ipv6"
   ],
   [
    "NAT",
    "troca de endereços que deixa vários aparelhos usarem um IP público",
    "t06-natvpn"
   ],
   [
    "ping",
    "comando que testa se um endereço responde",
    "t06-diag"
   ],
   [
    "Porta",
    "número que indica qual serviço do computador deve receber os dados",
    "t07-portas"
   ],
   [
    "DNS",
    "transforma nomes de sites em endereços IP",
    "t07-dns"
   ],
   [
    "DHCP",
    "entrega o endereço IP aos aparelhos de forma automática",
    "t07-dhcp"
   ],
   [
    "HTTP e HTTPS",
    "protocolos das páginas da web. O HTTPS é o protegido",
    "t07-http"
   ],
   [
    "SMTP",
    "protocolo que envia e-mail",
    "t07-email"
   ],
   [
    "SSH",
    "acesso protegido ao terminal de outro computador",
    "t07-ssh"
   ]
  ],
  "videos": [
   {
    "id": "c5vfwNBbl4g",
    "titulo": "OSI e TCP/IP",
    "canal": "Professora Nattane",
    "tempo": "9 min",
    "ano": 2023,
    "topicos": [
     "t05-osi",
     "t05-tcpip"
    ],
    "mostra": "Os dois modelos lado a lado."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2020, Técnico de TI",
    "numero": 58,
    "resumo": "Quantas camadas tem o TCP/IP",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Endereços ao longo do caminho",
    "pergunta": "Um pacote sai de um computador e passa por três roteadores, sem NAT, até o servidor de destino. Durante o percurso:",
    "opcoes": [
     "os endereços MAC e IP permanecem do início ao fim",
     "os endereços MAC mudam a cada enlace e o IP de destino permanece o mesmo",
     "apenas a porta de destino muda a cada roteador",
     "os endereços MAC e IP mudam a cada enlace",
     "o IP de destino muda a cada enlace e os endereços MAC permanecem"
    ],
    "resposta": 1,
    "porque": "O quadro é refeito em cada enlace, com novos MACs. O pacote IP dentro dele mantém origem e destino.",
    "fonte": [
     "oficial",
     "RFC 1812, encaminhamento em roteadores",
     "https://www.rfc-editor.org/rfc/rfc1812"
    ]
   },
   {
    "resumo": "MTU e fragmentação",
    "pergunta": "Sobre a fragmentação de pacotes maiores que a MTU do enlace, assinale a alternativa correta.",
    "opcoes": [
     "No IPv6 qualquer roteador fragmenta, e no IPv4 nenhum pode",
     "A MTU padrão da Ethernet é de 65.535 bytes",
     "Nos dois protocolos a fragmentação foi extinta",
     "No IPv4 um roteador pode fragmentar, e no IPv6 só a origem pode",
     "A fragmentação é feita pelo switch, na camada física"
    ],
    "resposta": 3,
    "porque": "A MTU da Ethernet é de 1.500 bytes. No IPv6, a origem descobre o tamanho que cabe no caminho.",
    "fonte": [
     "oficial",
     "RFC 8200, fragmentação no IPv6",
     "https://www.rfc-editor.org/rfc/rfc8200"
    ]
   },
   {
    "resumo": "TTL igual a zero",
    "pergunta": "Um roteador recebe um pacote IPv4, diminui o TTL e o valor chega a zero. O que ele faz é:",
    "opcoes": [
     "devolver o pacote ao servidor DNS",
     "enviar o pacote por broadcast",
     "descartar o pacote e avisar a origem com uma mensagem ICMP",
     "reiniciar o TTL em 255 e continuar",
     "trocar o TCP pelo UDP"
    ],
    "resposta": 2,
    "porque": "O TTL impede que um pacote circule para sempre. O aviso é a mensagem ICMP de tempo excedido, que o traceroute aproveita para listar os roteadores.",
    "fonte": [
     "oficial",
     "RFC 792, ICMP",
     "https://www.rfc-editor.org/rfc/rfc792"
    ]
   },
   {
    "resumo": "Descobrir o MAC",
    "pergunta": "Um computador conhece o IP de outro na mesma rede local, mas não sabe o endereço MAC. O protocolo que descobre esse MAC é o:",
    "opcoes": [
     "DNS",
     "ARP",
     "DHCP",
     "ICMP",
     "IGMP"
    ],
    "resposta": 1,
    "porque": "O ARP pergunta em broadcast quem tem aquele IP, e o dono responde com o MAC. O DNS traduz nomes em IPs.",
    "fonte": [
     "oficial",
     "RFC 826, ARP",
     "https://www.rfc-editor.org/rfc/rfc826"
    ]
   },
   {
    "resumo": "Camadas reunidas",
    "pergunta": "A camada de aplicação do modelo TCP/IP reúne as funções das seguintes camadas do modelo OSI:",
    "opcoes": [
     "rede, transporte e sessão",
     "física e enlace",
     "sessão, apresentação e aplicação",
     "transporte, sessão e aplicação",
     "enlace, rede e apresentação"
    ],
    "resposta": 2,
    "porque": "As camadas 5, 6 e 7 do OSI viram uma só no TCP/IP. Física e enlace também ficam juntas, na camada de acesso à rede.",
    "fonte": [
     "concurso",
     "Estratégia Concursos, modelo TCP/IP",
     "https://concursos.estrategia.com/portal/modelo-tcp-ip-pf/"
    ]
   }
  ]
 },
 {
  "id": "t05-transporte",
  "nome": "TCP e UDP",
  "importancia": 7,
  "prioridade": "alta",
  "frase": "O TCP abre conexão e garante a entrega. O UDP envia direto, sem garantia, e por isso é mais leve.",
  "sequencia": {
   "titulo": "Handshake de três vias",
   "atores": [
    "Cliente",
    "Servidor"
   ],
   "msgs": [
    [
     0,
     1,
     "SYN: quero conversar"
    ],
    [
     1,
     0,
     "SYN-ACK: ok, e você me ouve?"
    ],
    [
     0,
     1,
     "ACK: ouço, vamos"
    ],
    [
     0,
     1,
     "dados"
    ]
   ]
  },
  "tabela": {
   "titulo": "TCP e UDP",
   "colunas": [
    "",
    "TCP",
    "UDP"
   ],
   "linhas": [
    [
     "Conexão",
     "Sim, handshake",
     "Não"
    ],
    [
     "Garante entrega e ordem",
     "Sim",
     "Não"
    ],
    [
     "Controle de fluxo",
     "Sim",
     "Não"
    ],
    [
     "Cabeçalho",
     "20 a 60 bytes",
     "8 bytes"
    ],
    [
     "Nome da PDU",
     "Segmento",
     "Datagrama"
    ],
    [
     "Usos",
     "Web, e-mail, arquivos, SSH",
     "DNS, DHCP, voz, vídeo ao vivo"
    ]
   ]
  },
  "exemplo": "<p>Baixando um PDF por TCP, um pedaço perdido é pedido de novo e o arquivo chega perfeito. Em uma chamada de voz por UDP, um pedaço perdido vira um estalo de milissegundos. Reenviar não ajudaria, porque o som chegaria atrasado.</p>",
  "decorar": [
   "Handshake: SYN, SYN-ACK, ACK.",
   "TCP: confiável, com conexão, em ordem.",
   "UDP: 8 bytes de cabeçalho, sem conexão.",
   "Portas conhecidas: 0 a 1023. Total: 0 a 65535.",
   "Encerramento do TCP usa FIN."
  ],
  "pegadinhas": [
   "Dizer que o endereço físico do destino está no cabeçalho TCP. Lá só há portas.",
   "Dizer que a porta de destino é opcional no TCP. É obrigatória.",
   "Dizer que UDP não detecta erro nenhum. Ele tem checksum, só não corrige nem reenvia.",
   "TCP não é sinônimo de seguro. Ele garante entrega, não criptografia."
  ],
  "figuras": [
   [
    0,
    "seq"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Um segmento se perde</figcaption><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><b>Origem</b></div><div class=\"setas\"><div class=\"lin d \"><span>seq 1</span></div><div class=\"lin e vd\"><span>ACK 2</span></div><div class=\"lin x vm\"><span>seq 2 se perde</span></div><div class=\"meio \">tempo esgotado</div><div class=\"lin d am\"><span>seq 2 de novo</span></div><div class=\"lin e vd\"><span>ACK 3</span></div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><b>Destino</b></div></div></figure>"
   ],
   [
    3,
    "tab"
   ]
  ],
  "explicacao": "<p>O <b>TCP</b> funciona como uma ligação telefônica: primeiro os dois lados confirmam que estão ouvindo, depois conversam. Essa abertura é o <b>handshake de três vias</b>: SYN, SYN-ACK e ACK. No fim, a conexão é encerrada com FIN e ACK.</p>\n<p>Bandeiras (flags) do TCP: <b>SYN</b> abre, <b>ACK</b> confirma, <b>FIN</b> encerra, <b>RST</b> derruba na hora, <b>PSH</b> entrega já, <b>URG</b> urgente. <b>SYN flood</b>: ataque que manda muitos SYN e nunca completa o handshake, esgotando o servidor.</p>\n\n<p>Durante a conversa, cada byte tem um <b>número de sequência</b>. Quem recebe responde com um <b>ACK</b> dizendo qual espera a seguir. Se o ACK não vem, o TCP <b>reenvia</b>. Assim ele entrega tudo, em ordem e sem repetição. A <b>janela deslizante</b> diz quanto pode ser enviado antes de esperar confirmação, o que faz o controle de fluxo.</p>\n\n<p>O <b>UDP</b> é como enviar cartões-postais: sem conexão, sem confirmação e sem ordem. O cabeçalho tem só 8 bytes, contra 20 no mínimo do TCP. Serve para quando a rapidez vale mais que a perfeição (voz, vídeo ao vivo, jogos) ou para perguntas curtas (DNS, DHCP).</p>\n\n<p>Os dois usam <b>portas</b> de 16 bits, então vão de 0 a 65.535. De <b>0 a 1023</b> são as conhecidas, de <b>1024 a 49151</b> as registradas e de <b>49152 a 65535</b> as dinâmicas, usadas pelos clientes. No cabeçalho, porta de origem e de destino vêm nele, mas o IP e o MAC não: são das camadas de baixo.</p>\n<p>Congestionamento no TCP: <b>slow start</b> começa devagar e acelera até perder pacote. <b>QUIC</b>, usado no HTTP/3, roda sobre UDP e refaz a confiabilidade dentro do próprio protocolo.</p>\n<p><b>TLS</b> roda sobre TCP e <b>DTLS</b> sobre UDP.</p>",
  "nomeCurto": "TCP e UDP",
  "fontes": [
   [
    "oficial",
    "RFC 9293, TCP",
    "https://www.rfc-editor.org/rfc/rfc9293"
   ],
   [
    "oficial",
    "RFC 4987, SYN flood",
    "https://www.rfc-editor.org/rfc/rfc4987"
   ],
   [
    "oficial",
    "RFC 768, UDP",
    "https://www.rfc-editor.org/rfc/rfc768"
   ],
   [
    "oficial",
    "RFC 5681, controle de congestionamento",
    "https://www.rfc-editor.org/rfc/rfc5681"
   ],
   [
    "oficial",
    "RFC 9000, QUIC",
    "https://www.rfc-editor.org/rfc/rfc9000"
   ],
   [
    "educação",
    "UFPE, camada de transporte (livro Kurose e Ross)",
    "https://www.cin.ufpe.br/~kld/slides/cap3-br.pdf"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "Endereço MAC",
    "identificação da placa de rede, usada dentro da rede local",
    "t05-ethernet"
   ],
   [
    "DNS",
    "transforma nomes de sites em endereços IP",
    "t07-dns"
   ],
   [
    "DHCP",
    "entrega o endereço IP aos aparelhos de forma automática",
    "t07-dhcp"
   ],
   [
    "HTTP e HTTPS",
    "protocolos das páginas da web. O HTTPS é o protegido",
    "t07-http"
   ],
   [
    "TLS",
    "camada que protege a conexão, usada no HTTPS",
    "t07-http"
   ],
   [
    "SSH",
    "acesso protegido ao terminal de outro computador",
    "t07-ssh"
   ]
  ],
  "videos": [
   {
    "id": "yvhh2gskZ84",
    "titulo": "12 diferenças entre TCP e UDP",
    "canal": "Bóson Treinamentos",
    "tempo": "13 min",
    "ano": 2020,
    "topicos": [
     "t05-transporte"
    ],
    "mostra": "Quando usar cada protocolo e por quê."
   },
   {
    "id": "1X-b7L0BzOk",
    "titulo": "Handshake de três vias",
    "canal": "Bóson Treinamentos",
    "tempo": "10 min",
    "ano": 2018,
    "topicos": [
     "t05-transporte"
    ],
    "mostra": "Como o TCP abre uma conexão."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2018, Técnico de TI",
    "numero": 44,
    "resumo": "Características do TCP",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Bandeiras do TCP",
    "pergunta": "Um servidor recebe uma tentativa de conexão em uma porta TCP fechada e recusa na hora. A bandeira (flag) enviada para derrubar a tentativa é a:",
    "opcoes": [
     "RST",
     "PSH",
     "FIN",
     "URG",
     "SYN"
    ],
    "resposta": 0,
    "porque": "RST encerra na hora. FIN é o encerramento normal, combinado entre as partes.",
    "fonte": [
     "oficial",
     "RFC 9293, TCP",
     "https://www.rfc-editor.org/rfc/rfc9293"
    ]
   },
   {
    "resumo": "Ataque ao aperto de mão",
    "pergunta": "Um atacante envia milhares de pedidos SYN e nunca responde com o ACK final, deixando muitas conexões pela metade no servidor. O ataque é o:",
    "opcoes": [
     "SYN flood",
     "SQL injection",
     "slow start",
     "phishing",
     "ARP spoofing"
    ],
    "resposta": 0,
    "porque": "As conexões incompletas esgotam os recursos do servidor. Slow start é o controle de congestionamento do TCP.",
    "fonte": [
     "oficial",
     "RFC 4987, SYN flood",
     "https://www.rfc-editor.org/rfc/rfc4987"
    ]
   },
   {
    "resumo": "Tamanho dos cabeçalhos",
    "pergunta": "O cabeçalho do UDP e o cabeçalho MÍNIMO do TCP têm, respectivamente:",
    "opcoes": [
     "8 e 20 bytes",
     "8 e 60 bytes",
     "16 e 32 bytes",
     "20 e 8 bytes",
     "20 e 60 bytes"
    ],
    "resposta": 0,
    "porque": "O UDP é enxuto, com 8 bytes. O TCP vai de 20 a 60 bytes, conforme as opções.",
    "fonte": [
     "educação",
     "UFPE, camada de transporte (livro Kurose e Ross)",
     "https://www.cin.ufpe.br/~kld/slides/cap3-br.pdf"
    ]
   },
   {
    "resumo": "Fim da conexão",
    "pergunta": "No TCP, a bandeira usada para encerrar uma conexão de forma normal, depois de enviados todos os dados, é a:",
    "opcoes": [
     "SYN",
     "PSH",
     "RST",
     "FIN",
     "URG"
    ],
    "resposta": 3,
    "porque": "FIN indica que não há mais dados a enviar. RST derruba a conexão de forma abrupta e SYN serve para abrir.",
    "fonte": [
     "oficial",
     "RFC 9293, TCP",
     "https://www.rfc-editor.org/rfc/rfc9293"
    ]
   },
   {
    "resumo": "Número de confirmação",
    "pergunta": "Um receptor TCP recebeu, em ordem, os bytes de número 1 a 1.000. O número de confirmação (ACK) que ele envia é:",
    "opcoes": [
     "1",
     "1.001",
     "999",
     "1.000",
     "2.000"
    ],
    "resposta": 1,
    "porque": "O ACK indica o próximo byte esperado, e não o último recebido.",
    "fonte": [
     "oficial",
     "RFC 9293, TCP",
     "https://www.rfc-editor.org/rfc/rfc9293"
    ]
   }
  ]
 },
 {
  "id": "t05-ethernet",
  "nome": "Ethernet, endereço MAC e ARP",
  "importancia": 6,
  "prioridade": "média",
  "frase": "A Ethernet é a tecnologia da rede local cabeada, e nela as máquinas se acham pelo endereço MAC, gravado na placa.",
  "sequencia": {
   "titulo": "ARP descobrindo um MAC",
   "atores": [
    "PC A, 10.0.0.2",
    "Todos da rede",
    "PC B, 10.0.0.7"
   ],
   "msgs": [
    [
     0,
     1,
     "Quem tem 10.0.0.7? (broadcast)"
    ],
    [
     2,
     0,
     "Eu. Meu MAC é 3C:4D:5E..."
    ],
    [
     0,
     2,
     "quadro direto para B"
    ]
   ]
  },
  "exemplo": "<p>Dois computadores mostram o mesmo IP e a rede fica instável. Rodando <code>arp -a</code> em dois momentos, o IP aparece com <b>MACs diferentes</b>. É conflito de IP: o MAC revela quais são as duas máquinas.</p>",
  "decorar": [
   "MAC: 48 bits, 12 dígitos hexadecimais, 6 bytes.",
   "3 primeiros bytes: fabricante.",
   "ARP: do IP para o MAC.",
   "Ethernet é IEEE 802.3 e Wi-Fi é IEEE 802.11.",
   "CD detecta (cabo), CA evita (Wi-Fi)."
  ],
  "pegadinhas": [
   "Dizer que o MAC tem 32 bits. Esse é o IPv4.",
   "Dizer que o MAC é entregue pelo DHCP. Ele vem na placa.",
   "Dizer que o MAC serve para rotear entre redes. Só vale no trecho local.",
   "Pergunta ARP é broadcast, resposta é unicast."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>O quadro Ethernet</figcaption><div class=\"partes\"><div class=\"am\"><code>6 bytes</code><span>MAC de destino</span></div><div class=\"am\"><code>6 bytes</code><span>MAC de origem</span></div><div class=\"rx\"><code>2 bytes</code><span>tipo, 0x0800 é IPv4</span></div><div class=\"vd\"><code>46 a 1.500</code><span>dados</span></div><div class=\"lj\"><code>4 bytes</code><span>FCS, confere erros</span></div></div></figure>"
   ],
   [
    2,
    "seq"
   ],
   [
    5,
    "<figure class=\"fig\"><figcaption>Nomes por velocidade</figcaption><div class=\"barras\"><div class=\"cz\"><span>Ethernet</span><div><i style=\"width:10%\"></i></div><b>10 Mb/s</b></div><div class=\"am\"><span>Fast Ethernet</span><div><i style=\"width:25%\"></i></div><b>100 Mb/s</b></div><div class=\"vd\"><span>Gigabit</span><div><i style=\"width:55.00000000000001%\"></i></div><b>1 Gb/s</b></div><div class=\"\"><span>10 Gigabit</span><div><i style=\"width:100%\"></i></div><b>10 Gb/s</b></div></div><p class=\"leg\">As barras são ilustrativas. Cada degrau é 10 vezes o anterior.</p></figure>"
   ]
  ],
  "explicacao": "<p>A <b>Ethernet</b> é o padrão <b>IEEE 802.3</b>. Ela define o cabo, o sinal e o formato do <b>quadro</b>. Cada quadro leva o MAC de destino, o MAC de origem, o tipo do conteúdo, os dados (de 46 a 1.500 bytes) e, no fim, o <b>FCS</b>, que detecta erros.</p>\n\n<p>O <b>endereço MAC</b> tem <b>48 bits</b> (6 bytes), escrito em 12 dígitos hexadecimais, como <code>00:1A:2B:3C:4D:5E</code>. Os 3 primeiros bytes identificam o fabricante (<b>OUI</b>) e os 3 últimos a placa. Ele vem de fábrica. O endereço <code>FF:FF:FF:FF:FF:FF</code> é o broadcast.</p>\n\n<p>Dentro da rede local, quem entrega é o MAC, mas o programa só conhece o IP. O <b>ARP</b> faz a ponte: pergunta em broadcast \"quem tem o IP 10.0.0.7?\" e o dono responde, só para quem perguntou, com seu MAC. A resposta fica na <b>tabela ARP</b>, que você vê com <code>arp -a</code>.</p>\n<p><b>ARP spoofing</b>: o atacante responde ARP falso e se põe no meio da conversa.</p>\n\n<p>Quando o destino está <b>em outra rede</b>, a máquina não procura o MAC dele. Ela procura o MAC do <b>gateway</b> e entrega o quadro ao roteador, com o IP do destino final dentro.</p>\n\n<p>Na Ethernet antiga, com hub, usava-se <b>CSMA/CD</b>: escutar antes de falar, detectar a colisão, parar e tentar de novo após um tempo aleatório. Com switch em full-duplex não há colisão, então ele não é mais usado. O Wi-Fi usa <b>CSMA/CA</b>, que tenta <b>evitar</b> a colisão, porque no ar é difícil detectá-la.</p>\n<p>Outros padrões IEEE: <b>802.1Q</b> VLAN, <b>802.1X</b> autenticação na porta, <b>802.3af</b> PoE, <b>802.15.1</b> Bluetooth, <b>802.1D</b> STP. O IPv6 não usa ARP. Usa <b>NDP</b>, com mensagens ICMPv6.</p>\n<p><b>Autonegociação</b>: as duas pontas combinam velocidade e duplex. Se um lado estiver fixo e o outro automático, pode haver erro de duplex e lentidão. Alguns sistemas usam <b>MAC aleatório</b> no Wi-Fi para dar privacidade, então o MAC pode ser alterado por software.</p>\n<p><b>MAC flooding</b> (envenenamento do comutador): o atacante enche a tabela MAC com endereços falsos. Sem espaço, o switch passa a repetir tudo, como um hub. Defesa: <b>port security</b>, que limita MACs por porta.</p>",
  "nomeCurto": "Ethernet e MAC",
  "fontes": [
   [
    "educação",
    "Wikipédia em inglês, MAC flooding e port security",
    "https://en.wikipedia.org/wiki/MAC_flooding"
   ],
   [
    "oficial",
    "RFC 3580, 802.1X",
    "https://www.rfc-editor.org/rfc/rfc3580"
   ],
   [
    "oficial",
    "IEEE 802.3, Ethernet",
    "https://standards.ieee.org/ieee/802.3/10422/"
   ],
   [
    "oficial",
    "IEEE, registro de fabricantes (OUI)",
    "https://standards.ieee.org/products-programs/regauth/"
   ],
   [
    "oficial",
    "RFC 826, ARP",
    "https://www.rfc-editor.org/rfc/rfc826"
   ],
   [
    "educação",
    "UFPE, camada de enlace (livro Kurose e Ross)",
    "https://www.cin.ufpe.br/~kld/slides/cap5-br.pdf"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "Switch",
    "equipamento que liga os aparelhos da mesma rede local",
    "t05-equip"
   ],
   [
    "Roteador",
    "equipamento que liga redes diferentes",
    "t05-equip"
   ],
   [
    "Endereço IP (IPv4)",
    "número que identifica o aparelho na rede, como 192.168.0.10",
    "t06-ipv4"
   ],
   [
    "IPv6",
    "versão nova do endereço IP, com 128 bits",
    "t06-ipv6"
   ],
   [
    "Gateway",
    "a saída da rede local para as outras redes, em geral o roteador",
    "t06-rotas"
   ],
   [
    "VLAN",
    "divisão de um switch em redes separadas",
    "t06-vlan"
   ]
  ],
  "videos": [
   {
    "id": "0wwXUdKdvKc",
    "titulo": "Endereço MAC",
    "canal": "Bóson Treinamentos",
    "tempo": "4 min",
    "ano": 2013,
    "topicos": [
     "t05-ethernet"
    ],
    "mostra": "O endereço físico da placa de rede."
   },
   {
    "id": "t2klOZcXZqc",
    "titulo": "Protocolo ARP",
    "canal": "Bóson Treinamentos",
    "tempo": "20 min",
    "ano": 2015,
    "topicos": [
     "t05-ethernet"
    ],
    "mostra": "Como descobrir o MAC a partir do IP."
   },
   {
    "id": "8LKsppz-zQo",
    "titulo": "Protocolo Ethernet",
    "canal": "Bóson Treinamentos",
    "tempo": "10 min",
    "ano": 2013,
    "topicos": [
     "t05-ethernet"
    ],
    "mostra": "Apresentação do padrão usado nas redes com fio."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FGV, DPE-RJ 2014, Téc. Superior Suporte",
    "numero": 47,
    "resumo": "Detectar erros de transmissão",
    "fapec": false
   },
   {
    "origem": "FGV, DPE-RJ 2014, Téc. Superior Suporte",
    "numero": 48,
    "resumo": "Full-duplex",
    "fapec": false
   },
   {
    "origem": "FGV, DPE-RJ 2014, Téc. Superior Suporte",
    "numero": 51,
    "resumo": "Associar IP e MAC",
    "fapec": false
   },
   {
    "origem": "Verbena, IFS 2024, Téc. TI Infraestrutura",
    "numero": 32,
    "resumo": "Encher a tabela MAC do switch",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Encher a tabela do switch",
    "pergunta": "Para impedir o ataque em que um computador envia quadros com milhares de MACs falsos, o administrador deve, no switch:",
    "opcoes": [
     "aumentar a MTU para 9.000 bytes",
     "trocar o cabo por um de categoria superior",
     "desativar o STP em todas as portas",
     "ativar port security, limitando os MACs por porta",
     "ativar o NAT nas portas de usuário"
    ],
    "resposta": 3,
    "porque": "Esse é o MAC flooding. Com a tabela cheia, o switch repete tudo, como um hub.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, MAC flooding e port security",
     "https://en.wikipedia.org/wiki/MAC_flooding"
    ]
   },
   {
    "resumo": "Padrões IEEE",
    "pergunta": "Assinale a alternativa que relaciona corretamente o padrão IEEE à sua finalidade.",
    "opcoes": [
     "802.3af: rede sem fio",
     "802.15.1: energia pelo cabo",
     "802.1Q: Bluetooth",
     "802.1D: etiqueta de VLAN",
     "802.1X: autenticação na porta"
    ],
    "resposta": 4,
    "porque": "802.1Q é VLAN, 802.3af é PoE, 802.1D é STP e 802.15.1 é Bluetooth.",
    "fonte": [
     "oficial",
     "RFC 3580, 802.1X",
     "https://www.rfc-editor.org/rfc/rfc3580"
    ]
   },
   {
    "resumo": "Partes do MAC",
    "pergunta": "Em um endereço MAC de 48 bits atribuído de fábrica, os primeiros 24 bits identificam:",
    "opcoes": [
     "a rede IP do computador",
     "o país de uso",
     "a porta do switch",
     "o sistema operacional",
     "o fabricante da placa"
    ],
    "resposta": 4,
    "porque": "São os 3 primeiros bytes, o OUI, distribuído pelo IEEE. Os outros 3 identificam a placa.",
    "fonte": [
     "oficial",
     "IEEE, registro de fabricantes (OUI)",
     "https://standards.ieee.org/products-programs/regauth/"
    ]
   },
   {
    "resumo": "Pergunta e resposta do ARP",
    "pergunta": "Em uma rede Ethernet comum, a pergunta e a resposta do ARP são enviadas, respectivamente, em:",
    "opcoes": [
     "unicast e broadcast",
     "broadcast e broadcast",
     "broadcast e unicast",
     "multicast e broadcast",
     "unicast e unicast"
    ],
    "resposta": 2,
    "porque": "Quem pergunta não sabe o MAC, então fala com todos. Quem responde já sabe com quem falar.",
    "fonte": [
     "oficial",
     "RFC 826, ARP",
     "https://www.rfc-editor.org/rfc/rfc826"
    ]
   },
   {
    "resumo": "MAC de broadcast",
    "pergunta": "Um quadro Ethernet que deve ser recebido por todos os equipamentos da rede local leva, como destino, o endereço:",
    "opcoes": [
     "FF:FF:FF:FF:FF:FF",
     "00:00:00:00:00:00",
     "255.255.255.255",
     "127.0.0.1",
     "FE80::1"
    ],
    "resposta": 0,
    "porque": "No MAC de broadcast, os 48 bits valem 1. O 255.255.255.255 é broadcast de IP, da camada de rede.",
    "fonte": [
     "oficial",
     "RFC 826, ARP",
     "https://www.rfc-editor.org/rfc/rfc826"
    ]
   }
  ]
 },
 {
  "id": "t05-equip",
  "nome": "Equipamentos: hub, switch, roteador e ponto de acesso",
  "importancia": 10,
  "prioridade": "alta",
  "frase": "Cada equipamento trabalha em uma camada: o hub só repete o sinal, o switch lê o MAC e o roteador lê o IP.",
  "tabela": {
   "titulo": "Equipamento, camada e domínios",
   "colunas": [
    "Equipamento",
    "Camada OSI",
    "Decide por",
    "Domínios de colisão",
    "Domínios de broadcast"
   ],
   "linhas": [
    [
     "Repetidor e hub",
     "1, física",
     "nada",
     "1",
     "1"
    ],
    [
     "Bridge e switch",
     "2, enlace",
     "MAC",
     "1 por porta",
     "1 (por VLAN)"
    ],
    [
     "Ponto de acesso",
     "2, enlace",
     "MAC",
     "1, meio compartilhado",
     "não separa"
    ],
    [
     "Roteador",
     "3, rede",
     "IP",
     "1 por porta",
     "1 por porta"
    ]
   ]
  },
  "exemplo": "<p>Um switch de 8 portas com 8 computadores: são <b>8 domínios de colisão</b> e <b>1 de broadcast</b>. Troque por um hub: 1 e 1. Ligue dois desses switches em portas diferentes de um roteador: passam a ser <b>2 domínios de broadcast</b>.</p>",
  "decorar": [
   "Hub 1, switch 2, roteador 3.",
   "Switch usa MAC, roteador usa IP.",
   "Switch separa colisão. Roteador separa colisão e broadcast.",
   "Bridge é da camada de enlace, como o switch.",
   "O gateway padrão fica sempre na mesma sub-rede da máquina."
  ],
  "pegadinhas": [
   "Trocar as descrições de hub e switch. Quem repete para todos é o hub, quem tem buffer e escolhe a porta é o switch.",
   "Dizer que o hub protege contra colisões.",
   "Dizer que o roteador usa o endereço físico para achar o próximo salto. Usa o lógico, o IP.",
   "Dizer que o switch padrão separa domínios de broadcast. Só com VLAN ou camada 3."
  ],
  "figuras": [
   [
    1,
    "<figure class=\"fig\"><figcaption>O mesmo quadro em um hub e em um switch</figcaption><div class=\"cards\"><div class=\"cd vm\"><b>Hub</b><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><b>A fala com B</b></div><div class=\"setas\"><div class=\"lin d vd\"><span>chega em B</span></div><div class=\"lin d vm\"><span>chega em C sem precisar</span></div><div class=\"lin d vm\"><span>chega em D sem precisar</span></div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><b>B, C e D</b></div></div></div><div class=\"cd vd\"><b>Switch</b><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><b>A fala com B</b></div><div class=\"setas\"><div class=\"lin d vd\"><span>chega só em B</span></div><div class=\"meio \">C e D não recebem</div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><b>B, C e D</b></div></div></div></div></figure>"
   ],
   [
    4,
    "tab"
   ]
  ],
  "explicacao": "<p>O <b>hub</b> é um repetidor com várias portas. Ele recebe o sinal em uma e copia para todas as outras, sem saber para quem é. Trabalha na <b>camada 1</b>. Como todos dividem o meio, duas máquinas falando juntas causam colisão. Está em desuso, mas continua caindo em prova.</p>\n\n<p>O <b>switch</b> trabalha na <b>camada 2</b>. Ele anota em uma tabela qual <b>endereço MAC</b> está em cada porta e entrega o quadro só na porta certa. Quando ainda não conhece o destino, envia para todas menos a de origem (<b>flooding</b>) e aprende com a resposta. A <b>bridge</b> (ponte) faz o mesmo entre dois segmentos e é a antecessora dele.</p>\n<p>Métodos de encaminhamento: <b>store-and-forward</b> recebe o quadro inteiro e confere erros; <b>cut-through</b> envia assim que lê o destino, mais rápido e sem conferir.</p>\n\n<p>O <b>roteador</b> trabalha na <b>camada 3</b>. Ele liga redes diferentes, olha o <b>endereço IP</b> de destino e escolhe o próximo salto na tabela de rotas. Pode ligar redes de tecnologias diferentes, como Ethernet e fibra da operadora, e outros roteadores. O roteador <b>não repassa broadcast</b>.</p>\n\n<p>Daí saem dois conceitos. <b>Domínio de colisão</b> é a área em que duas transmissões se atrapalham. <b>Domínio de broadcast</b> é a área alcançada por uma mensagem para todos. No hub, tudo é um só domínio de cada. No switch, <b>cada porta é um domínio de colisão</b>, mas o broadcast continua único. No roteador, cada porta separa os dois.</p>\n\n<p>O <b>ponto de acesso</b> (access point) liga aparelhos sem fio à rede cabeada. Ele funciona como uma ponte entre o Wi-Fi e o cabo, por isso é de camada 2. O aparelho de casa junta quatro coisas em uma caixa: roteador, switch, ponto de acesso e, às vezes, <b>modem</b>, que converte o sinal da operadora em sinal digital de rede.</p>\n<p>Switch <b>gerenciável</b> permite VLAN, espelhamento de porta e SNMP. O <b>não gerenciável</b> só liga e funciona. <b>Porta uplink</b> liga um switch a outro. <b>Cascateamento</b> usa portas comuns, <b>empilhamento</b> usa um cabo próprio e vira um switch só.</p>\n\n<p>Outros nomes que aparecem: <b>switch de camada 3</b>, que também roteia entre VLANs; <b>gateway</b>, que é a porta de saída da rede (o gateway padrão costuma ser o roteador) ou, em sentido teórico, um tradutor entre protocolos nas camadas mais altas; <b>placa de rede (NIC)</b>, que tem o MAC; e <b>firewall</b>, que filtra o tráfego por regras.</p>\n<p><b>Agregação de link</b> (LACP) junta duas ou mais portas como se fossem uma, somando banda e dando redundância. <b>Balanceador de carga</b> divide os acessos entre vários servidores. <b>Proxy</b> acessa a internet em nome dos usuários e pode filtrar e guardar cópias.</p>",
  "nomeCurto": "Equipamentos",
  "fontes": [
   [
    "oficial",
    "Kernel Linux, agregação de links 802.3ad",
    "https://docs.kernel.org/networking/bonding.html"
   ],
   [
    "educação",
    "Wikipédia em inglês, store-and-forward",
    "https://en.wikipedia.org/wiki/Store_and_forward"
   ],
   [
    "educação",
    "Wikipédia em inglês, cut-through",
    "https://en.wikipedia.org/wiki/Cut-through_switching"
   ],
   [
    "oficial",
    "Cloudflare, switch de rede",
    "https://www.cloudflare.com/pt-br/learning/network-layer/what-is-a-network-switch/"
   ],
   [
    "oficial",
    "Cloudflare, roteador",
    "https://www.cloudflare.com/pt-br/learning/network-layer/what-is-a-router/"
   ],
   [
    "concurso",
    "Gran Concursos, modelo OSI",
    "https://blog.grancursosonline.com.br/modelo-osi/"
   ],
   [
    "educação",
    "Wikipédia em inglês, domínios de broadcast e de colisão",
    "https://en.wikipedia.org/wiki/Broadcast_domain"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "Endereço IP (IPv4)",
    "número que identifica o aparelho na rede, como 192.168.0.10",
    "t06-ipv4"
   ],
   [
    "Gateway",
    "a saída da rede local para as outras redes, em geral o roteador",
    "t06-rotas"
   ],
   [
    "VLAN",
    "divisão de um switch em redes separadas",
    "t06-vlan"
   ],
   [
    "SNMP",
    "protocolo que coleta dados dos equipamentos de rede",
    "t07-monitor"
   ],
   [
    "Firewall",
    "filtro que libera ou bloqueia o tráfego de rede",
    "t11-defesa"
   ]
  ],
  "videos": [
   {
    "id": "u2LeXY07vrE",
    "titulo": "Equipamentos de rede",
    "canal": "Bóson Treinamentos",
    "tempo": "24 min",
    "ano": 2020,
    "topicos": [
     "t05-equip"
    ],
    "mostra": "Switch, roteador, repetidor e outros, com a função de cada um."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2018, Técnico de TI",
    "numero": 53,
    "resumo": "Hub, switch e domínio de colisão",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2018, Técnico de TI",
    "numero": 56,
    "resumo": "Como o roteador escolhe o caminho",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2020, Técnico de TI",
    "numero": 40,
    "resumo": "Equipamento e camada",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2020, Técnico de TI",
    "numero": 59,
    "resumo": "O que o hub não faz",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFGD 2025, Téc. TI Infraestrutura",
    "numero": 34,
    "resumo": "Liga vários sem inundar o meio",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Somar portas entre switches",
    "pergunta": "Um administrador quer usar quatro portas gigabit entre dois switches como se fossem um único enlace, com mais banda e redundância. O recurso é:",
    "opcoes": [
     "agregação de link (LACP)",
     "VLAN nativa",
     "cut-through",
     "port security",
     "espelhamento de porta"
    ],
    "resposta": 0,
    "porque": "O LACP agrupa as portas. O espelhamento copia o tráfego para análise.",
    "fonte": [
     "oficial",
     "Kernel Linux, agregação de links 802.3ad",
     "https://docs.kernel.org/networking/bonding.html"
    ]
   },
   {
    "resumo": "Métodos de encaminhamento do switch",
    "pergunta": "Um switch recebe o quadro inteiro, confere o CRC e só depois encaminha, descartando os quadros com erro. Esse método é o:",
    "opcoes": [
     "cut-through",
     "flooding",
     "store-and-forward",
     "fragmentação",
     "uplink"
    ],
    "resposta": 2,
    "porque": "O cut-through é mais rápido, porque envia assim que lê o destino, mas não confere erros.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, store-and-forward",
     "https://en.wikipedia.org/wiki/Store_and_forward"
    ]
   },
   {
    "resumo": "Domínios em um switch",
    "pergunta": "Um switch de 24 portas, sem VLANs configuradas, tem um computador em cada porta. O número de domínios de colisão e de broadcast é, respectivamente:",
    "opcoes": [
     "1 e 1",
     "1 e 24",
     "24 e 24",
     "12 e 2",
     "24 e 1"
    ],
    "resposta": 4,
    "porque": "Cada porta do switch é um domínio de colisão. O broadcast chega a todas as portas, então há um só domínio de broadcast.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, domínios de broadcast e de colisão",
     "https://en.wikipedia.org/wiki/Broadcast_domain"
    ]
   },
   {
    "resumo": "MAC desconhecido",
    "pergunta": "Um switch recebe um quadro cujo endereço MAC de destino ainda não está em sua tabela. Ele deve:",
    "opcoes": [
     "descartar o quadro e avisar a origem",
     "devolver o quadro pela porta de entrada",
     "enviar o quadro por todas as portas, menos a de entrada",
     "consultar o servidor DNS",
     "enviar o quadro só para o roteador"
    ],
    "resposta": 2,
    "porque": "Quando o destino responde, o switch aprende em que porta ele está e passa a enviar só por ela.",
    "fonte": [
     "oficial",
     "Cloudflare, switch de rede",
     "https://www.cloudflare.com/pt-br/learning/network-layer/what-is-a-network-switch/"
    ]
   },
   {
    "resumo": "Domínios em um roteador",
    "pergunta": "Um roteador tem 3 interfaces em uso, cada uma ligada a um switch diferente, sem VLANs. O número de domínios de broadcast é:",
    "opcoes": [
     "3",
     "1",
     "2",
     "4",
     "6"
    ],
    "resposta": 0,
    "porque": "O roteador não repassa broadcast, então cada interface separa um domínio.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, domínios de broadcast e de colisão",
     "https://en.wikipedia.org/wiki/Broadcast_domain"
    ]
   }
  ]
 },
 {
  "id": "t05-topologias",
  "nome": "Topologias de rede",
  "importancia": 8,
  "prioridade": "alta",
  "frase": "Topologia é o desenho de como os equipamentos se ligam, e cada desenho muda o custo, os saltos e o que acontece quando algo quebra.",
  "tabela": {
   "titulo": "Comparação das topologias",
   "colunas": [
    "Topologia",
    "Se um cabo rompe",
    "Custo de cabo",
    "Saltos no pior caso"
   ],
   "linhas": [
    [
     "Barramento",
     "A rede toda pode parar",
     "Baixo",
     "Meio compartilhado"
    ],
    [
     "Anel (duas direções)",
     "Passa a usar o outro lado",
     "Baixo",
     "n / 2"
    ],
    [
     "Estrela",
     "Só uma máquina cai",
     "Médio",
     "2"
    ],
    [
     "Malha completa",
     "Usa outro caminho",
     "Muito alto",
     "1"
    ],
    [
     "Árvore",
     "Cai aquele ramo",
     "Médio",
     "Sobe e desce os níveis"
    ]
   ]
  },
  "exemplo": "<p>Quantos cabos são precisos para ligar 6 filiais em <b>malha completa</b>? 6 × 5 / 2 = <b>15</b>. Em estrela, com um ponto central, seriam só <b>6</b>. Essa diferença explica por que a malha completa só aparece onde a rede não pode parar.</p>",
  "decorar": [
   "Malha completa: n × (n - 1) / 2 ligações.",
   "Estrela: falha de uma ponta não afeta o resto, falha do centro para tudo.",
   "Barramento: um cabo só, colisões e terminadores.",
   "Mesh é a palavra em inglês para malha.",
   "Topologia lógica do hub é barramento, mesmo com a física em estrela."
  ],
  "pegadinhas": [
   "Contar 1 salto na estrela. São 2, porque o switch fica no meio.",
   "Dar um limite fixo de máquinas para a estrela, como 12 ou 48. O limite é o número de portas.",
   "Dizer que hub ou switch é o centro do barramento. Centro com equipamento é estrela.",
   "Dizer que anel é hierárquico. Hierárquica é a árvore."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>As cinco topologias clássicas</figcaption><div class=\"cards\"><div class=\"cd \"><b>Barramento</b><svg viewBox=\"0 0 120 100\" role=\"img\" aria-label=\"Topologia em Barramento\" style=\"width:100%;max-width:170px;display:block;margin:6px auto 0\"><path d=\"M4 50L116 50\" stroke=\"#a99bd3\" stroke-width=\"2.5\"/><path d=\"M15 25L15 50\" stroke=\"#a99bd3\" stroke-width=\"2.5\"/><path d=\"M45 25L45 50\" stroke=\"#a99bd3\" stroke-width=\"2.5\"/><path d=\"M75 75L75 50\" stroke=\"#a99bd3\" stroke-width=\"2.5\"/><path d=\"M105 75L105 50\" stroke=\"#a99bd3\" stroke-width=\"2.5\"/><circle cx=\"15\" cy=\"25\" r=\"8\" fill=\"#e9e6f2\"/><circle cx=\"45\" cy=\"25\" r=\"8\" fill=\"#e9e6f2\"/><circle cx=\"75\" cy=\"75\" r=\"8\" fill=\"#e9e6f2\"/><circle cx=\"105\" cy=\"75\" r=\"8\" fill=\"#e9e6f2\"/></svg></div><div class=\"cd \"><b>Anel</b><svg viewBox=\"0 0 120 100\" role=\"img\" aria-label=\"Topologia em Anel\" style=\"width:100%;max-width:170px;display:block;margin:6px auto 0\"><path d=\"M60 12L104 43\" stroke=\"#a99bd3\" stroke-width=\"2.5\"/><path d=\"M104 43L87 90\" stroke=\"#a99bd3\" stroke-width=\"2.5\"/><path d=\"M87 90L33 90\" stroke=\"#a99bd3\" stroke-width=\"2.5\"/><path d=\"M33 90L16 43\" stroke=\"#a99bd3\" stroke-width=\"2.5\"/><path d=\"M16 43L60 12\" stroke=\"#a99bd3\" stroke-width=\"2.5\"/><circle cx=\"60\" cy=\"12\" r=\"8\" fill=\"#e9e6f2\"/><circle cx=\"104\" cy=\"43\" r=\"8\" fill=\"#e9e6f2\"/><circle cx=\"87\" cy=\"90\" r=\"8\" fill=\"#e9e6f2\"/><circle cx=\"33\" cy=\"90\" r=\"8\" fill=\"#e9e6f2\"/><circle cx=\"16\" cy=\"43\" r=\"8\" fill=\"#e9e6f2\"/></svg></div><div class=\"cd \"><b>Estrela</b><svg viewBox=\"0 0 120 100\" role=\"img\" aria-label=\"Topologia em Estrela\" style=\"width:100%;max-width:170px;display:block;margin:6px auto 0\"><path d=\"M60 12L60 54\" stroke=\"#a99bd3\" stroke-width=\"2.5\"/><path d=\"M104 43L60 54\" stroke=\"#a99bd3\" stroke-width=\"2.5\"/><path d=\"M87 90L60 54\" stroke=\"#a99bd3\" stroke-width=\"2.5\"/><path d=\"M33 90L60 54\" stroke=\"#a99bd3\" stroke-width=\"2.5\"/><path d=\"M16 43L60 54\" stroke=\"#a99bd3\" stroke-width=\"2.5\"/><circle cx=\"60\" cy=\"12\" r=\"8\" fill=\"#e9e6f2\"/><circle cx=\"104\" cy=\"43\" r=\"8\" fill=\"#e9e6f2\"/><circle cx=\"87\" cy=\"90\" r=\"8\" fill=\"#e9e6f2\"/><circle cx=\"33\" cy=\"90\" r=\"8\" fill=\"#e9e6f2\"/><circle cx=\"16\" cy=\"43\" r=\"8\" fill=\"#e9e6f2\"/><circle cx=\"60\" cy=\"54\" r=\"11\" fill=\"#5a4b85\"/></svg></div><div class=\"cd \"><b>Malha completa</b><svg viewBox=\"0 0 120 100\" role=\"img\" aria-label=\"Topologia em Malha completa\" style=\"width:100%;max-width:170px;display:block;margin:6px auto 0\"><path d=\"M60 12L104 43\" stroke=\"#a99bd3\" stroke-width=\"2.5\"/><path d=\"M60 12L87 90\" stroke=\"#a99bd3\" stroke-width=\"2.5\"/><path d=\"M60 12L33 90\" stroke=\"#a99bd3\" stroke-width=\"2.5\"/><path d=\"M60 12L16 43\" stroke=\"#a99bd3\" stroke-width=\"2.5\"/><path d=\"M104 43L87 90\" stroke=\"#a99bd3\" stroke-width=\"2.5\"/><path d=\"M104 43L33 90\" stroke=\"#a99bd3\" stroke-width=\"2.5\"/><path d=\"M104 43L16 43\" stroke=\"#a99bd3\" stroke-width=\"2.5\"/><path d=\"M87 90L33 90\" stroke=\"#a99bd3\" stroke-width=\"2.5\"/><path d=\"M87 90L16 43\" stroke=\"#a99bd3\" stroke-width=\"2.5\"/><path d=\"M33 90L16 43\" stroke=\"#a99bd3\" stroke-width=\"2.5\"/><circle cx=\"60\" cy=\"12\" r=\"8\" fill=\"#e9e6f2\"/><circle cx=\"104\" cy=\"43\" r=\"8\" fill=\"#e9e6f2\"/><circle cx=\"87\" cy=\"90\" r=\"8\" fill=\"#e9e6f2\"/><circle cx=\"33\" cy=\"90\" r=\"8\" fill=\"#e9e6f2\"/><circle cx=\"16\" cy=\"43\" r=\"8\" fill=\"#e9e6f2\"/></svg></div><div class=\"cd \"><b>Árvore</b><svg viewBox=\"0 0 120 100\" role=\"img\" aria-label=\"Topologia em Árvore\" style=\"width:100%;max-width:170px;display:block;margin:6px auto 0\"><path d=\"M60 14L32 50\" stroke=\"#a99bd3\" stroke-width=\"2.5\"/><path d=\"M60 14L88 50\" stroke=\"#a99bd3\" stroke-width=\"2.5\"/><path d=\"M32 50L14 88\" stroke=\"#a99bd3\" stroke-width=\"2.5\"/><path d=\"M32 50L48 88\" stroke=\"#a99bd3\" stroke-width=\"2.5\"/><path d=\"M88 50L72 88\" stroke=\"#a99bd3\" stroke-width=\"2.5\"/><path d=\"M88 50L106 88\" stroke=\"#a99bd3\" stroke-width=\"2.5\"/><circle cx=\"60\" cy=\"14\" r=\"11\" fill=\"#5a4b85\"/><circle cx=\"32\" cy=\"50\" r=\"11\" fill=\"#5a4b85\"/><circle cx=\"88\" cy=\"50\" r=\"11\" fill=\"#5a4b85\"/><circle cx=\"14\" cy=\"88\" r=\"8\" fill=\"#e9e6f2\"/><circle cx=\"48\" cy=\"88\" r=\"8\" fill=\"#e9e6f2\"/><circle cx=\"72\" cy=\"88\" r=\"8\" fill=\"#e9e6f2\"/><circle cx=\"106\" cy=\"88\" r=\"8\" fill=\"#e9e6f2\"/></svg></div></div><p class=\"leg\">O ponto roxo é um equipamento central, como um switch.</p></figure>"
   ],
   [
    7,
    "tab"
   ]
  ],
  "explicacao": "<p>A topologia <b>física</b> é por onde os cabos passam. A <b>lógica</b> é como os dados circulam. As duas podem ser diferentes: uma rede com hub é estrela física, porque todos os cabos vão ao centro, mas barramento lógico, porque o hub repete tudo para todos.</p>\n\n<p>No <b>barramento</b>, todos dividem um único cabo, com um terminador em cada ponta. É barato, mas dois transmitindo juntos causam <b>colisão</b>, e o cabo rompido derruba a rede. No <b>anel</b>, cada máquina fala com as vizinhas e o dado passa de uma em uma. No anel simples uma falha interrompe tudo, por isso existem anéis duplos.</p>\n<p><b>Token Ring</b>: no anel, uma ficha (token) circula e só transmite quem está com ela, então não há colisão.</p>\n\n<p>Na <b>estrela</b>, a mais usada hoje, cada máquina tem seu cabo até um ponto central. Se um cabo rompe, só aquela máquina cai. O ponto fraco é o centro: se o switch para, para tudo. Não existe um número fixo de máquinas, depende das portas do equipamento.</p>\n<p><b>Ponto a ponto</b> é a topologia mais simples: só dois equipamentos ligados.</p>\n\n<p>Na <b>malha</b> (mesh), as máquinas se ligam entre si por vários caminhos. É a mais tolerante a falhas e a mais cara. Na malha completa, em que todos se ligam a todos, o número de ligações é <b>n × (n - 1) / 2</b>. A <b>árvore</b>, ou hierárquica, é uma estrela de estrelas. A <b>híbrida</b> mistura tipos.</p>\n<p>Wi-Fi com ponto de acesso tem forma de estrela. Wi-Fi <b>mesh</b> usa vários pontos que conversam entre si. <b>Malha parcial</b>: só os pontos mais importantes têm ligações extras. É o comum em WAN.</p>\n\n<p>Um <b>salto</b> é passar por um enlace, ou seja, por um trecho de ligação. Em uma estrela, ir de uma máquina a outra custa 2 saltos: máquina ao switch e switch à máquina. Em um anel de duas direções com n máquinas, a mais distante está a <b>n / 2</b> saltos. Na malha completa é sempre 1.</p>\n<p>O protocolo <b>STP</b> evita que caminhos redundantes entre switches criem laços infinitos. Outra divisão: rede <b>plana</b> (todos no mesmo nível) ou <b>hierárquica</b> (camadas de <b>núcleo, distribuição e acesso</b>).</p>",
  "nomeCurto": "Topologias",
  "fontes": [
   [
    "oficial",
    "Kernel Linux, bridge e STP",
    "https://docs.kernel.org/networking/bridge.html"
   ],
   [
    "educação",
    "Wikipédia, Token Ring",
    "https://pt.wikipedia.org/wiki/Token_ring"
   ],
   [
    "concurso",
    "Estratégia Concursos, conceitos básicos de redes",
    "https://www.estrategiaconcursos.com.br/blog/conceitos-basicos-redes-cnu/"
   ],
   [
    "educação",
    "Wikipédia em inglês, topologia física e lógica",
    "https://en.wikipedia.org/wiki/Network_topology"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "1hJaTQIT2HQ",
    "titulo": "Topologias de rede",
    "canal": "Bóson Treinamentos",
    "tempo": "9 min",
    "ano": 2013,
    "topicos": [
     "t05-topologias"
    ],
    "mostra": "As formas de ligar os equipamentos."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2018, Técnico de TI",
    "numero": 42,
    "resumo": "Contar saltos em estrela, anel e malha",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2020, Técnico de TI",
    "numero": 39,
    "resumo": "O que não é topologia",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2020, Técnico de TI",
    "numero": 57,
    "resumo": "Falha na topologia estrela",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Laços entre switches",
    "pergunta": "Dois switches foram ligados por dois cabos, para ter redundância. O protocolo que evita que os quadros circulem sem parar nesse laço é o:",
    "opcoes": [
     "FTP",
     "RIP",
     "SNMP",
     "STP",
     "DHCP"
    ],
    "resposta": 3,
    "porque": "O STP bloqueia o caminho extra e o libera se o principal falhar.",
    "fonte": [
     "oficial",
     "Kernel Linux, bridge e STP",
     "https://docs.kernel.org/networking/bridge.html"
    ]
   },
   {
    "resumo": "Malha parcial, token e camadas",
    "pergunta": "Sobre topologias, analise as afirmativas:<br>I. Na malha parcial, todos os equipamentos têm ligação direta entre si.<br>II. No Token Ring, só transmite a estação que está com a ficha (token).<br>III. O projeto hierárquico separa a rede em núcleo, distribuição e acesso.<br>Está correto o que se afirma em:",
    "opcoes": [
     "I, apenas",
     "I e II, apenas",
     "I e III, apenas",
     "II e III, apenas",
     "I, II e III"
    ],
    "resposta": 3,
    "porque": "Ligação direta entre todos é malha completa. Na parcial, só alguns pontos têm ligações extras.",
    "fonte": [
     "educação",
     "Wikipédia, Token Ring",
     "https://pt.wikipedia.org/wiki/Token_ring"
    ]
   },
   {
    "resumo": "Hub: física e lógica",
    "pergunta": "Vários computadores estão ligados por cabos a um hub central. As topologias física e lógica dessa rede são, respectivamente:",
    "opcoes": [
     "barramento e estrela",
     "estrela e barramento",
     "anel e estrela",
     "estrela e malha",
     "malha e barramento"
    ],
    "resposta": 1,
    "porque": "Os cabos formam uma estrela. Como o hub repete tudo para todas as portas, o sinal se comporta como em um barramento.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, topologia física e lógica",
     "https://en.wikipedia.org/wiki/Network_topology"
    ]
   },
   {
    "resumo": "Rede em níveis",
    "pergunta": "Em um prédio, um switch principal se liga ao switch de cada andar, e cada um deles atende os computadores do seu andar. Essa topologia é chamada de:",
    "opcoes": [
     "anel",
     "barramento",
     "malha completa",
     "ponto a ponto",
     "árvore, ou hierárquica"
    ],
    "resposta": 4,
    "porque": "São estrelas ligadas em níveis. Se um switch de andar falha, só aquele ramo para.",
    "fonte": [
     "concurso",
     "Estratégia Concursos, conceitos básicos de redes",
     "https://www.estrategiaconcursos.com.br/blog/conceitos-basicos-redes-cnu/"
    ]
   },
   {
    "resumo": "Portas na malha completa",
    "pergunta": "Seis roteadores serão ligados em malha completa, com um cabo direto para cada par. Cada roteador precisará, para isso, de:",
    "opcoes": [
     "2 interfaces",
     "3 interfaces",
     "5 interfaces",
     "6 interfaces",
     "15 interfaces"
    ],
    "resposta": 2,
    "porque": "Cada um se liga aos outros 5. O 15 é o total de cabos da rede: 6 x 5 / 2.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   }
  ]
 },
 {
  "id": "t05-cobre",
  "nome": "Cabeamento metálico: par trançado e coaxial",
  "importancia": 6,
  "prioridade": "alta",
  "frase": "O par trançado é o cabo de rede comum, e a categoria dele define a velocidade que aguenta em até 100 metros.",
  "tabela": {
   "titulo": "Categorias do par trançado",
   "colunas": [
    "Categoria",
    "Frequência",
    "Velocidade típica"
   ],
   "linhas": [
    [
     "Cat 5",
     "100 MHz",
     "100 Mb/s"
    ],
    [
     "Cat 5e",
     "100 MHz",
     "1 Gb/s"
    ],
    [
     "Cat 6",
     "250 MHz",
     "1 Gb/s a 100 m, 10 Gb/s até cerca de 55 m"
    ],
    [
     "Cat 6A",
     "500 MHz",
     "10 Gb/s a 100 m"
    ],
    [
     "Cat 7",
     "600 MHz",
     "10 Gb/s, blindado"
    ],
    [
     "Cat 8",
     "2.000 MHz",
     "25 ou 40 Gb/s até 30 m"
    ]
   ]
  },
  "exemplo": "<p>Um computador fica a 140 metros do switch e a rede cai o tempo todo. O padrão permite <b>100 metros</b> no total: 90 de cabo fixo na parede e 10 somando os cabos soltos das pontas (patch cords). A saída é colocar um switch no caminho ou usar fibra.</p>",
  "decorar": [
   "Limite do par trançado em Ethernet: 100 metros.",
   "Cat 5e chega a 1 Gb/s e Cat 6A a 10 Gb/s em 100 metros.",
   "RJ-45 é rede, RJ-11 é telefone, BNC é coaxial.",
   "Mesmo padrão nas duas pontas é cabo direto, padrões diferentes é cruzado.",
   "UTP sem blindagem, STP e FTP com blindagem."
  ],
  "pegadinhas": [
   "Dizer que par trançado só leva sinal analógico. Leva analógico e digital.",
   "Classificar satélite como meio guiado. Ele usa o ar.",
   "Dizer que Cat 6 garante 10 Gb/s em 100 metros. Isso é a Cat 6A.",
   "Dizer que 100BASE-TX usa os 4 pares. Usa 2. O gigabit (1000BASE-T) usa os 4."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Por onde o sinal passa</figcaption><div class=\"cards\"><div class=\"cd vd\"><b>Guiados</b>par trançado<br>cabo coaxial<br>fibra óptica<br>rede elétrica (PLC)</div><div class=\"cd am\"><b>Não guiados</b>rádio (Wi-Fi, Bluetooth)<br>micro-ondas<br>infravermelho<br>satélite</div></div></figure>"
   ],
   [
    3,
    "tab"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>Ordem das cores</figcaption><table class=\"regra\"><tr><th>Pino</th><th>T568A</th><th>T568B</th></tr><tr><td>1</td><td class=\"x\">branco e verde</td><td class=\"x\">branco e laranja</td></tr><tr><td>2</td><td class=\"x\">verde</td><td class=\"x\">laranja</td></tr><tr><td>3</td><td class=\"x\">branco e laranja</td><td class=\"x\">branco e verde</td></tr><tr><td>4</td><td>azul</td><td>azul</td></tr><tr><td>5</td><td>branco e azul</td><td>branco e azul</td></tr><tr><td>6</td><td class=\"x\">laranja</td><td class=\"x\">verde</td></tr><tr><td>7</td><td>branco e marrom</td><td>branco e marrom</td></tr><tr><td>8</td><td>marrom</td><td>marrom</td></tr></table><p class=\"leg\">De um padrão para o outro só trocam o verde e o laranja, nos pinos 1, 2, 3 e 6.</p></figure>"
   ]
  ],
  "explicacao": "<p>Meios <b>guiados</b> levam o sinal por um caminho físico: par trançado, coaxial, fibra e até a rede elétrica. Meios <b>não guiados</b> usam o ar: rádio, micro-ondas, infravermelho e satélite.</p>\n\n<p>O <b>par trançado</b> tem 8 fios em 4 pares. Eles são torcidos de propósito: a torção faz a interferência de um par cancelar a do outro, efeito chamado de redução da <b>diafonia</b> (crosstalk). O conector é o <b>RJ-45</b> (nome técnico 8P8C). O <b>RJ-11</b> é o menor, do telefone.</p>\n<p>Leitura do nome <b>1000BASE-T</b>: 1000 Mb/s, banda base, T de par trançado. Em 1000BASE-SX e LX o final indica fibra.</p>\n\n<p>Quanto à blindagem, o <b>UTP</b> não tem proteção e é o mais comum. O <b>STP</b> e o <b>FTP</b> têm malha ou folha metálica contra interferência, úteis perto de motores e máquinas, mas exigem aterramento.</p>\n\n<p>Os fios seguem uma ordem de cores padronizada: <b>T568A</b> ou <b>T568B</b>. Se as duas pontas têm o mesmo padrão, o cabo é <b>direto</b>, usado entre equipamentos diferentes (computador e switch). Com um padrão em cada ponta, o cabo é <b>cruzado</b> (crossover), usado antigamente entre equipamentos iguais. Hoje o recurso <b>Auto-MDIX</b> se ajusta sozinho, então o direto serve para quase tudo.</p>\n\n<p>O <b>cabo coaxial</b> tem um condutor central, um isolante, uma malha e a capa. Foi usado nas primeiras redes em barramento, com conector <b>BNC</b>, e hoje aparece em TV a cabo e internet por cabo.</p>\n<p><b>PoE</b> (Power over Ethernet) leva energia pelo cabo de rede. Alimenta câmeras, telefones IP e pontos de acesso. <b>Cabeamento estruturado</b> segue normas (NBR 14565 e ANSI/TIA-568) e divide o prédio em cabeamento horizontal, vertical (backbone), sala de telecomunicações e área de trabalho.</p>\n<p><b>Patch panel</b> é o painel onde chegam os cabos da parede. <b>Patch cord</b> é o cabo curto que liga o painel ao switch. <b>Atenuação</b> é a perda de força do sinal com a distância. Ferramentas do técnico: alicate de crimpar, testador de cabo e certificador.</p>",
  "nomeCurto": "Cabo metálico",
  "fontes": [
   [
    "educação",
    "Wikipédia em inglês, PoE",
    "https://en.wikipedia.org/wiki/Power_over_Ethernet"
   ],
   [
    "educação",
    "Wikipédia em inglês, patch panel",
    "https://en.wikipedia.org/wiki/Patch_panel"
   ],
   [
    "educação",
    "Wikipédia em inglês, norma TIA-568, T568A e T568B",
    "https://en.wikipedia.org/wiki/ANSI/TIA-568"
   ],
   [
    "educação",
    "Wikipédia em inglês, Cat 6 e Cat 6A",
    "https://en.wikipedia.org/wiki/Category_6_cable"
   ],
   [
    "educação",
    "Wikipédia em inglês, classes e frequências",
    "https://en.wikipedia.org/wiki/ISO/IEC_11801"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "XWahAwXeBic",
    "titulo": "Cabo par trançado, parte 1",
    "canal": "Bóson Treinamentos",
    "tempo": "15 min",
    "ano": 2013,
    "topicos": [
     "t05-cobre"
    ],
    "mostra": "Como o cabo é feito e por que os fios são trançados."
   },
   {
    "id": "LS6khIsIPbM",
    "titulo": "Cabo par trançado, parte 2: categorias",
    "canal": "Bóson Treinamentos",
    "tempo": "8 min",
    "ano": 2013,
    "topicos": [
     "t05-cobre"
    ],
    "mostra": "As categorias do cabo. Vídeo de 2013, confira as mais novas na explicação."
   },
   {
    "id": "ZxextAnZ6mg",
    "titulo": "Cabo par trançado, parte 3: conectores",
    "canal": "Bóson Treinamentos",
    "tempo": "9 min",
    "ano": 2013,
    "topicos": [
     "t05-cobre"
    ],
    "mostra": "A ordem dos fios no conector."
   },
   {
    "id": "eIpJc2qEdH8",
    "titulo": "Cabo coaxial",
    "canal": "Bóson Treinamentos",
    "tempo": "12 min",
    "ano": 2014,
    "topicos": [
     "t05-cobre"
    ],
    "mostra": "As partes e os usos do cabo coaxial."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2018, Técnico de TI",
    "numero": 55,
    "resumo": "Meios guiados e ondas de rádio",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2022, Técnico de TI",
    "numero": 54,
    "resumo": "Meio que não é guiado",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Energia pelo cabo de rede",
    "pergunta": "Uma câmera IP será instalada em um poste sem tomada, a 40 metros do switch. A tecnologia que permite alimentar a câmera pelo próprio cabo de rede é a:",
    "opcoes": [
     "GPON",
     "WDM",
     "QoS",
     "LACP",
     "PoE"
    ],
    "resposta": 4,
    "porque": "Power over Ethernet leva dados e energia pelo par trançado, até 100 metros.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, PoE",
     "https://en.wikipedia.org/wiki/Power_over_Ethernet"
    ]
   },
   {
    "resumo": "Elementos do cabeamento estruturado",
    "pergunta": "No cabeamento estruturado, os cabos que vêm das tomadas das salas terminam em um painel no rack. Dele saem cabos curtos até o switch. O painel e o cabo curto são, respectivamente:",
    "opcoes": [
     "patch panel e patch cord",
     "patch cord e patch panel",
     "keystone e backbone",
     "splitter e cordão óptico",
     "backbone e patch panel"
    ],
    "resposta": 0,
    "porque": "Panel é painel, cord é cordão. Backbone é o cabeamento vertical, entre andares.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, patch panel",
     "https://en.wikipedia.org/wiki/Patch_panel"
    ]
   },
   {
    "resumo": "10 Gb/s em 100 metros",
    "pergunta": "Um prédio precisa de 10 Gb/s em cabos de par trançado de até 100 metros. A MENOR categoria que garante isso é a:",
    "opcoes": [
     "Cat 5e",
     "Cat 6A",
     "Cat 6",
     "Cat 5",
     "Cat 3"
    ],
    "resposta": 1,
    "porque": "A Cat 6 chega a 10 Gb/s só até cerca de 55 metros. A Cat 6A foi feita para 500 MHz e cobre os 100 metros.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, Cat 6 e Cat 6A",
     "https://en.wikipedia.org/wiki/Category_6_cable"
    ]
   },
   {
    "resumo": "Sala distante",
    "pergunta": "Uma sala fica a 130 metros do switch, e o cabo previsto é par trançado Cat 6. A solução adequada é:",
    "opcoes": [
     "instalar um switch no meio do caminho ou usar fibra",
     "usar o mesmo cabo, só com conectores RJ-11",
     "trocar o cabo por Cat 5e, que vai mais longe",
     "fazer um cabo cruzado",
     "reduzir a quantidade de computadores da sala"
    ],
    "resposta": 0,
    "porque": "O limite do par trançado em Ethernet é de 100 metros. Um equipamento ativo no caminho recomeça a contagem.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, norma TIA-568, T568A e T568B",
     "https://en.wikipedia.org/wiki/ANSI/TIA-568"
    ]
   },
   {
    "resumo": "Pontas diferentes",
    "pergunta": "Um cabo de par trançado foi montado com o padrão T568A em uma ponta e o T568B na outra. Ele é um cabo:",
    "opcoes": [
     "direto",
     "coaxial",
     "blindado",
     "cruzado (crossover)",
     "óptico"
    ],
    "resposta": 3,
    "porque": "Padrões diferentes nas pontas trocam os pares de transmissão e recepção. Com o mesmo padrão nas duas, o cabo é direto.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, norma TIA-568, T568A e T568B",
     "https://en.wikipedia.org/wiki/ANSI/TIA-568"
    ]
   }
  ]
 },
 {
  "id": "t05-fibra",
  "nome": "Cabeamento óptico",
  "importancia": 5,
  "prioridade": "média",
  "frase": "A fibra leva dados como luz, vai muito mais longe que o cobre e não sofre interferência elétrica.",
  "exemplo": "<p>Dois blocos do campus ficam a 800 metros um do outro. Par trançado não serve, porque o limite é 100 metros. A fibra <b>monomodo</b> resolve com folga e ainda evita que um raio em um prédio queime o equipamento do outro, já que vidro não conduz eletricidade.</p>",
  "decorar": [
   "Monomodo: núcleo fino, laser, longe.",
   "Multimodo: núcleo grosso, LED ou VCSEL, perto.",
   "Princípio: reflexão interna total.",
   "Conectores: LC, SC, ST e FC.",
   "Fibra é imune a interferência eletromagnética."
  ],
  "pegadinhas": [
   "Achar que multimodo é melhor por ter núcleo maior. Quem vai mais longe é a monomodo.",
   "Dizer que fibra só serve para longa distância. Ela também é usada dentro de LANs.",
   "Confundir o tipo com o conector: LC e SC são conectores, não tipos de fibra."
  ],
  "figuras": [
   [
    1,
    "<figure class=\"fig\"><figcaption>Monomodo e multimodo</figcaption><div class=\"cards\"><div class=\"cd am\"><b>Monomodo (SMF)</b>núcleo de 9 µm<br>laser<br>dezenas de km<br>capa amarela</div><div class=\"cd vd\"><b>Multimodo (MMF)</b>núcleo de 50 ou 62,5 µm<br>LED ou VCSEL<br>até cerca de 550 m a 1 Gb/s<br>capa laranja ou aqua</div></div><p class=\"leg\">Mono é um caminho e vai longe. Multi são muitos caminhos e fica perto.</p></figure>"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>Cobre e fibra</figcaption><table class=\"regra\"><tr><th></th><th>Par trançado</th><th>Fibra</th></tr><tr><td>Sinal</td><td>elétrico</td><td class=\"x\">luz</td></tr><tr><td>Distância</td><td>100 m</td><td class=\"x\">centenas de metros a dezenas de km</td></tr><tr><td>Interferência</td><td>sofre</td><td class=\"x\">não sofre</td></tr><tr><td>Instalação</td><td class=\"x\">simples</td><td>exige fusão ou conectorização</td></tr><tr><td>Uso comum</td><td>até a mesa</td><td>entre prédios e backbone</td></tr></table></figure>"
   ]
  ],
  "explicacao": "<p>A fibra é um fio de vidro (ou plástico) com um <b>núcleo</b>, por onde a luz anda, cercado pela <b>casca</b>. Os dois têm índices de refração diferentes, então a luz bate na borda e volta para dentro. É a <b>reflexão interna total</b>, como em um corredor de espelhos. Por fora há um revestimento de proteção.</p>\n\n<p>Existem dois tipos. A <b>monomodo</b> tem núcleo finíssimo (cerca de 9 micrômetros), usa laser e a luz segue praticamente um único caminho. Por isso alcança dezenas de quilômetros. A <b>multimodo</b> tem núcleo maior (50 ou 62,5 micrômetros), usa LED ou laser de baixo custo (VCSEL) e a luz faz vários caminhos. Eles chegam em tempos um pouco diferentes, efeito chamado <b>dispersão modal</b>, que limita a distância a centenas de metros.</p>\n<p>Multimodo tem classes <b>OM1 a OM5</b> e monomodo <b>OS1 e OS2</b>. Gigabit: <b>1000BASE-SX</b> é curta distância, em multimodo (até uns 550 m). <b>1000BASE-LX</b> é longa, em monomodo (até 5 km). <b>1000BASE-CX</b> é cobre curto (25 m) e <b>1000BASE-T</b> é par trançado (100 m). Truque: S de short, L de long.</p>\n\n<p>As vantagens sobre o cobre: maior distância, mais banda, <b>imunidade a interferência eletromagnética</b>, não conduz raio nem choque e é difícil de grampear. As desvantagens: emendas e equipamentos mais caros, e o cabo não aceita curva fechada.</p>\n\n<p>Os conectores mais citados são <b>LC</b> (pequeno, comum em switches), <b>SC</b> (quadrado, de encaixe), <b>ST</b> (redondo, de baioneta) e <b>FC</b> (de rosca). No switch, a fibra entra em um módulo trocável chamado <b>SFP</b> (1 Gb/s) ou SFP+ (10 Gb/s). Para ligar fibra a uma porta de cobre usa-se um <b>conversor de mídia</b>.</p>\n<p><b>GPON</b>: a internet por fibra até a casa (FTTH). A operadora tem a <b>OLT</b>, o sinal é dividido por <b>splitters</b> passivos e chega à <b>ONU</b> (ou ONT) do cliente. <b>Emenda por fusão</b> derrete e une as pontas, com perda mínima. A mecânica só alinha as pontas.</p>\n<p>Ferramentas: máquina de fusão, clivador, medidor de potência óptica e <b>OTDR</b>, que mostra a que distância está o rompimento. <b>WDM</b> passa vários comprimentos de onda (cores) na mesma fibra, multiplicando a capacidade.</p>",
  "nomeCurto": "Fibra óptica",
  "fontes": [
   [
    "educação",
    "Fiber Optic Association, OTDR",
    "https://www.thefoa.org/tech/ref/testing/OTDR/OTDR.html"
   ],
   [
    "educação",
    "Fiber Optic Association, redes PON",
    "https://www.thefoa.org/tech/ref/appln/FTTH-PON.html"
   ],
   [
    "educação",
    "Fiber Optic Association, monomodo e multimodo",
    "https://www.thefoa.org/tech/ref/basic/fiber.html"
   ],
   [
    "educação",
    "Fiber Optic Association, conectores",
    "https://www.thefoa.org/tech/connID.htm"
   ],
   [
    "educação",
    "Wikipédia em inglês, SFP e SFP+",
    "https://en.wikipedia.org/wiki/Small_Form-factor_Pluggable"
   ],
   [
    "educação",
    "Wikipédia em inglês, fibra óptica",
    "https://en.wikipedia.org/wiki/Optical_fiber"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "7OG0Ek7euNY",
    "titulo": "Fibra óptica",
    "canal": "Bóson Treinamentos",
    "tempo": "6 min",
    "ano": 2013,
    "topicos": [
     "t05-fibra"
    ],
    "mostra": "O núcleo, a luz e a diferença entre monomodo e multimodo."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FUNDEP, UFOP 2024, Técnico de TI",
    "numero": 27,
    "resumo": "Ethernet de giga até 5000 m",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Localizar rompimento",
    "pergunta": "Uma fibra de 8 km entre dois prédios foi rompida. O equipamento que indica a que distância está o rompimento é o:",
    "opcoes": [
     "splitter",
     "OTDR",
     "testador de cabo RJ-45",
     "clivador",
     "alicate de crimpar"
    ],
    "resposta": 1,
    "porque": "O OTDR envia pulsos de luz e mede o retorno. O clivador só corta a fibra com precisão.",
    "fonte": [
     "educação",
     "Fiber Optic Association, OTDR",
     "https://www.thefoa.org/tech/ref/testing/OTDR/OTDR.html"
    ]
   },
   {
    "resumo": "Internet por fibra na casa",
    "pergunta": "Em uma rede GPON, os equipamentos que ficam, respectivamente, na operadora e na casa do cliente são:",
    "opcoes": [
     "ONU e OLT",
     "splitter e OTDR",
     "ONT e splitter",
     "DSLAM e OLT",
     "OLT e ONU"
    ],
    "resposta": 4,
    "porque": "OLT fica na operadora. ONU (ou ONT) fica no cliente. O splitter, no caminho, divide o sinal sem energia.",
    "fonte": [
     "educação",
     "Fiber Optic Association, redes PON",
     "https://www.thefoa.org/tech/ref/appln/FTTH-PON.html"
    ]
   },
   {
    "resumo": "Fibra para longa distância",
    "pergunta": "Para ligar dois campi separados por 20 km de fibra, sem repetidores no caminho, a escolha adequada é a fibra:",
    "opcoes": [
     "multimodo OM1",
     "multimodo com LED",
     "plástica de núcleo grosso",
     "monomodo",
     "coaxial"
    ],
    "resposta": 3,
    "porque": "A monomodo tem núcleo de 8 a 10 micrômetros e a luz segue um só caminho, sem dispersão modal. A multimodo fica nas centenas de metros.",
    "fonte": [
     "educação",
     "Fiber Optic Association, monomodo e multimodo",
     "https://www.thefoa.org/tech/ref/basic/fiber.html"
    ]
   },
   {
    "resumo": "Módulo de 10 Gb/s",
    "pergunta": "Um switch tem portas para módulos trocáveis de fibra, e o enlace será de 10 Gb/s. O módulo adequado é o:",
    "opcoes": [
     "SFP+",
     "RJ-45",
     "BNC",
     "RJ-11",
     "SATA"
    ],
    "resposta": 0,
    "porque": "O SFP comum atende 1 Gb/s e o SFP+ atende 10 Gb/s. RJ-45, BNC e RJ-11 são conectores de cabos metálicos.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, SFP e SFP+",
     "https://en.wikipedia.org/wiki/Small_Form-factor_Pluggable"
    ]
   },
   {
    "resumo": "Perto de motores",
    "pergunta": "Um cabo de rede passará ao lado de motores elétricos potentes, em uma fábrica. A fibra óptica é indicada porque:",
    "opcoes": [
     "conduz melhor a energia dos motores",
     "transmite luz, que não sofre interferência eletromagnética",
     "tem malha de cobre como blindagem",
     "dispensa conectores nas pontas",
     "leva sinal de rádio"
    ],
    "resposta": 1,
    "porque": "Motores geram campo eletromagnético, que atrapalha sinais elétricos em cabos de cobre, mas não a luz da fibra.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, fibra óptica",
     "https://en.wikipedia.org/wiki/Optical_fiber"
    ]
   }
  ]
 }
];
