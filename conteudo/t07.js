// 07. Serviços de Rede
window.TOPICOS.t07 = [
 {
  "id": "t07-portas",
  "nome": "Portas, camadas e modelo cliente-servidor",
  "nomeCurto": "Portas e camadas",
  "importancia": 5,
  "prioridade": "alta",
  "frase": "Todo serviço de rede é um programa que fica esperando pedidos em uma porta, e a banca adora perguntar qual porta e qual camada.",
  "explicacao": "\n<p>Imagine um prédio comercial. O <b>endereço IP</b> é o endereço do prédio, ou seja, identifica o computador. A <b>porta</b> é o número da sala, ou seja, identifica qual programa dentro daquele computador vai atender. Por isso um único servidor pode hospedar site, e-mail e DNS ao mesmo tempo: cada serviço atende em uma sala diferente.</p>\n\n<p>Esse arranjo se chama <b>cliente-servidor</b>. O servidor fica ligado, \"escutando\" em uma porta conhecida. O cliente (seu navegador, por exemplo) inicia a conversa e usa uma porta temporária qualquer. As portas de 0 a 1023 são as <b>portas conhecidas</b>, reservadas para serviços famosos.</p>\n<p>Faixas: <b>0 a 1023</b> conhecidas, <b>1024 a 49151</b> registradas, <b>49152 a 65535</b> dinâmicas. <b>P2P</b> dispensa servidor central: cada um é cliente e servidor. Exemplo: BitTorrent.</p>\n\n<p>Para levar os dados há dois \"transportadores\", que ficam na <b>camada de transporte</b>. O <b>TCP</b> é a entrega com aviso de recebimento: abre conexão, confirma, reenvia o que se perdeu e mantém a ordem. O <b>UDP</b> é o panfleto na caixa de correio: joga e segue em frente, sem confirmação, mas muito rápido. Serviços que não podem perder nada (site, e-mail, arquivo, SSH) usam TCP. Consultas curtas (DNS, DHCP, SNMP) usam UDP.</p>\n\n<p>DNS, HTTP, SMTP, POP3, IMAP, FTP, SSH, Telnet, DHCP, SNMP e SIP são todos da <b>camada de aplicação</b>. Já o <b>ICMP</b>, usado pelo ping, fica na camada de rede (também chamada de internet ou inter-redes), junto com o IP. É a pegadinha preferida nesse assunto.</p>\n<p><b>Socket</b> é IP + porta, como 10.0.0.5:443. Outras portas: MySQL 3306, PostgreSQL 5432, SQL Server 1433, NTP 123/UDP, Syslog 514/UDP, NetBIOS 137 a 139, HTTP alternativo 8080. O proxy Squid usa a 3128 por costume.</p>\n<p><b>Proxy</b> fala em nome do cliente. <b>Proxy reverso</b> fica na frente dos servidores, divide a carga e cuida do TLS.</p>",
  "tabela": {
   "titulo": "Portas para decorar",
   "colunas": [
    "Serviço",
    "Porta",
    "Transporte"
   ],
   "linhas": [
    [
     "FTP dados / controle",
     "20 / 21",
     "TCP"
    ],
    [
     "SSH e SFTP",
     "22",
     "TCP"
    ],
    [
     "Telnet",
     "23",
     "TCP"
    ],
    [
     "SMTP",
     "25",
     "TCP"
    ],
    [
     "DNS",
     "53",
     "UDP e TCP"
    ],
    [
     "DHCP servidor / cliente",
     "67 / 68",
     "UDP"
    ],
    [
     "TFTP",
     "69",
     "UDP"
    ],
    [
     "HTTP",
     "80",
     "TCP"
    ],
    [
     "POP3",
     "110",
     "TCP"
    ],
    [
     "IMAP",
     "143",
     "TCP"
    ],
    [
     "SNMP / traps",
     "161 / 162",
     "UDP"
    ],
    [
     "LDAP",
     "389",
     "TCP"
    ],
    [
     "HTTPS",
     "443",
     "TCP (HTTP/3 usa UDP)"
    ],
    [
     "SMB",
     "445",
     "TCP"
    ],
    [
     "SMTP envio autenticado",
     "587",
     "TCP"
    ],
    [
     "IMAPS / POP3S",
     "993 / 995",
     "TCP"
    ],
    [
     "RDP",
     "3389",
     "TCP"
    ]
   ]
  },
  "exemplo": "<p>Você digita <code>https://ufms.br</code>. O computador primeiro pergunta o IP ao servidor DNS na porta <b>53/UDP</b>. Com o IP em mãos, abre uma conexão <b>TCP na porta 443</b> do servidor web. Seu lado usou uma porta temporária, como 51.324. Foram dois serviços, duas portas e dois transportes para abrir uma página.</p>",
  "decorar": [
   "Sequência 20 a 25: FTP dados, FTP controle, SSH, Telnet, (24 pula), SMTP.",
   "E-mail sem criptografia: 25, 110, 143. Com criptografia direta: 465, 995, 993.",
   "UDP: DNS (consulta comum), DHCP, TFTP, SNMP.",
   "ICMP não usa porta nenhuma, porque não é da camada de transporte nem da de aplicação."
  ],
  "pegadinhas": [
   "ICMP listado no meio de protocolos de aplicação. Ele é da camada de rede.",
   "\"DNS é da camada de transporte porque usa UDP\". Errado: usar o UDP não muda a camada, ele é de aplicação.",
   "O modelo TCP/IP tem 4 camadas; o OSI tem 7. Dizer \"camada 7 do TCP/IP\" costuma ser erro."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Um servidor, várias portas</figcaption><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><b>Clientes</b><span>cada um pede um serviço</span></div><div class=\"setas\"><div class=\"lin d \"><span>quero o site, <b>443</b></span></div><div class=\"lin d am\"><span>traduza um nome, <b>53</b></span></div><div class=\"lin d vd\"><span>abrir terminal, <b>22</b></span></div><div class=\"lin x vm\"><span>porta <b>23</b> fechada</span></div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><b>Servidor</b><span>IP 10.0.0.5</span></div></div><p class=\"leg\">O IP leva até a máquina. A porta escolhe o programa. Porta sem programa escutando não atende.</p></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>TCP confirma, UDP só envia</figcaption><div class=\"cards\"><div class=\"cd \"><b>TCP, com conexão</b><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><b>Cliente</b></div><div class=\"setas\"><div class=\"lin d \"><span>SYN</span></div><div class=\"lin e \"><span>SYN-ACK</span></div><div class=\"lin d \"><span>ACK</span></div><div class=\"lin d vd\"><span>dados</span></div><div class=\"lin e vd\"><span>recebi</span></div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><b>Servidor</b></div></div></div><div class=\"cd \"><b>UDP, sem conexão</b><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><b>Cliente</b></div><div class=\"setas\"><div class=\"lin d am\"><span>dados</span></div><div class=\"lin d am\"><span>dados</span></div><div class=\"lin x vm\"><span>perdeu, ninguém avisa</span></div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><b>Servidor</b></div></div></div></div><p class=\"leg\">Os 3 primeiros passos do TCP (SYN, SYN-ACK, ACK) são o aperto de mão em três vias.</p></figure>"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>Onde mora cada protocolo no TCP/IP</figcaption><div class=\"pilha\"><div class=\"\"><b>Aplicação</b><span><em>DNS</em><em>HTTP</em><em>SMTP</em><em>POP3</em><em>IMAP</em><em>FTP</em><em>SSH</em><em>Telnet</em><em>DHCP</em><em>SNMP</em><em>SIP</em></span></div><div class=\"am\"><b>Transporte</b><span><em>TCP</em><em>UDP</em></span></div><div class=\"vd\"><b>Internet (rede)</b><span><em>IP</em><em class=\"alerta\">ICMP</em></span></div><div class=\"rx\"><b>Acesso à rede</b><span><em>Ethernet</em><em>Wi-Fi</em></span></div></div><p class=\"leg\">O ICMP em destaque é o intruso preferido da banca: parece de aplicação por causa do ping, mas é de rede.</p></figure>"
   ]
  ],
  "fontes": [
   [
    "oficial",
    "IANA, registro de portas e serviços",
    "https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml"
   ],
   [
    "oficial",
    "RFC 6335, faixas de portas",
    "https://www.rfc-editor.org/rfc/rfc6335"
   ],
   [
    "educação",
    "UFPE, aula de camada de aplicação (livro Kurose e Ross)",
    "https://www.cin.ufpe.br/~kld/slides/cap2-br.pdf"
   ],
   [
    "oficial",
    "RFC 9110, HTTP, com proxy e gateway",
    "https://www.rfc-editor.org/rfc/rfc9110"
   ],
   [
    "concurso",
    "Estratégia Concursos, modelo TCP/IP",
    "https://concursos.estrategia.com/portal/modelo-tcp-ip-pf/"
   ],
   [
    "concurso",
    "Gran Concursos, protocolos de rede",
    "https://blog.grancursosonline.com.br/protocolo-de-rede-conceito-funcao-e-exemplos/"
   ]
  ],
  "conferido": "26/12/2026",
  "termos": [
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
    "SMTP",
    "protocolo que envia e-mail",
    "t07-email"
   ],
   [
    "SSH",
    "acesso protegido ao terminal de outro computador",
    "t07-ssh"
   ],
   [
    "FTP",
    "protocolo de transferência de arquivos",
    "t07-ftp"
   ],
   [
    "SMB",
    "protocolo de compartilhamento de arquivos do Windows",
    "t07-compart"
   ],
   [
    "SNMP",
    "protocolo que coleta dados dos equipamentos de rede",
    "t07-monitor"
   ]
  ],
  "videos": [
   {
    "id": "SMU92puJxdU",
    "titulo": "O que são portas TCP e UDP",
    "canal": "Simplificando TI",
    "tempo": "12 min",
    "ano": 2018,
    "topicos": [
     "t07-portas"
    ],
    "mostra": "Como a porta leva o pacote ao programa certo."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2020, Técnico de TI",
    "numero": 36,
    "resumo": "Qual protocolo não é da camada de aplicação",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2022, Técnico de TI",
    "numero": 57,
    "resumo": "Associar camada e protocolo",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Portas de banco de dados",
    "pergunta": "Um firewall deve liberar o acesso da aplicação aos servidores MySQL e PostgreSQL, nas portas padrão. As portas são, respectivamente:",
    "opcoes": [
     "5432 e 3306",
     "1433 e 3306",
     "3389 e 5432",
     "3306 e 5432",
     "3306 e 1521"
    ],
    "resposta": 3,
    "porque": "1433 é SQL Server, 1521 é Oracle e 3389 é Área de Trabalho Remota.",
    "fonte": [
     "oficial",
     "IANA, registro de portas e serviços",
     "https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml"
    ]
   },
   {
    "resumo": "Proxy reverso",
    "pergunta": "Um servidor fica na frente de três servidores web, recebe os pedidos da internet, distribui a carga e cuida do certificado TLS. Ele atua como:",
    "opcoes": [
     "cliente P2P",
     "proxy reverso",
     "servidor DHCP",
     "servidor de nomes",
     "proxy de navegação dos usuários"
    ],
    "resposta": 1,
    "porque": "O proxy comum fala em nome dos clientes. O reverso fala em nome dos servidores.",
    "fonte": [
     "oficial",
     "RFC 9110, HTTP, com proxy e gateway",
     "https://www.rfc-editor.org/rfc/rfc9110"
    ]
   },
   {
    "resumo": "Porta de origem do cliente",
    "pergunta": "Ao abrir um site, o computador usou a porta de origem 51514 para falar com a porta 443 do servidor. Pela divisão da IANA, a porta 51514 pertence à faixa das portas:",
    "opcoes": [
     "dinâmicas ou privadas",
     "bem conhecidas",
     "registradas",
     "reservadas ao HTTPS",
     "inválidas, porque passam de 49151"
    ],
    "resposta": 0,
    "porque": "Bem conhecidas: 0 a 1023. Registradas: 1024 a 49151. Dinâmicas: 49152 a 65535.",
    "fonte": [
     "oficial",
     "RFC 6335, faixas de portas",
     "https://www.rfc-editor.org/rfc/rfc6335"
    ]
   },
   {
    "resumo": "Área de trabalho remota",
    "pergunta": "Para permitir o acesso por Área de Trabalho Remota (RDP), na porta padrão, o firewall deve liberar a porta:",
    "opcoes": [
     "22",
     "3389",
     "443",
     "1433",
     "5432"
    ],
    "resposta": 1,
    "porque": "3389 é do RDP. 22 é do SSH, 443 do HTTPS, 1433 do SQL Server e 5432 do PostgreSQL.",
    "fonte": [
     "oficial",
     "IANA, registro de portas e serviços",
     "https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml"
    ]
   },
   {
    "resumo": "Três portas",
    "pergunta": "As portas padrão 22, 53 e 443 correspondem, respectivamente, aos serviços:",
    "opcoes": [
     "FTP, DHCP e HTTP",
     "SSH, HTTP e HTTPS",
     "Telnet, DNS e HTTPS",
     "SMTP, DNS e HTTP",
     "SSH, DNS e HTTPS"
    ],
    "resposta": 4,
    "porque": "FTP usa 21, Telnet 23, SMTP 25, DHCP 67 e 68, e HTTP 80.",
    "fonte": [
     "oficial",
     "IANA, registro de portas e serviços",
     "https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml"
    ]
   }
  ]
 },
 {
  "id": "t07-dns",
  "nome": "DNS, o sistema de nomes de domínio",
  "nomeCurto": "DNS",
  "importancia": 9,
  "prioridade": "alta",
  "frase": "O DNS traduz nomes fáceis de lembrar, como ufms.br, para o endereço IP que as máquinas usam.",
  "explicacao": "\n<p>O DNS (Domain Name System) é a agenda de contatos da internet. Você procura pelo nome, ele devolve o número. Sem DNS a rede continua funcionando, mas você teria que digitar o IP de cada site. Por isso o sintoma clássico de DNS com defeito é: <b>acessa pelo IP, mas não acessa pelo nome</b>.</p>\n\n<p>Nenhum servidor guarda a agenda inteira. O DNS é um <b>banco de dados distribuído e hierárquico</b>, em forma de árvore: no topo os servidores <b>raiz</b>, abaixo os <b>TLD</b> (domínios de topo, como .br e .com), e embaixo os servidores <b>autoritativos</b>, que têm a resposta oficial de cada domínio.</p>\n\n<p>Quem faz o trabalho de pesquisa é o <b>servidor recursivo</b>, normalmente o do provedor ou da instituição. Seu computador faz um único pedido a ele (consulta <b>recursiva</b>: \"me traga a resposta pronta\"). O recursivo sai perguntando de servidor em servidor (consultas <b>iterativas</b>: cada um responde \"não sei, mas pergunte para aquele ali\"). No fim ele guarda a resposta em <b>cache</b> pelo tempo definido no <b>TTL</b>, para a próxima consulta ser imediata.</p>\n<p>O arquivo <b>hosts</b> normalmente é consultado antes do DNS: /etc/hosts e C:\\Windows\\System32\\drivers\\etc\\hosts.</p>\n\n<p>Cada informação do domínio é um <b>registro</b>. O tipo A aponta para IPv4, o AAAA para IPv6, o MX diz qual servidor recebe os e-mails, e assim por diante. O DNS usa a porta <b>53</b>, em UDP nas consultas comuns e em TCP nas transferências de zona (cópia dos registros entre servidores) e respostas grandes.</p>\n<p>Servidor <b>primário</b> tem a zona original. O <b>secundário</b> recebe cópia: AXFR (toda) ou IXFR (só o que mudou). No <b>BIND</b>, servidor DNS do Linux, o arquivo principal é o <b>named.conf</b>. A zona do tipo <b>hint</b> aponta os servidores raiz, <b>master</b> é a primária e <b>slave</b> a secundária. O resolv.conf é do cliente.</p>\n\n<p>No Linux, o servidor DNS mais cobrado é o <b>BIND9</b>. Suas opções gerais ficam em <code>named.conf.options</code>, inclusive os <b>forwarders</b>, que são os servidores para quem ele repassa o que não sabe responder, como o 8.8.8.8 do Google.</p>\n<p><b>FQDN</b> é o nome completo, com o ponto da raiz no fim: www.ufms.br. São <b>13 identidades</b> de servidores raiz, de A a M, espalhadas em muitas cópias pelo mundo.</p>\n<p>No Brasil, quem registra .br é o <b>Registro.br</b>. No mundo, a coordenação é da <b>ICANN</b>. <b>DNSSEC</b> assina as respostas: garante origem e integridade, mas não esconde. <b>DoH</b> e <b>DoT</b> criptografam a consulta.</p>\n<p><b>Envenenamento de cache</b> põe resposta falsa no servidor e leva a vítima ao site errado.</p>",
  "sequencia": {
   "titulo": "Como o nome vira IP",
   "atores": [
    "Seu PC",
    "Recursivo",
    "Raiz, TLD e autoritativo"
   ],
   "msgs": [
    [
     0,
     1,
     "Qual o IP de ufms.br?"
    ],
    [
     1,
     2,
     "Raiz: quem cuida de .br?"
    ],
    [
     1,
     2,
     "TLD: quem cuida de ufms.br?"
    ],
    [
     1,
     2,
     "Autoritativo: qual o IP?"
    ],
    [
     2,
     1,
     "O IP é este (registro A)"
    ],
    [
     1,
     0,
     "Pronto, e guardei em cache"
    ]
   ]
  },
  "tabela": {
   "titulo": "Tipos de registro",
   "colunas": [
    "Registro",
    "Para que serve"
   ],
   "linhas": [
    [
     "A",
     "Nome para IPv4"
    ],
    [
     "AAAA",
     "Nome para IPv6"
    ],
    [
     "CNAME",
     "Apelido que aponta para outro nome"
    ],
    [
     "MX",
     "Servidor que recebe o e-mail do domínio"
    ],
    [
     "NS",
     "Servidores de nome autoritativos do domínio"
    ],
    [
     "PTR",
     "Reverso: IP para nome"
    ],
    [
     "SOA",
     "Dados administrativos da zona (número de série, tempos)"
    ],
    [
     "TXT",
     "Texto livre, usado por SPF e DKIM contra e-mail falso"
    ],
    [
     "SRV",
     "Localiza um serviço, com porta e prioridade"
    ]
   ]
  },
  "exemplo": "<p>Um servidor reclama que \"a internet caiu\". Você testa <code>ping 8.8.8.8</code> e responde. Depois <code>ping www.ufms.br</code> e aparece \"não foi possível encontrar o host\". Conclusão: há conectividade, mas a <b>resolução de nomes</b> falhou. Próximos passos: conferir o DNS configurado com <code>ipconfig /all</code>, testar com <code>nslookup www.ufms.br</code> e, se o cache estiver velho, limpar com <code>ipconfig /flushdns</code>.</p>",
  "decorar": [
   "A tem 1 letra: IPv4 (32 bits). AAAA tem 4 letras: IPv6 (128 bits, 4 vezes maior).",
   "MX = Mail eXchanger. NS = Name Server. PTR = Pointer, o caminho inverso.",
   "Porta 53, UDP e TCP.",
   "BIND9: pacote bind9, opções e forwarders em named.conf.options.",
   "Recursivo pesquisa por você. Autoritativo tem a resposta oficial."
  ],
  "pegadinhas": [
   "Dizer que AAAA é IPv4 ou que MX aponta para o servidor DNS. A FAPEC já fez as duas coisas na mesma questão.",
   "Trocar DNS por ARP: o DNS traduz nome para IP; o ARP traduz IP para endereço físico (MAC).",
   "Inverter o sentido: \"traduz IP para nome\" é o reverso (PTR), não a função principal.",
   "DNS não distribui IP (isso é DHCP) nem MAC (vem de fábrica, com 48 bits)."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>O teste que separa DNS de conexão</figcaption><div class=\"cards\"><div class=\"cd vd\"><b>Pelo IP</b><div class=\"fluxo\"><div class=\"cx vd\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><div><b>ping 8.8.8.8</b><span>responde</span></div></div></div></div><div class=\"cd vm\"><b>Pelo nome</b><div class=\"fluxo\"><div class=\"cx vm\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><div><b>ping ufms.br</b><span>host não encontrado</span></div></div></div></div></div><p class=\"leg\">Um funciona e o outro não: a rede está boa e o problema é a tradução de nomes.</p></figure>"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>A árvore de nomes, lida de cima para baixo</figcaption><svg class=\"arv\" viewBox=\"0 0 420 270\" role=\"img\" aria-label=\"Árvore: Raiz, TLD, Domínio, Máquina\"><path class=\"\" d=\"M235 42C235 64 135 62 135 84\"/><path class=\"s\" d=\"M235 42C235 64 235 62 235 84\"/><path class=\"\" d=\"M235 42C235 64 335 62 335 84\"/><path class=\"s\" d=\"M235 116C235 138 235 136 235 158\"/><path class=\"\" d=\"M235 116C235 138 345 136 345 158\"/><path class=\"s\" d=\"M235 190C235 212 185 210 185 232\"/><path class=\"\" d=\"M235 190C235 212 285 210 285 232\"/><text class=\"nv\" x=\"0\" y=\"31\">Raiz</text><g class=\"s\"><rect x=\"190\" y=\"10\" width=\"90\" height=\"32\" rx=\"7\"/><text x=\"235\" y=\"31\" text-anchor=\"middle\">. (raiz)</text></g><text class=\"nv\" x=\"0\" y=\"105\">TLD</text><g class=\"\"><rect x=\"108\" y=\"84\" width=\"54\" height=\"32\" rx=\"7\"/><text x=\"135\" y=\"105\" text-anchor=\"middle\">.com</text></g><g class=\"s\"><rect x=\"212.5\" y=\"84\" width=\"45\" height=\"32\" rx=\"7\"/><text x=\"235\" y=\"105\" text-anchor=\"middle\">.br</text></g><g class=\"\"><rect x=\"308\" y=\"84\" width=\"54\" height=\"32\" rx=\"7\"/><text x=\"335\" y=\"105\" text-anchor=\"middle\">.org</text></g><text class=\"nv\" x=\"0\" y=\"179\">Domínio</text><g class=\"s\"><rect x=\"194.5\" y=\"158\" width=\"81\" height=\"32\" rx=\"7\"/><text x=\"235\" y=\"179\" text-anchor=\"middle\">ufms.br</text></g><g class=\"\"><rect x=\"309\" y=\"158\" width=\"72\" height=\"32\" rx=\"7\"/><text x=\"345\" y=\"179\" text-anchor=\"middle\">gov.br</text></g><text class=\"nv\" x=\"0\" y=\"253\">Máquina</text><g class=\"s\"><rect x=\"162.5\" y=\"232\" width=\"45\" height=\"32\" rx=\"7\"/><text x=\"185\" y=\"253\" text-anchor=\"middle\">www</text></g><g class=\"\"><rect x=\"258\" y=\"232\" width=\"54\" height=\"32\" rx=\"7\"/><text x=\"285\" y=\"253\" text-anchor=\"middle\">mail</text></g></svg><p class=\"leg\">Em www.ufms.br o nome é escrito da máquina para o topo, mas a busca desce do topo para a máquina.</p></figure>"
   ],
   [
    2,
    "seq"
   ],
   [
    4,
    "tab"
   ],
   [
    6,
    "<figure class=\"fig\"><figcaption>O que o BIND faz com cada pergunta</figcaption><div class=\"dec\"><div class=\"pg\"><b>1. Preciso perguntar a outro servidor?</b></div><div class=\"nao\"><span>não</span>É de uma <b>zona minha</b> ou está no <b>cache</b>: responde na hora</div><div class=\"sim\">sim</div><div class=\"fim\">Repassa ao <b>forwarder</b>, como o 8.8.8.8, e guarda a resposta em cache</div></div></figure>"
   ]
  ],
  "fontes": [
   [
    "oficial",
    "RFC 1034, conceitos do DNS",
    "https://www.rfc-editor.org/rfc/rfc1034"
   ],
   [
    "oficial",
    "RFC 1035, registros e porta 53",
    "https://www.rfc-editor.org/rfc/rfc1035"
   ],
   [
    "oficial",
    "RFC 4033, DNSSEC",
    "https://www.rfc-editor.org/rfc/rfc4033"
   ],
   [
    "oficial",
    "RFC 1995, transferência de zona incremental",
    "https://www.rfc-editor.org/rfc/rfc1995"
   ],
   [
    "oficial",
    "IANA, servidores raiz",
    "https://www.iana.org/domains/root/servers"
   ],
   [
    "educação",
    "Manual do Administrador Debian, servidor DNS",
    "https://debian-handbook.info/browse/pt-BR/stable/sect.domain-name-servers.html"
   ],
   [
    "concurso",
    "Estratégia Concursos, como o DNS funciona",
    "https://www.estrategiaconcursos.com.br/blog/dns-que-funciona/"
   ]
  ],
  "conferido": "26/12/2026",
  "termos": [
   [
    "Criptografia",
    "embaralhar os dados para que só quem tem a chave consiga ler",
    "t11-cripto"
   ]
  ],
  "videos": [
   {
    "id": "ACGuo26MswI",
    "titulo": "Como funciona a Internet: DNS",
    "canal": "NICbrvideos",
    "tempo": "6 min",
    "ano": 2014,
    "topicos": [
     "t07-dns"
    ],
    "mostra": "O caminho da consulta, do servidor recursivo até a raiz."
   },
   {
    "id": "c8qZeKgkKok",
    "titulo": "Tipos de registros DNS",
    "canal": "Bóson Treinamentos",
    "tempo": "17 min",
    "ano": 2017,
    "topicos": [
     "t07-dns"
    ],
    "mostra": "MX, CNAME, PTR e outros registros."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2018, Técnico de TI",
    "numero": 45,
    "resumo": "DNS, ARP e tamanho do MAC",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2018, Técnico de TI",
    "numero": 60,
    "resumo": "Instalação e arquivos do Bind9",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2020, Técnico de TI",
    "numero": 60,
    "resumo": "Tipos de registro DNS",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFGD 2025, Téc. TI Infraestrutura",
    "numero": 33,
    "resumo": "Protocolo que permite usar a URL sem saber o IP",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFGD 2025, Téc. TI Suporte",
    "numero": 36,
    "resumo": "O que faz uma página ficar acessível pela URL",
    "fapec": true
   },
   {
    "origem": "FURG 2024, Técnico de TI Serviços de Rede",
    "numero": 14,
    "resumo": "O que faz um servidor recursivo",
    "fapec": false
   },
   {
    "origem": "UFV 2023, Técnico de TI",
    "numero": 7,
    "resumo": "Só tipos de registro que existem",
    "fapec": false
   },
   {
    "origem": "UFV 2023, Técnico de TI",
    "numero": 9,
    "resumo": "Afirmativa incorreta sobre DNS",
    "fapec": false
   },
   {
    "origem": "UFES 2022, Técnico de TI",
    "numero": 33,
    "resumo": "Afirmativas sobre o funcionamento do DNS",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "DNSSEC e DoH",
    "pergunta": "Assinale a alternativa que descreve corretamente o DNSSEC.",
    "opcoes": [
     "Substitui os servidores raiz por servidores locais",
     "Criptografa a consulta para que ninguém veja o site pedido",
     "Converte endereços IPv4 em IPv6",
     "Assina as respostas do DNS, garantindo origem e integridade",
     "Acelera a resposta guardando os nomes no navegador"
    ],
    "resposta": 3,
    "porque": "Quem esconde a consulta é o DoH ou o DoT. O DNSSEC prova que a resposta não foi alterada.",
    "fonte": [
     "oficial",
     "RFC 4033, DNSSEC",
     "https://www.rfc-editor.org/rfc/rfc4033"
    ]
   },
   {
    "resumo": "Transferência de zona",
    "pergunta": "Um servidor DNS secundário recebe do primário somente os registros que mudaram desde a última cópia. Essa transferência é do tipo:",
    "opcoes": [
     "PTR",
     "IXFR",
     "CNAME",
     "hint",
     "AXFR"
    ],
    "resposta": 1,
    "porque": "AXFR copia a zona toda. IXFR é a incremental.",
    "fonte": [
     "oficial",
     "RFC 1995, transferência de zona incremental",
     "https://www.rfc-editor.org/rfc/rfc1995"
    ]
   },
   {
    "resumo": "Apelido de um nome",
    "pergunta": "O administrador quer que www.exemplo.br seja um apelido de servidor1.exemplo.br, sem repetir o endereço IP. O registro adequado é o:",
    "opcoes": [
     "A",
     "MX",
     "CNAME",
     "NS",
     "PTR"
    ],
    "resposta": 2,
    "porque": "O CNAME aponta um nome para outro nome. Se o IP mudar, basta alterar o registro A de servidor1.",
    "fonte": [
     "oficial",
     "RFC 1035, registros e porta 53",
     "https://www.rfc-editor.org/rfc/rfc1035"
    ]
   },
   {
    "resumo": "Consulta reversa",
    "pergunta": "Para descobrir o nome associado a um endereço IP, a consulta reversa do DNS usa o registro:",
    "opcoes": [
     "PTR",
     "AAAA",
     "CNAME",
     "SOA",
     "TXT"
    ],
    "resposta": 0,
    "porque": "O PTR faz o caminho de IP para nome. O A e o AAAA fazem de nome para IP.",
    "fonte": [
     "oficial",
     "RFC 1035, registros e porta 53",
     "https://www.rfc-editor.org/rfc/rfc1035"
    ]
   },
   {
    "resumo": "Endereço antigo no cache",
    "pergunta": "O IP de um site foi alterado no DNS, mas por algumas horas parte dos usuários continuou indo para o servidor antigo. A explicação é que:",
    "opcoes": [
     "o DNS só é atualizado uma vez por ano",
     "o navegador escolhe o IP ao acaso",
     "o DHCP bloqueia o endereço novo",
     "os servidores recursivos guardam a resposta em cache até o TTL acabar",
     "o registro MX tem prioridade"
    ],
    "resposta": 3,
    "porque": "O TTL do registro diz por quanto tempo ele pode ficar guardado. Antes de uma mudança, costuma-se reduzir esse tempo.",
    "fonte": [
     "oficial",
     "RFC 1034, conceitos do DNS",
     "https://www.rfc-editor.org/rfc/rfc1034"
    ]
   }
  ]
 },
 {
  "id": "t07-dhcp",
  "nome": "DHCP, distribuição automática de IP",
  "nomeCurto": "DHCP",
  "importancia": 4,
  "prioridade": "alta",
  "frase": "O DHCP entrega automaticamente IP, máscara, gateway e DNS para cada máquina que entra na rede.",
  "explicacao": "\n<p>Pense na recepção de um hotel. Você chega sem quarto, a recepção escolhe um livre, entrega a chave e anota até quando você fica. O DHCP (Dynamic Host Configuration Protocol) faz isso com endereços IP. O período da hospedagem se chama <b>concessão</b> (lease). Quando ela termina sem renovação, o IP volta para a lista de livres.</p>\n\n<p>A conversa tem quatro mensagens, na ordem <b>DORA</b>. <b>Discover</b>: o cliente grita para a rede toda \"tem algum servidor DHCP aí?\". <b>Offer</b>: o servidor oferece um IP. <b>Request</b>: o cliente pede formalmente aquele IP. <b>ACK</b>: o servidor confirma. O Discover vai em <b>broadcast</b> (para todos da rede local) porque o cliente ainda não tem IP e não sabe quem é o servidor.</p>\n\n<p>O servidor usa a porta <b>67/UDP</b> e o cliente a <b>68/UDP</b>. Como broadcast não atravessa roteador, uma rede com várias sub-redes precisa de um <b>DHCP relay</b>, um intermediário que repassa os pedidos até o servidor central.</p>\n\n<p>Na configuração, o administrador define o <b>escopo</b> (faixa de IPs que podem ser entregues), as <b>exclusões</b> (IPs que ficam de fora, como o do servidor) e as <b>reservas</b>, que amarram um IP fixo ao endereço MAC de um equipamento, como uma impressora. Se nenhum servidor responder, o Windows escolhe sozinho um endereço <b>169.254.x.x</b>, chamado <b>APIPA</b>. Ver esse IP em uma máquina significa: o DHCP falhou.</p>\n<p>Renovação: com <b>50%</b> do tempo (T1) pede ao mesmo servidor, com <b>87,5%</b> (T2) pede a qualquer um. Outras mensagens: <b>NAK</b> (recusa), <b>Release</b> (devolve), <b>Decline</b> (IP já em uso) e <b>Inform</b> (só quer as opções).</p>\n<p>No Linux, o servidor clássico é o <b>isc-dhcp-server</b>, em /etc/dhcp/dhcpd.conf. O suporte dele acabou no fim de 2022, e o sucessor é o <b>Kea</b>. <b>DHCP falso</b> (rogue) entrega gateway malicioso. A defesa nos switches é o <b>DHCP snooping</b>.</p>\n<p>Tipos de alocação: <b>manual</b> (reserva), <b>automática</b> (permanente) e <b>dinâmica</b> (com prazo). No IPv6 há também a <b>SLAAC</b>, em que a máquina monta o próprio endereço.</p>",
  "sequencia": {
   "titulo": "As 4 mensagens (DORA)",
   "atores": [
    "Cliente, porta 68",
    "Servidor, porta 67"
   ],
   "msgs": [
    [
     0,
     1,
     "Discover: há servidor DHCP?"
    ],
    [
     1,
     0,
     "Offer: ofereço 10.0.0.50"
    ],
    [
     0,
     1,
     "Request: quero esse IP"
    ],
    [
     1,
     0,
     "ACK: é seu por 8 horas"
    ]
   ]
  },
  "exemplo": "<p>Um laboratório tem 30 PCs na rede 192.168.10.0/24. Escopo: 192.168.10.100 a 192.168.10.200. Exclusões: não precisa, porque servidores usam IPs abaixo de 100. Reserva: a impressora de MAC <code>00-1A-2B-3C-4D-5E</code> sempre recebe 192.168.10.150. Um PC aparece com 169.254.33.7: você verifica cabo e serviço DHCP, depois roda <code>ipconfig /release</code> e <code>ipconfig /renew</code>.</p>",
  "decorar": [
   "DORA: Discover, Offer, Request, ACK.",
   "Servidor 67, cliente 68, ambos UDP. No IPv6: 547 e 546.",
   "APIPA: 169.254.0.0/16, sinal de que o DHCP não respondeu.",
   "Entrega pelo menos IP e máscara; costuma entregar também gateway e DNS.",
   "Windows: ipconfig /release, /renew, /all. Linux: dhclient."
  ],
  "pegadinhas": [
   "DHCP entrega IP, nunca MAC. O MAC vem do fabricante da placa.",
   "Trocar a ordem ou o autor: Discover e Request são do cliente; Offer e ACK são do servidor.",
   "INITIALIZE e RENEW não são nomes de mensagens DHCP.",
   "Reserva não é IP estático configurado na máquina: continua vindo do DHCP, mas sempre o mesmo."
  ],
  "figuras": [
   [
    1,
    "seq"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Uma sub-rede sem servidor usa o relay</figcaption><div class=\"fluxo\"><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><div><b>Cliente</b><span>Discover em broadcast</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"12\" width=\"18\" height=\"8\" rx=\"1.5\"/><path d=\"M7 16h.01M11 16h.01M8 12V6M16 12V6M5 5a4 4 0 0 1 6 0M13 5a4 4 0 0 1 6 0\"/></svg><div><b>Roteador com relay</b><span>o broadcast pararia aqui, ele repassa direto ao servidor</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><div><b>Servidor DHCP</b><span>em outra sub-rede</span></div></div></div></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Como a rede 192.168.10.0/24 é dividida</figcaption><div class=\"faixa\"><div class=\"cz\" style=\"flex-grow:99\"><b>1 a 99</b><span>fora do escopo, servidores com IP manual</span></div><div class=\"vd\" style=\"flex-grow:101\"><b>100 a 200</b><span>escopo, entregue pelo DHCP</span></div><div class=\"cz\" style=\"flex-grow:54\"><b>201 a 254</b><span>livre</span></div></div><div class=\"partes\"><div class=\"am\"><code>150</code><span>reserva: sempre a mesma impressora, pelo MAC</span></div><div class=\"vm\"><code>110 a 115</code><span>exclusão: dentro do escopo, mas nunca entregue</span></div></div><p class=\"leg\">Reserva e exclusão são exceções dentro do escopo.</p></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Lendo o IP da máquina</figcaption><div class=\"cards\"><div class=\"cd vd\"><b>10.0.0.50</b><span>Faixa da rede. O DHCP funcionou.</span></div><div class=\"cd vm\"><b>169.254.33.7</b><span>APIPA. Ninguém respondeu ao Discover. Confira cabo, serviço, escopo cheio e relay.</span></div></div></figure>"
   ]
  ],
  "fontes": [
   [
    "oficial",
    "RFC 2131, DHCP",
    "https://www.rfc-editor.org/rfc/rfc2131"
   ],
   [
    "oficial",
    "RFC 3927, endereços 169.254",
    "https://www.rfc-editor.org/rfc/rfc3927"
   ],
   [
    "oficial",
    "Microsoft Learn, DHCP no Windows Server",
    "https://learn.microsoft.com/pt-br/windows-server/networking/technologies/dhcp/dhcp-top"
   ],
   [
    "oficial",
    "RFC 7513, DHCP snooping",
    "https://www.rfc-editor.org/rfc/rfc7513"
   ],
   [
    "oficial",
    "ISC, fim do suporte do ISC DHCP e o Kea",
    "https://www.isc.org/dhcp/"
   ],
   [
    "educação",
    "Manual do Administrador Debian, servidor DHCP",
    "https://debian-handbook.info/browse/pt-BR/stable/sect.dhcp.html"
   ],
   [
    "concurso",
    "Gran Concursos, protocolos de rede",
    "https://blog.grancursosonline.com.br/protocolo-de-rede-conceito-funcao-e-exemplos/"
   ]
  ],
  "conferido": "26/12/2026",
  "videos": [
   {
    "id": "YYEG4ZCUIjs",
    "titulo": "O que é o protocolo DHCP",
    "canal": "Bóson Treinamentos",
    "tempo": "24 min",
    "ano": 2018,
    "topicos": [
     "t07-dhcp"
    ],
    "mostra": "Como o computador recebe IP automaticamente."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFGD 2025, Téc. TI Infraestrutura",
    "numero": 38,
    "resumo": "Diferença entre endereço MAC e IP",
    "fapec": true,
    "vizinha": "Tema 06"
   },
   {
    "origem": "FAPEC, UFMS 2020, Técnico de TI",
    "numero": 55,
    "resumo": "Recursos do Windows Server 2016",
    "fapec": true,
    "vizinha": "Tema 04"
   },
   {
    "origem": "FURG 2024, Técnico de TI Serviços de Rede",
    "numero": 13,
    "resumo": "Primeira mensagem do DHCP",
    "fapec": false
   },
   {
    "origem": "FUNDEP, UFOP 2024, Técnico de TI",
    "numero": 29,
    "resumo": "Protocolo de distribuição automática de IP",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Renovação do endereço",
    "pergunta": "Um servidor DHCP concede endereços por 8 horas. Com os valores padrão, o cliente tentará renovar com o mesmo servidor pela primeira vez após:",
    "opcoes": [
     "2 horas",
     "1 hora",
     "4 horas",
     "7 horas",
     "8 horas"
    ],
    "resposta": 2,
    "porque": "T1 é 50% do prazo. Aos 87,5% (7 horas), ele passa a pedir a qualquer servidor.",
    "fonte": [
     "oficial",
     "RFC 2131, DHCP",
     "https://www.rfc-editor.org/rfc/rfc2131"
    ]
   },
   {
    "resumo": "Servidor DHCP falso",
    "pergunta": "Um visitante ligou um roteador doméstico na rede, e computadores passaram a receber gateway errado. O recurso do switch que evita isso é o:",
    "opcoes": [
     "DHCP snooping",
     "cut-through",
     "STP",
     "PoE",
     "DHCP relay"
    ],
    "resposta": 0,
    "porque": "O snooping só aceita respostas DHCP vindas de portas confiáveis. O relay leva pedidos a outra rede.",
    "fonte": [
     "oficial",
     "RFC 7513, DHCP snooping",
     "https://www.rfc-editor.org/rfc/rfc7513"
    ]
   },
   {
    "resumo": "Porta do servidor",
    "pergunta": "No IPv4, o servidor DHCP recebe os pedidos dos clientes na porta:",
    "opcoes": [
     "53/UDP",
     "67/UDP",
     "67/TCP",
     "68/UDP",
     "547/UDP"
    ],
    "resposta": 1,
    "porque": "O servidor usa a 67 e o cliente a 68, ambas em UDP. A 547 é do servidor DHCPv6.",
    "fonte": [
     "oficial",
     "RFC 2131, DHCP",
     "https://www.rfc-editor.org/rfc/rfc2131"
    ]
   },
   {
    "resumo": "Sempre o mesmo IP",
    "pergunta": "Uma impressora deve receber sempre o mesmo IP, mas a configuração precisa continuar centralizada no servidor DHCP. O recurso adequado é:",
    "opcoes": [
     "o IP fixo digitado na impressora",
     "o APIPA",
     "a exclusão do escopo inteiro",
     "a redução do tempo de concessão",
     "a reserva, ligada ao endereço MAC da impressora"
    ],
    "resposta": 4,
    "porque": "Na reserva, o servidor reconhece o MAC e entrega sempre aquele endereço.",
    "fonte": [
     "oficial",
     "Microsoft Learn, DHCP no Windows Server",
     "https://learn.microsoft.com/pt-br/windows-server/networking/technologies/dhcp/dhcp-top"
    ]
   },
   {
    "resumo": "Servidor em outra rede",
    "pergunta": "Os computadores estão em uma sub-rede e o servidor DHCP em outra. Como o pedido inicial é enviado em broadcast, é preciso configurar no roteador:",
    "opcoes": [
     "uma zona reversa",
     "um proxy reverso",
     "um agente de retransmissão (relay)",
     "uma porta de tronco",
     "um servidor NTP"
    ],
    "resposta": 2,
    "porque": "O roteador não passa broadcast adiante. O agente recebe o pedido e o encaminha ao servidor.",
    "fonte": [
     "oficial",
     "RFC 2131, DHCP",
     "https://www.rfc-editor.org/rfc/rfc2131"
    ]
   }
  ]
 },
 {
  "id": "t07-http",
  "nome": "HTTP e HTTPS",
  "nomeCurto": "HTTP e HTTPS",
  "importancia": 8,
  "prioridade": "alta",
  "frase": "O HTTP é a língua entre navegador e servidor web, e o HTTPS é essa mesma conversa dentro de um túnel criptografado (TLS).",
  "explicacao": "\n<p>O HTTP (Hypertext Transfer Protocol) funciona como pedido em restaurante: o navegador faz uma <b>requisição</b> e o servidor devolve uma <b>resposta</b>. É um protocolo de aplicação, roda sobre TCP na porta <b>80</b> e é <b>sem estado</b> (stateless), ou seja, não lembra dos pedidos anteriores. Quem dá memória ao site são os <b>cookies</b>, pequenos dados guardados no navegador.</p>\n<p><b>HTTP/2</b> manda vários pedidos na mesma conexão TCP. <b>HTTP/3</b> usa <b>QUIC</b>, sobre UDP.</p>\n\n<p>Cada requisição tem um <b>método</b>, que é o verbo do pedido. GET busca, POST envia dados, PUT substitui, DELETE apaga. Cada resposta tem um <b>código de status</b> de três dígitos. O primeiro dígito já conta a história: 2 deu certo, 3 foi redirecionado, 4 o erro é do cliente, 5 o erro é do servidor.</p>\n<p>Outros códigos: <b>201</b> criado, <b>204</b> sem conteúdo, <b>304</b> não modificado (use a cache), <b>400</b> pedido malformado, <b>405</b> método não permitido, <b>429</b> pedidos demais, <b>502</b> resposta ruim do servidor de trás, <b>504</b> ele demorou. <b>Idempotente</b>: repetir dá no mesmo. GET, PUT e DELETE são, POST não.</p>\n\n<p>O problema do HTTP é que tudo viaja em texto aberto. O <b>HTTPS</b> resolve colocando o HTTP dentro do <b>TLS</b> (sucessor do SSL), na porta <b>443</b>. O TLS dá três garantias: <b>confidencialidade</b> (ninguém lê), <b>integridade</b> (ninguém altera sem ser notado) e <b>autenticidade</b> (o site é quem diz ser).</p>\n\n<p>A autenticidade vem do <b>certificado digital</b>, emitido por uma <b>Autoridade Certificadora</b> em que o navegador confia. Um certificado <b>autoassinado</b> foi emitido pelo próprio dono, como alguém que assina a própria carta de recomendação: ele até criptografa, mas o navegador mostra alerta porque ninguém confiável confirmou a identidade.</p>\n\n<p>No servidor, a FAPEC cobra o <b>Apache</b> no Debian: pacote <code>apache2</code>, configuração em <code>/etc/apache2</code>, serviço controlado por <code>systemctl</code>.</p>\n<p><b>URL</b>: esquema, servidor, porta, caminho, parâmetros depois de <b>?</b> e âncora depois de <b>#</b>. Concorrentes do Apache: <b>Nginx</b>, <b>IIS</b> (Windows), LiteSpeed. <b>Tomcat</b> roda aplicações Java.</p>\n<p><b>Virtual host</b>: vários sites no mesmo servidor e IP, separados pelo nome. <b>HSTS</b> obriga o navegador a usar sempre HTTPS.</p>\n<p>No Windows, o proxy pode ser digitado à mão, detectado sozinho (<b>WPAD</b>) ou lido de um <b>script de configuração</b> (arquivo <b>PAC</b>), bastando informar o endereço do script.</p>",
  "sequencia": {
   "titulo": "Abrindo um site com HTTPS",
   "atores": [
    "Navegador",
    "Servidor web, 443"
   ],
   "msgs": [
    [
     0,
     1,
     "Abre a conexão TCP"
    ],
    [
     0,
     1,
     "Quero falar em TLS"
    ],
    [
     1,
     0,
     "Aqui está meu certificado"
    ],
    [
     0,
     1,
     "Confere a AC e combina a chave"
    ],
    [
     0,
     1,
     "GET /index.html (criptografado)"
    ],
    [
     1,
     0,
     "200 OK e a página"
    ]
   ]
  },
  "tabela": {
   "titulo": "Métodos e códigos",
   "colunas": [
    "Item",
    "Significado"
   ],
   "linhas": [
    [
     "GET",
     "Busca um recurso"
    ],
    [
     "HEAD",
     "Igual ao GET, mas só traz o cabeçalho"
    ],
    [
     "POST",
     "Envia dados, como um formulário"
    ],
    [
     "PUT / PATCH",
     "Substitui / altera parte do recurso"
    ],
    [
     "DELETE",
     "Remove o recurso"
    ],
    [
     "OPTIONS",
     "Pergunta quais métodos são aceitos"
    ],
    [
     "TRACE / CONNECT",
     "Teste de eco / abre túnel por proxy"
    ],
    [
     "200",
     "OK"
    ],
    [
     "301 / 302",
     "Mudou de vez / mudou por enquanto"
    ],
    [
     "401 / 403",
     "Falta autenticar / o servidor entendeu, mas se recusa a atender"
    ],
    [
     "404",
     "Não encontrado"
    ],
    [
     "500 / 503",
     "Erro interno / serviço indisponível"
    ]
   ]
  },
  "exemplo": "<p>Um usuário recebe \"403\" no sistema interno. O primeiro dígito é 4, então o servidor está de pé e o pedido chegou: o problema é <b>permissão</b>. Se fosse \"503\", o servidor web respondeu, mas o serviço está fora ou sobrecarregado. Nesse caso você iria ao servidor: <code>systemctl status apache2</code>, olharia o log em <code>/var/log/apache2/error.log</code> e, se preciso, <code>systemctl restart apache2</code>.</p>",
  "decorar": [
   "HTTP 80, HTTPS 443.",
   "Família dos códigos: 1 informação, 2 sucesso, 3 redirecionamento, 4 erro do cliente, 5 erro do servidor.",
   "Métodos: GET, HEAD, POST, PUT, PATCH, DELETE, OPTIONS, TRACE, CONNECT.",
   "Apache no Debian: apt install apache2, systemctl restart apache2, pasta /etc/apache2.",
   "HTTPS = HTTP + TLS. Certificado confiável vem de uma AC."
  ],
  "pegadinhas": [
   "META não é método HTTP. É uma tag do HTML. UPDATE e FETCH também não são métodos.",
   "Certificado autoassinado NÃO é tão confiável quanto o de uma AC.",
   "Códigos só vão até a família 5. Um \"código 700\" é invenção.",
   "\"Sem certificado é impossível abrir qualquer site\". Falso: o HTTP comum abre, só não protege.",
   "Caminhos inventados do Apache, como /etc/apache2/DMZ/safe.conf."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>As partes de uma URL</figcaption><div class=\"partes\"><div class=\"am\"><code>https://</code><span>protocolo</span></div><div class=\"\"><code>www.exemplo.com</code><span>domínio</span></div><div class=\"rx\"><code>:443</code><span>porta, some quando é a padrão</span></div><div class=\"vd\"><code>/produtos</code><span>caminho</span></div><div class=\"lj\"><code>?q=pc</code><span>parâmetro de pesquisa</span></div></div></figure>"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>O primeiro dígito conta a história</figcaption><div class=\"cards\"><div class=\"cd cz\"><b>1xx</b><span>Aguarde, estou processando</span></div><div class=\"cd vd\"><b>2xx</b><span>Deu certo<br>200</span></div><div class=\"cd \"><b>3xx</b><span>Mudou de lugar<br>301, 302</span></div><div class=\"cd am\"><b>4xx</b><span>Erro do cliente<br>401, 403, 404</span></div><div class=\"cd vm\"><b>5xx</b><span>Erro do servidor<br>500, 503</span></div></div></figure>"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>O que um espião vê no meio do caminho</figcaption><div class=\"cards\"><div class=\"cd vm\"><b>HTTP, porta 80</b><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><b>Você</b></div><div class=\"setas\"><div class=\"lin d vm\"><span>senha=gato123</span></div><div class=\"meio vm\">lê tudo</div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><b>Site</b></div></div></div><div class=\"cd vd\"><b>HTTPS, porta 443</b><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><b>Você</b></div><div class=\"setas\"><div class=\"lin d vd\"><span>x9$kQ!7z</span></div><div class=\"meio vd\">só vê embaralhado</div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><b>Site</b></div></div></div></div></figure>"
   ],
   [
    5,
    "<figure class=\"fig\"><figcaption>Por que o navegador confia, ou não</figcaption><div class=\"cards\"><div class=\"cd vd\"><b>Certificado de uma AC</b><div class=\"fluxo\"><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"9\" r=\"6\"/><path d=\"m9.500 9 1.800 1.800L15 7.500M8.500 14 7 21.500l5-2.500 5 2.500-1.500-7.500\"/></svg><div><b>Autoridade Certificadora</b><span>já está na lista do navegador</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><div><b>Certificado do site</b><span>assinado pela AC</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"5\" y=\"11\" width=\"14\" height=\"9\" rx=\"1.5\"/><path d=\"M8 11V8a4 4 0 0 1 8 0v3\"/></svg><div><b>Conexão aceita</b></div></div></div></div><div class=\"cd vm\"><b>Autoassinado</b><div class=\"fluxo\"><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><div><b>O próprio site</b><span>assina para si mesmo</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><div><b>Certificado do site</b><span>ninguém confirma</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vm\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2 12s4-6.500 10-6.500S22 12 22 12s-4 6.500-10 6.500S2 12 2 12z\"/><circle cx=\"12\" cy=\"12\" r=\"2.8\"/></svg><div><b>Alerta de segurança</b><span>criptografa, mas sem identidade garantida</span></div></div></div></div></div></figure>"
   ],
   [
    5,
    "seq"
   ]
  ],
  "fontes": [
   [
    "oficial",
    "RFC 9110, métodos e códigos do HTTP",
    "https://www.rfc-editor.org/rfc/rfc9110"
   ],
   [
    "oficial",
    "RFC 9114, HTTP/3",
    "https://www.rfc-editor.org/rfc/rfc9114"
   ],
   [
    "oficial",
    "RFC 8446, TLS 1.3",
    "https://www.rfc-editor.org/rfc/rfc8446"
   ],
   [
    "educação",
    "MDN, métodos HTTP",
    "https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Reference/Methods"
   ],
   [
    "educação",
    "MDN, códigos de status",
    "https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Reference/Status"
   ],
   [
    "educação",
    "Manual do Administrador Debian, servidor web Apache",
    "https://debian-handbook.info/browse/pt-BR/stable/sect.http-web-server.html"
   ],
   [
    "concurso",
    "Gran Concursos, protocolos de rede",
    "https://blog.grancursosonline.com.br/protocolo-de-rede-conceito-funcao-e-exemplos/"
   ]
  ],
  "conferido": "26/12/2026",
  "termos": [
   [
    "Criptografia",
    "embaralhar os dados para que só quem tem a chave consiga ler",
    "t11-cripto"
   ],
   [
    "Certificado digital",
    "documento eletrônico que liga uma chave ao seu dono",
    "t11-cripto"
   ]
  ],
  "videos": [
   {
    "id": "G9VlDTshk-k",
    "titulo": "HTTP e HTTPS",
    "canal": "Dicionário de Informática",
    "tempo": "5 min",
    "ano": 2021,
    "topicos": [
     "t07-http"
    ],
    "mostra": "A diferença entre os dois e o papel da criptografia."
   },
   {
    "id": "hwttZtWkXTk",
    "titulo": "HTTP, Dicionário do Programador",
    "canal": "Código Fonte TV",
    "tempo": "10 min",
    "ano": 2019,
    "topicos": [
     "t07-http"
    ],
    "mostra": "Como funcionam os pedidos, as respostas e os códigos de status."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2018, Técnico de TI",
    "numero": 57,
    "resumo": "Instalação do Apache2 no Debian",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2022, Técnico de TI",
    "numero": 53,
    "resumo": "Método HTTP que não existe",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFGD 2025, Téc. TI Infraestrutura",
    "numero": 37,
    "resumo": "Afirmativa incorreta sobre HTTPS e proteção",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFGD 2025, Informática (comum aos dois cadernos)",
    "numero": 15,
    "resumo": "Parte da URL que indica o protocolo",
    "fapec": true
   },
   {
    "origem": "UFV 2023, Técnico de TI",
    "numero": 16,
    "resumo": "Códigos de status HTTP",
    "fapec": false
   },
   {
    "origem": "UFV 2023, Técnico de TI",
    "numero": 21,
    "resumo": "Método usado para pedir uma página",
    "fapec": false
   },
   {
    "origem": "UFES 2024, Técnico de TI",
    "numero": 34,
    "resumo": "Relação entre HTTP e TCP/IP",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Resposta de um intermediário",
    "pergunta": "Um proxy reverso funciona, mas recebe uma resposta inválida do servidor de aplicação atrás dele. O código HTTP devolvido ao usuário é:",
    "opcoes": [
     "301",
     "401",
     "204",
     "404",
     "502"
    ],
    "resposta": 4,
    "porque": "502 é Bad Gateway. Se o servidor de trás apenas demorasse demais, seria 504.",
    "fonte": [
     "oficial",
     "RFC 9110, métodos e códigos do HTTP",
     "https://www.rfc-editor.org/rfc/rfc9110"
    ]
   },
   {
    "resumo": "Métodos idempotentes",
    "pergunta": "Repetir o mesmo pedido várias vezes deve ter o mesmo efeito de fazê-lo uma única vez. O método HTTP que NÃO tem essa garantia é o:",
    "opcoes": [
     "PUT",
     "GET",
     "POST",
     "DELETE",
     "HEAD"
    ],
    "resposta": 2,
    "porque": "Repetir um POST pode criar dois cadastros. Os outros são idempotentes.",
    "fonte": [
     "oficial",
     "RFC 9110, métodos e códigos do HTTP",
     "https://www.rfc-editor.org/rfc/rfc9110"
    ]
   },
   {
    "resumo": "Entrou, mas não pode",
    "pergunta": "Um usuário já autenticado tenta abrir uma página para a qual não tem permissão. O código HTTP adequado é:",
    "opcoes": [
     "403",
     "200",
     "301",
     "404",
     "500"
    ],
    "resposta": 0,
    "porque": "403 é acesso recusado. O 401 seria para quem ainda precisa se autenticar.",
    "fonte": [
     "oficial",
     "RFC 9110, métodos e códigos do HTTP",
     "https://www.rfc-editor.org/rfc/rfc9110"
    ]
   },
   {
    "resumo": "Mudança definitiva",
    "pergunta": "Um site mudou de endereço para sempre, e o servidor deve indicar o novo endereço ao navegador. O código HTTP adequado é:",
    "opcoes": [
     "204",
     "302",
     "400",
     "301",
     "503"
    ],
    "resposta": 3,
    "porque": "301 é mudança permanente. O 302 indica mudança temporária.",
    "fonte": [
     "educação",
     "MDN, códigos de status",
     "https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Reference/Status"
    ]
   },
   {
    "resumo": "Transporte do HTTP/3",
    "pergunta": "O HTTP/3 se diferencia das versões anteriores porque funciona sobre:",
    "opcoes": [
     "TCP, sem criptografia",
     "QUIC, que usa UDP",
     "ICMP",
     "SMTP",
     "IPX"
    ],
    "resposta": 1,
    "porque": "O QUIC cuida da entrega e já inclui o TLS 1.3. O HTTP/1.1 e o HTTP/2 usam TCP.",
    "fonte": [
     "oficial",
     "RFC 9114, HTTP/3",
     "https://www.rfc-editor.org/rfc/rfc9114"
    ]
   }
  ]
 },
 {
  "id": "t07-email",
  "nome": "Correio eletrônico: SMTP, POP3 e IMAP",
  "nomeCurto": "E-mail",
  "importancia": 6,
  "prioridade": "alta",
  "frase": "SMTP envia, POP3 baixa e IMAP sincroniza.",
  "explicacao": "\n<p>O e-mail funciona como os Correios. O <b>SMTP</b> (Simple Mail Transfer Protocol) é o carteiro que leva a carta: ele <b>envia</b> a mensagem do seu programa para o servidor e também de um servidor para outro. Chegando ao destino, a carta fica na caixa postal, e para pegá-la você usa outro protocolo, <b>POP3</b> ou <b>IMAP</b>.</p>\n<p><b>Open relay</b> é o servidor que envia e-mail de qualquer um. É erro grave.</p>\n\n<p>O <b>POP3</b> é o jeito antigo: vai à caixa postal, traz as cartas para casa e, tradicionalmente, esvazia a caixa. Hoje muitos programas permitem deixar uma cópia no servidor, então isso depende da configuração. Bom para um único computador e pouco espaço no servidor. Ruim para quem usa vários aparelhos.</p>\n\n<p>O <b>IMAP</b> deixa tudo no servidor e mostra uma cópia sincronizada. Leu no celular, aparece lido no computador. Pastas também são sincronizadas. É o ideal para quem acessa de vários dispositivos. Quando você usa <b>webmail</b>, o navegador fala HTTPS com o site, e é o servidor de webmail que usa SMTP e IMAP por trás.</p>\n\n<p>Os programas têm siglas próprias. <b>MUA</b> é o cliente (Outlook, Thunderbird). <b>MTA</b> é o servidor que transporta (Postfix, Exchange). <b>MDA</b> entrega na caixa do usuário (Dovecot). Para o servidor remetente saber aonde levar a mensagem, ele consulta no DNS o registro <b>MX</b> do domínio de destino.</p>\n<p>Partes do endereço: usuário <b>@</b> domínio. Comandos SMTP: HELO/EHLO, MAIL FROM, RCPT TO, DATA, QUIT. Servidores: Postfix, Exim, Sendmail, Exchange, Zimbra.</p>\n\n<p>O SMTP nasceu sem verificar quem é o remetente, e por isso permite <b>spoofing</b> (remetente falso). A defesa veio depois, com três registros no DNS: <b>SPF</b> (quais servidores podem enviar pelo domínio), <b>DKIM</b> (assinatura digital da mensagem) e <b>DMARC</b> (o que fazer quando os outros falham).</p>\n<p><b>Cc</b> todos veem. <b>Cco</b> (Bcc) fica oculto dos outros. <b>MIME</b> permite anexos, acentos e HTML. O anexo cresce cerca de um terço, por causa do Base64.</p>\n<p><b>S/MIME</b> e <b>PGP</b> criptografam e assinam a mensagem de ponta a ponta. <b>Greylisting</b> recusa na primeira vez, porque spammer raramente tenta de novo. <b>Lista negra</b> (RBL) bloqueia IPs conhecidos.</p>",
  "sequencia": {
   "titulo": "O caminho de um e-mail",
   "atores": [
    "Você",
    "Seu servidor",
    "Servidor destino",
    "Destinatário"
   ],
   "msgs": [
    [
     0,
     1,
     "SMTP, 587"
    ],
    [
     1,
     2,
     "SMTP, 25"
    ],
    [
     2,
     3,
     "IMAP ou POP3"
    ]
   ]
  },
  "tabela": {
   "titulo": "Comparação",
   "colunas": [
    "",
    "SMTP",
    "POP3",
    "IMAP"
   ],
   "linhas": [
    [
     "Função",
     "Enviar",
     "Receber baixando",
     "Receber sincronizando"
    ],
    [
     "Porta padrão",
     "25",
     "110",
     "143"
    ],
    [
     "Com criptografia",
     "587 (STARTTLS) ou 465",
     "995",
     "993"
    ],
    [
     "Mensagem fica no servidor",
     "Não se aplica",
     "Tradicionalmente não, mas é configurável",
     "Sim"
    ],
    [
     "Vários aparelhos",
     "Não se aplica",
     "Ruim",
     "Ótimo"
    ]
   ]
  },
  "exemplo": "<p>Um professor configura o Thunderbird em casa por POP3 e, no dia seguinte, as mensagens sumiram do computador da universidade. Não houve ataque: o programa estava configurado para baixar por POP3 e apagar do servidor. Solução: reconfigurar a conta como IMAP, porta 993. Outro caso: ele recebe normalmente, mas não consegue enviar. Como o recebimento funciona, o suspeito é o <b>SMTP</b> (servidor, porta 587 ou autenticação).</p>",
  "decorar": [
   "SMTP = \"Sua Mensagem Tá Partindo\". Sai, envia.",
   "POP3 110, IMAP 143, SMTP 25.",
   "Seguras: POP3S 995, IMAPS 993, SMTP 587 ou 465.",
   "MX no DNS indica o servidor que recebe.",
   "SPF, DKIM e DMARC combatem remetente falso."
  ],
  "pegadinhas": [
   "SNMP no lugar de SMTP. Uma letra muda tudo: SNMP monitora equipamentos.",
   "Dizer que SMTP usa UDP. Ele usa TCP.",
   "Dizer que POP3 ou IMAP enviam mensagens.",
   "\"XMMP\" ou XMPP: é protocolo de mensagem instantânea, não de e-mail."
  ],
  "video": {
   "arquivo": "videos/t07-email.mp4",
   "capa": "videos/t07-email.jpg",
   "tempo": "4min12s"
  },
  "figuras": [
   [
    0,
    "seq"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Onde fica a mensagem</figcaption><div class=\"cards\"><div class=\"cd am\"><b>POP3, baixa</b><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><b>Servidor</b><span>fica vazio</span></div><div class=\"setas\"><div class=\"lin d am\"><span>baixa</span></div><div class=\"lin x vm\"><span>apaga do servidor</span></div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><b>Um PC</b><span>tem a única cópia</span></div></div></div><div class=\"cd vd\"><b>IMAP, sincroniza</b><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><b>Servidor</b><span>guarda tudo</span></div><div class=\"setas\"><div class=\"lin d vd\"><span>mostra</span></div><div class=\"lin e vd\"><span>lido, movido, apagado</span></div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"7\" y=\"2.5\" width=\"10\" height=\"19\" rx=\"2\"/><path d=\"M11 18.5h2\"/></svg><b>PC e celular</b><span>veem o mesmo</span></div></div></div></div></figure>"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>Quem é quem no caminho</figcaption><div class=\"fluxo\"><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4.500 3.500-7 8-7s8 2.500 8 7\"/></svg><div><b>MUA</b><span>o programa: Outlook, Thunderbird</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><div><b>MTA</b><span>transporta: Postfix, Exchange. Consulta o MX no DNS</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 6h6l2 2.500h10V19H3z\"/></svg><div><b>MDA</b><span>entrega na caixa: Dovecot</span></div></div></div><p class=\"leg\">User, Transfer, Delivery: usa, transporta, entrega.</p></figure>"
   ],
   [
    6,
    "<figure class=\"fig\"><figcaption>Três perguntas ao receber um e-mail</figcaption><div class=\"fluxo\"><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><div><b>SPF</b><span>este servidor pode enviar por esse domínio?</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"9\" r=\"6\"/><path d=\"m9.500 9 1.800 1.800L15 7.500M8.500 14 7 21.500l5-2.500 5 2.500-1.500-7.500\"/></svg><div><b>DKIM</b><span>a assinatura confere e nada mudou?</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"1.500\"/><path d=\"M3.500 6.500 12 13l8.500-6.500\"/></svg><div><b>DMARC</b><span>se falhou: aceitar, quarentena ou rejeitar?</span></div></div></div></figure>"
   ]
  ],
  "fontes": [
   [
    "oficial",
    "RFC 5321, SMTP",
    "https://www.rfc-editor.org/rfc/rfc5321"
   ],
   [
    "oficial",
    "RFC 1939, POP3",
    "https://www.rfc-editor.org/rfc/rfc1939"
   ],
   [
    "oficial",
    "RFC 9051, IMAP",
    "https://www.rfc-editor.org/rfc/rfc9051"
   ],
   [
    "oficial",
    "RFC 8314, portas com TLS",
    "https://www.rfc-editor.org/rfc/rfc8314"
   ],
   [
    "oficial",
    "RFC 2505, repasse não autorizado de e-mail",
    "https://www.rfc-editor.org/rfc/rfc2505"
   ],
   [
    "oficial",
    "Antispam.br (NIC.br e CERT.br), greylisting, SPF e DKIM",
    "https://www.antispam.br/admin/"
   ],
   [
    "concurso",
    "Estratégia Concursos, protocolos de e-mail",
    "https://www.estrategiaconcursos.com.br/blog/protocolos-mail/"
   ],
   [
    "concurso",
    "Gran Concursos, SMTP",
    "https://blog.grancursosonline.com.br/?p=79970583"
   ]
  ],
  "conferido": "26/12/2026",
  "termos": [
   [
    "Criptografia",
    "embaralhar os dados para que só quem tem a chave consiga ler",
    "t11-cripto"
   ]
  ],
  "videos": [
   {
    "id": "ZMJ7S-gKgRA",
    "titulo": "SMTP, POP3 e IMAP",
    "canal": "Dicionário de Informática",
    "tempo": "4 min",
    "ano": 2026,
    "topicos": [
     "t07-email"
    ],
    "mostra": "Qual protocolo envia, qual recebe e a diferença entre POP3 e IMAP."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2020, Técnico de TI",
    "numero": 56,
    "resumo": "Par de protocolos para enviar e receber e-mail",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2022, Técnico de TI",
    "numero": 56,
    "resumo": "Porta padrão do POP3",
    "fapec": true
   },
   {
    "origem": "UFV 2023, Técnico de TI",
    "numero": 10,
    "resumo": "Protocolo que permite o e-mail falso",
    "fapec": false
   },
   {
    "origem": "FUNDEP, UFOP 2024, Técnico de TI",
    "numero": 22,
    "resumo": "Envio e recepção, nessa ordem",
    "fapec": false
   },
   {
    "origem": "FUNDEP, UFOP 2024, Técnico de TI",
    "numero": 30,
    "resumo": "Testar o SMTP pelo terminal",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Servidor que envia por qualquer um",
    "pergunta": "Um servidor de e-mail mal configurado aceita e repassa mensagens de qualquer origem para qualquer destino, e passou a ser usado por spammers. Essa falha é chamada de:",
    "opcoes": [
     "IMAP aberto",
     "catch-all",
     "MIME",
     "greylisting",
     "open relay"
    ],
    "resposta": 4,
    "porque": "O servidor deve repassar só para usuários autenticados ou para seus próprios domínios.",
    "fonte": [
     "oficial",
     "RFC 2505, repasse não autorizado de e-mail",
     "https://www.rfc-editor.org/rfc/rfc2505"
    ]
   },
   {
    "resumo": "Comandos do SMTP",
    "pergunta": "Em uma sessão SMTP, o comando que informa o DESTINATÁRIO da mensagem é o:",
    "opcoes": [
     "RCPT TO",
     "QUIT",
     "EHLO",
     "DATA",
     "MAIL FROM"
    ],
    "resposta": 0,
    "porque": "RCPT vem de recipient, destinatário. MAIL FROM é o remetente e DATA inicia o conteúdo.",
    "fonte": [
     "oficial",
     "RFC 5321, SMTP",
     "https://www.rfc-editor.org/rfc/rfc5321"
    ]
   },
   {
    "resumo": "Celular e computador",
    "pergunta": "Uma pessoa lê o mesmo e-mail no celular e no computador e quer que as pastas e as mensagens lidas fiquem iguais nos dois. O protocolo adequado para receber é o:",
    "opcoes": [
     "POP3",
     "SMTP",
     "SNMP",
     "FTP",
     "IMAP"
    ],
    "resposta": 4,
    "porque": "O IMAP mantém tudo no servidor e sincroniza. O POP3 foi feito para baixar as mensagens em um aparelho.",
    "fonte": [
     "oficial",
     "RFC 9051, IMAP",
     "https://www.rfc-editor.org/rfc/rfc9051"
    ]
   },
   {
    "resumo": "IMAP com TLS",
    "pergunta": "A porta padrão do IMAP com TLS desde o início da conexão (IMAPS) é a:",
    "opcoes": [
     "110",
     "143",
     "993",
     "465",
     "995"
    ],
    "resposta": 2,
    "porque": "143 é o IMAP sem TLS implícito, 995 é o POP3S, 110 é o POP3 e 465 é o envio com TLS.",
    "fonte": [
     "oficial",
     "RFC 8314, portas com TLS",
     "https://www.rfc-editor.org/rfc/rfc8314"
    ]
   },
   {
    "resumo": "Servidores autorizados",
    "pergunta": "O mecanismo que publica no DNS quais servidores podem enviar e-mail em nome de um domínio é o:",
    "opcoes": [
     "SPF",
     "DHCP",
     "IMAP",
     "NAT",
     "STARTTLS"
    ],
    "resposta": 0,
    "porque": "O servidor que recebe compara o IP de quem enviou com a lista publicada em um registro TXT.",
    "fonte": [
     "oficial",
     "Antispam.br (NIC.br e CERT.br), greylisting, SPF e DKIM",
     "https://www.antispam.br/admin/"
    ]
   }
  ]
 },
 {
  "id": "t07-ssh",
  "nome": "SSH e acesso remoto",
  "nomeCurto": "SSH",
  "importancia": 3,
  "prioridade": "média",
  "frase": "O SSH abre um terminal em outra máquina com tudo criptografado, substituindo o Telnet, que manda até a senha em texto aberto.",
  "explicacao": "\n<p>Administrar um servidor não exige estar na frente dele. O <b>SSH</b> (Secure Shell) abre uma linha de comando remota pela porta <b>22/TCP</b>. Antes dele existia o <b>Telnet</b> (porta 23), que faz a mesma coisa sem criptografia: quem capturasse o tráfego lia a senha. É a diferença entre uma carta lacrada e um cartão-postal.</p>\n<p>Túnel: <b>-L</b> traz uma porta remota para você, <b>-R</b> faz o contrário, <b>-D</b> cria um proxy.</p>\n\n<p>O SSH garante <b>confidencialidade</b> e <b>integridade</b>, e aceita dois jeitos principais de entrar. O primeiro é a senha. O segundo é o <b>par de chaves</b>: a chave <b>privada</b> fica só com você, e a <b>pública</b> vai para o servidor, no arquivo <code>~/.ssh/authorized_keys</code>. É como instalar a fechadura (pública) na porta e guardar a única chave (privada) no bolso. É mais seguro que senha, porque não há o que adivinhar.</p>\n\n<p>Além do terminal, o SSH faz <b>tunelamento</b> (redirecionamento de portas): carrega o tráfego de outro serviço por dentro da conexão criptografada. Ele também é a base do <b>SFTP</b> e do <b>SCP</b>, usados para copiar arquivos.</p>\n<p>Porta diferente: <code>ssh -p 2222 usuario@servidor</code>. Já no scp é <code>-P</code>, maiúsculo.</p>\n\n<p>No Linux o servidor é o <b>sshd</b>, do pacote <code>openssh-server</code>, configurado em <code>/etc/ssh/sshd_config</code>. Para acesso remoto com tela gráfica no Windows, o protocolo é outro: o <b>RDP</b>, porta 3389.</p>\n<p><b>known_hosts</b> guarda a identidade dos servidores. Se ela muda, aparece aviso de possível homem no meio. Tipos de chave: <b>ed25519</b> (recomendada), RSA, ECDSA.</p>\n<p><b>fail2ban</b> bloqueia o IP depois de várias tentativas erradas. <b>VNC</b> (porta 5900) mostra a tela em qualquer sistema. O <b>PuTTY</b> é cliente SSH para Windows, que hoje já traz o comando ssh.</p>",
  "tabela": {
   "titulo": "Acesso remoto",
   "colunas": [
    "",
    "SSH",
    "Telnet",
    "RDP"
   ],
   "linhas": [
    [
     "Porta",
     "22",
     "23",
     "3389"
    ],
    [
     "Criptografia",
     "Sim",
     "Não",
     "Sim"
    ],
    [
     "Interface",
     "Terminal",
     "Terminal",
     "Gráfica"
    ],
    [
     "Uso típico",
     "Linux, switches, roteadores",
     "Legado, teste de porta",
     "Windows"
    ]
   ]
  },
  "exemplo": "<p>Configurando acesso por chave: <code>ssh-keygen</code> cria o par, <code>ssh-copy-id ana@10.0.0.5</code> envia a chave pública e <code>ssh ana@10.0.0.5</code> entra sem pedir a senha da conta. Depois, em <code>/etc/ssh/sshd_config</code>, define-se <code>PermitRootLogin no</code> e <code>PasswordAuthentication no</code>, e o serviço é reiniciado com <code>systemctl restart ssh</code>. Resultado: ninguém entra direto como root nem tentando senhas.</p>",
  "decorar": [
   "SSH 22/TCP, Telnet 23/TCP, RDP 3389.",
   "Pública no servidor, privada com você.",
   "sshd_config configura o servidor. ssh_config configura o cliente.",
   "SFTP e SCP rodam sobre SSH."
  ],
  "pegadinhas": [
   "\"SSH usa exclusivamente UDP\". Errado, usa TCP.",
   "\"SSH só transfere arquivos\". Errado, a função principal é acesso remoto.",
   "\"SSH aceita apenas senha\" ou \"não permite túnel\". Ambas erradas.",
   "Colocar a chave privada no servidor. O que vai para lá é a pública."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>A mesma senha, dois caminhos</figcaption><div class=\"cards\"><div class=\"cd vm\"><b>Telnet, porta 23</b><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><b>Você</b></div><div class=\"setas\"><div class=\"lin d vm\"><span>root / gato123</span></div><div class=\"meio vm\">cartão-postal</div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><b>Servidor</b></div></div></div><div class=\"cd vd\"><b>SSH, porta 22</b><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><b>Você</b></div><div class=\"setas\"><div class=\"lin d vd\"><span>k7#pZ!0q</span></div><div class=\"meio vd\">carta lacrada</div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><b>Servidor</b></div></div></div></div></figure>"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Entrando com par de chaves</figcaption><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"8\" cy=\"12\" r=\"4\"/><path d=\"M12 12h9M18 12v4M15 12v3\"/></svg><b>Seu PC</b><span>chave privada, nunca sai daqui</span></div><div class=\"setas\"><div class=\"lin d \"><span>quero entrar</span></div><div class=\"lin e am\"><span>prove: assine isto</span></div><div class=\"lin d \"><span>assinado com a privada</span></div><div class=\"lin e vd\"><span>confere com a pública, entre</span></div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"5\" y=\"11\" width=\"14\" height=\"9\" rx=\"1.5\"/><path d=\"M8 11V8a4 4 0 0 1 8 0v3\"/></svg><b>Servidor</b><span>chave pública em authorized_keys</span></div></div><p class=\"leg\">A chave privada nunca viaja pela rede. Só a prova de que você a tem.</p></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Túnel: outro serviço por dentro do SSH</figcaption><div class=\"fluxo\"><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><div><b>Programa sem proteção</b><span>conecta na porta local 8080</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"5\" y=\"11\" width=\"14\" height=\"9\" rx=\"1.5\"/><path d=\"M8 11V8a4 4 0 0 1 8 0v3\"/></svg><div><b>Túnel SSH, porta 22</b><span>tudo criptografado</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><div><b>Serviço interno</b><span>recebe como se fosse local</span></div></div></div></figure>"
   ]
  ],
  "fontes": [
   [
    "oficial",
    "RFC 4251, arquitetura do SSH",
    "https://www.rfc-editor.org/rfc/rfc4251"
   ],
   [
    "oficial",
    "OpenSSH, manual do ssh",
    "https://man.openbsd.org/ssh"
   ],
   [
    "oficial",
    "OpenSSH, manual do scp",
    "https://man.openbsd.org/scp"
   ],
   [
    "oficial",
    "OpenSSH, manual do sshd_config",
    "https://man.openbsd.org/sshd_config"
   ],
   [
    "educação",
    "Manual do Administrador Debian, acesso remoto",
    "https://debian-handbook.info/browse/pt-BR/stable/sect.remote-login.html"
   ],
   [
    "concurso",
    "Gran Concursos, protocolos de rede",
    "https://blog.grancursosonline.com.br/protocolo-de-rede-conceito-funcao-e-exemplos/"
   ]
  ],
  "conferido": "26/12/2026",
  "termos": [
   [
    "FTP",
    "protocolo de transferência de arquivos",
    "t07-ftp"
   ],
   [
    "Criptografia",
    "embaralhar os dados para que só quem tem a chave consiga ler",
    "t11-cripto"
   ]
  ],
  "videos": [
   {
    "id": "e4Yt-UlsJG4",
    "titulo": "SSH, Dicionário do Programador",
    "canal": "Código Fonte TV",
    "tempo": "11 min",
    "ano": 2024,
    "topicos": [
     "t04-remoto",
     "t07-ssh"
    ],
    "mostra": "O que é o SSH, a porta e o uso de chaves."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FURG 2024, Técnico de TI Serviços de Rede",
    "numero": 18,
    "resumo": "Afirmativa correta sobre SSH",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Aviso de identidade",
    "pergunta": "Ao conectar por SSH a um servidor já conhecido, o cliente avisa que a identidade do servidor mudou. A atitude correta é:",
    "opcoes": [
     "desativar o firewall e tentar de novo",
     "confirmar com o administrador se o servidor foi trocado antes de continuar",
     "apagar a chave privada e continuar sem verificar",
     "usar Telnet para fugir do aviso",
     "enviar a senha por e-mail ao administrador"
    ],
    "resposta": 1,
    "porque": "O known_hosts guarda a identidade. A mudança pode ser reinstalação ou um homem no meio.",
    "fonte": [
     "oficial",
     "OpenSSH, manual do ssh",
     "https://man.openbsd.org/ssh"
    ]
   },
   {
    "resumo": "Porta diferente no scp",
    "pergunta": "O SSH de um servidor atende na porta 2222. O comando correto para copiar um arquivo com scp é:",
    "opcoes": [
     "ssh -P 2222 dados.txt ana@servidor:/tmp",
     "scp --port=22 dados.txt ana@servidor:/tmp",
     "scp -p 2222 dados.txt ana@servidor:/tmp",
     "scp -P 2222 dados.txt ana@servidor:/tmp",
     "scp dados.txt:2222 ana@servidor"
    ],
    "resposta": 3,
    "porque": "No ssh a porta é -p minúsculo. No scp é -P maiúsculo, porque o -p preserva datas e permissões.",
    "fonte": [
     "oficial",
     "OpenSSH, manual do scp",
     "https://man.openbsd.org/scp"
    ]
   },
   {
    "resumo": "Entrar com chave",
    "pergunta": "Um administrador quer entrar em um servidor Linux por SSH usando um par de chaves. Na configuração padrão do OpenSSH, o que deve ficar no arquivo ~/.ssh/authorized_keys do servidor é:",
    "opcoes": [
     "a chave privada do administrador",
     "a senha do administrador, criptografada",
     "a chave privada do servidor",
     "a chave pública do administrador",
     "o endereço MAC do cliente"
    ],
    "resposta": 3,
    "porque": "A chave pública vai para o servidor. A privada nunca sai da máquina de quem se conecta.",
    "fonte": [
     "oficial",
     "OpenSSH, manual do sshd_config",
     "https://man.openbsd.org/sshd_config"
    ]
   },
   {
    "resumo": "Túnel com SSH",
    "pergunta": "O comando <code>ssh -L 8080:intranet:80 ana@servidor</code> faz com que:",
    "opcoes": [
     "o servidor passe a atender SSH na porta 8080",
     "a porta 8080 do computador local seja encaminhada, pelo servidor, à porta 80 da máquina intranet",
     "a porta 80 do computador local seja bloqueada",
     "o arquivo intranet seja copiado para o servidor",
     "a máquina intranet acesse a porta 8080 da internet"
    ],
    "resposta": 1,
    "porque": "A opção -L escuta em uma porta local e leva o tráfego, criptografado até o servidor, ao destino indicado.",
    "fonte": [
     "oficial",
     "OpenSSH, manual do ssh",
     "https://man.openbsd.org/ssh"
    ]
   },
   {
    "resumo": "Bloquear o root",
    "pergunta": "Para impedir que o usuário root entre diretamente por SSH, o administrador deve, no arquivo sshd_config, usar:",
    "opcoes": [
     "PasswordAuthentication yes",
     "Port 23",
     "PermitRootLogin yes",
     "PermitRootLogin no",
     "AllowUsers root"
    ],
    "resposta": 3,
    "porque": "O administrador entra com sua conta e usa sudo quando precisar. Depois da mudança, o serviço deve ser recarregado.",
    "fonte": [
     "oficial",
     "OpenSSH, manual do sshd_config",
     "https://man.openbsd.org/sshd_config"
    ]
   }
  ]
 },
 {
  "id": "t07-ftp",
  "nome": "FTP, FTPS e SFTP",
  "nomeCurto": "FTP e SFTP",
  "importancia": 3,
  "prioridade": "média",
  "frase": "O FTP transfere arquivos sem proteção; FTPS é FTP com TLS, e SFTP é outro protocolo, que roda dentro do SSH.",
  "explicacao": "\n<p>O <b>FTP</b> (File Transfer Protocol) existe só para copiar arquivos entre cliente e servidor. Sua característica mais cobrada é usar <b>duas conexões TCP</b>. A de <b>controle</b>, na porta <b>21</b>, leva os comandos (\"liste a pasta\", \"quero este arquivo\"). A de <b>dados</b> leva o arquivo em si e, no modo ativo, usa a porta <b>20</b>.</p>\n\n<p>A diferença entre os modos é <b>quem abre a conexão de dados</b>. No modo <b>ativo</b>, o servidor liga de volta para o cliente a partir da porta 20, e o firewall do cliente costuma bloquear, porque parece alguém de fora tentando entrar. No modo <b>passivo</b>, o servidor informa uma porta alta e o próprio cliente conecta nela. Por isso o passivo é o que funciona atrás de firewall e NAT.</p>\n\n<p>O FTP manda usuário, senha e arquivos em <b>texto aberto</b>. Há duas soluções de nomes parecidos. O <b>FTPS</b> é o próprio FTP com uma camada <b>TLS</b>, a mesma ideia do HTTPS. O <b>SFTP</b> (SSH File Transfer Protocol) não é FTP: é um protocolo diferente, que trafega em <b>uma única conexão</b> SSH na porta <b>22</b>. Por ter uma porta só, é bem mais simples de liberar no firewall.</p>\n<p><b>FTP anônimo</b>: usuário anonymous, sem senha verdadeira. Modos de transferência: <b>ASCII</b> (texto) e <b>binário</b> (programas, imagens). Trocar corrompe o arquivo.</p>\n<p><b>FTPS implícito</b> usa a 990 e já começa criptografado. O <b>explícito</b> começa na 21 e pede TLS. <b>rsync</b> copia só as diferenças. <code>scp arquivo usuario@servidor:/pasta</code> copia por SSH.</p>\n\n<p>Existe ainda o <b>TFTP</b>, uma versão mínima em UDP, porta 69, sem usuário nem senha. Serve para enviar firmware a equipamentos e dar boot pela rede.</p>\n<p>Comandos: <b>mput</b> e <b>mget</b> para vários, <b>cd</b>, <b>pwd</b>, <b>bye</b>. Servidores no Linux: <b>vsftpd</b> e ProFTPD. Cliente gráfico: FileZilla.</p>",
  "sequencia": {
   "titulo": "FTP em modo passivo",
   "atores": [
    "Cliente",
    "Servidor"
   ],
   "msgs": [
    [
     0,
     1,
     "Controle na 21: usuário e senha"
    ],
    [
     0,
     1,
     "PASV: quero modo passivo"
    ],
    [
     1,
     0,
     "Conecte na minha porta 50100"
    ],
    [
     0,
     1,
     "Abre dados na 50100"
    ],
    [
     1,
     0,
     "Envia o arquivo"
    ]
   ]
  },
  "tabela": {
   "titulo": "Não confunda",
   "colunas": [
    "",
    "FTP",
    "FTPS",
    "SFTP",
    "TFTP"
   ],
   "linhas": [
    [
     "Baseado em",
     "FTP",
     "FTP + TLS",
     "SSH",
     "Protocolo próprio"
    ],
    [
     "Porta",
     "21 e 20",
     "21 ou 990",
     "22",
     "69"
    ],
    [
     "Transporte",
     "TCP",
     "TCP",
     "TCP",
     "UDP"
    ],
    [
     "Criptografa",
     "Não",
     "Sim",
     "Sim",
     "Não"
    ],
    [
     "Pede login",
     "Sim (ou anônimo)",
     "Sim",
     "Sim",
     "Não"
    ]
   ]
  },
  "exemplo": "<p>Um setor precisa enviar planilhas com dados pessoais para um servidor Linux todos os dias. FTP está fora de questão, porque a senha viaja aberta. Como o servidor já tem SSH, basta usar SFTP: <code>sftp ana@10.0.0.5</code>, depois <code>put planilha.xlsx</code> para enviar ou <code>get relatorio.pdf</code> para baixar. No firewall, só a porta 22.</p>",
  "decorar": [
   "21 = controle (comandos). 20 = dados no modo ativo.",
   "Ativo: o servidor conecta no cliente. Passivo: o cliente conecta no servidor.",
   "FTPS tem o S no fim, de SSL/TLS, igual ao HTTPS. SFTP tem o S na frente, de SSH.",
   "Comandos: put envia, get baixa, ls lista."
  ],
  "pegadinhas": [
   "\"SFTP é o FTP com TLS\". Não, esse é o FTPS.",
   "Trocar 20 por 21. Controle é 21.",
   "Usar 22 ou 23 como porta do FTP. São SSH e Telnet.",
   "Dizer que o TFTP usa TCP ou pede autenticação."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Uma conversa, duas conexões</figcaption><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><b>Cliente</b></div><div class=\"setas\"><div class=\"lin d am\"><span><b>21</b> controle: usuário, senha, comandos</span></div><div class=\"lin e \"><span><b>20</b> dados: o arquivo (modo ativo)</span></div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><b>Servidor FTP</b></div></div><p class=\"leg\">Como pedir pelo telefone e receber pela porta: um canal para falar, outro para entregar.</p></figure>"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>Quem abre a conexão de dados?</figcaption><div class=\"cards\"><div class=\"cd vm\"><b>Ativo</b><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><b>Cliente</b></div><div class=\"setas\"><div class=\"lin d \"><span>controle, 21</span></div><div class=\"lin x vm\"><span>dados, sai da 20 e <b>entra</b> no cliente</span></div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><b>Servidor</b></div></div><span>O firewall do cliente costuma bloquear.</span></div><div class=\"cd vd\"><b>Passivo</b><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><b>Cliente</b></div><div class=\"setas\"><div class=\"lin d \"><span>controle, 21</span></div><div class=\"lin d vd\"><span>dados, <b>sai</b> do cliente para porta alta</span></div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><b>Servidor</b></div></div><span>Só há saída, então passa.</span></div></div></figure>"
   ],
   [
    1,
    "seq"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>O que tem dentro de cada um</figcaption><div class=\"cards\"><div class=\"cd vm\"><b>FTP</b><div class=\"pilha\"><div class=\"\"><b>FTP</b><span><em>21 e 20</em></span></div><div class=\"cz\"><b>TCP</b><span><em class=\"alerta\">sem proteção</em></span></div></div></div><div class=\"cd vd\"><b>FTPS</b><div class=\"pilha\"><div class=\"\"><b>FTP</b><span><em>mesmo protocolo</em></span></div><div class=\"vd\"><b>TLS</b><span><em>protege</em></span></div><div class=\"cz\"><b>TCP</b><span><em>21 ou 990</em></span></div></div></div><div class=\"cd vd\"><b>SFTP</b><div class=\"pilha\"><div class=\"rx\"><b>SFTP</b><span><em>outro protocolo</em></span></div><div class=\"vd\"><b>SSH</b><span><em>protege</em></span></div><div class=\"cz\"><b>TCP</b><span><em>só a 22</em></span></div></div></div></div></figure>"
   ]
  ],
  "fontes": [
   [
    "oficial",
    "RFC 959, FTP",
    "https://www.rfc-editor.org/rfc/rfc959"
   ],
   [
    "oficial",
    "RFC 4217, FTP com TLS",
    "https://www.rfc-editor.org/rfc/rfc4217"
   ],
   [
    "oficial",
    "RFC 1350, TFTP",
    "https://www.rfc-editor.org/rfc/rfc1350"
   ],
   [
    "oficial",
    "IANA, registro de portas e serviços",
    "https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml"
   ],
   [
    "oficial",
    "OpenSSH, manual do scp",
    "https://man.openbsd.org/scp"
   ],
   [
    "concurso",
    "Gran Concursos, protocolos de rede",
    "https://blog.grancursosonline.com.br/protocolo-de-rede-conceito-funcao-e-exemplos/"
   ]
  ],
  "conferido": "26/12/2026",
  "termos": [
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
    "id": "C_EE0qoREUM",
    "titulo": "Protocolo FTP",
    "canal": "Bóson Treinamentos",
    "tempo": "21 min",
    "ano": 2018,
    "topicos": [
     "t07-ftp"
    ],
    "mostra": "Portas 20 e 21, modo ativo e modo passivo."
   },
   {
    "id": "-9S_kVeikU4",
    "titulo": "FTP, SFTP e FTPS",
    "canal": "TekZoom",
    "tempo": "9 min",
    "ano": 2022,
    "topicos": [
     "t07-ftp"
    ],
    "mostra": "As versões seguras da transferência de arquivos."
   }
  ],
  "jaCaiu": [
   {
    "origem": "UFV 2023, Técnico de TI",
    "numero": 17,
    "resumo": "Portas de HTTP, HTTPS e FTP",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Arquivo corrompido no FTP",
    "pergunta": "Um programa executável transferido por FTP chegou corrompido, mas os arquivos de texto chegaram bem. A causa provável é o uso do modo:",
    "opcoes": [
     "binário para um arquivo binário",
     "anônimo com senha vazia",
     "passivo atrás de um firewall",
     "ativo com a porta 20 liberada",
     "ASCII para um arquivo binário"
    ],
    "resposta": 4,
    "porque": "O modo ASCII altera as quebras de linha e estraga programas e imagens.",
    "fonte": [
     "oficial",
     "RFC 959, FTP",
     "https://www.rfc-editor.org/rfc/rfc959"
    ]
   },
   {
    "resumo": "FTPS implícito",
    "pergunta": "No FTPS implícito, a conexão já começa criptografada. A porta padrão de controle usada nesse modo é a:",
    "opcoes": [
     "21",
     "22",
     "443",
     "990",
     "69"
    ],
    "resposta": 3,
    "porque": "O FTPS explícito começa na 21 e pede TLS. A 22 é do SFTP e a 69 do TFTP.",
    "fonte": [
     "oficial",
     "IANA, registro de portas e serviços",
     "https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml"
    ]
   },
   {
    "resumo": "Modo passivo",
    "pergunta": "Um cliente atrás de um firewall entra no servidor FTP, mas a lista de arquivos não carrega, porque o servidor tenta abrir a conexão de dados até o cliente. A solução usual é:",
    "opcoes": [
     "usar o modo passivo, em que o cliente abre a conexão de dados",
     "usar o modo ativo na porta 21",
     "trocar o TCP pelo UDP",
     "mudar a transferência de binário para ASCII",
     "abrir a porta 69 no cliente"
    ],
    "resposta": 0,
    "porque": "Com o comando PASV, o servidor informa uma porta e espera. As duas conexões saem do cliente, o que o firewall costuma permitir.",
    "fonte": [
     "oficial",
     "RFC 959, FTP",
     "https://www.rfc-editor.org/rfc/rfc959"
    ]
   },
   {
    "resumo": "Características do TFTP",
    "pergunta": "Sobre o TFTP, usado para carregar configurações em equipamentos de rede, é correto afirmar que ele:",
    "opcoes": [
     "usa TCP nas portas 20 e 21",
     "criptografa os dados com TLS",
     "usa UDP e não pede usuário nem senha",
     "exige certificado digital do cliente",
     "é o FTP que passa por dentro do SSH"
    ],
    "resposta": 2,
    "porque": "O TFTP é mínimo: começa na porta 69 do UDP e não tem autenticação. O que passa pelo SSH é o SFTP.",
    "fonte": [
     "oficial",
     "RFC 1350, TFTP",
     "https://www.rfc-editor.org/rfc/rfc1350"
    ]
   },
   {
    "resumo": "Só a porta 22",
    "pergunta": "O firewall libera apenas a porta 22 até um servidor. Para transferir arquivos com criptografia nessa condição, usa-se o:",
    "opcoes": [
     "FTP ativo",
     "SFTP",
     "FTPS implícito",
     "TFTP",
     "HTTP"
    ],
    "resposta": 1,
    "porque": "O SFTP funciona dentro do SSH, então basta a porta 22. O FTPS é o FTP com TLS e usa outras portas.",
    "fonte": [
     "oficial",
     "OpenSSH, manual do scp",
     "https://man.openbsd.org/scp"
    ]
   }
  ]
 },
 {
  "id": "t07-compart",
  "nome": "Compartilhamento de arquivos e impressoras",
  "nomeCurto": "Arquivos e impressoras",
  "importancia": 4,
  "prioridade": "média",
  "frase": "SMB compartilha pastas e impressoras no mundo Windows, NFS no mundo Linux, e o Samba faz os dois conversarem.",
  "explicacao": "\n<p>Compartilhar é deixar uma pasta ou impressora de uma máquina disponível para outras. Diferente do FTP, em que você copia o arquivo, aqui a pasta remota aparece como se fosse <b>local</b>: no Windows vira uma unidade (Z:), no Linux é <b>montada</b> em um diretório.</p>\n\n<p>O <b>SMB</b> é o protocolo das redes Windows, na porta <b>445/TCP</b>. <b>CIFS</b> é o nome de uma versão antiga dele. O <b>Samba</b> é o programa que faz um servidor Linux falar SMB, e sua configuração fica em <code>/etc/samba/smb.conf</code>. O <b>NFS</b> é o equivalente nativo entre máquinas Linux e Unix, porta <b>2049</b>, com as pastas listadas em <code>/etc/exports</code>.</p>\n<p>Nome <b>UNC</b>: \\\\servidor\\pasta. Com <b>$</b> no fim, o compartilhamento fica oculto (C$). No Linux: <code>mount -t cifs</code> para SMB, <code>mount -t nfs</code> para NFS, e /etc/fstab para montar ao ligar.</p>\n<p><b>root_squash</b>, no NFS, impede que o root do cliente seja root no servidor.</p>\n\n<p>No Windows existem <b>duas camadas de permissão</b>, e as duas valem. A de <b>compartilhamento</b> só age em quem chega pela rede. A <b>NTFS</b> fica no disco e age sempre. Pela rede, vale a <b>mais restritiva</b> entre as duas. No Samba a lógica é a mesma: além do que diz o smb.conf, o usuário precisa ter permissão no sistema de arquivos do Linux.</p>\n\n<p>Para impressoras, o <b>servidor de impressão</b> recebe os trabalhos, organiza a <b>fila</b> (spooler) e distribui os drivers. No Linux quem faz isso é o <b>CUPS</b>, com o protocolo <b>IPP</b> na porta <b>631</b>. Muitas impressoras de rede também aceitam impressão direta (RAW) na porta <b>9100</b>.</p>\n\n<p>Em redes maiores, usuários e pastas ficam centralizados em um domínio <b>Active Directory</b> (ou Samba no papel de controlador de domínio). Isso permite <b>perfis móveis</b>: a área de trabalho acompanha o usuário em qualquer máquina.</p>\n<p>Mapear no Windows: <code>net use Z: \\\\servidor\\pasta</code>. <b>SMBv1</b> é inseguro e deve ficar desligado. Foi por ele que o WannaCry se espalhou.</p>\n<p><b>testparm</b> confere o smb.conf. <b>smbpasswd</b> cria a senha do Samba. <code>exportfs -a</code> aplica o /etc/exports. <b>iSCSI</b> (porta 3260) entrega disco em bloco pela rede, usado em SAN.</p>",
  "tabela": {
   "titulo": "SMB x NFS",
   "colunas": [
    "",
    "SMB / Samba",
    "NFS"
   ],
   "linhas": [
    [
     "Ambiente típico",
     "Windows e misto",
     "Linux e Unix"
    ],
    [
     "Porta",
     "445",
     "2049"
    ],
    [
     "Configuração no Linux",
     "/etc/samba/smb.conf",
     "/etc/exports"
    ],
    [
     "Caminho",
     "\\\\servidor\\pasta",
     "servidor:/pasta"
    ],
    [
     "Impressoras",
     "Sim",
     "Não"
    ]
   ]
  },
  "exemplo": "<p>Pasta \"Notas\" no Windows. Compartilhamento: grupo Professores com <b>Leitura</b>. NTFS: grupo Professores com <b>Modificar</b>. Pela rede, o professor só <b>lê</b>, porque vale a mais restritiva. Sentado no próprio servidor, ele <b>modifica</b>, porque a permissão de compartilhamento não age localmente.</p>",
  "decorar": [
   "SMB 445, NFS 2049, IPP 631, RAW 9100.",
   "Pela rede vale a permissão mais restritiva entre compartilhamento e NTFS.",
   "Samba: smb.conf. NFS: exports. Impressão no Linux: CUPS.",
   "NAS entrega arquivos pela rede (NFS, SMB). SAN entrega blocos de disco. DAS é ligado direto no servidor."
  ],
  "pegadinhas": [
   "\"Access Denied\" com o Samba no ar: não é serviço parado, é permissão, muitas vezes no sistema de arquivos.",
   "Achar que a permissão de compartilhamento vale para quem está na própria máquina.",
   "Confundir NAS com SAN.",
   "Usar conta local em cada um dos 50 PCs em vez de centralizar."
  ],
  "figuras": [
   [
    1,
    "<figure class=\"fig\"><figcaption>O Samba como tradutor</figcaption><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><b>PCs Windows</b><span>falam SMB</span></div><div class=\"setas\"><div class=\"lin d \"><span>\\\\servidor\\notas</span></div><div class=\"lin e vd\"><span>arquivos e impressoras, <b>445</b></span></div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><b>Servidor Linux</b><span>Samba, smb.conf</span></div></div><p class=\"leg\">Entre dois Linux o caminho natural é o NFS, porta 2049.</p></figure>"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>Pela rede, dois portões em sequência</figcaption><div class=\"fluxo\"><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4.500 3.500-7 8-7s8 2.500 8 7\"/></svg><div><b>Professor</b><span>chega pela rede</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 5h18v14H3zM3 9.700h18M3 14.300h18M9 5v4.700M15 5v4.700M6 9.700v4.600M12 9.700v4.600M18 9.700v4.600M9 14.300V19M15 14.300V19\"/></svg><div><b>Compartilhamento</b><span>Leitura</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 5h18v14H3zM3 9.700h18M3 14.300h18M9 5v4.700M15 5v4.700M6 9.700v4.600M12 9.700v4.600M18 9.700v4.600M9 14.300V19M15 14.300V19\"/></svg><div><b>NTFS</b><span>Modificar</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 6h6l2 2.500h10V19H3z\"/></svg><div><b>Resultado: Leitura</b><span>vence a mais restritiva</span></div></div></div><p class=\"leg\">Quem está sentado no próprio servidor só passa pelo portão NTFS.</p></figure>"
   ],
   [
    5,
    "<figure class=\"fig\"><figcaption>O caminho da impressão</figcaption><div class=\"fluxo\"><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><div><b>PCs</b><span>enviam os trabalhos</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><div><b>Servidor de impressão</b><span>fila (spooler) e drivers</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M7 9V3h10v6M7 17H4v-7h16v7h-3\"/><rect x=\"7\" y=\"14\" width=\"10\" height=\"7\"/></svg><div><b>Impressora</b><span>imprime um por vez</span></div></div></div><p class=\"leg\">Se a fila trava, reiniciar o serviço de spooler costuma resolver.</p></figure>"
   ],
   [
    6,
    "<figure class=\"fig\"><figcaption>DAS, NAS e SAN</figcaption><div class=\"cards\"><div class=\"cd \"><b>DAS</b><div class=\"fluxo\"><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><div><b>Um servidor</b><span>cabo direto</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><ellipse cx=\"12\" cy=\"6\" rx=\"8\" ry=\"3\"/><path d=\"M4 6v12c0 1.700 3.600 3 8 3s8-1.300 8-3V6M4 12c0 1.700 3.600 3 8 3s8-1.300 8-3\"/></svg><div><b>Discos</b></div></div></div></div><div class=\"cd \"><b>NAS</b><div class=\"fluxo\"><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><div><b>Vários PCs</b><span>rede comum: NFS, SMB</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 6h6l2 2.500h10V19H3z\"/></svg><div><b>Entrega arquivos</b></div></div></div></div><div class=\"cd \"><b>SAN</b><div class=\"fluxo\"><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><div><b>Vários servidores</b><span>rede dedicada: fibra, iSCSI</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><ellipse cx=\"12\" cy=\"6\" rx=\"8\" ry=\"3\"/><path d=\"M4 6v12c0 1.700 3.600 3 8 3s8-1.300 8-3V6M4 12c0 1.700 3.600 3 8 3s8-1.300 8-3\"/></svg><div><b>Entrega blocos</b></div></div></div></div></div></figure>"
   ]
  ],
  "fontes": [
   [
    "oficial",
    "Microsoft Learn, permissões de compartilhamento e NTFS",
    "https://learn.microsoft.com/pt-br/previous-versions/windows/it-pro/windows-server-2003/cc780823(v=ws.10)"
   ],
   [
    "oficial",
    "Microsoft Learn, compartilhamentos ocultos",
    "https://learn.microsoft.com/pt-br/troubleshoot/windows-server/networking/remove-administrative-shares"
   ],
   [
    "oficial",
    "Microsoft Learn, SMB",
    "https://learn.microsoft.com/pt-br/windows-server/storage/file-server/file-server-smb-overview"
   ],
   [
    "oficial",
    "Debian, manual do fstab",
    "https://manpages.debian.org/bookworm/mount/fstab.5.en.html"
   ],
   [
    "educação",
    "Manual do Administrador Debian, NFS",
    "https://debian-handbook.info/browse/pt-BR/stable/sect.nfs-file-server.html"
   ],
   [
    "educação",
    "Manual do Administrador Debian, Samba",
    "https://debian-handbook.info/browse/pt-BR/stable/sect.windows-file-server-with-samba.html"
   ],
   [
    "oficial",
    "CUPS, impressoras de rede",
    "https://www.cups.org/doc/network.html"
   ],
   [
    "oficial",
    "CISA, alerta sobre o WannaCry",
    "https://www.cisa.gov/news-events/alerts/2017/05/12/indicators-associated-wannacry-ransomware"
   ],
   [
    "concurso",
    "Gran Concursos, DAS, NAS e SAN",
    "https://blog.grancursosonline.com.br/meios-de-armazenamento-das-nas-e-san/"
   ]
  ],
  "conferido": "26/12/2026",
  "videos": [
   {
    "id": "Si7BWcUOT0U",
    "titulo": "Protocolos SMB e NFS",
    "canal": "Assuntos sobre tecnologia para concursos públicos",
    "tempo": "5 min",
    "ano": 2025,
    "topicos": [
     "t07-compart"
    ],
    "mostra": "Compartilhamento no Windows e no Linux, para concursos."
   },
   {
    "id": "bgdiW9ed_aM",
    "titulo": "Servidor de impressão no Windows Server",
    "canal": "Entre Bits e Bytes",
    "tempo": "16 min",
    "ano": 2022,
    "topicos": [
     "t07-compart"
    ],
    "mostra": "Instalação e compartilhamento de impressoras."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFGD 2025, Téc. TI Suporte",
    "numero": 50,
    "resumo": "Solução para um laboratório com 50 PCs",
    "fapec": true,
    "vizinha": "Tema 04"
   },
   {
    "origem": "FURG 2024, Técnico de TI Serviços de Rede",
    "numero": 19,
    "resumo": "Diferença entre DAS, NAS e SAN",
    "fapec": false
   },
   {
    "origem": "UFES 2024, Técnico de TI",
    "numero": 36,
    "resumo": "Access Denied no Samba",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Compartilhamento oculto",
    "pergunta": "No Windows, para que um compartilhamento não apareça na lista da rede, embora continue acessível a quem souber o nome, deve-se:",
    "opcoes": [
     "compactar a pasta antes",
     "colocar # no início do nome",
     "colocar $ no fim do nome",
     "usar somente letras maiúsculas",
     "colocar o nome entre colchetes"
    ],
    "resposta": 2,
    "porque": "É o caso de C$. Esconder não é proteger: as permissões continuam necessárias.",
    "fonte": [
     "oficial",
     "Microsoft Learn, compartilhamentos ocultos",
     "https://learn.microsoft.com/pt-br/troubleshoot/windows-server/networking/remove-administrative-shares"
    ]
   },
   {
    "resumo": "Montar ao ligar",
    "pergunta": "Um servidor Linux deve montar uma pasta NFS toda vez que for ligado. A montagem deve ser registrada no arquivo:",
    "opcoes": [
     "/etc/samba/smb.conf",
     "/etc/fstab",
     "/etc/passwd",
     "/etc/hosts",
     "/etc/exports"
    ],
    "resposta": 1,
    "porque": "O fstab fica no cliente que monta. O exports fica no servidor que compartilha.",
    "fonte": [
     "oficial",
     "Debian, manual do fstab",
     "https://manpages.debian.org/bookworm/mount/fstab.5.en.html"
    ]
   },
   {
    "resumo": "Duas permissões",
    "pergunta": "No Windows, uma pasta tem permissão de compartilhamento Leitura e permissão NTFS Controle total para o mesmo grupo. Pela rede, esse grupo poderá:",
    "opcoes": [
     "ler e alterar",
     "ter controle total",
     "apagar, mas não ler",
     "nem ler nem alterar",
     "apenas ler"
    ],
    "resposta": 4,
    "porque": "No acesso pela rede, vale a mais restritiva das duas, que é Leitura.",
    "fonte": [
     "oficial",
     "Microsoft Learn, permissões de compartilhamento e NTFS",
     "https://learn.microsoft.com/pt-br/previous-versions/windows/it-pro/windows-server-2003/cc780823(v=ws.10)"
    ]
   },
   {
    "resumo": "Porta do SMB na internet",
    "pergunta": "Depois de ataques como o WannaCry, uma medida recomendada é bloquear, na borda da rede com a internet, a porta usada pelo SMB, que é a:",
    "opcoes": [
     "22/TCP",
     "53/UDP",
     "445/TCP",
     "443/TCP",
     "993/TCP"
    ],
    "resposta": 2,
    "porque": "O WannaCry se espalhava por uma falha do SMB. Compartilhamento de arquivos não deve ficar exposto à internet.",
    "fonte": [
     "oficial",
     "CISA, alerta sobre o WannaCry",
     "https://www.cisa.gov/news-events/alerts/2017/05/12/indicators-associated-wannacry-ransomware"
    ]
   },
   {
    "resumo": "Pastas oferecidas por NFS",
    "pergunta": "Em um servidor Linux, as pastas oferecidas por NFS e os computadores que podem acessá-las são definidos em:",
    "opcoes": [
     "/etc/exports",
     "/etc/fstab",
     "/etc/samba/smb.conf",
     "/etc/passwd",
     "/etc/resolv.conf"
    ],
    "resposta": 0,
    "porque": "O exports fica no servidor. O fstab é usado no cliente, para montar a pasta ao ligar.",
    "fonte": [
     "educação",
     "Manual do Administrador Debian, NFS",
     "https://debian-handbook.info/browse/pt-BR/stable/sect.nfs-file-server.html"
    ]
   }
  ]
 },
 {
  "id": "t07-acesso",
  "nome": "Controle de acesso a recursos de rede",
  "nomeCurto": "Controle de acesso",
  "importancia": 4,
  "prioridade": "média",
  "frase": "Primeiro o sistema confirma quem você é (autenticação), depois decide o que você pode fazer (autorização).",
  "explicacao": "\n<p>Pense em um prédio com crachá. Mostrar o crachá na portaria é <b>autenticação</b>: provar quem você é. O crachá abrir só o 3º andar é <b>autorização</b>: definir o que você pode. A câmera que registra tudo é a <b>auditoria</b> (accounting). Os três juntos formam o <b>AAA</b>. A ordem importa: não dá para autorizar alguém sem saber quem é.</p>\n\n<p>A autorização costuma seguir um modelo. No <b>DAC</b> (discricionário), o dono do arquivo decide quem acessa: é o padrão do Linux e do Windows. No <b>MAC</b> (obrigatório), quem decide é uma política do sistema, e nem o dono pode mudar: é o caso do SELinux. No <b>RBAC</b>, a permissão vem do <b>papel</b> da pessoa, como \"secretaria\" ou \"professor\". Seja qual for, aplica-se o <b>menor privilégio</b>: dar só o necessário.</p>\n\n<p>No Linux o DAC aparece como <code>rwxr-x---</code>, sempre na ordem <b>dono, grupo, outros</b>. Cada letra vale um número: r=4, w=2, x=1. Em um <b>diretório</b>, o x não é \"executar\", e sim <b>entrar</b> nele.</p>\n\n<p>Na rede, a identidade fica centralizada. O <b>LDAP</b> (porta 389) é o protocolo de consulta ao diretório de usuários, usado pelo <b>Active Directory</b>. O <b>Kerberos</b> (porta 88) autentica no domínio usando tíquetes. O <b>RADIUS</b> (portas 1812 e 1813) autentica quem quer entrar na rede, como no Wi-Fi corporativo, junto com o padrão <b>802.1X</b>.</p>\n<p><b>TACACS+</b> usa TCP 49, separa os três As e protege <b>todo o corpo</b> da mensagem (o cabeçalho fica visível). O <b>RADIUS</b> usa UDP e esconde só a senha. <b>NAC</b> confere o estado do computador antes de deixar entrar na rede.</p>\n<p>Protocolo <b>802.1X</b>: suplicante (cliente), autenticador (switch ou ponto de acesso) e servidor (RADIUS).</p>\n\n<p>O <b>firewall</b> controla o tráfego por regras de IP, porta e protocolo. Muitos firewalls, como o iptables, leem as regras <b>de cima para baixo</b>, e vale a primeira que combinar.</p>\n<p><b>ACL</b> é a lista de quem pode o quê. Em roteador, há um negar tudo escondido no fim. <b>Filtro por MAC</b> é defesa fraca, porque o endereço pode ser falsificado.</p>\n<p><b>Proxy Squid</b> controla quem acessa quais sites e registra tudo.</p>",
  "tabela": {
   "titulo": "Autenticação x autorização",
   "colunas": [
    "",
    "Autenticação",
    "Autorização"
   ],
   "linhas": [
    [
     "Pergunta",
     "Quem é você?",
     "O que você pode?"
    ],
    [
     "Ordem",
     "Primeiro",
     "Depois"
    ],
    [
     "Usa",
     "Senha, biometria, token",
     "Permissões, grupos, papéis"
    ],
    [
     "Erro HTTP",
     "401",
     "403"
    ]
   ]
  },
  "exemplo": "<p>Permissão <code>750</code> na pasta /dados/rh. Dono: 7 = 4+2+1 (lê, grava, entra). Grupo: 5 = 4+1 (lê e entra). Outros: 0 (nada). Em letras: <code>rwxr-x---</code>. Já o <code>777</code> libera tudo para todos e deve ser evitado, mesmo quando \"resolve\" o erro.</p>",
  "decorar": [
   "Autenticação: identidade. Autorização: privilégios. Auditoria: registro.",
   "Linux: dono, grupo, outros. r=4, w=2, x=1.",
   "x em diretório = poder acessar o diretório.",
   "DAC: o dono decide. MAC: o sistema decide. RBAC: o cargo decide.",
   "LDAP 389, LDAPS 636, Kerberos 88, RADIUS 1812/1813."
  ],
  "pegadinhas": [
   "Inverter autenticação e autorização. É a troca mais comum da banca.",
   "MAC (controle de acesso obrigatório) não tem relação com endereço MAC.",
   "Trocar a ordem do Linux: não é \"outros, grupo, dono\".",
   "No iptables, DROP descarta em silêncio e REJECT recusa avisando."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>AAA, sempre nesta ordem</figcaption><div class=\"fluxo\"><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4.500 3.500-7 8-7s8 2.500 8 7\"/></svg><div><b>Autenticação</b><span>quem é você? senha, token, digital</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"8\" cy=\"12\" r=\"4\"/><path d=\"M12 12h9M18 12v4M15 12v3\"/></svg><div><b>Autorização</b><span>o que você pode? permissões</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2 12s4-6.500 10-6.500S22 12 22 12s-4 6.500-10 6.500S2 12 2 12z\"/><circle cx=\"12\" cy=\"12\" r=\"2.8\"/></svg><div><b>Auditoria</b><span>o que você fez? registros</span></div></div></div></figure>"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>Quem decide o acesso?</figcaption><div class=\"cards\"><div class=\"cd \"><b>DAC</b><span>O <b>dono</b> do arquivo.<br>Linux, Windows</span></div><div class=\"cd vm\"><b>MAC</b><span>A <b>política do sistema</b>, nem o dono muda.<br>SELinux</span></div><div class=\"cd vd\"><b>RBAC</b><span>O <b>cargo</b> da pessoa.<br>secretaria, professor</span></div></div></figure>"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Lendo rwxr-x---, que é 750</figcaption><div class=\"partes\"><div class=\"vd\"><code>rwx</code><span>dono<br>4+2+1 = <b>7</b></span></div><div class=\"am\"><code>r-x</code><span>grupo<br>4+0+1 = <b>5</b></span></div><div class=\"vm\"><code>---</code><span>outros<br>0 = <b>0</b></span></div></div><p class=\"leg\">r = 4 ler, w = 2 gravar, x = 1 executar (em pasta, entrar).</p></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Entrando no Wi-Fi corporativo</figcaption><div class=\"fluxo\"><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"7\" y=\"2.5\" width=\"10\" height=\"19\" rx=\"2\"/><path d=\"M11 18.5h2\"/></svg><div><b>Seu aparelho</b><span>envia usuário e senha</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"12\" width=\"18\" height=\"8\" rx=\"1.5\"/><path d=\"M7 16h.01M11 16h.01M8 12V6M16 12V6M5 5a4 4 0 0 1 6 0M13 5a4 4 0 0 1 6 0\"/></svg><div><b>Ponto de acesso</b><span>802.1X: segura a porta até ter resposta</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><div><b>RADIUS</b><span>confere no diretório (AD, LDAP)</span></div></div></div></figure>"
   ],
   [
    6,
    "<figure class=\"fig\"><figcaption>O firewall lê de cima para baixo</figcaption><div class=\"regras\"><div class=\"passa\"><b>1</b> porta 443: aceitar<span>não é, próxima</span></div><div class=\"passa\"><b>2</b> porta 22 da rede interna: aceitar<span>é de fora, próxima</span></div><div class=\"bate\"><b>3</b> porta 22: descartar<span>combinou, para aqui</span></div><div class=\"nunca\"><b>4</b> tudo: aceitar<span>nem chega a ler</span></div></div><p class=\"leg\">Pacote de exemplo: SSH (porta 22) vindo da internet. Trocar a ordem das regras muda o resultado.</p></figure>"
   ]
  ],
  "fontes": [
   [
    "oficial",
    "RFC 8907, TACACS+",
    "https://www.rfc-editor.org/rfc/rfc8907"
   ],
   [
    "oficial",
    "RFC 2865, RADIUS",
    "https://www.rfc-editor.org/rfc/rfc2865"
   ],
   [
    "oficial",
    "RFC 3580, 802.1X com RADIUS",
    "https://www.rfc-editor.org/rfc/rfc3580"
   ],
   [
    "oficial",
    "NIST, controle discricionário (DAC)",
    "https://csrc.nist.gov/glossary/term/discretionary_access_control"
   ],
   [
    "oficial",
    "NIST, controle por papéis (RBAC)",
    "https://csrc.nist.gov/glossary/term/role_based_access_control"
   ],
   [
    "educação",
    "Manual do Administrador Debian, SELinux",
    "https://debian-handbook.info/browse/pt-BR/stable/sect.selinux.html"
   ],
   [
    "educação",
    "Manual do Administrador Debian, permissões",
    "https://debian-handbook.info/browse/pt-BR/stable/sect.rights-management.html"
   ],
   [
    "concurso",
    "Gran Concursos, autenticação e autorização",
    "https://blog.grancursosonline.com.br/autenticacao-e-autorizacao-qual-e-a-diferenca/"
   ]
  ],
  "conferido": "26/12/2026",
  "termos": [
   [
    "Firewall",
    "filtro que libera ou bloqueia o tráfego de rede",
    "t11-defesa"
   ]
  ],
  "videos": [
   {
    "id": "jeXmBbX3o4U",
    "titulo": "AAA: autenticação, autorização e registro",
    "canal": "SegInfoBrasil",
    "tempo": "8 min",
    "ano": 2026,
    "topicos": [
     "t07-acesso"
    ],
    "mostra": "Os três passos do controle de acesso."
   },
   {
    "id": "wqSE6Ce9AQU",
    "titulo": "Listas de controle de acesso em roteadores",
    "canal": "Bruno Wanderley, TI com Açaí",
    "tempo": "13 min",
    "ano": 2020,
    "topicos": [
     "t07-acesso"
    ],
    "mostra": "Como as regras permitem ou bloqueiam o tráfego."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFGD 2025, Téc. TI Suporte",
    "numero": 43,
    "resumo": "Diferença entre autenticação e autorização",
    "fapec": true,
    "vizinha": "Tema 11"
   },
   {
    "origem": "FAPEC, UFGD 2025, Téc. TI Infraestrutura",
    "numero": 29,
    "resumo": "Ordem das permissões DAC no Linux",
    "fapec": true,
    "vizinha": "Tema 04"
   },
   {
    "origem": "UFES 2023, Técnico em TI",
    "numero": 33,
    "resumo": "Interpretar regras de firewall iptables",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "RADIUS e TACACS+",
    "pergunta": "Assinale a alternativa que diferencia corretamente o TACACS+ do RADIUS.",
    "opcoes": [
     "O TACACS+ usa TCP e protege todo o corpo da mensagem, e o RADIUS usa UDP e protege só a senha",
     "O TACACS+ usa UDP e o RADIUS usa ICMP",
     "Os dois são sistemas de arquivos de rede",
     "O RADIUS protege todo o corpo da mensagem e o TACACS+ nada",
     "O TACACS+ não faz autorização e o RADIUS não faz autenticação"
    ],
    "resposta": 0,
    "porque": "O TACACS+ usa a porta TCP 49 e separa autenticação, autorização e auditoria.",
    "fonte": [
     "oficial",
     "RFC 8907, TACACS+",
     "https://www.rfc-editor.org/rfc/rfc8907"
    ]
   },
   {
    "resumo": "Papéis no 802.1X",
    "pergunta": "Um notebook se conecta ao switch, que consulta um servidor RADIUS antes de liberar a porta. No 802.1X, o switch tem o papel de:",
    "opcoes": [
     "autenticador",
     "servidor de autenticação",
     "autoridade certificadora",
     "portal cativo",
     "suplicante"
    ],
    "resposta": 0,
    "porque": "Suplicante é o notebook, autenticador é o switch e o servidor é o RADIUS.",
    "fonte": [
     "oficial",
     "RFC 3580, 802.1X com RADIUS",
     "https://www.rfc-editor.org/rfc/rfc3580"
    ]
   },
   {
    "resumo": "Quem fez o quê",
    "pergunta": "Registrar quais usuários acessaram um sistema, em que horário e o que fizeram corresponde à:",
    "opcoes": [
     "autenticação",
     "autorização",
     "criptografia",
     "auditoria",
     "identificação"
    ],
    "resposta": 3,
    "porque": "Autenticação confirma quem é, autorização define o que pode, e a auditoria registra o que foi feito.",
    "fonte": [
     "concurso",
     "Gran Concursos, autenticação e autorização",
     "https://blog.grancursosonline.com.br/autenticacao-e-autorizacao-qual-e-a-diferenca/"
    ]
   },
   {
    "resumo": "Acesso pelo cargo",
    "pergunta": "Em um sistema, as permissões são dadas aos papéis Secretaria e Coordenação, e cada pessoa recebe o papel do seu cargo. Esse modelo é o:",
    "opcoes": [
     "DAC",
     "RBAC",
     "MAC",
     "PSK",
     "ACL de broadcast"
    ],
    "resposta": 1,
    "porque": "No controle por papéis, quando a pessoa troca de função, basta trocar o papel dela.",
    "fonte": [
     "oficial",
     "NIST, controle por papéis (RBAC)",
     "https://csrc.nist.gov/glossary/term/role_based_access_control"
    ]
   },
   {
    "resumo": "O dono decide",
    "pergunta": "O modelo de controle de acesso em que o dono do arquivo escolhe quem pode lê-lo ou alterá-lo é o:",
    "opcoes": [
     "obrigatório (MAC)",
     "por papéis (RBAC)",
     "por endereço físico",
     "por rótulos do sistema",
     "discricionário (DAC)"
    ],
    "resposta": 4,
    "porque": "As permissões comuns do Linux seguem essa ideia. No modelo obrigatório, quem decide é a política do sistema.",
    "fonte": [
     "oficial",
     "NIST, controle discricionário (DAC)",
     "https://csrc.nist.gov/glossary/term/discretionary_access_control"
    ]
   }
  ]
 },
 {
  "id": "t07-monitor",
  "nome": "Monitoramento e diagnóstico de serviços",
  "nomeCurto": "Monitorar e diagnosticar",
  "importancia": 5,
  "prioridade": "média",
  "frase": "Monitorar é descobrir o problema antes do usuário; diagnosticar é testar camada por camada até achar onde parou.",
  "explicacao": "\n<p>Monitorar um serviço é responder duas perguntas o tempo todo: ele está <b>disponível</b>? Está <b>funcionando bem</b>? Um servidor pode responder ao ping e mesmo assim estar com o site fora do ar, então o ideal é verificar a máquina, a porta e a resposta do serviço.</p>\n\n<p>O protocolo padrão da área é o <b>SNMP</b> (Simple Network Management Protocol). O <b>gerente</b> é o sistema central (como Zabbix ou Nagios). O <b>agente</b> é o programa dentro do switch, roteador ou servidor. A <b>MIB</b> é o catálogo do que pode ser consultado, e cada item tem um código chamado <b>OID</b>.</p>\n<p>Ferramentas: <b>Zabbix, Nagios, PRTG, Cacti</b> (gráficos), <b>Grafana</b> (painéis), <b>Prometheus</b> (coleta).</p>\n\n<p>Há dois sentidos de conversa. No normal, o gerente pergunta e o agente responde, na porta <b>161/UDP</b>. No <b>trap</b>, o agente avisa por conta própria que algo aconteceu (\"a porta 5 caiu\"), na porta <b>162/UDP</b>. As versões 1 e 2c usam uma senha em texto aberto, chamada <b>community</b>. A <b>versão 3</b> traz autenticação e criptografia.</p>\n\n<p>Quando algo falha, siga uma ordem. <code>ping</code> testa se o destino responde. <code>tracert</code> (Windows) ou <code>traceroute</code> (Linux) mostra em que ponto do caminho parou. <code>nslookup</code> ou <code>dig</code> testa o DNS. <code>netstat</code> ou <code>ss</code> mostra portas e conexões da máquina. Os <b>logs</b> contam o que o serviço registrou: Visualizador de Eventos no Windows, <code>journalctl</code> e <code>/var/log</code> no Linux.</p>\n<p>Disponibilidade: 99,9% ao mês permite cerca de <b>43 minutos</b> parado. <b>Syslog</b> (514/UDP) centraliza os logs. Gravidade vai de <b>0</b> (emergência) a <b>7</b> (depuração).</p>\n<p><b>NTP</b> (123/UDP) acerta os relógios. Sem hora certa, não dá para cruzar logs. <b>Latência</b> é a demora, <b>jitter</b> é a variação dela, <b>perda</b> é o que não chegou. Voz sofre com jitter.</p>\n<p><b>Wireshark</b> e <b>tcpdump</b> capturam pacotes. <b>nmap</b> varre portas. <b>iperf</b> mede a velocidade. Alta disponibilidade: <b>balanceador de carga</b>, <b>failover</b> (o reserva assume) e <b>cluster</b>.</p>",
  "tabela": {
   "titulo": "Qual comando usar",
   "colunas": [
    "Dúvida",
    "Windows",
    "Linux"
   ],
   "linhas": [
    [
     "Meu IP, gateway e DNS",
     "ipconfig /all",
     "ip addr, ip route"
    ],
    [
     "O destino responde?",
     "ping",
     "ping"
    ],
    [
     "Onde o caminho para?",
     "tracert",
     "traceroute"
    ],
    [
     "O nome resolve?",
     "nslookup",
     "dig, nslookup"
    ],
    [
     "Que portas estão abertas aqui?",
     "netstat -an",
     "ss -tuln"
    ],
    [
     "Tabela IP para MAC",
     "arp -a",
     "ip neigh"
    ],
    [
     "O serviço está rodando?",
     "services.msc, sc query",
     "systemctl status"
    ],
    [
     "O que ele registrou?",
     "Visualizador de Eventos",
     "journalctl, /var/log"
    ]
   ]
  },
  "exemplo": "<p>\"O sistema não abre.\" 1) <code>ipconfig</code>: tem IP válido, não é 169.254. 2) <code>ping</code> no gateway: responde, a rede local está boa. 3) <code>nslookup sistema.ufms.br</code>: devolve o IP, o DNS está bom. 4) <code>ping</code> nesse IP: não responde. 5) <code>tracert</code>: para no terceiro salto. O defeito está no caminho, naquele roteador. Lembre que alguns servidores bloqueiam ping por segurança, então falta de resposta sozinha não prova que ele caiu.</p>",
  "decorar": [
   "SNMP 161/UDP para consultas, 162/UDP para traps.",
   "Gerente pergunta, agente responde, MIB é o catálogo, OID é o código do item.",
   "SNMPv3 é a versão com segurança.",
   "Ping usa ICMP Echo Request (tipo 8) e Echo Reply (tipo 0).",
   "Tracert usa o TTL do pacote para descobrir cada salto."
  ],
  "pegadinhas": [
   "SNMP x SMTP. O M de Management é monitoramento; o MT de Mail Transfer é e-mail.",
   "Trap parte do agente, não do gerente.",
   "\"SNMP não tem criptografia em nenhuma versão\". Falso, a v3 tem.",
   "netstat mostra as portas da máquina onde você roda o comando, não as do servidor remoto."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Três níveis de verificação</figcaption><div class=\"cards\"><div class=\"cd vd\"><b>1. Máquina</b><span>O ping responde?</span></div><div class=\"cd vd\"><b>2. Porta</b><span>A 443 aceita conexão?</span></div><div class=\"cd vm\"><b>3. Serviço</b><span>A página volta com 200?<br>Aqui veio 503.</span></div></div><p class=\"leg\">A máquina está viva e o site está fora. Só o ping não mostraria isso.</p></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>SNMP nos dois sentidos</figcaption><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><b>Gerente</b><span>Zabbix, Nagios</span></div><div class=\"setas\"><div class=\"lin d \"><span>GET: uso da porta 5? <b>161</b></span></div><div class=\"lin e \"><span>resposta: 80%</span></div><div class=\"lin e vm\"><span>TRAP: a porta 5 caiu! <b>162</b></span></div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"12\" width=\"18\" height=\"8\" rx=\"1.5\"/><path d=\"M7 16h.01M11 16h.01M8 12V6M16 12V6M5 5a4 4 0 0 1 6 0M13 5a4 4 0 0 1 6 0\"/></svg><b>Agente</b><span>no switch, com a MIB</span></div></div><p class=\"leg\">No GET o gerente pergunta. No trap o agente avisa sem ninguém perguntar.</p></figure>"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>Roteiro de diagnóstico: o site não abre</figcaption><div class=\"dec\"><div class=\"pg\"><b>1. Tenho um IP válido?</b><code>ipconfig</code></div><div class=\"nao\"><span>não</span>169.254: falha no <b>DHCP</b></div><div class=\"sim\">sim</div><div class=\"pg\"><b>2. O gateway responde?</b><code>ping 10.0.0.1</code></div><div class=\"nao\"><span>não</span><b>cabo, Wi-Fi ou rede local</b></div><div class=\"sim\">sim</div><div class=\"pg\"><b>3. O nome vira IP?</b><code>nslookup site</code></div><div class=\"nao\"><span>não</span>falha no <b>DNS</b></div><div class=\"sim\">sim</div><div class=\"pg\"><b>4. O destino responde?</b><code>ping, tracert</code></div><div class=\"nao\"><span>não</span><b>caminho</b>, ou ping bloqueado</div><div class=\"sim\">sim</div><div class=\"fim\">O problema está no <b>serviço</b>: porta, processo e logs</div></div></figure>"
   ]
  ],
  "fontes": [
   [
    "oficial",
    "RFC 5424, syslog",
    "https://www.rfc-editor.org/rfc/rfc5424"
   ],
   [
    "oficial",
    "RFC 3411, arquitetura do SNMP",
    "https://www.rfc-editor.org/rfc/rfc3411"
   ],
   [
    "oficial",
    "RFC 3414, segurança do SNMPv3",
    "https://www.rfc-editor.org/rfc/rfc3414"
   ],
   [
    "oficial",
    "RFC 792, ICMP",
    "https://www.rfc-editor.org/rfc/rfc792"
   ],
   [
    "oficial",
    "Microsoft Learn, tracert",
    "https://learn.microsoft.com/pt-br/windows-server/administration/windows-commands/tracert"
   ],
   [
    "oficial",
    "Debian, manual do ss",
    "https://manpages.debian.org/bookworm/iproute2/ss.8.en.html"
   ],
   [
    "concurso",
    "Estratégia Concursos, prova comentada com SNMP",
    "https://www.estrategiaconcursos.com.br/blog/funpresp-prova-comentada-de-ti-redes-e-seguranca/"
   ]
  ],
  "conferido": "26/12/2026",
  "termos": [
   [
    "Criptografia",
    "embaralhar os dados para que só quem tem a chave consiga ler",
    "t11-cripto"
   ]
  ],
  "videos": [
   {
    "id": "PqgDoG4gLK0",
    "titulo": "SNMP e gerenciamento de redes",
    "canal": "NICbrvideos",
    "tempo": "5 min",
    "ano": 2014,
    "topicos": [
     "t07-monitor"
    ],
    "mostra": "Gerente, agente e MIB."
   },
   {
    "id": "MYEa_4o0Fio",
    "titulo": "O que é o Zabbix",
    "canal": "Fabricio Guimarães",
    "tempo": "5 min",
    "ano": 2019,
    "topicos": [
     "t07-monitor"
    ],
    "mostra": "O que uma ferramenta de monitoramento faz e como ela alerta."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FURG 2024, Técnico de TI Serviços de Rede",
    "numero": 15,
    "resumo": "ICMP, SMTP e SNMP",
    "fapec": false
   },
   {
    "origem": "Verbena, IFS 2024, Téc. TI Infraestrutura",
    "numero": 33,
    "resumo": "O que é o SNMP",
    "fapec": false
   },
   {
    "origem": "UFES 2024, Técnico de TI",
    "numero": 32,
    "resumo": "Ping falha, mas o nome resolve",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Gravidade no syslog",
    "pergunta": "No padrão syslog, os níveis de gravidade vão de 0 a 7. A mensagem MAIS grave tem o nível:",
    "opcoes": [
     "1",
     "7",
     "5",
     "0",
     "10"
    ],
    "resposta": 3,
    "porque": "0 é emergência e 7 é depuração. Quanto menor, mais grave.",
    "fonte": [
     "oficial",
     "RFC 5424, syslog",
     "https://www.rfc-editor.org/rfc/rfc5424"
    ]
   },
   {
    "resumo": "Tempo fora do ar permitido",
    "pergunta": "Um contrato exige disponibilidade de 99,9% ao mês. Em um mês de 30 dias, o tempo máximo de parada é de aproximadamente:",
    "opcoes": [
     "72 minutos",
     "7 horas",
     "4 minutos",
     "3 horas",
     "43 minutos"
    ],
    "resposta": 4,
    "porque": "30 dias são 43.200 minutos. 0,1% disso é 43,2 minutos.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Vantagem do SNMPv3",
    "pergunta": "A principal melhoria do SNMPv3 em relação às versões 1 e 2c é:",
    "opcoes": [
     "o envio de e-mails de alerta",
     "a troca do UDP pelo ICMP",
     "a autenticação e a criptografia das mensagens",
     "o fim do uso de agentes",
     "a distribuição de endereços IP"
    ],
    "resposta": 2,
    "porque": "Nas versões antigas, a comunidade, que funciona como senha, passa em texto claro.",
    "fonte": [
     "oficial",
     "RFC 3414, segurança do SNMPv3",
     "https://www.rfc-editor.org/rfc/rfc3414"
    ]
   },
   {
    "resumo": "Catálogo do SNMP",
    "pergunta": "No SNMP, a base que descreve os objetos que podem ser consultados em um equipamento é a:",
    "opcoes": [
     "MIB",
     "ACL",
     "NTP",
     "PDU",
     "VLAN"
    ],
    "resposta": 0,
    "porque": "A MIB é o catálogo, e cada item dela tem um código, o OID.",
    "fonte": [
     "oficial",
     "RFC 3411, arquitetura do SNMP",
     "https://www.rfc-editor.org/rfc/rfc3411"
    ]
   },
   {
    "resumo": "Portas em escuta",
    "pergunta": "Em um servidor Linux, o comando que lista as portas TCP e UDP em escuta, em formato numérico, é:",
    "opcoes": [
     "ip neigh",
     "df -h",
     "ps aux",
     "ss -tuln",
     "dig -x"
    ],
    "resposta": 3,
    "porque": "O t é TCP, u é UDP, l é em escuta e n mostra números em vez de nomes.",
    "fonte": [
     "oficial",
     "Debian, manual do ss",
     "https://manpages.debian.org/bookworm/iproute2/ss.8.en.html"
    ]
   }
  ]
 }
];
