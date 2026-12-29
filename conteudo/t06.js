// 06. IPv4/IPv6, Sub-redes, Roteamento, VLAN, NAT, VPN e Wi-Fi
window.TOPICOS.t06 = [
 {
  "id": "t06-ipv4",
  "nome": "Endereço IPv4: estrutura, classes e faixas especiais",
  "importancia": 8,
  "prioridade": "alta",
  "frase": "Um IPv4 tem 32 bits, dividido em uma parte que diz a rede e outra que diz a máquina.",
  "tabela": {
   "titulo": "Classes do IPv4",
   "colunas": [
    "Classe",
    "Primeiro octeto",
    "Máscara padrão",
    "Uso"
   ],
   "linhas": [
    [
     "A",
     "1 a 126",
     "255.0.0.0 (/8)",
     "redes enormes"
    ],
    [
     "B",
     "128 a 191",
     "255.255.0.0 (/16)",
     "redes médias"
    ],
    [
     "C",
     "192 a 223",
     "255.255.255.0 (/24)",
     "redes pequenas"
    ],
    [
     "D",
     "224 a 239",
     "não tem",
     "multicast"
    ],
    [
     "E",
     "240 a 255",
     "não tem",
     "experimental"
    ]
   ]
  },
  "exemplo": "<p>Qual destes é público: 10.10.1.15, 172.18.1.1, 192.168.10.1 ou 200.221.2.45? Os três primeiros caem nas faixas privadas (172.18 está entre 16 e 31). Sobra <b>200.221.2.45</b>.</p>",
  "decorar": [
   "IPv4: 32 bits, 4 octetos.",
   "Privados: 10/8, 172.16 a 172.31 (/12), 192.168/16.",
   "127.0.0.1 é a própria máquina, 169.254 é APIPA.",
   "Classes: A até 126, B até 191, C até 223.",
   "Primeiro endereço é a rede, último é o broadcast."
  ],
  "pegadinhas": [
   "Achar que todo 172 é privado. Só de 172.16 a 172.31.",
   "Pôr o 127 na classe A como endereço comum. Ele é reservado ao loopback.",
   "Dizer que IP é único no mundo mesmo em rede local. IPs privados se repetem em milhões de redes.",
   "Octeto não passa de 255. Um IP com 256 ou mais é inválido."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>O IP 192.168.10.25 com máscara 255.255.255.0</figcaption><div class=\"partes\"><div class=\"am\"><code>192.168.10</code><span>rede, igual para todos do grupo</span></div><div class=\"vd\"><code>.25</code><span>host, único na rede</span></div></div></figure>"
   ],
   [
    2,
    "tab"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Cuidado com a faixa do 172</figcaption><div class=\"faixa\"><div class=\"cz\" style=\"flex-grow:16\"><b>172.0 a 172.15</b><span>público</span></div><div class=\"vd\" style=\"flex-grow:16\"><b>172.16 a 172.31</b><span>privado</span></div><div class=\"cz\" style=\"flex-grow:50\"><b>172.32 a 172.255</b><span>público</span></div></div><p class=\"leg\">172.33.25.145, por exemplo, é público.</p></figure>"
   ]
  ],
  "explicacao": "<p>O <b>IPv4</b> tem <b>32 bits</b>, escritos em 4 números de 0 a 255 separados por ponto. Cada número é um <b>octeto</b>, de 8 bits. Pense em um telefone com código de área: o começo do IP indica a <b>rede</b> e o resto indica o <b>host</b> (a máquina).</p>\n<p>Campos do cabeçalho IPv4: versão, TTL, protocolo (6 é TCP, 17 é UDP, 1 é ICMP), checksum, IP de origem e de destino. Mínimo de 20 bytes.</p>\n\n<p>No início a divisão era fixa, por <b>classes</b>, reconhecidas pelo primeiro octeto. Hoje se usa <b>CIDR</b>, em que a máscara pode ter qualquer tamanho, mas a banca ainda cobra as classes.</p>\n\n<p>Alguns endereços são <b>privados</b>: podem ser usados à vontade dentro de casa ou empresa, mas não circulam na internet. São três faixas: <b>10.0.0.0 a 10.255.255.255</b> (/8), <b>172.16.0.0 a 172.31.255.255</b> (/12) e <b>192.168.0.0 a 192.168.255.255</b> (/16). O que não está nelas nem nas faixas especiais é <b>público</b>.</p>\n<p><b>CGNAT</b> usa a faixa 100.64.0.0/10: a operadora divide um IP público entre vários clientes. Os endereços públicos do Brasil são distribuídos pelo <b>NIC.br (Registro.br)</b>. O da América Latina é o <b>LACNIC</b>.</p>\n\n<p>Faixas especiais: <b>127.0.0.0/8</b> é o <b>loopback</b>, a própria máquina (127.0.0.1). <b>169.254.0.0/16</b> é o <b>APIPA</b>, que o sistema se dá quando o DHCP não responde. <b>0.0.0.0</b> significa \"qualquer\" ou \"ainda sem IP\". <b>255.255.255.255</b> é o broadcast da rede local. <b>224 a 239</b> no primeiro octeto é multicast.</p>\n<p>O IP pode ser <b>estático</b> (digitado) ou <b>dinâmico</b> (DHCP). O adaptador já vem com MAC, mas não com IP.</p>\n\n<p>Em cada rede, dois endereços não podem ir para máquinas: o primeiro, que é o <b>endereço da rede</b> (todos os bits de host em 0), e o último, que é o <b>broadcast</b> (todos em 1).</p>\n<p>Configuração mínima da máquina: IP, máscara, gateway padrão e DNS.</p>",
  "nomeCurto": "IPv4",
  "fontes": [
   [
    "oficial",
    "RFC 791, protocolo IP",
    "https://www.rfc-editor.org/rfc/rfc791"
   ],
   [
    "oficial",
    "RFC 1918, faixas privadas",
    "https://www.rfc-editor.org/rfc/rfc1918"
   ],
   [
    "oficial",
    "RFC 6890, endereços especiais",
    "https://www.rfc-editor.org/rfc/rfc6890"
   ],
   [
    "oficial",
    "RFC 6598, faixa do CGNAT",
    "https://www.rfc-editor.org/rfc/rfc6598"
   ],
   [
    "oficial",
    "RFC 1812, classes e broadcast",
    "https://www.rfc-editor.org/rfc/rfc1812"
   ],
   [
    "oficial",
    "IANA, números de protocolo",
    "https://www.iana.org/assignments/protocol-numbers/protocol-numbers.xhtml"
   ],
   [
    "concurso",
    "Gran Concursos, endereço IP",
    "https://blog.grancursosonline.com.br/endereco-ip-o-que-e-tipos-e-como-funciona/"
   ],
   [
    "concurso",
    "Estratégia Concursos, protocolo IP",
    "https://www.estrategiaconcursos.com.br/blog/protocolo-ip-resumo-ebserh-ti"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "Máscara de rede",
    "diz qual parte do endereço IP é a rede e qual é o aparelho",
    "t06-mascara"
   ],
   [
    "Gateway",
    "a saída da rede local para as outras redes, em geral o roteador",
    "t06-rotas"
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
   ]
  ],
  "videos": [
   {
    "id": "65B_GENms18",
    "titulo": "Endereço IPv4 e classes",
    "canal": "Bóson Treinamentos",
    "tempo": "20 min",
    "ano": 2017,
    "topicos": [
     "t06-ipv4"
    ],
    "mostra": "A estrutura do endereço e as classes."
   },
   {
    "id": "s2bv_mKEctA",
    "titulo": "O que é IP privado",
    "canal": "Bóson Treinamentos",
    "tempo": "13 min",
    "ano": 2018,
    "topicos": [
     "t06-ipv4"
    ],
    "mostra": "As faixas reservadas para redes internas."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2018, Técnico de TI",
    "numero": 58,
    "resumo": "Reconhecer um IP público",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFGD 2025, Téc. TI Infraestrutura",
    "numero": 38,
    "resumo": "Diferença entre IP e MAC",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Faixa do CGNAT",
    "pergunta": "O roteador de uma residência recebeu da operadora, na porta WAN, o endereço 100.72.10.5. Isso indica que:",
    "opcoes": [
     "o endereço é de multicast",
     "o servidor DHCP falhou e a máquina gerou um APIPA",
     "a operadora usa CGNAT, dividindo um IP público entre clientes",
     "o endereço é de loopback",
     "o cliente tem um IP público fixo e exclusivo"
    ],
    "resposta": 2,
    "porque": "A faixa 100.64.0.0/10 vai de 100.64 a 100.127. APIPA é 169.254 e loopback é 127.",
    "fonte": [
     "oficial",
     "RFC 6598, faixa do CGNAT",
     "https://www.rfc-editor.org/rfc/rfc6598"
    ]
   },
   {
    "resumo": "Campo protocolo do IPv4",
    "pergunta": "No cabeçalho IPv4, o campo Protocolo com o valor 17 indica que o conteúdo do pacote é do:",
    "opcoes": [
     "ARP",
     "UDP",
     "ICMP",
     "DNS",
     "TCP"
    ],
    "resposta": 1,
    "porque": "6 é TCP, 17 é UDP e 1 é ICMP.",
    "fonte": [
     "oficial",
     "IANA, números de protocolo",
     "https://www.iana.org/assignments/protocol-numbers/protocol-numbers.xhtml"
    ]
   },
   {
    "resumo": "Endereço 169.254",
    "pergunta": "Um computador configurado para obter IP automaticamente aparece com o endereço 169.254.10.3. Isso indica que ele:",
    "opcoes": [
     "recebeu um IP público da operadora",
     "está na mesma rede do servidor DNS",
     "está usando o endereço de loopback",
     "não recebeu resposta do DHCP e escolheu um endereço local",
     "recebeu um IP fixo do administrador"
    ],
    "resposta": 3,
    "porque": "A faixa 169.254.0.0/16 é usada na autoconfiguração (APIPA). Ela não passa por roteadores.",
    "fonte": [
     "oficial",
     "RFC 6890, endereços especiais",
     "https://www.rfc-editor.org/rfc/rfc6890"
    ]
   },
   {
    "resumo": "Endereço inválido",
    "pergunta": "Assinale a alternativa com um endereço IPv4 INVÁLIDO.",
    "opcoes": [
     "10.0.0.200",
     "192.168.256.4",
     "172.16.255.1",
     "192.0.2.45",
     "203.0.113.254"
    ],
    "resposta": 1,
    "porque": "Cada octeto tem 8 bits e vai de 0 a 255. O valor 256 não existe.",
    "fonte": [
     "oficial",
     "RFC 791, protocolo IP",
     "https://www.rfc-editor.org/rfc/rfc791"
    ]
   },
   {
    "resumo": "Classe do endereço",
    "pergunta": "No sistema de classes, o endereço 150.164.1.10 e sua máscara padrão são, respectivamente:",
    "opcoes": [
     "classe A e 255.0.0.0",
     "classe B e 255.255.255.0",
     "classe C e 255.255.255.0",
     "classe C e 255.255.0.0",
     "classe B e 255.255.0.0"
    ],
    "resposta": 4,
    "porque": "A classe B vai de 128 a 191 no primeiro octeto e usa máscara /16.",
    "fonte": [
     "oficial",
     "RFC 1812, classes e broadcast",
     "https://www.rfc-editor.org/rfc/rfc1812"
    ]
   }
  ]
 },
 {
  "id": "t06-mascara",
  "nome": "Máscara, prefixo e quantidade de hosts",
  "importancia": 9,
  "prioridade": "alta",
  "frase": "A máscara mostra quantos bits são da rede. Os que sobram são dos hosts, e com eles se calcula quantas máquinas cabem.",
  "tabela": {
   "titulo": "A escada da máscara no último octeto",
   "colunas": [
    "Prefixo",
    "Último octeto",
    "Endereços",
    "Hosts úteis",
    "Sub-redes em um /24"
   ],
   "linhas": [
    [
     "/24",
     "0",
     "256",
     "254",
     "1"
    ],
    [
     "/25",
     "128",
     "128",
     "126",
     "2"
    ],
    [
     "/26",
     "192",
     "64",
     "62",
     "4"
    ],
    [
     "/27",
     "224",
     "32",
     "30",
     "8"
    ],
    [
     "/28",
     "240",
     "16",
     "14",
     "16"
    ],
    [
     "/29",
     "248",
     "8",
     "6",
     "32"
    ],
    [
     "/30",
     "252",
     "4",
     "2",
     "64"
    ]
   ]
  },
  "exemplo": "<p>Uma sala precisa de 50 computadores. Com 5 bits de host cabem 30, é pouco. Com 6 bits cabem 62, serve. Então 32 - 6 = <b>/26</b>, máscara <b>255.255.255.192</b>. A regra é escolher o menor bloco que comporta todos.</p>",
  "decorar": [
   "Escada: 128, 192, 224, 240, 248, 252, 254, 255.",
   "Hosts úteis: 2 elevado a (32 - prefixo), menos 2.",
   "/24 são 254, /25 são 126, /26 são 62, /27 são 30, /28 são 14, /29 são 6, /30 são 2.",
   "/16 são 65.534 hosts e /8 são 16.777.214."
  ],
  "pegadinhas": [
   "Marcar 64 quando a questão pede hosts possíveis em um /26. São 62.",
   "Se a questão fala em endereços no total, não tire 2.",
   "Uma máscara como 255.255.255.100 não existe, porque os 1 não ficam seguidos.",
   "Prefixo maior significa rede menor: um /28 tem menos hosts que um /24."
  ],
  "figuras": [
   [
    1,
    "<figure class=\"fig\"><figcaption>De onde vem o 224</figcaption><div class=\"casas\"><div class=\"\"><small>128</small><b>1</b><span>128</span></div><div class=\"\"><small>64</small><b>1</b><span>64</span></div><div class=\"\"><small>32</small><b>1</b><span>32</span></div><div class=\"apaga\"><small>16</small><b>0</b><span>0</span></div><div class=\"apaga\"><small>8</small><b>0</b><span>0</span></div><div class=\"apaga\"><small>4</small><b>0</b><span>0</span></div><div class=\"apaga\"><small>2</small><b>0</b><span>0</span></div><div class=\"apaga\"><small>1</small><b>0</b><span>0</span></div></div><p class=\"leg\">128 + 64 + 32 = 224. São 3 bits em 1.</p></figure>"
   ],
   [
    1,
    "tab"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Quantos hosts em um /26</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>32 - 26 = 6</b><span>bits de host</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>2⁶ = 64</b><span>endereços no total</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>64 - 2 = 62</b><span>hosts utilizáveis</span></div></div></div></figure>"
   ]
  ],
  "explicacao": "<p>A <b>máscara</b> também tem 32 bits: começa com vários <b>1</b> (rede) e termina com vários <b>0</b> (host). O <b>prefixo</b>, ou notação CIDR, é só a contagem dos 1. Por isso 255.255.255.0 é o mesmo que <b>/24</b>: três octetos de 8 bits em 1.</p>\n\n<p>Um octeto de máscara só pode ter 9 valores, porque os 1 vêm sempre da esquerda: 0, 128, 192, 224, 240, 248, 252, 254 e 255. Decore essa escada, ela resolve quase todas as questões.</p>\n<p><b>Wildcard</b> é a máscara invertida, usada em ACL e OSPF: para 255.255.255.0 é 0.0.0.255. Basta fazer 255 menos cada octeto.</p>\n\n<p>Para saber <b>quantos hosts cabem</b>, conte os bits que sobram: h = 32 - prefixo. O total de endereços é <b>2 elevado a h</b>. Tire 2, a rede e o broadcast, e tem os hosts <b>utilizáveis</b>: 2<sup>h</sup> - 2.</p>\n<p><b>/31</b> é usado em ligação entre dois roteadores (RFC 3021), sem rede nem broadcast. <b>/32</b> indica uma máquina só. O endereço da rede sai do <b>E (AND) lógico</b> entre IP e máscara, bit a bit.</p>\n\n<p>Quando a máscara vem em decimal, transforme em prefixo. Em 255.255.224.0: 8 + 8 + 3 + 0 = <b>/19</b>. Sobram 13 bits, então 2<sup>13</sup> - 2 = <b>8.190</b> hosts.</p>\n<p>Prefixos acima do /24: /23 são 510 hosts, /22 são 1.022, /21 são 2.046, /20 são 4.094, /19 são 8.190.</p>",
  "nomeCurto": "Máscara e prefixo",
  "fontes": [
   [
    "oficial",
    "RFC 4632, CIDR",
    "https://www.rfc-editor.org/rfc/rfc4632"
   ],
   [
    "oficial",
    "RFC 1878, tabela de máscaras e prefixos",
    "https://www.rfc-editor.org/rfc/rfc1878"
   ],
   [
    "oficial",
    "RFC 3021, prefixo /31",
    "https://www.rfc-editor.org/rfc/rfc3021"
   ],
   [
    "concurso",
    "Estratégia Concursos, protocolo IP",
    "https://www.estrategiaconcursos.com.br/blog/protocolo-ip-resumo-ebserh-ti"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "wBBrO06HIP4",
    "titulo": "O que é máscara de sub-rede",
    "canal": "Bóson Treinamentos",
    "tempo": "18 min",
    "ano": 2018,
    "topicos": [
     "t06-mascara"
    ],
    "mostra": "Como a máscara separa rede e host."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2020, Técnico de TI",
    "numero": 34,
    "resumo": "Hosts em um /26",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2022, Técnico de TI",
    "numero": 60,
    "resumo": "Hosts em 255.255.224.0",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Máscara curinga",
    "pergunta": "Em uma ACL de roteador é preciso informar a wildcard mask da rede com máscara 255.255.255.224. O valor correto é:",
    "opcoes": [
     "0.0.0.224",
     "0.0.0.15",
     "0.0.0.32",
     "255.255.255.31",
     "0.0.0.31"
    ],
    "resposta": 4,
    "porque": "Wildcard é 255 menos cada octeto: 255 - 224 = 31.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Rede com mais de 254 máquinas",
    "pergunta": "Um prédio terá 900 dispositivos na mesma sub-rede. O MENOR bloco que atende essa necessidade é o:",
    "opcoes": [
     "/20",
     "/23",
     "/22",
     "/24",
     "/21"
    ],
    "resposta": 2,
    "porque": "/23 dá 510 hosts e não basta. /22 dá 1.022. /21 também atende, mas desperdiça.",
    "fonte": [
     "oficial",
     "RFC 1878, tabela de máscaras e prefixos",
     "https://www.rfc-editor.org/rfc/rfc1878"
    ]
   },
   {
    "resumo": "Máscara para prefixo",
    "pergunta": "A máscara 255.255.255.240 equivale ao prefixo:",
    "opcoes": [
     "/26",
     "/27",
     "/28",
     "/29",
     "/30"
    ],
    "resposta": 2,
    "porque": "São 24 bits dos três primeiros octetos, mais 4 bits do 240 (11110000), total de 28.",
    "fonte": [
     "oficial",
     "RFC 1878, tabela de máscaras e prefixos",
     "https://www.rfc-editor.org/rfc/rfc1878"
    ]
   },
   {
    "resumo": "Hosts em um /29",
    "pergunta": "O número de endereços que podem ser dados a equipamentos em uma sub-rede /29 é:",
    "opcoes": [
     "6",
     "2",
     "8",
     "14",
     "30"
    ],
    "resposta": 0,
    "porque": "Restam 3 bits: 2 elevado a 3 são 8, menos o endereço de rede e o de broadcast.",
    "fonte": [
     "oficial",
     "RFC 1878, tabela de máscaras e prefixos",
     "https://www.rfc-editor.org/rfc/rfc1878"
    ]
   },
   {
    "resumo": "Máscara que não existe",
    "pergunta": "Assinale a alternativa com uma máscara de sub-rede INVÁLIDA.",
    "opcoes": [
     "255.254.0.0",
     "255.255.240.0",
     "255.255.252.0",
     "255.255.253.0",
     "255.255.255.128"
    ],
    "resposta": 3,
    "porque": "Os bits 1 precisam ficar seguidos. 253 é 11111101, com um zero no meio.",
    "fonte": [
     "oficial",
     "RFC 1878, tabela de máscaras e prefixos",
     "https://www.rfc-editor.org/rfc/rfc1878"
    ]
   }
  ]
 },
 {
  "id": "t06-sub",
  "nome": "Cálculo de sub-redes",
  "importancia": 10,
  "prioridade": "alta",
  "frase": "Dividir em sub-redes é pegar bits emprestados do host. O pulo de uma sub-rede para a outra é 256 menos o octeto da máscara.",
  "exemplo": "<p>Dado <b>200.10.5.77/28</b>: a máscara termina em 240 e o pulo é 16. Múltiplos: 64, 80. O 77 fica entre 64 e 79. <b>Rede</b> 200.10.5.64, <b>broadcast</b> 200.10.5.79, <b>hosts</b> de .65 a .78, que são 14.</p>",
  "decorar": [
   "Pulo = 256 - octeto da máscara.",
   "Rede é o múltiplo do pulo, broadcast é a próxima rede menos 1.",
   "Cada bit emprestado dobra as sub-redes.",
   "Duas máquinas se falam direto só se estiverem na mesma sub-rede.",
   "VLSM usa máscaras de tamanhos diferentes na mesma rede."
  ],
  "pegadinhas": [
   "Comparar só os três primeiros números para dizer que é a mesma rede. Isso só vale para /24.",
   "Dar a uma máquina o endereço de rede ou de broadcast. Em um /26, .63 e .64 não servem.",
   "Confundir quantas sub-redes com quantos hosts. Leia o que é pedido.",
   "Quatro sub-redes com 64 endereços cada significam 62 hosts utilizáveis em cada."
  ],
  "figuras": [
   [
    1,
    "<figure class=\"fig\"><figcaption>192.168.60.0/24 cortada em quatro /26</figcaption><div class=\"faixa\"><div class=\"\" style=\"flex-grow:1\"><b>0 a 63</b><span>rede .0, broadcast .63</span></div><div class=\"am\" style=\"flex-grow:1\"><b>64 a 127</b><span>rede .64, broadcast .127</span></div><div class=\"vd\" style=\"flex-grow:1\"><b>128 a 191</b><span>rede .128, broadcast .191</span></div><div class=\"rx\" style=\"flex-grow:1\"><b>192 a 255</b><span>rede .192, broadcast .255</span></div></div><p class=\"leg\">O pulo é 256 - 192 = 64.</p></figure>"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Receita para qualquer IP</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>1. Octeto da máscara</b><span>o que não é 0 nem 255</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>2. Pulo</b><span>256 menos ele</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>3. Múltiplo</b><span>o maior que não passa do IP: é a rede</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx rx\"><div><b>4. Broadcast</b><span>próxima rede menos 1</span></div></div></div></figure>"
   ]
  ],
  "explicacao": "<p>Uma rede com centenas de máquinas tem broadcast demais e pouca segurança. A solução é cortar em <b>sub-redes</b>, como dividir um salão em salas. Para isso, bits que eram de host viram bits de rede. Cada bit emprestado <b>dobra</b> o número de sub-redes e corta pela <b>metade</b> os endereços de cada uma.</p>\n\n<p>Com n bits emprestados temos <b>2<sup>n</sup></b> sub-redes. Para 4 sub-redes a partir de um /24, precisamos de 2 bits: o prefixo vira <b>/26</b> e a máscara, 255.255.255.192. Cada uma tem 64 endereços.</p>\n\n<p>O truque do <b>pulo</b> resolve sem binário. Ache o octeto da máscara que não é 0 nem 255. O pulo é <b>256 menos esse valor</b>. As redes começam nos múltiplos do pulo. Veja em qual intervalo o IP cai: o começo é a rede, o último antes do próximo múltiplo é o broadcast, e entre eles estão os hosts.</p>\n<p>Se pedirem <b>o último host válido</b>, é o broadcast menos 1. <b>O primeiro</b> é a rede mais 1.</p>\n\n<p>Exemplo com o terceiro octeto: IP 172.33.25.145, máscara 255.255.<b>224</b>.0. Pulo: 256 - 224 = 32. No terceiro octeto as redes são 0, 32, 64 e assim por diante. O 25 está entre 0 e 31. A rede vai de <b>172.33.0.0 a 172.33.31.255</b>. O IP 172.33.31.192 é da mesma rede. O 172.33.32.192 já é de outra.</p>\n\n<p>Nem toda sub-rede precisa ter o mesmo tamanho. Com <b>VLSM</b> (máscara de tamanho variável) você dá um /26 à sala grande e um /30 ao enlace entre roteadores. Comece sempre pela maior, para não sobrar buraco. O contrário, juntar redes vizinhas em uma só rota, é a <b>sumarização</b> ou super-rede.</p>\n<p>Questões antigas descontavam a primeira e a última sub-rede (2 elevado a n, menos 2). Hoje se usam todas, a não ser que o enunciado diga outra coisa. Sumarização: 192.168.0.0/24 a 192.168.3.0/24 cabem em <b>192.168.0.0/22</b>.</p>\n<p>Se a máscara de uma máquina estiver errada, ela pode achar que um vizinho é de outra rede e mandar tudo ao gateway, ou o contrário. O sintoma é falar com alguns e não com outros.</p>",
  "nomeCurto": "Sub-redes",
  "fontes": [
   [
    "oficial",
    "RFC 4632, CIDR e sumarização",
    "https://www.rfc-editor.org/rfc/rfc4632"
   ],
   [
    "oficial",
    "RFC 1878, tabela de sub-redes",
    "https://www.rfc-editor.org/rfc/rfc1878"
   ],
   [
    "concurso",
    "Estratégia Concursos, protocolo IP",
    "https://www.estrategiaconcursos.com.br/blog/protocolo-ip-resumo-ebserh-ti"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "Gateway",
    "a saída da rede local para as outras redes, em geral o roteador",
    "t06-rotas"
   ]
  ],
  "videos": [
   {
    "id": "h5JsGKLVLtg",
    "titulo": "Cálculo de sub-redes",
    "canal": "Hardware Redes Brasil",
    "tempo": "14 min",
    "ano": 2022,
    "topicos": [
     "t06-sub"
    ],
    "mostra": "Conta resolvida na prática, com rede, hosts e broadcast."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2018, Técnico de TI",
    "numero": 46,
    "resumo": "Máscara para quatro sub-redes",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2020, Técnico de TI",
    "numero": 47,
    "resumo": "Qual IP está na mesma rede",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Resumir rotas",
    "pergunta": "Um roteador anuncia as redes 10.1.0.0/24, 10.1.1.0/24, 10.1.2.0/24 e 10.1.3.0/24. A rota única que resume exatamente essas quatro redes é:",
    "opcoes": [
     "10.1.0.0/22",
     "10.1.3.0/22",
     "10.1.0.0/26",
     "10.1.0.0/23",
     "10.1.0.0/20"
    ],
    "resposta": 0,
    "porque": "Quatro redes /24 são 2 elevado a 2, então o prefixo diminui 2: /22.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Primeiro e último host",
    "pergunta": "Para o endereço 172.16.5.200/26, o primeiro e o último host válidos da sub-rede são, respectivamente:",
    "opcoes": [
     "172.16.5.1 e 172.16.5.254",
     "172.16.5.193 e 172.16.5.254",
     "172.16.5.193 e 172.16.5.255",
     "172.16.5.129 e 172.16.5.190",
     "172.16.5.192 e 172.16.5.255"
    ],
    "resposta": 1,
    "porque": "Blocos de 64: 0, 64, 128, 192. O 200 está em 192 a 255. Rede 192, broadcast 255.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Endereço de broadcast",
    "pergunta": "O endereço de broadcast da sub-rede em que está o computador 192.168.10.70/27 é:",
    "opcoes": [
     "192.168.10.64",
     "192.168.10.95",
     "192.168.10.94",
     "192.168.10.127",
     "192.168.10.255"
    ],
    "resposta": 1,
    "porque": "O /27 pula de 32 em 32. A rede é 192.168.10.64, a próxima é a .96, então o broadcast é .95.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Rede de um /20",
    "pergunta": "O endereço de rede do computador 10.0.37.9/20 é:",
    "opcoes": [
     "10.0.0.0",
     "10.0.16.0",
     "10.0.36.0",
     "10.0.37.0",
     "10.0.32.0"
    ],
    "resposta": 4,
    "porque": "A máscara é 255.255.240.0, com pulo de 16 no terceiro octeto: 0, 16, 32, 48. O 37 está entre 32 e 47.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Mesmo início, redes diferentes",
    "pergunta": "O computador A usa 192.168.1.100/25 e o computador B usa 192.168.1.200/25. Sobre eles, é correto afirmar que:",
    "opcoes": [
     "estão na mesma sub-rede, porque os três primeiros octetos são iguais",
     "estão na mesma sub-rede, porque a máscara é igual",
     "estão em sub-redes diferentes e precisam de um roteador para se falar",
     "B usa um endereço de broadcast",
     "A usa um endereço de rede"
    ],
    "resposta": 2,
    "porque": "O /25 divide a faixa em 0 a 127 e 128 a 255. A está na primeira metade e B na segunda.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   }
  ]
 },
 {
  "id": "t06-rotas",
  "nome": "Noções de roteamento",
  "importancia": 7,
  "prioridade": "alta",
  "frase": "Rotear é escolher o próximo salto olhando a tabela de rotas, que é preenchida à mão ou por protocolos.",
  "tabela": {
   "titulo": "Protocolos de roteamento",
   "colunas": [
    "Protocolo",
    "Tipo",
    "Como escolhe"
   ],
   "linhas": [
    [
     "RIP",
     "interno, vetor de distância",
     "menos saltos, máximo 15"
    ],
    [
     "OSPF",
     "interno, estado de enlace",
     "menor custo, que o administrador pode definir e em geral vem da banda"
    ],
    [
     "IS-IS",
     "interno, estado de enlace",
     "menor custo, comum em operadoras"
    ],
    [
     "EIGRP",
     "interno, vetor avançado",
     "banda e atraso, criado pela Cisco"
    ],
    [
     "BGP",
     "externo, vetor de caminho",
     "políticas entre sistemas autônomos"
    ]
   ]
  },
  "exemplo": "<p>O caminho A tem 2 saltos em links de 10 Mb/s. O B tem 3 saltos em links de 1 Gb/s. O <b>RIP</b> escolhe A, porque só conta saltos. O <b>OSPF</b> escolhe B, porque o custo, na configuração comum, vem da velocidade do link.</p>",
  "decorar": [
   "Rota padrão: 0.0.0.0/0.",
   "Vence a rota mais específica.",
   "RIP: saltos, máximo de 15, 16 é inalcançável.",
   "OSPF: estado de enlace, Dijkstra.",
   "BGP: entre sistemas autônomos, na internet."
  ],
  "pegadinhas": [
   "RTSP e RTP parecem protocolos de roteamento. São de transmissão de mídia.",
   "Dizer que o BGP é interno. É o externo.",
   "Trocar protocolo roteável (IP, que é transportado) com protocolo de roteamento (OSPF, que monta a tabela).",
   "Dizer que o switch comum roteia. Só o de camada 3."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Uma tabela de rotas simples</figcaption><table class=\"regra\"><tr><th>Destino</th><th>Próximo salto</th><th>Tipo</th></tr><tr><td>192.168.1.0/24</td><td>ligada direto</td><td>conectada</td></tr><tr><td>10.20.0.0/16</td><td>192.168.1.2</td><td>estática</td></tr><tr><td class=\"x\">0.0.0.0/0</td><td class=\"x\">200.10.5.1</td><td class=\"x\">padrão</td></tr></table><p class=\"leg\">A rota 0.0.0.0/0 serve para tudo que não está na lista: é a saída para a internet.</p></figure>"
   ],
   [
    3,
    "tab"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>Vetor de distância e estado de enlace</figcaption><div class=\"cards\"><div class=\"cd am\"><b>Vetor de distância</b>ouve os vizinhos<br>conta saltos<br>demora a se ajustar<br><b>RIP</b></div><div class=\"cd vd\"><b>Estado de enlace</b>tem o mapa inteiro<br>calcula custo<br>se ajusta rápido<br><b>OSPF, IS-IS</b></div></div></figure>"
   ]
  ],
  "explicacao": "<p>O roteador é como uma placa de estrada. Ele não conhece o caminho inteiro, só sabe para onde mandar em seguida. Essas placas ficam na <b>tabela de rotas</b>, com três informações: rede de destino, próximo salto (ou interface) e <b>métrica</b>, que é o custo.</p>\n\n<p>Se mais de uma rota serve, vence a <b>mais específica</b>, ou seja, a de prefixo mais longo. Um pacote para 10.20.5.9 prefere 10.20.5.0/24 a 10.20.0.0/16. A <b>rota padrão</b> é a menos específica de todas, então é sempre a última opção.</p>\n\n<p>Na <b>rota estática</b>, o administrador digita tudo. É simples e segura, mas não se adapta se um link cai. No <b>roteamento dinâmico</b>, os roteadores conversam e atualizam as tabelas sozinhos, por meio de protocolos.</p>\n\n<p>Dentro de uma organização (um <b>sistema autônomo</b>) usam-se protocolos <b>internos (IGP)</b>: RIP, OSPF, IS-IS e EIGRP. Entre organizações, na internet, usa-se o <b>externo (EGP)</b>: BGP.</p>\n\n<p>Há duas lógicas nos internos. No <b>vetor de distância</b> (RIP), cada roteador só conhece o que o vizinho contou, como pedir informação na rua. No <b>estado de enlace</b> (OSPF e IS-IS), todos montam o mapa completo e calculam o melhor caminho com o algoritmo de <b>Dijkstra</b>.</p>\n<p>Ver as rotas: <code>route print</code> ou <code>Get-NetRoute</code> no Windows, <code>ip route</code> no Linux. Rota nova no Linux: <code>ip route add 10.20.0.0/16 via 192.168.1.2</code>. <b>Distância administrativa</b> é a confiança em cada origem: conectada 0, estática 1, OSPF 110, RIP 120 (valores Cisco). Menor vence.</p>\n<p><b>Convergência</b> é o tempo até todos os roteadores concordarem após uma mudança. <b>VRRP e HSRP</b> fazem dois roteadores dividirem um IP de gateway: se um cai, o outro assume.</p>\n<p>RIPv1 não envia máscara (classful). RIPv2 envia e aceita VLSM.</p>",
  "nomeCurto": "Roteamento",
  "fontes": [
   [
    "oficial",
    "RFC 2453, RIP",
    "https://www.rfc-editor.org/rfc/rfc2453"
   ],
   [
    "oficial",
    "RFC 2328, OSPF",
    "https://www.rfc-editor.org/rfc/rfc2328"
   ],
   [
    "oficial",
    "RFC 4271, BGP",
    "https://www.rfc-editor.org/rfc/rfc4271"
   ],
   [
    "oficial",
    "RFC 7868, EIGRP",
    "https://www.rfc-editor.org/rfc/rfc7868"
   ],
   [
    "oficial",
    "Cisco, distância administrativa",
    "https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/15986-admin-distance.html"
   ],
   [
    "oficial",
    "RFC 9568, VRRP",
    "https://www.rfc-editor.org/rfc/rfc9568"
   ],
   [
    "oficial",
    "RFC 2281, HSRP",
    "https://www.rfc-editor.org/rfc/rfc2281"
   ],
   [
    "educação",
    "Manual do Administrador Debian, roteamento dinâmico",
    "https://debian-handbook.info/browse/pt-BR/stable/sect.dynamic-routing.html"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "y9Vx5l-th9Y",
    "titulo": "Introdução ao roteamento de pacotes IP",
    "canal": "NICbrvideos",
    "tempo": "7 min",
    "ano": 2014,
    "topicos": [
     "t06-rotas"
    ],
    "mostra": "Como o roteador usa a tabela para escolher o caminho."
   },
   {
    "id": "NMQCcXG8TAU",
    "titulo": "Roteamento estático e dinâmico",
    "canal": "Hackone, CCIE Lucas Palma",
    "tempo": "21 min",
    "ano": 2024,
    "topicos": [
     "t06-rotas"
    ],
    "mostra": "A diferença entre os dois e quando usar."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2022, Técnico de TI",
    "numero": 55,
    "resumo": "O que não é protocolo de roteamento",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Distância administrativa",
    "pergunta": "Em um roteador Cisco com valores padrão, a mesma rede foi aprendida por rota estática, por OSPF e por RIP. A rota usada será a:",
    "opcoes": [
     "do OSPF, por usar o custo como métrica",
     "de todas ao mesmo tempo, com balanceamento",
     "do OSPF, porque 110 é maior que 1",
     "estática, por ter a menor distância administrativa",
     "do RIP, por ser o protocolo mais antigo"
    ],
    "resposta": 3,
    "porque": "Estática 1, OSPF 110, RIP 120. Vence o menor valor, que indica mais confiança.",
    "fonte": [
     "oficial",
     "Cisco, distância administrativa",
     "https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/15986-admin-distance.html"
    ]
   },
   {
    "resumo": "Gateway redundante",
    "pergunta": "Dois roteadores compartilham um endereço IP virtual usado como gateway pelos computadores. Se um falha, o outro assume. O protocolo que faz isso é o:",
    "opcoes": [
     "SMTP",
     "ARP",
     "STP",
     "RIP",
     "VRRP"
    ],
    "resposta": 4,
    "porque": "VRRP é o padrão aberto e HSRP é o da Cisco. O STP evita laços entre switches.",
    "fonte": [
     "oficial",
     "RFC 9568, VRRP",
     "https://www.rfc-editor.org/rfc/rfc9568"
    ]
   },
   {
    "resumo": "Rota mais específica",
    "pergunta": "Um roteador tem as rotas 0.0.0.0/0 por D, 10.0.0.0/8 por A, 10.1.0.0/16 por B e 10.1.2.0/24 por C. Um pacote para 10.1.3.7 sairá por:",
    "opcoes": [
     "A",
     "C",
     "D",
     "B",
     "A e B, alternadamente"
    ],
    "resposta": 3,
    "porque": "O destino combina com /0, /8 e /16, mas não com 10.1.2.0/24. Vence o prefixo mais longo, o /16.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Limite do RIP",
    "pergunta": "No protocolo RIP, uma rede com métrica 16 é considerada:",
    "opcoes": [
     "a rota preferida",
     "inalcançável",
     "a rota padrão",
     "uma rota estática",
     "uma rota externa"
    ],
    "resposta": 1,
    "porque": "O RIP conta saltos e aceita no máximo 15. O valor 16 representa infinito.",
    "fonte": [
     "oficial",
     "RFC 2453, RIP",
     "https://www.rfc-editor.org/rfc/rfc2453"
    ]
   },
   {
    "resumo": "Entre operadoras",
    "pergunta": "O protocolo de roteamento usado na internet para trocar rotas entre sistemas autônomos, como duas operadoras, é o:",
    "opcoes": [
     "RIP",
     "OSPF",
     "EIGRP",
     "VRRP",
     "BGP"
    ],
    "resposta": 4,
    "porque": "O BGP é o protocolo externo. RIP, OSPF e EIGRP são usados dentro de um mesmo sistema autônomo.",
    "fonte": [
     "oficial",
     "RFC 4271, BGP",
     "https://www.rfc-editor.org/rfc/rfc4271"
    ]
   }
  ]
 },
 {
  "id": "t06-natvpn",
  "nome": "NAT e VPN",
  "importancia": 7,
  "prioridade": "alta",
  "frase": "O NAT troca o IP privado pelo público na saída da rede. A VPN cria um túnel criptografado por dentro da internet.",
  "tabela": {
   "titulo": "Protocolos de VPN",
   "colunas": [
    "Protocolo",
    "Observação"
   ],
   "linhas": [
    [
     "IPsec",
     "camada 3, padrão em site a site, usa AH e ESP"
    ],
    [
     "L2TP",
     "só faz o túnel, a criptografia vem do IPsec"
    ],
    [
     "OpenVPN",
     "baseado em TLS, código aberto"
    ],
    [
     "WireGuard",
     "moderno, leve e rápido"
    ],
    [
     "SSL/TLS (SSTP)",
     "passa pela porta 443"
    ],
    [
     "PPTP",
     "antigo e inseguro, evitar"
    ]
   ]
  },
  "exemplo": "<p>Trabalhando de casa, você precisa abrir um sistema que só funciona na intranet da UFMS. Ao ligar a <b>VPN</b>, seu computador ganha um IP da rede interna e o sistema abre como se você estivesse no campus. No caminho, seu roteador faz <b>NAT</b>. As duas técnicas trabalham juntas.</p>",
  "decorar": [
   "NAT: privado para público. PAT: muitos em um, separados por porta.",
   "VPN: túnel com criptografia.",
   "Acesso remoto liga pessoa à rede, site a site liga rede a rede.",
   "IPsec: AH só autentica. ESP criptografa e também pode autenticar.",
   "PPTP é inseguro."
  ],
  "pegadinhas": [
   "Dizer que a VPN acelera a internet ou age como antivírus.",
   "Dizer que a VPN cria uma rede local física. Ela é virtual.",
   "Achar que L2TP sozinho criptografa.",
   "Achar que NAT é obrigatório no IPv6."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>NAT com portas (PAT)</figcaption><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><b>PC</b><span>192.168.0.10:51000</span></div><div class=\"setas\"><div class=\"lin d am\"><span>sai como 200.1.2.3:40001</span></div><div class=\"meio \">o roteador anota a troca</div><div class=\"lin e vd\"><span>volta e ele entrega ao .10</span></div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><b>Site</b><span>vê 200.1.2.3:40001</span></div></div></figure>"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>Dois usos da VPN</figcaption><div class=\"cards\"><div class=\"cd \"><b>Acesso remoto</b><div class=\"fluxo\"><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4.500 3.500-7 8-7s8 2.500 8 7\"/></svg><div><b>Você em casa</b></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"5\" y=\"11\" width=\"14\" height=\"9\" rx=\"1.5\"/><path d=\"M8 11V8a4 4 0 0 1 8 0v3\"/></svg><div><b>túnel</b></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><div><b>Rede da UFMS</b></div></div></div></div><div class=\"cd \"><b>Site a site</b><div class=\"fluxo\"><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><div><b>Campus A</b></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"5\" y=\"11\" width=\"14\" height=\"9\" rx=\"1.5\"/><path d=\"M8 11V8a4 4 0 0 1 8 0v3\"/></svg><div><b>túnel</b></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><div><b>Campus B</b></div></div></div></div></div></figure>"
   ],
   [
    7,
    "tab"
   ]
  ],
  "explicacao": "<p>IP privado não circula na internet. O <b>NAT</b> (Network Address Translation) resolve: ao sair, o roteador troca o IP privado de origem pelo <b>IP público</b>, anota a troca em uma tabela e desfaz na volta. É como a recepção de um hotel: por fora há um telefone só, e ela sabe para qual quarto transferir.</p>\n\n<p>Existem três formas. No NAT <b>estático</b>, um privado corresponde sempre ao mesmo público (bom para servidor). No <b>dinâmico</b>, há um grupo de públicos usados por quem precisar. No <b>PAT</b>, ou NAT de sobrecarga, centenas de máquinas dividem <b>um</b> IP público e são separadas pela <b>porta</b>. É o da sua casa.</p>\n\n<p>Para alguém de fora chegar a um servidor interno é preciso criar um <b>redirecionamento de porta</b> (port forwarding): o que chegar na porta 443 do IP público vai para o 192.168.0.50. O NAT esconde a rede interna, mas <b>não é um firewall</b>.</p>\n<p><b>DNAT</b> muda o destino (redirecionamento de porta) e <b>SNAT</b> muda a origem.</p>\n\n<p>A <b>VPN</b> (Virtual Private Network) resolve outro problema: usar a internet, que é pública, como se fosse um cabo particular. Ela cria um <b>túnel</b>: o pacote original é criptografado e colocado dentro de outro. Quem espiona vê que há tráfego, mas não lê o conteúdo.</p>\n<p>IPsec tem dois modos: <b>transporte</b> protege só os dados, <b>túnel</b> protege o pacote inteiro. As chaves são combinadas pelo <b>IKE</b>. A VPN esconde seu IP do site visitado, que passa a ver o IP do servidor VPN. O provedor da VPN, porém, pode ver o tráfego não criptografado.</p>\n<p><b>MPLS</b> liga filiais por uma rede privada da operadora. Separa o tráfego, mas não criptografa por padrão.</p>\n\n<p>Na VPN de <b>acesso remoto</b>, uma pessoa entra na rede da empresa. Na <b>site a site</b>, dois roteadores ligam duas redes o tempo todo, e o usuário nem percebe. Ela dá confidencialidade, integridade e autenticação. Não acelera a internet e não substitui antivírus.</p>\n<p><b>Split tunneling</b>: só o tráfego da empresa vai pela VPN e o resto sai direto. Uma VPN entrega <b>criptografia, integridade, autenticação e troca de chaves</b>. A autenticação vale para os <b>dois lados</b>, não só para quem envia.</p>\n<p>NAT no Linux (iptables), tabela <b>nat</b>: <b>PREROUTING</b> troca o destino antes de escolher a rota, <b>POSTROUTING</b> troca a origem na saída e <b>OUTPUT</b> cuida do tráfego da própria máquina.</p>",
  "nomeCurto": "NAT e VPN",
  "fontes": [
   [
    "oficial",
    "RFC 2663, tipos de NAT",
    "https://www.rfc-editor.org/rfc/rfc2663"
   ],
   [
    "oficial",
    "RFC 4301, modos do IPsec",
    "https://www.rfc-editor.org/rfc/rfc4301"
   ],
   [
    "oficial",
    "RFC 4303, ESP",
    "https://www.rfc-editor.org/rfc/rfc4303"
   ],
   [
    "oficial",
    "RFC 3193, L2TP com IPsec",
    "https://www.rfc-editor.org/rfc/rfc3193"
   ],
   [
    "oficial",
    "Debian, manual do iptables, DNAT e SNAT",
    "https://manpages.debian.org/bookworm/iptables/iptables-extensions.8.en.html"
   ],
   [
    "oficial",
    "WireGuard",
    "https://www.wireguard.com/"
   ],
   [
    "educação",
    "Manual do Administrador Debian, VPN",
    "https://debian-handbook.info/browse/pt-BR/stable/sect.virtual-private-network.html"
   ],
   [
    "concurso",
    "Estratégia Concursos, NAT",
    "https://www.estrategiaconcursos.com.br/blog/nat-network-address-translation-concurso-pf/"
   ],
   [
    "concurso",
    "Estratégia Concursos, VPN",
    "https://www.estrategiaconcursos.com.br/blog/acesso-remoto-vpn-rdp-concurso-pf/"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "Porta",
    "número que indica qual serviço do computador deve receber os dados",
    "t07-portas"
   ],
   [
    "TLS",
    "camada que protege a conexão, usada no HTTPS",
    "t07-http"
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
    "id": "2sEz-sz0LSw",
    "titulo": "NAT: o que é e como funciona",
    "canal": "Descomplicando a TI",
    "tempo": "14 min",
    "ano": 2025,
    "topicos": [
     "t06-natvpn"
    ],
    "mostra": "Como vários computadores usam um só IP público."
   },
   {
    "id": "TH-tdW8UHRM",
    "titulo": "Como as VPNs funcionam",
    "canal": "Bits Conceituais",
    "tempo": "7 min",
    "ano": 2025,
    "topicos": [
     "t06-natvpn"
    ],
    "mostra": "Túnel, criptografia e IPsec."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFGD 2025, Téc. TI Infraestrutura",
    "numero": 32,
    "resumo": "Para que serve a VPN",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Modos do IPsec",
    "pergunta": "Em uma VPN entre a matriz e a filial, o pacote original inteiro, com o cabeçalho IP, é protegido e colocado dentro de um novo pacote. O modo do IPsec usado é o:",
    "opcoes": [
     "promíscuo",
     "split",
     "bridge",
     "túnel",
     "transporte"
    ],
    "resposta": 3,
    "porque": "O modo transporte protege só os dados e mantém o cabeçalho original.",
    "fonte": [
     "oficial",
     "RFC 4301, modos do IPsec",
     "https://www.rfc-editor.org/rfc/rfc4301"
    ]
   },
   {
    "resumo": "Publicar um servidor interno",
    "pergunta": "Um servidor web tem o IP privado 192.168.0.10. Para que ele seja acessado pela internet através do IP público do roteador, é preciso configurar:",
    "opcoes": [
     "split tunneling, que divide o tráfego",
     "uma rota padrão no servidor DNS",
     "CGNAT na placa do servidor",
     "SNAT, que troca o endereço de origem",
     "DNAT, que troca o endereço de destino"
    ],
    "resposta": 4,
    "porque": "Redirecionamento de porta é DNAT. O SNAT serve para a rede interna sair para a internet.",
    "fonte": [
     "oficial",
     "Debian, manual do iptables, DNAT e SNAT",
     "https://manpages.debian.org/bookworm/iptables/iptables-extensions.8.en.html"
    ]
   },
   {
    "resumo": "Um IP para muitos",
    "pergunta": "Em uma empresa, 200 computadores com IP privado acessam a internet ao mesmo tempo por um único IP público. O roteador distingue as conexões de cada um pelo uso de:",
    "opcoes": [
     "endereços MAC públicos",
     "máscaras diferentes",
     "nomes de domínio diferentes",
     "números de porta diferentes",
     "canais de Wi-Fi diferentes"
    ],
    "resposta": 3,
    "porque": "É a tradução de endereço e porta (NAPT ou PAT): o roteador anota qual porta corresponde a cada computador interno.",
    "fonte": [
     "oficial",
     "RFC 2663, tipos de NAT",
     "https://www.rfc-editor.org/rfc/rfc2663"
    ]
   },
   {
    "resumo": "Sigilo no IPsec",
    "pergunta": "Uma VPN IPsec precisa garantir que ninguém no caminho leia os dados. O protocolo do IPsec que oferece essa confidencialidade é o:",
    "opcoes": [
     "AH",
     "ESP",
     "NAT",
     "ARP",
     "ICMP"
    ],
    "resposta": 1,
    "porque": "O ESP criptografa e também pode autenticar. O AH só garante origem e integridade.",
    "fonte": [
     "oficial",
     "RFC 4303, ESP",
     "https://www.rfc-editor.org/rfc/rfc4303"
    ]
   },
   {
    "resumo": "Trabalho em casa",
    "pergunta": "Uma servidora em casa usa um programa no notebook para entrar na rede da universidade com criptografia. Esse tipo de VPN é o de:",
    "opcoes": [
     "site a site",
     "rede local virtual (VLAN)",
     "NAT estático",
     "agregação de link",
     "acesso remoto"
    ],
    "resposta": 4,
    "porque": "O acesso remoto liga uma pessoa à rede. O site a site liga duas redes inteiras, como matriz e filial.",
    "fonte": [
     "concurso",
     "Estratégia Concursos, VPN",
     "https://www.estrategiaconcursos.com.br/blog/acesso-remoto-vpn-rdp-concurso-pf/"
    ]
   }
  ]
 },
 {
  "id": "t06-ipv6",
  "nome": "Endereço IPv6",
  "importancia": 6,
  "prioridade": "média",
  "frase": "O IPv6 tem 128 bits em hexadecimal, foi criado porque o IPv4 acabou e dispensa NAT e broadcast.",
  "tabela": {
   "titulo": "Tipos de endereço IPv6",
   "colunas": [
    "Tipo",
    "Começa com",
    "Equivale a"
   ],
   "linhas": [
    [
     "Global unicast",
     "2000::/3 (2 ou 3)",
     "IPv4 público"
    ],
    [
     "Link-local",
     "fe80::/10",
     "só no trecho local, toda interface tem"
    ],
    [
     "Unique local",
     "fc00::/7 (fc ou fd)",
     "IPv4 privado"
    ],
    [
     "Multicast",
     "ff00::/8",
     "multicast e broadcast"
    ],
    [
     "Loopback",
     "::1",
     "127.0.0.1"
    ],
    [
     "Não especificado",
     "::",
     "0.0.0.0"
    ]
   ]
  },
  "exemplo": "<p>O endereço <code>2001:db8::1::5</code> é válido? <b>Não</b>, o :: aparece duas vezes. E <code>fe80::1</code>? É válido e é <b>link-local</b>: funciona só no trecho e nenhum roteador o encaminha.</p>",
  "decorar": [
   "128 bits, 8 grupos de 16 bits, em hexadecimal.",
   ":: só uma vez.",
   "fe80 é link-local, ff é multicast, ::1 é loopback, fc e fd são privados.",
   "Sem broadcast e sem ARP.",
   "Cabeçalho fixo de 40 bytes."
  ],
  "pegadinhas": [
   "Dizer que o IPv6 tem 64 bits ou é escrito em decimal.",
   "Tirar zeros à direita do grupo. Só os da esquerda somem: 42a0 não vira 42a.",
   "Dizer que IPv4 e IPv6 conversam direto. Precisa de técnica de transição.",
   "Dizer que o IPv6 precisa de NAT. Ele foi feito para dispensar."
  ],
  "figuras": [
   [
    1,
    "<figure class=\"fig\"><figcaption>Abreviando passo a passo</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>Completo</b><span>2001:0db8:0000:0000:0000:ff00:0042:8329</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>Sem zeros à esquerda</b><span>2001:db8:0:0:0:ff00:42:8329</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>Com ::</b><span>2001:db8::ff00:42:8329</span></div></div></div></figure>"
   ],
   [
    1,
    "tab"
   ],
   [
    5,
    "<figure class=\"fig\"><figcaption>Três formas de conviver</figcaption><div class=\"cards\"><div class=\"cd vd\"><b>Pilha dupla</b>a máquina fala os dois</div><div class=\"cd am\"><b>Túnel</b>um pacote IPv6 dentro de um IPv4</div><div class=\"cd \"><b>Tradução</b>NAT64 converte o endereço</div></div></figure>"
   ]
  ],
  "explicacao": "<p>O IPv4 tem cerca de 4,3 bilhões de endereços, e eles acabaram. O <b>IPv6</b> tem <b>128 bits</b>, um número tão grande que cada aparelho pode ter o próprio endereço público. Ele é escrito em <b>8 grupos de 4 dígitos hexadecimais</b>, separados por dois-pontos. Cada grupo tem 16 bits, e às vezes é chamado de hexteto.</p>\n\n<p>Para encurtar há duas regras. Primeira: <b>zeros à esquerda</b> de cada grupo podem sumir, então 0db8 vira db8. Segunda: <b>uma única vez</b> no endereço, uma sequência de grupos zerados pode virar <b>::</b>. Só uma vez, senão não daria para saber quantos zeros há em cada lugar.</p>\n\n<p>O padrão é dividir ao meio: os primeiros <b>64 bits</b> são a rede e os outros 64 identificam a interface. Uma máquina pode se configurar sozinha pelo <b>SLAAC</b>: recebe o prefixo do roteador e cria o próprio final. Também existe <b>DHCPv6</b>.</p>\n<p><b>EUI-64</b> cria a parte da interface a partir do MAC, pondo fffe no meio e invertendo um bit. A banca cobra, mas hoje se recomenda um final que não revele o MAC (RFC 8064).</p>\n\n<p>O que mudou em relação ao IPv4: <b>não há broadcast</b>, tudo que era para todos virou multicast. O ARP foi trocado pelo <b>NDP</b>, que usa ICMPv6. O cabeçalho tem tamanho fixo de 40 bytes e não tem checksum, o que alivia o roteador. O TTL virou <b>Hop Limit</b>. E só a origem pode fragmentar.</p>\n\n<p>Como os dois não se entendem diretamente, a transição usa três técnicas: <b>pilha dupla</b> (a máquina tem IPv4 e IPv6 ao mesmo tempo), <b>túnel</b> (IPv6 viaja dentro do IPv4) e <b>tradução</b> (NAT64 converte um no outro).</p>\n<p><b>Tipos de entrega</b> no IPv6: unicast, multicast e anycast. Para testar: <code>ping -6</code> no Windows e <code>ping -6</code> ou <code>ping6</code> no Linux. No DNS, o registro é o <b>AAAA</b>.</p>\n<p>Em URL, o IPv6 vai entre colchetes: <code>http://[2001:db8::1]:8080</code>. O suporte ao <b>IPsec</b> já foi obrigatório no IPv6. Hoje é uma recomendação (RFC 8504), e usar ou não é escolha de quem administra.</p>",
  "nomeCurto": "IPv6",
  "fontes": [
   [
    "oficial",
    "RFC 4291, endereçamento IPv6",
    "https://www.rfc-editor.org/rfc/rfc4291"
   ],
   [
    "oficial",
    "RFC 8200, cabeçalho do IPv6",
    "https://www.rfc-editor.org/rfc/rfc8200"
   ],
   [
    "oficial",
    "RFC 5952, forma abreviada",
    "https://www.rfc-editor.org/rfc/rfc5952"
   ],
   [
    "oficial",
    "RFC 4861, descoberta de vizinhos",
    "https://www.rfc-editor.org/rfc/rfc4861"
   ],
   [
    "oficial",
    "RFC 4862, autoconfiguração SLAAC",
    "https://www.rfc-editor.org/rfc/rfc4862"
   ],
   [
    "oficial",
    "RFC 3986, IPv6 em URL",
    "https://www.rfc-editor.org/rfc/rfc3986"
   ],
   [
    "oficial",
    "RFC 8064, identificador de interface",
    "https://www.rfc-editor.org/rfc/rfc8064"
   ],
   [
    "oficial",
    "RFC 8504, IPsec no IPv6",
    "https://www.rfc-editor.org/rfc/rfc8504"
   ],
   [
    "educação",
    "NIC.br, endereçamento IPv6",
    "https://ipv6.br/post/enderecamento/"
   ],
   [
    "educação",
    "NIC.br, transição para o IPv6",
    "https://ipv6.br/post/transicao/"
   ],
   [
    "concurso",
    "Gran Concursos, endereço IP",
    "https://blog.grancursosonline.com.br/endereco-ip-o-que-e-tipos-e-como-funciona/"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "ping",
    "comando que testa se um endereço responde",
    "t06-diag"
   ],
   [
    "DNS",
    "transforma nomes de sites em endereços IP",
    "t07-dns"
   ]
  ],
  "videos": [
   {
    "id": "BpZNuc-xjFg",
    "titulo": "O que é o IPv6",
    "canal": "Hardware Redes Brasil",
    "tempo": "18 min",
    "ano": 2025,
    "topicos": [
     "t06-ipv6"
    ],
    "mostra": "Por que ele existe e o que muda em relação ao IPv4."
   },
   {
    "id": "g1Gt-i19pcA",
    "titulo": "Tipos de endereço IPv6",
    "canal": "Prof Sérgio Cardoso",
    "tempo": "24 min",
    "ano": 2020,
    "topicos": [
     "t06-ipv6"
    ],
    "mostra": "Unicast, multicast, anycast, global e de link local."
   }
  ],
  "jaCaiu": [
   {
    "origem": "UFV 2023, Técnico de TI",
    "numero": 6,
    "resumo": "IPv4 e IPv6",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "IPv6 na URL",
    "pergunta": "Um servidor web responde na porta 8080 do endereço 2001:db8::5. A forma correta de acessá-lo no navegador é:",
    "opcoes": [
     "http://(2001:db8::5):8080",
     "http://[2001:db8::5:8080]",
     "http://2001.db8.5:8080",
     "http://[2001:db8::5]:8080",
     "http://2001:db8::5:8080"
    ],
    "resposta": 3,
    "porque": "Os colchetes separam o endereço da porta, porque os dois usam dois-pontos.",
    "fonte": [
     "oficial",
     "RFC 3986, IPv6 em URL",
     "https://www.rfc-editor.org/rfc/rfc3986"
    ]
   },
   {
    "resumo": "Recursos do IPv6",
    "pergunta": "Sobre o IPv6, analise as afirmativas:<br>I. No DNS, o registro que liga um nome a um endereço IPv6 é o AAAA.<br>II. O broadcast é usado para descobrir os vizinhos da rede local.<br>III. No EUI-64, o identificador da interface é criado a partir do endereço MAC.<br>Está correto o que se afirma em:",
    "opcoes": [
     "I, apenas",
     "I e II, apenas",
     "I e III, apenas",
     "II e III, apenas",
     "I, II e III"
    ],
    "resposta": 2,
    "porque": "O IPv6 não tem broadcast. A descoberta de vizinhos (NDP) usa multicast.",
    "fonte": [
     "oficial",
     "RFC 4291, endereçamento IPv6",
     "https://www.rfc-editor.org/rfc/rfc4291"
    ]
   },
   {
    "resumo": "Abreviar um IPv6",
    "pergunta": "A forma abreviada que representa corretamente o endereço 2001:0db8:0000:0000:0a00:0000:0000:0012 é:",
    "opcoes": [
     "2001:db8::a00::12",
     "2001:db8::a00:0:0:12",
     "2001:db8:a00::12",
     "2001:db8::a:0:0:12",
     "2001:db80::a00:0:0:12"
    ],
    "resposta": 1,
    "porque": "Saem os zeros à esquerda de cada grupo e uma única sequência vira ::. Com dois :: não daria para saber quantos zeros há em cada lugar, e 0a00 vira a00, nunca a.",
    "fonte": [
     "oficial",
     "RFC 4291, endereçamento IPv6",
     "https://www.rfc-editor.org/rfc/rfc4291"
    ]
   },
   {
    "resumo": "Técnica de transição",
    "pergunta": "Os servidores de uma universidade passaram a ter, ao mesmo tempo e na mesma placa, um endereço IPv4 e um IPv6, usando um ou outro conforme o destino. Essa técnica de transição é a:",
    "opcoes": [
     "tradução NAT64",
     "túnel 6in4",
     "sumarização de rotas",
     "pilha dupla",
     "autoconfiguração SLAAC"
    ],
    "resposta": 3,
    "porque": "Pilha dupla é ter os dois protocolos ativos. O túnel leva IPv6 dentro de IPv4 e o NAT64 converte um no outro.",
    "fonte": [
     "educação",
     "NIC.br, transição para o IPv6",
     "https://ipv6.br/post/transicao/"
    ]
   },
   {
    "resumo": "Endereço fe80",
    "pergunta": "Uma placa de rede com IPv6 ativo mostra o endereço fe80::1a2b:3c4d:5e6f:7a8b, mesmo sem roteador. Esse endereço é:",
    "opcoes": [
     "link-local, válido só no trecho de rede em que a placa está",
     "global, acessível pela internet",
     "de multicast",
     "de loopback",
     "de broadcast"
    ],
    "resposta": 0,
    "porque": "A faixa fe80::/10 é criada em toda interface com IPv6 e não é encaminhada por roteadores.",
    "fonte": [
     "oficial",
     "RFC 4291, endereçamento IPv6",
     "https://www.rfc-editor.org/rfc/rfc4291"
    ]
   }
  ]
 },
 {
  "id": "t06-vlan",
  "nome": "VLAN, redes locais virtuais",
  "importancia": 5,
  "prioridade": "média",
  "frase": "A VLAN divide um switch físico em várias redes lógicas separadas, sem comprar outro equipamento.",
  "exemplo": "<p>O professor mudou de sala, mas precisa continuar na rede da secretaria. O técnico não puxa cabo novo: entra no switch e coloca a porta da nova sala na VLAN da secretaria.</p>",
  "decorar": [
   "Cada VLAN é um domínio de broadcast.",
   "802.1Q é o padrão da etiqueta.",
   "Acesso: uma VLAN. Tronco: várias.",
   "Entre VLANs, só com roteamento.",
   "O número da VLAN tem 12 bits, de 1 a 4094."
  ],
  "pegadinhas": [
   "Dizer que VLAN precisa de um switch para cada rede. A ideia é justamente evitar isso.",
   "Dizer que VLANs se comunicam por estarem no mesmo switch.",
   "Trocar 802.1Q (VLAN) com 802.1X (autenticação) ou 802.11 (Wi-Fi).",
   "VLAN não é rede sem fio, apesar do nome parecido com WLAN."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Um switch, três redes</figcaption><div class=\"faixa\"><div class=\"am\" style=\"flex-grow:1\"><b>VLAN 10, financeiro</b><span>10.0.10.0/24</span></div><div class=\"vd\" style=\"flex-grow:1\"><b>VLAN 20, alunos</b><span>10.0.20.0/24</span></div><div class=\"rx\" style=\"flex-grow:1\"><b>VLAN 30, visitantes</b><span>10.0.30.0/24</span></div></div><p class=\"leg\">Uma máquina da VLAN 20 não enxerga a VLAN 10, mesmo ligada no mesmo aparelho.</p></figure>"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>Etiqueta só no tronco</figcaption><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"12\" width=\"18\" height=\"8\" rx=\"1.5\"/><path d=\"M7 16h.01M11 16h.01M8 12V6M16 12V6M5 5a4 4 0 0 1 6 0M13 5a4 4 0 0 1 6 0\"/></svg><b>Switch 1</b></div><div class=\"setas\"><div class=\"lin d am\"><span>tag 10 + quadro</span></div><div class=\"lin d vd\"><span>tag 20 + quadro</span></div><div class=\"meio \">tronco 802.1Q</div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"12\" width=\"18\" height=\"8\" rx=\"1.5\"/><path d=\"M7 16h.01M11 16h.01M8 12V6M16 12V6M5 5a4 4 0 0 1 6 0M13 5a4 4 0 0 1 6 0\"/></svg><b>Switch 2</b></div></div><p class=\"leg\">O computador não vê a etiqueta: ela sai quando o quadro vai para uma porta de acesso.</p></figure>"
   ]
  ],
  "explicacao": "<p>Imagine um escritório único com financeiro, alunos e visitantes ligados no mesmo switch. Sem VLAN, todos recebem o broadcast de todos. Com <b>VLAN</b> (Virtual LAN), você diz que as portas 1 a 8 são da VLAN 10 e as 9 a 16 da VLAN 20. É como erguer paredes invisíveis: cada VLAN vira um <b>domínio de broadcast</b> próprio, geralmente com sua sub-rede.</p>\n\n<p>As portas podem ser de dois tipos. A porta de <b>acesso</b> pertence a uma VLAN só e recebe o computador. A porta <b>tronco</b> (trunk) leva várias VLANs no mesmo cabo, entre switches ou até o roteador. Para não misturar, o quadro ganha uma etiqueta (<b>tag</b>) com o número da VLAN, definida pelo padrão <b>IEEE 802.1Q</b>.</p>\n<p><b>VLAN nativa</b> é a que passa no tronco sem etiqueta. Por padrão é a 1 em muitos fabricantes. A VLAN pode ser definida por <b>porta</b> (a mais comum), por MAC ou por autenticação 802.1X.</p>\n<p>A etiqueta 802.1Q acrescenta 4 bytes ao quadro.</p>\n\n<p>VLANs diferentes <b>não conversam sozinhas</b>, porque são redes diferentes. Para passar de uma à outra é preciso camada 3: um <b>roteador</b> (com uma subinterface por VLAN, chamado router-on-a-stick) ou um <b>switch de camada 3</b>. Nesse ponto entra o controle de quem pode falar com quem.</p>\n\n<p>Os benefícios: menos broadcast, mais <b>segurança</b>, facilidade para mudar alguém de setor (só troca a porta de VLAN, sem mexer em cabo) e economia de equipamento.</p>\n<p><b>VLAN de voz</b> separa os telefones IP para dar prioridade à voz. Um ponto de acesso pode ligar cada nome de Wi-Fi (SSID) a uma VLAN: um para servidores, outro para visitantes.</p>",
  "nomeCurto": "VLAN",
  "fontes": [
   [
    "oficial",
    "Cisco, etiqueta 802.1Q e VLAN nativa",
    "https://www.cisco.com/c/en/us/support/docs/lan-switching/8021q/17056-741-4.html"
   ],
   [
    "oficial",
    "Juniper, VLANs, portas de acesso e tronco",
    "https://www.juniper.net/documentation/us/en/software/junos/multicast-l2/topics/topic-map/bridging-and-vlans.html"
   ],
   [
    "oficial",
    "Fortinet, roteamento entre VLANs",
    "https://docs.fortinet.com/document/fortigate/7.4.0/administration-guide/402940/vlans"
   ],
   [
    "concurso",
    "Estratégia Concursos, tipos de redes",
    "https://www.estrategiaconcursos.com.br/blog/tipos-redes-concurso-pf"
   ],
   [
    "oficial",
    "NIST SP 800-153, redes Wi-Fi separadas",
    "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-153.pdf"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "WXkwAmxUVn0",
    "titulo": "O que é VLAN",
    "canal": "Bóson Treinamentos",
    "tempo": "13 min",
    "ano": 2013,
    "topicos": [
     "t06-vlan"
    ],
    "mostra": "Como dividir um switch em redes separadas."
   },
   {
    "id": "9C9TEmf1TkQ",
    "titulo": "VLAN trunk e 802.1Q",
    "canal": "Simplificando TI",
    "tempo": "14 min",
    "ano": 2018,
    "topicos": [
     "t06-vlan"
    ],
    "mostra": "Como várias VLANs passam pelo mesmo cabo."
   }
  ],
  "jaCaiu": [
   {
    "origem": "UFV 2023, Técnico de TI",
    "numero": 5,
    "resumo": "Características da VLAN",
    "fapec": false
   },
   {
    "origem": "Verbena, IFS 2024, Téc. TI Infraestrutura",
    "numero": 35,
    "resumo": "Quadro 802.1Q",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "VLAN nativa",
    "pergunta": "Em um tronco 802.1Q, a VLAN cujos quadros passam SEM etiqueta é chamada de:",
    "opcoes": [
     "de voz",
     "nativa",
     "de acesso",
     "privada",
     "de gerência"
    ],
    "resposta": 1,
    "porque": "Por padrão, em muitos fabricantes, é a VLAN 1.",
    "fonte": [
     "oficial",
     "Cisco, etiqueta 802.1Q e VLAN nativa",
     "https://www.cisco.com/c/en/us/support/docs/lan-switching/8021q/17056-741-4.html"
    ]
   },
   {
    "resumo": "Wi-Fi de visitantes",
    "pergunta": "Um mesmo ponto de acesso deve oferecer a rede dos servidores e a dos visitantes, sem que uma alcance a outra. A solução adequada é:",
    "opcoes": [
     "criar dois SSIDs, cada um ligado a uma VLAN",
     "desativar o DHCP para os visitantes",
     "usar um único SSID com senha mais longa",
     "ligar o ponto de acesso a um hub",
     "usar canais diferentes para o mesmo SSID"
    ],
    "resposta": 0,
    "porque": "Cada nome de rede vai para uma VLAN, e o firewall controla o que passa entre elas.",
    "fonte": [
     "oficial",
     "NIST SP 800-153, redes Wi-Fi separadas",
     "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-153.pdf"
    ]
   },
   {
    "resumo": "Comunicação entre VLANs",
    "pergunta": "Os computadores das VLANs 10 e 20 estão no mesmo switch de camada 2 e cada VLAN tem sua sub-rede. Para que um computador da VLAN 10 acesse um da VLAN 20, é necessário:",
    "opcoes": [
     "colocar os dois na mesma velocidade de porta",
     "trocar o cabo por fibra óptica",
     "um roteador ou um switch de camada 3",
     "aumentar a tabela MAC do switch",
     "desativar o 802.1Q no tronco"
    ],
    "resposta": 2,
    "porque": "Cada VLAN é uma rede separada. Passar de uma para outra é rotear, tarefa de camada 3.",
    "fonte": [
     "oficial",
     "Fortinet, roteamento entre VLANs",
     "https://docs.fortinet.com/document/fortigate/7.4.0/administration-guide/402940/vlans"
    ]
   },
   {
    "resumo": "Alcance do broadcast",
    "pergunta": "Um switch tem as VLANs 10, 20 e 30. Um computador da VLAN 10 envia um quadro de broadcast. Ele será entregue:",
    "opcoes": [
     "a todas as portas do switch",
     "às portas das VLANs 20 e 30",
     "às portas da VLAN 10 e às portas de tronco que a transportam",
     "somente à porta do servidor",
     "a nenhuma porta, porque VLAN bloqueia broadcast"
    ],
    "resposta": 2,
    "porque": "Cada VLAN é um domínio de broadcast separado, mesmo dentro do mesmo switch.",
    "fonte": [
     "oficial",
     "Juniper, VLANs, portas de acesso e tronco",
     "https://www.juniper.net/documentation/us/en/software/junos/multicast-l2/topics/topic-map/bridging-and-vlans.html"
    ]
   },
   {
    "resumo": "Ligação entre switches",
    "pergunta": "Dois switches têm, cada um, computadores das VLANs 10, 20 e 30. Para levar as três VLANs por um único cabo entre eles, as portas devem ser configuradas como:",
    "opcoes": [
     "tronco",
     "acesso",
     "espelhamento",
     "console",
     "loopback"
    ],
    "resposta": 0,
    "porque": "A porta de tronco leva várias VLANs, marcando os quadros com a etiqueta. A porta de acesso pertence a uma VLAN de dados.",
    "fonte": [
     "oficial",
     "Juniper, VLANs, portas de acesso e tronco",
     "https://www.juniper.net/documentation/us/en/software/junos/multicast-l2/topics/topic-map/bridging-and-vlans.html"
    ]
   }
  ]
 },
 {
  "id": "t06-wifi",
  "nome": "Wi-Fi: padrões 802.11, canais e configuração",
  "importancia": 7,
  "prioridade": "alta",
  "frase": "O Wi-Fi segue os padrões IEEE 802.11. A faixa de 2,4 GHz vai mais longe e a de 5 GHz é mais rápida e menos congestionada.",
  "tabela": {
   "titulo": "Gerações do Wi-Fi",
   "colunas": [
    "Padrão",
    "Nome",
    "Faixa",
    "Velocidade máxima teórica"
   ],
   "linhas": [
    [
     "802.11b",
     "",
     "2,4 GHz",
     "11 Mb/s"
    ],
    [
     "802.11a",
     "",
     "5 GHz",
     "54 Mb/s"
    ],
    [
     "802.11g",
     "",
     "2,4 GHz",
     "54 Mb/s"
    ],
    [
     "802.11n",
     "Wi-Fi 4",
     "2,4 e 5 GHz",
     "600 Mb/s"
    ],
    [
     "802.11ac",
     "Wi-Fi 5",
     "5 GHz",
     "cerca de 6,9 Gb/s"
    ],
    [
     "802.11ax",
     "Wi-Fi 6 e 6E",
     "2,4, 5 e 6 GHz",
     "cerca de 9,6 Gb/s"
    ],
    [
     "802.11be",
     "Wi-Fi 7",
     "2,4, 5 e 6 GHz",
     "cerca de 46 Gb/s"
    ]
   ]
  },
  "exemplo": "<p>No laboratório, três pontos de acesso em 2,4 GHz usam os canais 1, 3 e 6, e a rede está lenta. O <b>3</b> se sobrepõe aos outros dois. Mudar para <b>1, 6 e 11</b> resolve a interferência sem gastar nada.</p>",
  "decorar": [
   "Canais sem sobreposição em 2,4 GHz: 1, 6 e 11.",
   "2,4 GHz vai mais longe, 5 GHz é mais rápida.",
   "b e g: 2,4. a e ac: 5. n e ax: as duas.",
   "Wi-Fi 4 é n, 5 é ac, 6 é ax, 7 é be.",
   "SSID é o nome, BSSID é o MAC do ponto de acesso."
  ],
  "pegadinhas": [
   "Dizer que um canal só atrapalha o vizinho imediato. Ele invade até 4 canais para cada lado.",
   "Dizer que canal mais alto é mais rápido.",
   "Dizer que mais potência garante conexão melhor com qualquer número de aparelhos.",
   "O 802.11a é anterior ao g e já usava 5 GHz. A letra não indica a ordem de velocidade."
  ],
  "figuras": [
   [
    0,
    "tab"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Canais em 2,4 GHz</figcaption><div class=\"faixa\"><div class=\"vd\" style=\"flex-grow:4\"><b>1</b><span>livre</span></div><div class=\"cz\" style=\"flex-grow:3\"><b>2 a 5</b><span>invadem 1 e 6</span></div><div class=\"am\" style=\"flex-grow:4\"><b>6</b><span>livre</span></div><div class=\"cz\" style=\"flex-grow:3\"><b>7 a 10</b><span>invadem 6 e 11</span></div><div class=\"rx\" style=\"flex-grow:4\"><b>11</b><span>livre</span></div></div><p class=\"leg\">Canal com número maior não é mais rápido. A largura (20, 40, 80 ou 160 MHz) é que aumenta a velocidade.</p></figure>"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>Escolhendo a faixa</figcaption><div class=\"dec\"><div class=\"pg\"><b>1. O aparelho está perto?</b></div><div class=\"nao\"><span>não</span>use <b>2,4 GHz</b>, que alcança mais</div><div class=\"sim\">sim</div><div class=\"pg\"><b>2. Ele aceita 5 GHz?</b></div><div class=\"nao\"><span>não</span>use <b>2,4 GHz</b> no canal 1, 6 ou 11</div><div class=\"sim\">sim</div><div class=\"fim\">Use <b>5 GHz</b></div></div></figure>"
   ]
  ],
  "explicacao": "<p>O <b>Wi-Fi</b> é o nome comercial da família <b>IEEE 802.11</b>. Cada geração tem uma letra e, desde 2018, um número mais simples. As gerações novas são mais rápidas e, em geral, aceitam aparelhos antigos na mesma faixa.</p>\n\n<p>As faixas se comportam de forma diferente. <b>2,4 GHz</b> atravessa melhor as paredes e alcança mais, mas é lenta e disputada por Bluetooth, micro-ondas e vizinhos. <b>5 GHz</b> é mais rápida e tem mais canais, porém alcança menos. <b>6 GHz</b>, do Wi-Fi 6E em diante, é a mais livre e a de menor alcance.</p>\n\n<p>Cada faixa é dividida em <b>canais</b>. Em 2,4 GHz, no Brasil, são 13 canais separados por 5 MHz, mas cada transmissão ocupa cerca de 20 MHz. Por isso um canal invade os vizinhos, e só <b>três não se sobrepõem: 1, 6 e 11</b>. Dois pontos de acesso próximos devem usar canais diferentes entre esses.</p>\n\n<p>Na configuração aparecem alguns nomes. <b>SSID</b> é o nome da rede. <b>BSSID</b> é o MAC do ponto de acesso. No modo <b>infraestrutura</b> todos passam pelo ponto de acesso, e no <b>ad hoc</b> os aparelhos falam direto. <b>Roaming</b> é andar pelo prédio trocando de ponto de acesso sem cair, com o mesmo SSID.</p>\n\n<p>Aumentar a potência nem sempre ajuda: o celular ouve o ponto de acesso, mas o ponto de acesso pode não ouvir o celular, e ainda atrapalha os vizinhos. Melhor mudar a posição, escolher um canal livre ou pôr outro ponto de acesso. O <b>QoS</b> dá prioridade a voz e vídeo, também no Wi-Fi (padrão WMM).</p>\n<p><b>MIMO</b> usa várias antenas ao mesmo tempo. <b>MU-MIMO</b> atende vários aparelhos de uma vez. <b>OFDMA</b>, do Wi-Fi 6, divide o canal entre vários aparelhos. <b>Beamforming</b> concentra o sinal na direção do aparelho.</p>\n<p>O meio é compartilhado e half-duplex: quanto mais aparelhos, menor a fatia de cada um. <b>Repetidor</b> amplia o alcance, mas costuma cortar a velocidade. <b>Mesh</b> usa vários pontos coordenados.</p>\n<p>O sinal é medido em <b>dBm</b>, em números negativos: -40 é ótimo, -80 é ruim. <b>Handover</b> é a troca de antena sem cair. <b>Horizontal</b>: mesma tecnologia (de um AP para outro). <b>Vertical</b>: tecnologia diferente (do Wi-Fi para o 5G).</p>",
  "nomeCurto": "Wi-Fi: padrões e canais",
  "fontes": [
   [
    "oficial",
    "HPE Aruba, gerações do Wi-Fi",
    "https://arubanetworking.hpe.com/techdocs/aos/wifi-design-deploy/generations/overview/"
   ],
   [
    "educação",
    "Wikipédia, padrões e velocidades 802.11",
    "https://en.wikipedia.org/wiki/IEEE_802.11"
   ],
   [
    "educação",
    "Computerworld, canais 1, 6 e 11",
    "https://www.computerworld.com/article/1336539/wi-fi-channel-planning-in-2-4-ghz.html"
   ],
   [
    "oficial",
    "Apple, ajustes recomendados do roteador",
    "https://support.apple.com/pt-br/102766"
   ],
   [
    "oficial",
    "RFC 3753, handover horizontal e vertical",
    "https://www.rfc-editor.org/rfc/rfc3753"
   ],
   [
    "educação",
    "NetSpot, intensidade do sinal em dBm",
    "https://www.netspotapp.com/wifi-signal-strength/what-is-rssi-level.html"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "jGYt9V5RXpQ",
    "titulo": "Padrões 802.11 do Wi-Fi",
    "canal": "Hackone, CCIE Lucas Palma",
    "tempo": "11 min",
    "ano": 2024,
    "topicos": [
     "t06-wifi"
    ],
    "mostra": "Os padrões, as frequências e os canais."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFGD 2025, Téc. TI Infraestrutura",
    "numero": 40,
    "resumo": "Canais, potência e QoS no Wi-Fi",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Tipos de handover",
    "pergunta": "Um celular sai do prédio e troca automaticamente a conexão Wi-Fi pela rede 5G. Essa troca é um handover:",
    "opcoes": [
     "horizontal, porque mantém a mesma operadora",
     "horizontal, porque muda a tecnologia",
     "vertical, porque muda a tecnologia",
     "vertical, porque muda apenas o canal",
     "paralelo, porque usa as duas redes"
    ],
    "resposta": 2,
    "porque": "Horizontal é entre pontos da mesma tecnologia, como de um AP para outro.",
    "fonte": [
     "oficial",
     "RFC 3753, handover horizontal e vertical",
     "https://www.rfc-editor.org/rfc/rfc3753"
    ]
   },
   {
    "resumo": "Intensidade do sinal",
    "pergunta": "Um técnico mediu o sinal Wi-Fi em quatro salas: biblioteca com -42 dBm, laboratório com -58 dBm, secretaria com -71 dBm e auditório com -83 dBm. O MELHOR sinal está em:",
    "opcoes": [
     "biblioteca",
     "nenhuma, porque valores negativos indicam ausência de sinal",
     "auditório",
     "secretaria",
     "laboratório"
    ],
    "resposta": 0,
    "porque": "Quanto mais perto de zero, mais forte. O sinal bom é negativo mesmo.",
    "fonte": [
     "educação",
     "NetSpot, intensidade do sinal em dBm",
     "https://www.netspotapp.com/wifi-signal-strength/what-is-rssi-level.html"
    ]
   },
   {
    "resumo": "Três pontos de acesso",
    "pergunta": "Três pontos de acesso próximos usarão a faixa de 2,4 GHz com canais de 20 MHz. Para não haver sobreposição entre eles, os canais devem ser:",
    "opcoes": [
     "1, 2 e 3",
     "1, 4 e 8",
     "1, 6 e 11",
     "3, 5 e 7",
     "9, 10 e 11"
    ],
    "resposta": 2,
    "porque": "Nessa faixa, os canais vizinhos se sobrepõem. O 1, o 6 e o 11 ficam afastados o suficiente.",
    "fonte": [
     "educação",
     "Computerworld, canais 1, 6 e 11",
     "https://www.computerworld.com/article/1336539/wi-fi-channel-planning-in-2-4-ghz.html"
    ]
   },
   {
    "resumo": "Nome comercial",
    "pergunta": "O nome comercial Wi-Fi 6 corresponde ao padrão IEEE:",
    "opcoes": [
     "802.11ax",
     "802.11ac",
     "802.11be",
     "802.11g",
     "802.11n"
    ],
    "resposta": 0,
    "porque": "Wi-Fi 4 é o n, Wi-Fi 5 é o ac, Wi-Fi 6 é o ax e Wi-Fi 7 é o be.",
    "fonte": [
     "educação",
     "Wikipédia, padrões e velocidades 802.11",
     "https://en.wikipedia.org/wiki/IEEE_802.11"
    ]
   },
   {
    "resumo": "Rede que não aparece",
    "pergunta": "Um roteador emite uma rede só em 5 GHz, no padrão 802.11ac. Um notebook antigo, com placa 802.11g, não a encontra. O motivo é que o 802.11g:",
    "opcoes": [
     "funciona apenas em 6 GHz",
     "exige cabo de par trançado",
     "não aceita rede com senha",
     "funciona apenas em 2,4 GHz",
     "usa somente o canal 36"
    ],
    "resposta": 3,
    "porque": "O b e o g trabalham em 2,4 GHz. O ac trabalha em 5 GHz, então um não enxerga o outro.",
    "fonte": [
     "educação",
     "Wikipédia, padrões e velocidades 802.11",
     "https://en.wikipedia.org/wiki/IEEE_802.11"
    ]
   }
  ]
 },
 {
  "id": "t06-wifiseg",
  "nome": "Segurança no Wi-Fi: WPA2 e WPA3",
  "importancia": 6,
  "prioridade": "alta",
  "frase": "WEP e WPA estão quebrados. Use WPA3 ou, no mínimo, WPA2 com AES.",
  "tabela": {
   "titulo": "Evolução da segurança",
   "colunas": [
    "Protocolo",
    "Cifra",
    "Situação"
   ],
   "linhas": [
    [
     "WEP (1997)",
     "RC4",
     "quebrado, não usar"
    ],
    [
     "WPA (2003)",
     "TKIP com RC4",
     "obsoleto"
    ],
    [
     "WPA2 (2004)",
     "AES-CCMP",
     "mínimo aceitável"
    ],
    [
     "WPA3 (2018)",
     "AES com SAE",
     "recomendado"
    ]
   ]
  },
  "exemplo": "<p>Um aparelho antigo só aceita WPA com TKIP. Baixar a segurança da rede inteira por causa dele expõe todo mundo. O certo é trocar o aparelho ou colocá-lo em uma rede separada, sem acesso aos sistemas.</p>",
  "decorar": [
   "Do pior para o melhor: WEP, WPA, WPA2, WPA3.",
   "WPA2 usa AES (CCMP), WPA usa TKIP, WEP usa RC4.",
   "WPA3 usa SAE.",
   "PSK é senha única, Enterprise usa RADIUS e 802.1X.",
   "WPS deve ficar desligado."
  ],
  "pegadinhas": [
   "WAP parece WPA, mas não é protocolo de segurança. WAP é a sigla de ponto de acesso sem fio ou de um protocolo antigo de celular.",
   "Achar que ocultar o SSID protege a rede.",
   "WPA2 com TKIP é mais fraco que WPA2 com AES.",
   "802.1X é autenticação. 802.11 é o Wi-Fi."
  ],
  "figuras": [
   [
    0,
    "tab"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Pessoal e empresarial</figcaption><div class=\"cards\"><div class=\"cd \"><b>Pessoal</b><div class=\"fluxo\"><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"7\" y=\"2.5\" width=\"10\" height=\"19\" rx=\"2\"/><path d=\"M11 18.5h2\"/></svg><div><b>Todos</b><span>a mesma senha</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"12\" width=\"18\" height=\"8\" rx=\"1.5\"/><path d=\"M7 16h.01M11 16h.01M8 12V6M16 12V6M5 5a4 4 0 0 1 6 0M13 5a4 4 0 0 1 6 0\"/></svg><div><b>Ponto de acesso</b><span>confere sozinho</span></div></div></div></div><div class=\"cd \"><b>Empresarial</b><div class=\"fluxo\"><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4.500 3.500-7 8-7s8 2.500 8 7\"/></svg><div><b>Cada um</b><span>usuário e senha</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"12\" width=\"18\" height=\"8\" rx=\"1.5\"/><path d=\"M7 16h.01M11 16h.01M8 12V6M16 12V6M5 5a4 4 0 0 1 6 0M13 5a4 4 0 0 1 6 0\"/></svg><div><b>Ponto de acesso</b><span>repassa</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><div><b>RADIUS</b><span>confere</span></div></div></div></div></div><p class=\"leg\">No empresarial, se alguém sai da empresa basta bloquear aquele usuário.</p></figure>"
   ]
  ],
  "explicacao": "<p>No cabo, para espionar é preciso estar ligado a ele. No Wi-Fi, o sinal passa pela parede e qualquer um por perto recebe. Por isso a <b>criptografia</b> é obrigatória na prática. Ela evoluiu em quatro etapas.</p>\n\n<p>O <b>WEP</b> usava a cifra RC4 com chaves fracas e hoje é quebrado em minutos. O <b>WPA</b> foi um remendo com <b>TKIP</b>, para funcionar nos aparelhos antigos. O <b>WPA2</b> trouxe o <b>AES</b> (no modo CCMP) e virou o padrão. O <b>WPA3</b> melhora a troca de chaves com o <b>SAE</b>, que impede testar senhas fora da rede, e protege até conversas antigas se a senha vazar.</p>\n\n<p>Tanto o WPA2 quanto o WPA3 têm dois modos. No <b>Pessoal (PSK)</b>, todos usam a mesma senha, como em casa. No <b>Empresarial (Enterprise)</b>, cada pessoa entra com usuário e senha próprios, conferidos por um servidor <b>RADIUS</b> por meio do <b>802.1X</b>. É o caso da rede <b>eduroam</b> das universidades.</p>\n<p>WPA3 pessoal tem um modo de transição que aceita também aparelhos WPA2. É compatível, mas menos seguro.</p>\n\n<p>O <b>WPS</b>, aquele botão ou PIN para conectar fácil, é uma brecha: o PIN pode ser descoberto por tentativa. A recomendação é <b>desligar</b>. Também vale trocar a senha de administrador do roteador, atualizar o firmware e criar uma <b>rede de visitantes</b> isolada.</p>\n\n<p>Algumas medidas ajudam pouco. <b>Ocultar o SSID</b> e <b>filtrar por MAC</b> só atrapalham curiosos, porque o nome e o MAC aparecem no ar e podem ser copiados. Não substituem a criptografia.</p>\n<p>Ataques: <b>evil twin</b> é um ponto de acesso falso com o mesmo nome. <b>Desautenticação</b> derruba o aparelho para capturar a reconexão. <b>KRACK</b> foi uma falha do WPA2, corrigida por atualização. <b>Wardriving</b> é circular procurando redes abertas.</p>\n<p><b>OWE</b> (Enhanced Open) criptografa redes abertas, sem senha, mas não confirma quem é o ponto de acesso. <b>Portal cativo</b> é a página de login de hotel e aeroporto. Ela controla o acesso, mas não criptografa o sinal.</p>",
  "nomeCurto": "Segurança Wi-Fi",
  "fontes": [
   [
    "oficial",
    "NIST SP 800-97, segurança 802.11 e 802.1X",
    "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-97.pdf"
   ],
   [
    "oficial",
    "Wi-Fi Alliance, WPA3 e Enhanced Open",
    "https://www.wi-fi.org/discover-wi-fi/security"
   ],
   [
    "oficial",
    "RFC 7664, troca de chaves usada no SAE",
    "https://www.rfc-editor.org/rfc/rfc7664"
   ],
   [
    "oficial",
    "RFC 8110, OWE",
    "https://www.rfc-editor.org/rfc/rfc8110"
   ],
   [
    "oficial",
    "CERT/CC, falha do PIN do WPS",
    "https://www.kb.cert.org/vuls/id/723755"
   ],
   [
    "oficial",
    "CISA, evil twin e redes sem fio",
    "https://www.cisa.gov/news-events/news/securing-wireless-networks"
   ],
   [
    "oficial",
    "RFC 8952, portal cativo",
    "https://www.rfc-editor.org/rfc/rfc8952"
   ],
   [
    "educação",
    "Pesquisa original do KRACK",
    "https://www.krackattacks.com/"
   ],
   [
    "educação",
    "CERT.br, cartilha de redes",
    "https://cartilha.cert.br/fasciculos/redes/fasciculo-redes.pdf"
   ],
   [
    "concurso",
    "Gran Concursos, WEP, WPA e WPA2",
    "https://blog.grancursosonline.com.br/seguranca-de-redes-sem-fio-eap-wep-wpa-wpa2/"
   ],
   [
    "educação",
    "Wikipédia em inglês, WPA, WPA2 e WPA3",
    "https://en.wikipedia.org/wiki/Wi-Fi_Protected_Access"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "Criptografia",
    "embaralhar os dados para que só quem tem a chave consiga ler",
    "t11-cripto"
   ]
  ],
  "videos": [
   {
    "id": "tr7LiVrVk5o",
    "titulo": "WEP, WPA, WPA2, WPA3 e WPS",
    "canal": "Dicionário de Informática",
    "tempo": "23 min",
    "ano": 2023,
    "topicos": [
     "t06-wifiseg"
    ],
    "mostra": "A evolução da segurança no Wi-Fi e os riscos do WPS."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFGD 2025, Téc. TI Infraestrutura",
    "numero": 30,
    "resumo": "Maior proteção em 802.11",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Ponto de acesso falso",
    "pergunta": "Em um aeroporto, um atacante cria uma rede com o mesmo nome da rede oficial para que as vítimas se conectem a ela. O ataque é o:",
    "opcoes": [
     "MAC flooding",
     "evil twin",
     "wardriving",
     "handover",
     "brute force"
    ],
    "resposta": 1,
    "porque": "Evil twin é o gêmeo do mal. Wardriving é circular procurando redes.",
    "fonte": [
     "oficial",
     "CISA, evil twin e redes sem fio",
     "https://www.cisa.gov/news-events/news/securing-wireless-networks"
    ]
   },
   {
    "resumo": "Portal cativo",
    "pergunta": "Sobre o portal cativo, a página de login comum em hotéis, é correto afirmar que ele:",
    "opcoes": [
     "controla o acesso, mas não criptografa o sinal sem fio",
     "impede a captura do tráfego por terceiros",
     "substitui a senha do WPA2 com a mesma segurança",
     "funciona apenas em redes cabeadas",
     "criptografa o sinal com WPA3"
    ],
    "resposta": 0,
    "porque": "Em rede aberta com portal, o tráfego que não usa HTTPS ou VPN pode ser lido por outros.",
    "fonte": [
     "oficial",
     "RFC 8952, portal cativo",
     "https://www.rfc-editor.org/rfc/rfc8952"
    ]
   },
   {
    "resumo": "WPA2 Empresarial",
    "pergunta": "Uma universidade quer que cada pessoa entre no Wi-Fi com usuário e senha próprios, e que o acesso de quem saiu seja cancelado sem mudar a senha dos demais. A solução adequada é:",
    "opcoes": [
     "WPA2 Pessoal com senha longa",
     "WEP com chave de 128 bits",
     "ocultar o SSID da rede",
     "filtrar os endereços MAC no ponto de acesso",
     "WPA2 Empresarial, com 802.1X e servidor RADIUS"
    ],
    "resposta": 4,
    "porque": "No modo Empresarial cada usuário é conferido por um servidor de autenticação. No Pessoal, todos dividem a mesma senha.",
    "fonte": [
     "oficial",
     "NIST SP 800-97, segurança 802.11 e 802.1X",
     "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-97.pdf"
    ]
   },
   {
    "resumo": "Novidade do WPA3",
    "pergunta": "No modo pessoal, o WPA3 troca a autenticação por chave pré-compartilhada (PSK) do WPA2 por um método que dificulta testar senhas fora da rede. Esse método é o:",
    "opcoes": [
     "TKIP",
     "SAE",
     "WEP",
     "WPS",
     "RC4"
    ],
    "resposta": 1,
    "porque": "No SAE, capturar a conexão não basta para testar senhas em casa: cada tentativa exige falar com a rede.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, WPA, WPA2 e WPA3",
     "https://en.wikipedia.org/wiki/Wi-Fi_Protected_Access"
    ]
   },
   {
    "resumo": "Botão e PIN do roteador",
    "pergunta": "Recomenda-se desligar o WPS do roteador doméstico, principalmente porque:",
    "opcoes": [
     "ele obriga o uso do WEP",
     "ele deixa a internet mais lenta",
     "ele esconde o nome da rede",
     "ele impede o uso do WPA2",
     "o PIN pode ser descoberto por tentativas"
    ],
    "resposta": 4,
    "porque": "O PIN de 8 dígitos é conferido em partes, o que reduz muito as combinações a testar.",
    "fonte": [
     "oficial",
     "CERT/CC, falha do PIN do WPS",
     "https://www.kb.cert.org/vuls/id/723755"
    ]
   }
  ]
 },
 {
  "id": "t06-diag",
  "nome": "Diagnóstico de conectividade",
  "importancia": 7,
  "prioridade": "alta",
  "frase": "Teste do mais perto para o mais longe: placa, IP, gateway, internet e, por último, nome.",
  "tabela": {
   "titulo": "Comandos no Windows e no Linux",
   "colunas": [
    "Para",
    "Windows",
    "Linux"
   ],
   "linhas": [
    [
     "Ver IP",
     "ipconfig /all",
     "ip addr (antigo: ifconfig)"
    ],
    [
     "Renovar IP do DHCP",
     "ipconfig /release e /renew",
     "dhclient (varia com a distribuição)"
    ],
    [
     "Limpar cache de DNS",
     "ipconfig /flushdns",
     "resolvectl flush-caches"
    ],
    [
     "Testar alcance",
     "ping (4 envios)",
     "ping (até parar com Ctrl+C)"
    ],
    [
     "Ver o caminho",
     "tracert",
     "traceroute"
    ],
    [
     "Consultar DNS",
     "nslookup",
     "dig, host, nslookup"
    ],
    [
     "Ver portas e conexões",
     "netstat -ano",
     "ss -tulpn"
    ],
    [
     "Ver rotas",
     "route print",
     "ip route"
    ],
    [
     "Tabela ARP",
     "arp -a",
     "ip neigh"
    ],
    [
     "Caminho com perdas",
     "pathping",
     "mtr"
    ]
   ]
  },
  "exemplo": "<p>Só um computador da sala está sem internet. O <code>ipconfig</code> mostra IP 192.168.0.45, máscara certa e <b>gateway em branco</b>. O ping nos vizinhos funciona e o ping em 8.8.8.8 falha. Sem gateway, a máquina só fala com a própria rede. Preencher o gateway, ou voltar para DHCP, resolve.</p>",
  "decorar": [
   "Ordem: placa, IP, gateway, internet, nome.",
   "169.254 é sinal de DHCP sem resposta.",
   "Ping usa ICMP, tracert mostra o caminho.",
   "Pinga o IP e não o nome: DNS.",
   "Fala com vizinhos e não sai: gateway ou máscara."
  ],
  "pegadinhas": [
   "Concluir que o servidor está fora porque não responde ping. O ICMP pode estar bloqueado.",
   "O comando do Windows é tracert, sem o oute. O do Linux é traceroute.",
   "ipconfig é do Windows e ifconfig é do Linux.",
   "ping 127.0.0.1 testa só o TCP/IP da própria máquina, não a placa nem o cabo."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>A escada do diagnóstico</figcaption><div class=\"dec\"><div class=\"pg\"><b>1. A placa está ligada?</b><code>ipconfig  |  ip link</code></div><div class=\"nao\"><span>não</span>cabo, porta do switch, Wi-Fi ou driver</div><div class=\"sim\">sim</div><div class=\"pg\"><b>2. Tem IP válido?</b><code>ipconfig /all  |  ip addr</code></div><div class=\"nao\"><span>não</span>169.254 indica falha no DHCP</div><div class=\"sim\">sim</div><div class=\"pg\"><b>3. O gateway responde?</b><code>ping 192.168.0.1</code></div><div class=\"nao\"><span>não</span>cabo, VLAN, máscara ou roteador</div><div class=\"sim\">sim</div><div class=\"pg\"><b>4. A internet responde?</b><code>ping 8.8.8.8</code></div><div class=\"nao\"><span>não</span>link da operadora, rota ou NAT</div><div class=\"sim\">sim</div><div class=\"pg\"><b>5. O nome resolve?</b><code>nslookup ufms.br</code></div><div class=\"nao\"><span>não</span>DNS</div><div class=\"sim\">sim</div><div class=\"fim\">Rede boa: o problema é do site, da porta ou do programa</div></div></figure>"
   ],
   [
    2,
    "tab"
   ]
  ],
  "explicacao": "<p>Achar defeito de rede é seguir uma ordem. Se você pinga primeiro um site distante e falha, não descobre nada. Se começa pela própria máquina e vai se afastando, o primeiro teste que falha mostra <b>onde</b> está o problema.</p>\n\n<p>O <b>ping</b> envia um ICMP e mede o tempo de volta. Se responde, há caminho. Se não responde, <b>não prova</b> que a máquina está desligada, porque muitos firewalls bloqueiam ICMP. As mensagens ajudam: \"tempo esgotado\" indica que não houve resposta, e \"host de destino inacessível\" indica que não há rota ou o vizinho não foi achado.</p>\n\n<p>O <b>tracert</b> (Windows) ou <b>traceroute</b> (Linux) mostra cada roteador do caminho e o atraso até ele. Serve para saber em que ponto a conexão para ou fica lenta.</p>\n<p><code>ping -t</code> no Windows fica sem parar. <code>ping -n 10</code> define a quantidade no Windows, e <code>ping -c 10</code> no Linux.</p>\n\n<p>Para ver <b>portas</b>, use <code>netstat -ano</code> no Windows e <code>ss -tulpn</code> no Linux. Para testar uma porta de outra máquina, use <code>Test-NetConnection servidor -Port 443</code> no PowerShell ou <code>nc -zv servidor 443</code> no Linux. Para ver o conteúdo do tráfego, use o <b>Wireshark</b> ou o <b>tcpdump</b>.</p>\n<p><b>Um usuário só</b> com problema aponta para a máquina ou o cabo. <b>Todos</b> com problema aponta para o switch, o roteador ou o link. <b>Loopback físico</b> é um plugue que liga a saída na entrada para testar a placa.</p>\n<p><code>netsh winsock reset</code> e <code>netsh int ip reset</code> reparam a pilha TCP/IP do Windows. <b>iperf</b> mede a velocidade real entre duas máquinas. <b>nmap</b> descobre máquinas e portas abertas, só com autorização.</p>\n<p>Linux novo (<b>iproute2</b>): <code>ip a</code> endereços, <code>ip r</code> rotas, <code>ip neighbor</code> vizinhos (ARP e NDP), <code>ss</code> conexões. Linux antigo (<b>net-tools</b>): <code>ifconfig</code>, <code>route</code>, <code>arp</code>, <code>netstat</code>. <b>ipconfig é só do Windows</b>. O que se configura com <code>ip</code> vale na hora, mas <b>some ao reiniciar</b>. Placa: <code>ethtool</code> (velocidade, duplex, Wake-on-LAN) e <code>lshw -class network</code> (hardware e driver).</p>",
  "nomeCurto": "Diagnóstico de rede",
  "fontes": [
   [
    "oficial",
    "Microsoft Learn, ping",
    "https://learn.microsoft.com/pt-br/windows-server/administration/windows-commands/ping"
   ],
   [
    "oficial",
    "Microsoft Learn, ipconfig",
    "https://learn.microsoft.com/pt-br/windows-server/administration/windows-commands/ipconfig"
   ],
   [
    "oficial",
    "Microsoft Learn, pathping",
    "https://learn.microsoft.com/pt-br/windows-server/administration/windows-commands/pathping"
   ],
   [
    "oficial",
    "Debian, manual do traceroute",
    "https://manpages.debian.org/bookworm/traceroute/traceroute.1.en.html"
   ],
   [
    "oficial",
    "Debian, manual do ip route",
    "https://manpages.debian.org/bookworm/iproute2/ip-route.8.en.html"
   ],
   [
    "oficial",
    "Ubuntu, configuração temporária e permanente de rede",
    "https://documentation.ubuntu.com/server/explanation/networking/configuring-networks/"
   ],
   [
    "oficial",
    "RFC 792, ICMP",
    "https://www.rfc-editor.org/rfc/rfc792"
   ],
   [
    "educação",
    "Manual do Administrador Debian, diagnóstico de rede",
    "https://debian-handbook.info/browse/pt-BR/stable/sect.network-diagnosis-tools.html"
   ],
   [
    "concurso",
    "Gran Concursos, endereço IP",
    "https://blog.grancursosonline.com.br/endereco-ip-o-que-e-tipos-e-como-funciona/"
   ]
  ],
  "conferido": "27/12/2026",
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
    "Firewall",
    "filtro que libera ou bloqueia o tráfego de rede",
    "t11-defesa"
   ]
  ],
  "videos": [
   {
    "id": "lu16y51_5so",
    "titulo": "Comandos para diagnosticar uma rede",
    "canal": "TI Ninja",
    "tempo": "13 min",
    "ano": 2026,
    "topicos": [
     "t06-diag"
    ],
    "mostra": "ipconfig, ping, nslookup, tracert e outros."
   }
  ],
  "jaCaiu": [
   {
    "origem": "UFES 2022, Técnico de TI",
    "numero": 21,
    "resumo": "Comandos de rede no Ubuntu",
    "fapec": false
   },
   {
    "origem": "UFES 2023, Técnico em TI",
    "numero": 36,
    "resumo": "net-tools e iproute2",
    "fapec": false
   },
   {
    "origem": "UFGD 2021, Técnico de TI",
    "numero": 43,
    "resumo": "Rastrear o caminho no Linux",
    "fapec": false
   },
   {
    "origem": "FGV, DPE-RJ 2014, Téc. Superior Suporte",
    "numero": 69,
    "resumo": "Limpar o cache de DNS no Windows",
    "fapec": false
   },
   {
    "origem": "FGV, DPE-RJ 2014, Téc. Superior Suporte",
    "numero": 72,
    "resumo": "Protocolo do ping",
    "fapec": false
   },
   {
    "origem": "FGV, DPE-RJ 2014, Téc. Superior Suporte",
    "numero": 74,
    "resumo": "Rastrear o caminho no Windows",
    "fapec": false
   },
   {
    "origem": "Verbena, IFS 2024, Téc. TI Infraestrutura",
    "numero": 45,
    "resumo": "Função do traceroute",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Comandos do iproute2",
    "pergunta": "Em um servidor Linux atual, sem o pacote net-tools, o administrador quer ver a tabela de rotas. O comando correto é:",
    "opcoes": [
     "ipconfig /all",
     "route print",
     "ip route",
     "ip neighbor",
     "netsh int ip reset"
    ],
    "resposta": 2,
    "porque": "ipconfig, route print e netsh são do Windows. O ip neighbor mostra os vizinhos.",
    "fonte": [
     "oficial",
     "Debian, manual do ip route",
     "https://manpages.debian.org/bookworm/iproute2/ip-route.8.en.html"
    ]
   },
   {
    "resumo": "Endereço que some",
    "pergunta": "Um técnico configurou um IP com <code>ip address add</code> e tudo funcionou. Depois de reiniciar o servidor, o IP sumiu. A explicação é que:",
    "opcoes": [
     "o comando exige uma licença do sistema",
     "a placa de rede não aceita IP estático",
     "o firewall removeu o endereço por segurança",
     "o DNS apagou o endereço por estar duplicado",
     "o comando vale só até reiniciar e é preciso gravar na configuração de rede"
    ],
    "resposta": 4,
    "porque": "Para ficar permanente, grava-se no arquivo do sistema, como o Netplan no Ubuntu.",
    "fonte": [
     "oficial",
     "Ubuntu, configuração temporária e permanente de rede",
     "https://documentation.ubuntu.com/server/explanation/networking/configuring-networks/"
    ]
   },
   {
    "resumo": "IP responde, nome não",
    "pergunta": "Um computador recebe resposta de ping 8.8.8.8, mas nenhum site abre pelo nome. O próximo teste mais indicado é:",
    "opcoes": [
     "trocar o cabo de rede",
     "trocar a placa de rede",
     "consultar um nome com nslookup",
     "medir o sinal da fibra",
     "testar o ping 127.0.0.1"
    ],
    "resposta": 2,
    "porque": "Se o IP da internet responde, cabo, placa e gateway funcionam. O suspeito é o DNS.",
    "fonte": [
     "educação",
     "Manual do Administrador Debian, diagnóstico de rede",
     "https://debian-handbook.info/browse/pt-BR/stable/sect.network-diagnosis-tools.html"
    ]
   },
   {
    "resumo": "Pedir novo IP",
    "pergunta": "No Windows, depois de corrigido o servidor DHCP, o comando que pede um novo endereço para o computador é:",
    "opcoes": [
     "ipconfig /renew",
     "ipconfig /flushdns",
     "ipconfig /displaydns",
     "netstat -ano",
     "tracert -d"
    ],
    "resposta": 0,
    "porque": "O /release devolve o endereço e o /renew pede outro. O /flushdns só limpa o cache de nomes.",
    "fonte": [
     "oficial",
     "Microsoft Learn, ipconfig",
     "https://learn.microsoft.com/pt-br/windows-server/administration/windows-commands/ipconfig"
    ]
   },
   {
    "resumo": "Caminho com perdas",
    "pergunta": "No Windows, o comando que mostra o caminho até o destino e calcula a perda de pacotes em cada salto é o:",
    "opcoes": [
     "arp",
     "hostname",
     "nslookup",
     "pathping",
     "route"
    ],
    "resposta": 3,
    "porque": "O pathping junta a ideia do tracert com a do ping, e demora mais porque coleta estatísticas.",
    "fonte": [
     "oficial",
     "Microsoft Learn, pathping",
     "https://learn.microsoft.com/pt-br/windows-server/administration/windows-commands/pathping"
    ]
   }
  ]
 }
];
