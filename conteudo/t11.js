// 11. Segurança da Informação e LGPD
window.TOPICOS.t11 = [
 {
  "id": "t11-pilares",
  "nome": "Confidencialidade, integridade, disponibilidade e autenticidade",
  "importancia": 10,
  "prioridade": "alta",
  "frase": "Segurança é garantir que só veja quem pode, que ninguém altere sem direito, que esteja no ar e que venha de quem diz ser.",
  "tabela": {
   "titulo": "Pilar, ataque e defesa",
   "colunas": [
    "Pilar",
    "Quebra quando",
    "Protege-se com"
   ],
   "linhas": [
    [
     "Confidencialidade",
     "dado vaza ou é espionado",
     "criptografia, controle de acesso"
    ],
    [
     "Integridade",
     "dado é alterado ou corrompido",
     "hash, permissões, validação"
    ],
    [
     "Disponibilidade",
     "serviço cai, disco falha, DDoS",
     "backup, redundância, nobreak"
    ],
    [
     "Autenticidade",
     "alguém finge ser outro",
     "senha, MFA, certificado"
    ],
    [
     "Não repúdio",
     "a pessoa nega o que fez",
     "assinatura digital, logs"
    ]
   ]
  },
  "exemplo": "<p>Um ransomware criptografa os arquivos da secretaria. Ninguém consegue abrir: <b>disponibilidade</b>. Se antes ele copiou os dados e ameaça publicar, também quebrou a <b>confidencialidade</b>. Um incidente pode atingir mais de um pilar.</p>",
  "decorar": [
   "Viu quem não podia: confidencialidade.",
   "Mudou ou está errado: integridade.",
   "Não abre: disponibilidade.",
   "Origem falsa: autenticidade.",
   "Risco é probabilidade x impacto.",
   "LAI: reservada 5, secreta 15, ultrassecreta 25 anos."
  ],
  "pegadinhas": [
   "Dado digitado errado é problema de integridade, mesmo sem má intenção.",
   "Criptografar não garante disponibilidade.",
   "Confundir ameaça (quem pode atacar) com vulnerabilidade (a fraqueza).",
   "Existe mais de uma forma de classificar documentos. Desconfie de só e apenas."
  ],
  "figuras": [
   [
    0,
    "tab"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Qual pilar caiu?</figcaption><div class=\"dec\"><div class=\"pg\"><b>1. Quem não podia ficou sem ver?</b></div><div class=\"nao\"><span>não</span><b>confidencialidade</b> quebrada</div><div class=\"sim\">sim</div><div class=\"pg\"><b>2. O dado está correto e completo?</b></div><div class=\"nao\"><span>não</span><b>integridade</b> quebrada</div><div class=\"sim\">sim</div><div class=\"pg\"><b>3. Dá para acessar quando precisa?</b></div><div class=\"nao\"><span>não</span><b>disponibilidade</b> quebrada</div><div class=\"sim\">sim</div><div class=\"pg\"><b>4. A origem é verdadeira?</b></div><div class=\"nao\"><span>não</span><b>autenticidade</b> quebrada</div><div class=\"sim\">sim</div><div class=\"fim\">Os quatro pilares estão de pé</div></div></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Como o risco se forma</figcaption><div class=\"fluxo\"><div class=\"cx am\"><div><b>Vulnerabilidade</b><span>sistema desatualizado</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vm\"><div><b>Ameaça</b><span>criminoso ou malware</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx \"><div><b>Risco</b><span>probabilidade x impacto</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 5h18v14H3zM3 9.700h18M3 14.300h18M9 5v4.700M15 5v4.700M6 9.700v4.600M12 9.700v4.600M18 9.700v4.600M9 14.300V19M15 14.300V19\"/></svg><div><b>Controle</b><span>atualizar, bloquear</span></div></div></div></figure>"
   ]
  ],
  "explicacao": "<p>Pense em um prontuário médico. Só o médico pode ler: <b>confidencialidade</b>. Ninguém pode trocar o tipo sanguíneo: <b>integridade</b>. Precisa abrir na emergência: <b>disponibilidade</b>. E é preciso ter certeza de que foi aquele médico quem escreveu: <b>autenticidade</b>. A sigla mais usada é <b>CIDA</b>, ou CID para os três primeiros.</p>\n\n<p>Da autenticidade nasce outro conceito: o <b>não repúdio</b>, ou irretratabilidade. Quem fez não consegue negar depois. A assinatura digital dá isso.</p>\n\n<p>Na prova, a pergunta costuma ser uma historinha. O truque é perguntar <b>o que foi prejudicado</b>. Alguém <b>viu</b> o que não devia? Confidencialidade. O dado <b>mudou</b> ou está errado? Integridade. Ninguém <b>consegue usar</b>? Disponibilidade. Alguém se <b>passou por outro</b>? Autenticidade.</p>\n\n<p>Outros três termos formam uma frase. <b>Vulnerabilidade</b> é a fraqueza (porta sem tranca). <b>Ameaça</b> é o que pode explorá-la (ladrão). <b>Risco</b> é a chance de acontecer combinada com o estrago. <b>Ataque</b> é a ação em si.</p>\n<p><b>Contramedidas</b>: <b>redução</b> diminui a chance, <b>preventiva</b> impede, <b>detecção</b> percebe, <b>repressiva</b> limita o ataque em andamento e <b>corretiva</b> recupera o dano. Nenhuma tem o papel de achar culpados.</p>\n\n<p>As informações também se <b>classificam</b> pelo sigilo, para saber quanto proteger. Os nomes variam: pública, interna, sensível, confidencial, secreta. Nos órgãos públicos, a <b>Lei de Acesso à Informação</b> (Lei 12.527/2011) usa três graus: <b>reservada</b> (5 anos), <b>secreta</b> (15) e <b>ultrassecreta</b> (25). A regra é a publicidade, e o sigilo é a exceção.</p>\n<p>Tratamento do risco: <b>evitar, reduzir (mitigar), transferir</b> (seguro) ou <b>aceitar</b>. Normas: <b>ISO/IEC 27001</b> traz requisitos do sistema de gestão e permite certificação. A <b>27002</b> traz os controles e boas práticas.</p>\n<p>Controles: <b>preventivos</b> (evitam), <b>detectivos</b> (percebem) e <b>corretivos</b> (consertam). Também se dividem em físicos, técnicos e administrativos. <b>Defesa em profundidade</b>: várias camadas, para que a falha de uma não derrube tudo.</p>\n<p><b>Política de Segurança da Informação</b> (PSI ou POSIC) é o documento, aprovado pela direção, que define as regras. <b>Barreiras de segurança</b> (Sêmola): desencorajar, dificultar, discriminar, detectar, deter e diagnosticar. São seis letras D, e “desligar” não é uma delas.</p>",
  "nomeCurto": "Pilares da segurança",
  "fontes": [
   [
    "oficial",
    "NIST SP 800-39, gestão de riscos",
    "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-39.pdf"
   ],
   [
    "educação",
    "Wikipédia em inglês, ISO 27001",
    "https://en.wikipedia.org/wiki/ISO/IEC_27001"
   ],
   [
    "oficial",
    "NIST, confidencialidade, integridade e disponibilidade",
    "https://csrc.nist.gov/glossary/term/cia"
   ],
   [
    "oficial",
    "NIST, risco",
    "https://csrc.nist.gov/glossary/term/risk"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "Ransomware",
    "código malicioso que bloqueia os dados e pede resgate",
    "t11-malware"
   ],
   [
    "Malware",
    "qualquer programa malicioso",
    "t11-malware"
   ],
   [
    "MFA",
    "entrar com mais de um tipo de prova, como senha e celular",
    "t11-acesso"
   ],
   [
    "Criptografia",
    "embaralhar os dados para que só quem tem a chave consiga ler",
    "t11-cripto"
   ],
   [
    "Hash",
    "resumo de tamanho fixo que não permite voltar ao original",
    "t11-cripto"
   ]
  ],
  "videos": [
   {
    "id": "C8ZTng3xRiA",
    "titulo": "Confidencialidade, integridade, disponibilidade e autenticidade",
    "canal": "Romilton Júnior",
    "tempo": "11 min",
    "ano": 2024,
    "topicos": [
     "t11-pilares"
    ],
    "mostra": "Os quatro princípios, para concursos."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFGD 2025, Téc. TI Infraestrutura",
    "numero": 31,
    "resumo": "Dados digitados diferentes da origem",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFGD 2025, Téc. TI Infraestrutura",
    "numero": 35,
    "resumo": "Classificação de documentos",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Tratamento do risco",
    "pergunta": "Uma universidade contratou um seguro contra danos em seus equipamentos de TI. Na gestão de riscos, essa decisão é um exemplo de:",
    "opcoes": [
     "evitar o risco",
     "aceitar o risco",
     "ignorar o risco",
     "transferir o risco",
     "eliminar o risco"
    ],
    "resposta": 3,
    "porque": "O prejuízo passa para a seguradora. Evitar seria deixar de fazer a atividade.",
    "fonte": [
     "oficial",
     "NIST SP 800-39, gestão de riscos",
     "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-39.pdf"
    ]
   },
   {
    "resumo": "ISO 27001 e 27002",
    "pergunta": "Uma organização quer certificar o seu sistema de gestão de segurança da informação. A norma que traz os requisitos para a certificação é a:",
    "opcoes": [
     "NBR 14565",
     "ISO/IEC 27001",
     "ISO/IEC 27002",
     "ISO/IEC 20000",
     "ISO 9001"
    ],
    "resposta": 1,
    "porque": "A 27002 traz orientações sobre os controles, mas não certifica. A 20000 é de serviços de TI.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, ISO 27001",
     "https://en.wikipedia.org/wiki/ISO/IEC_27001"
    ]
   },
   {
    "resumo": "Site fora do ar",
    "pergunta": "Um ataque sobrecarregou o site da universidade e ninguém conseguiu fazer matrícula, mas nenhum dado foi lido nem alterado. O pilar atingido foi a:",
    "opcoes": [
     "disponibilidade",
     "autenticidade",
     "confidencialidade",
     "integridade",
     "irretratabilidade"
    ],
    "resposta": 0,
    "porque": "A informação continua certa e em sigilo, só não está acessível quando se precisa dela.",
    "fonte": [
     "oficial",
     "NIST, confidencialidade, integridade e disponibilidade",
     "https://csrc.nist.gov/glossary/term/cia"
    ]
   },
   {
    "resumo": "Planilha para a pessoa errada",
    "pergunta": "Uma planilha com salários foi enviada por engano a uma lista de e-mail externa. O conteúdo não foi alterado. O pilar violado foi a:",
    "opcoes": [
     "autenticidade",
     "disponibilidade",
     "integridade",
     "confidencialidade",
     "redundância"
    ],
    "resposta": 3,
    "porque": "Pessoas sem autorização viram os dados. Mesmo sem ataque, é um incidente de segurança.",
    "fonte": [
     "oficial",
     "NIST, confidencialidade, integridade e disponibilidade",
     "https://csrc.nist.gov/glossary/term/cia"
    ]
   },
   {
    "resumo": "Fraqueza e perigo",
    "pergunta": "Um servidor está sem atualizações há dois anos, e um grupo criminoso procura servidores assim na internet. A falta de atualização e o grupo são, respectivamente:",
    "opcoes": [
     "ameaça e vulnerabilidade",
     "vulnerabilidade e ameaça",
     "risco e impacto",
     "impacto e ameaça",
     "ameaça e risco"
    ],
    "resposta": 1,
    "porque": "Vulnerabilidade é a fraqueza, ameaça é quem ou o que pode explorá-la. O risco junta a chance e o impacto.",
    "fonte": [
     "oficial",
     "NIST, risco",
     "https://csrc.nist.gov/glossary/term/risk"
    ]
   }
  ]
 },
 {
  "id": "t11-malware",
  "nome": "Códigos maliciosos",
  "importancia": 9,
  "prioridade": "alta",
  "frase": "Malware é qualquer programa feito para prejudicar. Cada nome diz como ele se espalha ou o que ele faz.",
  "tabela": {
   "titulo": "O que cada um faz",
   "colunas": [
    "Nome",
    "O que faz"
   ],
   "linhas": [
    [
     "Ransomware",
     "criptografa e pede resgate"
    ],
    [
     "Spyware",
     "espiona e envia informações"
    ],
    [
     "Keylogger",
     "grava o que é digitado"
    ],
    [
     "Screenlogger",
     "grava a tela, bom contra teclado virtual"
    ],
    [
     "Adware",
     "mostra propaganda"
    ],
    [
     "Backdoor",
     "deixa uma porta para voltar"
    ],
    [
     "Rootkit",
     "esconde a presença do invasor"
    ],
    [
     "Bot e botnet",
     "máquina controlada de longe, e a rede delas (zumbis)"
    ],
    [
     "RAT",
     "dá controle remoto total"
    ],
    [
     "Bootkit",
     "carrega antes do sistema"
    ],
    [
     "Bomba lógica",
     "dispara em uma data ou condição"
    ],
    [
     "Cryptominer",
     "usa sua máquina para minerar"
    ]
   ]
  },
  "exemplo": "<p>Um usuário baixa um \"ativador\" de programa pago. Ele funciona, mas instala junto um serviço que abre acesso remoto. É <b>trojan</b> pela forma (disfarce) e <b>backdoor</b> pela função (porta aberta). Uma mesma praga pode ter os dois nomes.</p>",
  "decorar": [
   "Vírus precisa de hospedeiro e de execução.",
   "Worm se espalha sozinho pela rede.",
   "Trojan se disfarça e não se replica.",
   "Rootkit esconde, backdoor abre, keylogger grava.",
   "Ransomware: backup offline é a melhor defesa."
  ],
  "pegadinhas": [
   "Dizer que worm precisa de arquivo hospedeiro.",
   "Dizer que todo malware é vírus.",
   "Trocar rootkit (esconder) com ransomware (sequestrar).",
   "Dizer que pagar o resgate garante os arquivos."
  ],
  "figuras": [
   [
    1,
    "<figure class=\"fig\"><figcaption>Vírus, worm e trojan</figcaption><table class=\"regra\"><tr><th></th><th>Vírus</th><th>Worm</th><th>Trojan</th></tr><tr><td>Precisa de hospedeiro</td><td class=\"x\">sim</td><td>não</td><td>não</td></tr><tr><td>Precisa que alguém execute</td><td class=\"x\">sim</td><td>não</td><td class=\"x\">sim</td></tr><tr><td>Se copia sozinho</td><td>sim, em arquivos</td><td class=\"x\">sim, pela rede</td><td>não</td></tr><tr><td>Marca</td><td>infecta arquivos</td><td>consome a rede</td><td>se disfarça</td></tr></table></figure>"
   ],
   [
    3,
    "tab"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>Caminho comum de um ransomware</figcaption><div class=\"fluxo\"><div class=\"cx am\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"1.500\"/><path d=\"M3.500 6.500 12 13l8.500-6.500\"/></svg><div><b>Entrada</b><span>anexo ou senha vazada</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vm\"><div><b>Espalha</b><span>procura outras máquinas</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vm\"><div><b>Rouba e tranca</b><span>copia e criptografa</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx \"><div><b>Resgate</b><span>tela cobrando</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><ellipse cx=\"12\" cy=\"6\" rx=\"8\" ry=\"3\"/><path d=\"M4 6v12c0 1.700 3.600 3 8 3s8-1.300 8-3V6M4 12c0 1.700 3.600 3 8 3s8-1.300 8-3\"/></svg><div><b>Recuperação</b><span>restaurar backup</span></div></div></div></figure>"
   ]
  ],
  "explicacao": "<p><b>Malware</b> é o nome geral. Vírus é só um dos tipos. Para não se perder, faça duas perguntas: <b>como ele entra e se espalha?</b> E <b>o que ele quer?</b></p>\n\n<p>Pela forma de se espalhar, há três clássicos. O <b>vírus</b> se prende a um arquivo e precisa que alguém <b>execute</b> o hospedeiro, como um vírus biológico precisa da célula. O <b>worm</b> (verme) anda <b>sozinho</b> pela rede, explorando falhas, e sobrecarrega tudo. O <b>cavalo de Troia</b> (trojan) finge ser um programa útil e você mesmo o instala. Ele não se replica.</p>\n<p><b>Dropper</b> é o programa que carrega e instala outro malware. Casos famosos: <b>WannaCry</b> (2017) era ransomware com comportamento de worm, pela falha no SMB.</p>\n\n<p>Pelo objetivo, a lista é maior, e o nome em inglês costuma entregar.</p>\n\n<p>O <b>ransomware</b> merece atenção: ele criptografa os arquivos e cobra resgate, em geral em criptomoeda. A versão atual também <b>rouba</b> antes de criptografar, para ameaçar publicar. Pagar não garante a volta. A defesa que funciona é <b>backup desligado da rede</b>.</p>\n<p><b>Vírus de macro</b> vive em documentos do Word e Excel. <b>Vírus de boot</b> fica no setor de inicialização. <b>Polimórfico</b> muda a própria aparência a cada infecção, para escapar da assinatura.</p>\n<p><b>Fileless</b> roda só na memória, usando ferramentas do sistema como o PowerShell. <b>Hoax</b> é boato: não é programa, mas espalha pânico e links.</p>\n<p><b>Scareware</b> assusta com aviso falso de infecção para vender um falso antivírus.</p>",
  "nomeCurto": "Malware",
  "fontes": [
   [
    "educação",
    "Wikipédia em inglês, malware sem arquivo",
    "https://en.wikipedia.org/wiki/Fileless_malware"
   ],
   [
    "educação",
    "Wikipédia em inglês, código polimórfico",
    "https://en.wikipedia.org/wiki/Polymorphic_code"
   ],
   [
    "oficial",
    "CERT.br, cartilha de códigos maliciosos",
    "https://cartilha.cert.br/fasciculos/codigos-maliciosos/fasciculo-codigos-maliciosos.pdf"
   ],
   [
    "oficial",
    "NIST SP 800-83, prevenção de malware",
    "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf"
   ],
   [
    "oficial",
    "CISA, guia sobre ransomware",
    "https://www.cisa.gov/stopransomware/ransomware-guide"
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
    "id": "ASJ8QeWPd_o",
    "titulo": "Tipos de vírus em 8 minutos",
    "canal": "DuarttHub",
    "tempo": "8 min",
    "ano": 2025,
    "topicos": [
     "t11-malware"
    ],
    "mostra": "Vírus, worm, cavalo de troia, backdoor e outros. O vídeo chama tudo de vírus, na prova são tipos diferentes de malware."
   }
  ],
  "jaCaiu": [
   {
    "origem": "UFES 2024, Técnico de TI",
    "numero": 23,
    "resumo": "Espalha-se sozinho pela rede",
    "fapec": false
   },
   {
    "origem": "UFV 2023, Técnico de TI",
    "numero": 3,
    "resumo": "Vírus, backdoor, bot e spyware",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Malware sem arquivo",
    "pergunta": "Um código malicioso não grava programa no disco: roda só na memória, usando o PowerShell do próprio sistema. Ele é classificado como:",
    "opcoes": [
     "hoax",
     "vírus de macro",
     "fileless",
     "dropper",
     "vírus de boot"
    ],
    "resposta": 2,
    "porque": "Por não deixar arquivo, ele escapa do antivírus baseado só em assinatura.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, malware sem arquivo",
     "https://en.wikipedia.org/wiki/Fileless_malware"
    ]
   },
   {
    "resumo": "Vírus que muda de aparência",
    "pergunta": "Um vírus altera o próprio código a cada infecção para não ser reconhecido pela assinatura do antivírus. Ele é chamado de:",
    "opcoes": [
     "polimórfico",
     "worm",
     "scareware",
     "de macro",
     "residente"
    ],
    "resposta": 0,
    "porque": "Polimórfico quer dizer de muitas formas. Contra ele, ajuda a detecção por comportamento.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, código polimórfico",
     "https://en.wikipedia.org/wiki/Polymorphic_code"
    ]
   },
   {
    "resumo": "Cavalo de troia",
    "pergunta": "Um usuário baixou um \"jogo grátis\" que funciona, mas também instala, sem avisar, um programa que rouba senhas. O jogo é um exemplo de:",
    "opcoes": [
     "worm",
     "cavalo de troia",
     "spam",
     "hoax",
     "firewall"
    ],
    "resposta": 1,
    "porque": "O trojan faz o que promete e também o que esconde. Ele depende da pessoa executá-lo, enquanto o worm se espalha sozinho.",
    "fonte": [
     "oficial",
     "CERT.br, cartilha de códigos maliciosos",
     "https://cartilha.cert.br/fasciculos/codigos-maliciosos/fasciculo-codigos-maliciosos.pdf"
    ]
   },
   {
    "resumo": "Gravar a tela",
    "pergunta": "Um banco trocou o teclado físico pelo teclado virtual na tela. O programa espião que registra a posição do mouse e a imagem da tela a cada clique, para contornar essa proteção, é o:",
    "opcoes": [
     "adware",
     "keylogger",
     "ransomware",
     "worm",
     "screenlogger"
    ],
    "resposta": 4,
    "porque": "O keylogger grava as teclas do teclado físico. O screenlogger captura a tela nos cliques.",
    "fonte": [
     "oficial",
     "CERT.br, cartilha de códigos maliciosos",
     "https://cartilha.cert.br/fasciculos/codigos-maliciosos/fasciculo-codigos-maliciosos.pdf"
    ]
   },
   {
    "resumo": "Esconder o invasor",
    "pergunta": "Depois de invadir um computador, o atacante instalou um conjunto de programas que oculta arquivos e processos, para não ser notado. Esse conjunto é um:",
    "opcoes": [
     "adware",
     "phishing",
     "rootkit",
     "ransomware",
     "spam"
    ],
    "resposta": 2,
    "porque": "O nome não indica como ele entrou, e sim o que faz: esconder a presença e manter o acesso.",
    "fonte": [
     "oficial",
     "CERT.br, cartilha de códigos maliciosos",
     "https://cartilha.cert.br/fasciculos/codigos-maliciosos/fasciculo-codigos-maliciosos.pdf"
    ]
   }
  ]
 },
 {
  "id": "t11-golpes",
  "nome": "Phishing, engenharia social e ataques",
  "importancia": 9,
  "prioridade": "alta",
  "frase": "Engenharia social ataca a pessoa, não a máquina. O phishing é a versão por mensagem falsa.",
  "tabela": {
   "titulo": "Variações do golpe",
   "colunas": [
    "Nome",
    "Como é"
   ],
   "linhas": [
    [
     "Phishing",
     "mensagem falsa em massa"
    ],
    [
     "Spear phishing",
     "dirigido a uma pessoa ou setor, com dados reais"
    ],
    [
     "Whaling",
     "dirigido a diretores e chefes"
    ],
    [
     "Smishing",
     "por SMS ou mensagem"
    ],
    [
     "Vishing",
     "por ligação de voz"
    ],
    [
     "Quishing",
     "por QR Code"
    ],
    [
     "Pharming",
     "desvia o endereço certo para site falso, mexendo no DNS"
    ],
    [
     "Pretexting",
     "inventa uma história para pedir dados"
    ],
    [
     "Baiting",
     "deixa uma isca, como pendrive no chão"
    ],
    [
     "Tailgating",
     "entra junto por uma porta controlada"
    ]
   ]
  },
  "exemplo": "<p>Uma servidora do financeiro recebe um e-mail que cita o nome do reitor e um contrato real, pedindo pagamento urgente. Por ser dirigido e usar dados verdadeiros, é <b>spear phishing</b>. O certo é confirmar <b>por outro canal</b>, ligando para o número já conhecido, e avisar a TI.</p>",
  "decorar": [
   "Engenharia social explora a pessoa.",
   "Spear é dirigido, whaling é para chefes.",
   "Vishing é voz, smishing é SMS.",
   "Pharming mexe no DNS: a vítima digita certo e cai no falso.",
   "DDoS vem de muitas máquinas.",
   "SQL injection atinge o banco, XSS atinge o navegador."
  ],
  "pegadinhas": [
   "Dizer que cadeado no navegador garante site legítimo.",
   "Confundir phishing (depende do clique) com pharming (desvia mesmo digitando certo).",
   "Dizer que DoS rouba dados. Ele tira do ar.",
   "Spam é mensagem indesejada, nem sempre golpe."
  ],
  "figuras": [
   [
    1,
    "tab"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Desmontando um link falso</figcaption><div class=\"partes\"><div class=\"cz\"><code>https://</code><span>tem cadeado, e daí?</span></div><div class=\"am\"><code>ufms.br.</code><span>parece o site, mas é só subdomínio</span></div><div class=\"vm\"><code>login-seguro.com</code><span>este é o domínio verdadeiro</span></div><div class=\"cz\"><code>/entrar</code><span>página</span></div></div><p class=\"leg\">Leia o domínio da direita para a esquerda, antes da primeira barra.</p></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Homem no meio</figcaption><div class=\"fluxo\"><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4.500 3.500-7 8-7s8 2.500 8 7\"/></svg><div><b>Você</b><span>acha que fala com o banco</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vm\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2 12s4-6.500 10-6.500S22 12 22 12s-4 6.500-10 6.500S2 12 2 12z\"/><circle cx=\"12\" cy=\"12\" r=\"2.8\"/></svg><div><b>Atacante</b><span>lê e repassa</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><div><b>Banco</b><span>acha que fala com você</span></div></div></div><p class=\"leg\">Wi-Fi aberto facilita. HTTPS e VPN dificultam.</p></figure>"
   ]
  ],
  "explicacao": "<p><b>Engenharia social</b> é convencer alguém a entregar o que não devia. Explora <b>urgência, medo, autoridade, curiosidade e ganância</b>. \"Aqui é da TI, preciso da sua senha agora ou sua conta será bloqueada\" usa três de uma vez. Nenhum firewall barra isso, só treinamento.</p>\n\n<p>O <b>phishing</b> joga a isca para muita gente: e-mail que imita banco, com link para página falsa. As variações têm nome próprio.</p>\n\n<p>Como reconhecer: remetente estranho, erro de português, saudação genérica, pedido urgente, link que mostra um endereço e aponta para outro, anexo inesperado. O cadeado do HTTPS <b>não prova</b> que o site é honesto, só que a conexão é criptografada. Golpista também tem certificado.</p>\n\n<p>Outros ataques miram a <b>técnica</b>. <b>DoS</b> sobrecarrega um serviço até cair. <b>DDoS</b> faz o mesmo partindo de <b>muitas</b> máquinas, em geral uma botnet. <b>Força bruta</b> tenta todas as senhas. <b>Dicionário</b> tenta as mais comuns. No <b>homem no meio</b> (man-in-the-middle), o atacante se põe entre os dois lados e lê ou altera.</p>\n\n<p>Em sites, os dois mais citados são <b>SQL injection</b>, que põe comandos SQL em um campo de formulário para atingir o <b>banco</b>, e <b>XSS</b>, que põe script na página para atingir o <b>navegador de outro usuário</b>. A defesa comum é nunca confiar no que o usuário digita.</p>\n<p><b>Spoofing</b> é falsificar a origem: de e-mail, de IP, de MAC (ARP) ou de site. <b>Sniffing</b> é escutar o tráfego. <b>Scan</b> é varrer portas abertas.</p>\n<p><b>Zero-day</b> é falha ainda sem correção. <b>Exploit</b> é o código que explora a falha. <b>CSRF</b> faz o navegador já logado enviar um pedido sem você querer.</p>\n<p><b>Credential stuffing</b> testa em um site as senhas vazadas de outro. Por isso não se repete senha. <b>Shoulder surfing</b> é olhar por cima do ombro. <b>Dumpster diving</b> é vasculhar o lixo.</p>\n<p><b>Deepfake</b> de voz e vídeo tem sido usado em golpes de falso chefe. <b>Buffer overflow</b>: o programa grava mais dados do que cabem no vetor e invade a memória vizinha. Comum em C, que não confere o tamanho.</p>\n<p><b>Phreaking</b> é o ataque a sistemas de telefonia, por exemplo para ligar de graça.</p>",
  "nomeCurto": "Golpes e ataques",
  "fontes": [
   [
    "educação",
    "OWASP, credential stuffing",
    "https://owasp.org/www-community/attacks/Credential_stuffing"
   ],
   [
    "oficial",
    "NIST, ataque de dia zero",
    "https://csrc.nist.gov/glossary/term/zero_day_attack"
   ],
   [
    "educação",
    "OWASP, injeção de SQL",
    "https://owasp.org/www-community/attacks/SQL_Injection"
   ],
   [
    "oficial",
    "CISA, phishing e engenharia social",
    "https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks"
   ],
   [
    "educação",
    "Wikipédia em inglês, tipos de phishing",
    "https://en.wikipedia.org/wiki/Phishing"
   ]
  ],
  "conferido": "27/12/2026",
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
    "id": "6OHKRA8T18I",
    "titulo": "Phishing e pharming",
    "canal": "Dicionário de Informática",
    "tempo": "5 min",
    "ano": 2020,
    "topicos": [
     "t11-golpes"
    ],
    "mostra": "A diferença entre os dois golpes."
   },
   {
    "id": "STYZMENZ9mQ",
    "titulo": "Tipos de ataque em 8 minutos",
    "canal": "DuarttHub",
    "tempo": "8 min",
    "ano": 2025,
    "topicos": [
     "t11-golpes"
    ],
    "mostra": "Engenharia social, força bruta, DDoS, injeção de SQL e outros."
   }
  ],
  "jaCaiu": [
   {
    "origem": "UFES 2023, Técnico em TI",
    "numero": 35,
    "resumo": "Malware, phishing e spam",
    "fapec": false
   },
   {
    "origem": "UFV 2023, Técnico de TI",
    "numero": 25,
    "resumo": "Falha em código PHP",
    "fapec": false
   },
   {
    "origem": "UFV 2023, Técnico de TI",
    "numero": 29,
    "resumo": "Evitar injeção de SQL",
    "fapec": false
   },
   {
    "origem": "UFGD 2021, Técnico de TI",
    "numero": 34,
    "resumo": "Escrever além do vetor",
    "fapec": false
   },
   {
    "origem": "Verbena, IFS 2024, Téc. TI Infraestrutura",
    "numero": 47,
    "resumo": "Fraude em telefonia",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Senhas vazadas",
    "pergunta": "Após o vazamento de um site de compras, criminosos testaram os mesmos pares de e-mail e senha no portal da universidade. O ataque é o:",
    "opcoes": [
     "phreaking",
     "credential stuffing",
     "sniffing",
     "CSRF",
     "shoulder surfing"
    ],
    "resposta": 1,
    "porque": "A defesa é não repetir senha e usar segundo fator.",
    "fonte": [
     "educação",
     "OWASP, credential stuffing",
     "https://owasp.org/www-community/attacks/Credential_stuffing"
    ]
   },
   {
    "resumo": "Falha sem correção",
    "pergunta": "Uma vulnerabilidade está sendo explorada, e o fabricante ainda não tem atualização para ela. Essa falha é chamada de:",
    "opcoes": [
     "falso positivo",
     "honeypot",
     "backdoor",
     "patch",
     "zero-day"
    ],
    "resposta": 4,
    "porque": "Exploit é o código que aproveita a falha. Zero-day é a falha ainda sem correção.",
    "fonte": [
     "oficial",
     "NIST, ataque de dia zero",
     "https://csrc.nist.gov/glossary/term/zero_day_attack"
    ]
   },
   {
    "resumo": "Golpe por telefone",
    "pergunta": "Uma pessoa liga dizendo ser do suporte do banco e pede o código que chegou por SMS. Esse phishing feito por voz é chamado de:",
    "opcoes": [
     "vishing",
     "pharming",
     "quishing",
     "smishing",
     "tailgating"
    ],
    "resposta": 0,
    "porque": "O v é de voice, voz. Por mensagem de texto, seria smishing.",
    "fonte": [
     "oficial",
     "CISA, phishing e engenharia social",
     "https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks"
    ]
   },
   {
    "resumo": "Mensagem sob medida",
    "pergunta": "Um servidor do setor de pagamentos recebeu um e-mail falso que citava seu nome, o do chefe e um processo real. Esse ataque dirigido é o:",
    "opcoes": [
     "adware",
     "pharming",
     "spam",
     "spear phishing",
     "worm"
    ],
    "resposta": 3,
    "porque": "O phishing comum vai em massa. O spear é preparado para uma pessoa ou um setor.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, tipos de phishing",
     "https://en.wikipedia.org/wiki/Phishing"
    ]
   },
   {
    "resumo": "Senha repetida",
    "pergunta": "Criminosos testam em um sistema os e-mails e senhas vazados de outro site. A medida que MAIS reduz o sucesso desse ataque, mesmo com a senha certa, é:",
    "opcoes": [
     "esconder o nome do sistema",
     "exigir autenticação multifator",
     "aumentar a velocidade do servidor",
     "trocar o HTTPS por HTTP",
     "mostrar a última senha usada"
    ],
    "resposta": 1,
    "porque": "Com um segundo fator, a senha vazada sozinha não basta. Não repetir senhas também ajuda.",
    "fonte": [
     "educação",
     "OWASP, credential stuffing",
     "https://owasp.org/www-community/attacks/Credential_stuffing"
    ]
   }
  ]
 },
 {
  "id": "t11-defesa",
  "nome": "Atualizações, antivírus, firewall e proteção de dispositivos",
  "importancia": 8,
  "prioridade": "alta",
  "frase": "Nenhuma defesa basta sozinha: atualização fecha falhas, antivírus acha pragas e firewall controla quem entra e sai.",
  "tabela": {
   "titulo": "Ferramentas de rede",
   "colunas": [
    "Ferramenta",
    "O que faz"
   ],
   "linhas": [
    [
     "Filtro de pacotes",
     "olha IP e porta de cada pacote, isolado"
    ],
    [
     "Firewall com estado (stateful)",
     "lembra das conexões abertas"
    ],
    [
     "Firewall de aplicação, proxy",
     "entende o protocolo, como HTTP"
    ],
    [
     "NGFW",
     "junta firewall, IPS e controle por aplicativo"
    ],
    [
     "WAF",
     "protege sites contra SQL injection e XSS"
    ],
    [
     "IDS",
     "detecta e avisa"
    ],
    [
     "IPS",
     "detecta e bloqueia"
    ],
    [
     "DLP",
     "impede saída de dados sigilosos"
    ],
    [
     "SIEM",
     "junta e cruza os logs de tudo"
    ],
    [
     "EDR",
     "vigia e responde em cada computador"
    ]
   ]
  },
  "exemplo": "<p>Um computador passa a enviar milhares de e-mails de madrugada. O <b>firewall</b> pode bloquear a porta 25 para tudo que não seja o servidor de e-mail. O <b>antivírus</b> acha a praga na máquina. O <b>SIEM</b> mostra quando começou. Cada camada cuida de uma parte.</p>",
  "decorar": [
   "IDS avisa, IPS bloqueia.",
   "Firewall: negar por padrão.",
   "Assinatura só pega o conhecido.",
   "DMZ guarda os servidores expostos.",
   "Stateful lembra da conexão.",
   "Quarentena isola, não apaga."
  ],
  "pegadinhas": [
   "Trocar IDS (detecta) com IPS (previne).",
   "Dizer que firewall protege contra pendrive infectado ou contra ataque que vem de dentro.",
   "Ter dois antivírus ativos não dobra a proteção: eles brigam entre si.",
   "NAT não substitui firewall."
  ],
  "figuras": [
   [
    1,
    "<figure class=\"fig\"><figcaption>Três formas de detectar</figcaption><div class=\"cards\"><div class=\"cd am\"><b>Assinatura</b>compara com uma lista<br>só pega o conhecido</div><div class=\"cd \"><b>Heurística</b>acha padrões suspeitos<br>pode dar alarme falso</div><div class=\"cd vd\"><b>Comportamento</b>vigia as ações<br>pega praga nova</div></div></figure>"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Regras de um firewall</figcaption><table class=\"regra\"><tr><th>Ordem</th><th>Origem</th><th>Destino</th><th>Porta</th><th>Ação</th></tr><tr><td>1</td><td>qualquer</td><td>servidor web</td><td>443</td><td class=\"x\">permitir</td></tr><tr><td>2</td><td>rede da TI</td><td>servidores</td><td>22</td><td class=\"x\">permitir</td></tr><tr><td>3</td><td>qualquer</td><td>qualquer</td><td>todas</td><td>negar</td></tr></table><p class=\"leg\">A última linha é o negar por padrão.</p></figure>"
   ],
   [
    2,
    "tab"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>Onde fica a DMZ</figcaption><div class=\"fluxo\"><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M7 18a4.5 4.5 0 0 1-.5-9A6 6 0 0 1 18 10.5 3.8 3.8 0 0 1 17.500 18z\"/></svg><div><b>Internet</b></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 5h18v14H3zM3 9.700h18M3 14.300h18M9 5v4.700M15 5v4.700M6 9.700v4.600M12 9.700v4.600M18 9.700v4.600M9 14.300V19M15 14.300V19\"/></svg><div><b>Firewall</b><span>deixa passar 443</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx rx\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><div><b>DMZ</b><span>site e e-mail</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vm\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 5h18v14H3zM3 9.700h18M3 14.300h18M9 5v4.700M15 5v4.700M6 9.700v4.600M12 9.700v4.600M18 9.700v4.600M9 14.300V19M15 14.300V19\"/></svg><div><b>Firewall</b><span>bem mais rígido</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><div><b>Rede interna</b><span>dados e pessoas</span></div></div></div></figure>"
   ]
  ],
  "explicacao": "<p><b>Atualizar</b> é a defesa mais barata. Quando sai uma correção (<b>patch</b>), os criminosos a estudam para descobrir a falha e atacar quem não atualizou. Em empresas, testa-se em poucas máquinas antes de espalhar. Sistema <b>sem suporte</b>, que não recebe mais correção, deve ser trocado ou isolado.</p>\n\n<p>O <b>antivírus</b> usa três formas de detecção. Por <b>assinatura</b>, compara com uma lista de pragas conhecidas: precisa, mas cega para o novo. Por <b>heurística</b>, procura características suspeitas. Por <b>comportamento</b>, observa o que o programa faz. A suspeita vai para a <b>quarentena</b>, isolada, sem ser apagada.</p>\n\n<p>O <b>firewall</b> é o porteiro da rede: confere cada conexão com uma lista de regras. A boa política é <b>negar tudo e liberar só o necessário</b>. As regras são lidas de cima para baixo, e a primeira que combina vale. Ele <b>não é antivírus</b>: não examina os arquivos do seu disco.</p>\n<p>Firewall <b>stateless</b> olha cada pacote sozinho. <b>Stateful</b> lembra da conexão e deixa passar só a resposta do que saiu de dentro. No Linux, o <b>iptables</b> tem as tabelas <b>filter, nat, mangle, raw e security</b>.</p>\n\n<p>Servidores que precisam ser vistos de fora ficam em uma <b>DMZ</b>, uma área entre a internet e a rede interna. Se o servidor web for invadido, o atacante ainda não está dentro.</p>\n<p><b>Zero Trust</b>: nunca confiar por estar dentro da rede, sempre verificar.</p>\n\n<p>Nos <b>dispositivos</b>: bloqueio de tela, criptografia do disco (<b>BitLocker</b> no Windows, <b>LUKS</b> no Linux), sem programas piratas, USB controlado e, no celular, localização e limpeza remota por <b>MDM</b>.</p>\n<p>Linux: <b>iptables</b>, <b>nftables</b>, <b>ufw</b> (<code>ufw allow 22</code>) e firewalld. Windows: Firewall do Windows Defender, <code>wf.msc</code>. <b>Falso positivo</b>: acusa o que é bom. <b>Falso negativo</b>: deixa passar o ruim, e é mais perigoso.</p>\n<p><b>Hardening</b> é endurecer o sistema: desligar serviços sem uso, trocar senhas padrão, fechar portas. <b>Sandbox</b> executa o arquivo suspeito em ambiente isolado.</p>\n<p><b>Honeypot</b> é um sistema isca para atrair e estudar o atacante. <b>Pentest</b> é invasão autorizada para achar falhas. <b>CVE</b> é o número que identifica cada vulnerabilidade pública.</p>",
  "nomeCurto": "Defesas",
  "fontes": [
   [
    "oficial",
    "NIST SP 800-41, firewalls",
    "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf"
   ],
   [
    "oficial",
    "NIST, honeypot",
    "https://csrc.nist.gov/glossary/term/honeypot"
   ],
   [
    "oficial",
    "NIST SP 800-94, IDS e IPS",
    "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf"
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
    "id": "HQrQLxAYZnY",
    "titulo": "Firewall e a segurança da informação",
    "canal": "Dicionário de Informática",
    "tempo": "22 min",
    "ano": 2023,
    "topicos": [
     "t11-defesa"
    ],
    "mostra": "O que o firewall filtra e os tipos que existem."
   },
   {
    "id": "1oJkTuIsqTA",
    "titulo": "IDS e IPS",
    "canal": "Dicionário de Informática",
    "tempo": "11 min",
    "ano": 2021,
    "topicos": [
     "t11-defesa"
    ],
    "mostra": "A diferença entre detectar e impedir uma intrusão."
   }
  ],
  "jaCaiu": [
   {
    "origem": "UFES 2024, Técnico de TI",
    "numero": 27,
    "resumo": "Monitora e bloqueia",
    "fapec": false
   },
   {
    "origem": "UFES 2024, Técnico de TI",
    "numero": 26,
    "resumo": "Vulnerabilidades conhecidas",
    "fapec": false
   },
   {
    "origem": "UFES 2022, Técnico de TI",
    "numero": 24,
    "resumo": "Tipos de firewall",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Firewall com estado",
    "pergunta": "Um firewall permite a entrada de um pacote porque reconhece que ele é resposta de uma conexão iniciada por um computador interno. Esse firewall é do tipo:",
    "opcoes": [
     "honeypot",
     "stateless",
     "sandbox",
     "stateful",
     "proxy reverso"
    ],
    "resposta": 3,
    "porque": "O stateless analisa cada pacote sozinho, sem lembrar da conexão.",
    "fonte": [
     "oficial",
     "NIST SP 800-41, firewalls",
     "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf"
    ]
   },
   {
    "resumo": "Sistema isca",
    "pergunta": "Um servidor falso foi colocado na rede de propósito, para atrair invasores e estudar suas técnicas. Esse recurso é o:",
    "opcoes": [
     "sandbox",
     "IPS",
     "honeypot",
     "bastion host",
     "DMZ"
    ],
    "resposta": 2,
    "porque": "A sandbox isola um arquivo suspeito para executá-lo. O honeypot é a isca.",
    "fonte": [
     "oficial",
     "NIST, honeypot",
     "https://csrc.nist.gov/glossary/term/honeypot"
    ]
   },
   {
    "resumo": "Alarme sem ataque",
    "pergunta": "Um IDS gerou um alerta de invasão, mas a análise mostrou que era uma cópia de segurança autorizada. Esse alerta é um:",
    "opcoes": [
     "falso negativo",
     "verdadeiro positivo",
     "ataque de dia zero",
     "acesso privilegiado",
     "falso positivo"
    ],
    "resposta": 4,
    "porque": "Houve alarme sem ataque. O falso negativo é pior: há ataque e nenhum alarme.",
    "fonte": [
     "oficial",
     "NIST SP 800-94, IDS e IPS",
     "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf"
    ]
   },
   {
    "resumo": "Lugar do servidor público",
    "pergunta": "Um servidor web precisa ser acessado pela internet sem deixar a rede interna exposta. O lugar indicado para ele é:",
    "opcoes": [
     "a rede interna, junto do banco de dados",
     "o computador do administrador",
     "a DMZ",
     "a VLAN dos visitantes do Wi-Fi",
     "fora do alcance de qualquer firewall"
    ],
    "resposta": 2,
    "porque": "A DMZ fica separada da rede interna. Se o servidor for invadido, ainda há um firewall no caminho.",
    "fonte": [
     "oficial",
     "NIST SP 800-41, firewalls",
     "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf"
    ]
   },
   {
    "resumo": "Regra padrão",
    "pergunta": "Seguindo a política recomendada de negar por padrão, um pacote que não combina com nenhuma regra do firewall deve ser:",
    "opcoes": [
     "bloqueado",
     "liberado",
     "liberado e registrado",
     "enviado ao antivírus",
     "devolvido com senha"
    ],
    "resposta": 0,
    "porque": "Só passa o que foi autorizado de forma expressa. Assim, um serviço esquecido não fica exposto.",
    "fonte": [
     "oficial",
     "NIST SP 800-41, firewalls",
     "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf"
    ]
   }
  ]
 },
 {
  "id": "t11-acesso",
  "nome": "Senhas, MFA, controle de acesso e menor privilégio",
  "importancia": 9,
  "prioridade": "alta",
  "frase": "Autenticar é provar quem você é. Autorizar é dizer o que pode fazer. MFA junta provas de tipos diferentes.",
  "tabela": {
   "titulo": "Modelos de controle de acesso",
   "colunas": [
    "Modelo",
    "Quem decide",
    "Exemplo"
   ],
   "linhas": [
    [
     "DAC, discricionário",
     "o dono do recurso",
     "permissões do Linux e NTFS"
    ],
    [
     "MAC, obrigatório",
     "o sistema, por rótulos",
     "militar, SELinux"
    ],
    [
     "RBAC, por papel",
     "o cargo da pessoa",
     "papel Secretaria"
    ],
    [
     "ABAC, por atributo",
     "regras com contexto",
     "só em horário comercial e na rede interna"
    ]
   ]
  },
  "exemplo": "<p>O banco pede senha e depois um código do aplicativo: <b>sabe + tem</b>, é MFA. O prédio pede cartão e digital: <b>tem + é</b>, também. O site pede senha e o nome da sua mãe: <b>sabe + sabe</b>, não é MFA, é só verificação em duas etapas do mesmo tipo.</p>",
  "decorar": [
   "Autenticação: quem é. Autorização: o que pode.",
   "Fatores: sabe, tem, é.",
   "MFA junta fatores diferentes.",
   "DAC dono, MAC sistema, RBAC papel.",
   "Salt impede que senhas iguais tenham o mesmo hash."
  ],
  "pegadinhas": [
   "Inverter autenticação e autorização. A autenticação vem primeiro.",
   "Dizer que duas senhas são MFA.",
   "Dizer que MFA torna a conta impossível de invadir. Dificulta muito.",
   "Chave pública sozinha não prova identidade, porque todos podem ter. A prova é a privada."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Do login ao registro</figcaption><div class=\"fluxo\"><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4.500 3.500-7 8-7s8 2.500 8 7\"/></svg><div><b>Identificação</b><span>quem diz ser</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"8\" cy=\"12\" r=\"4\"/><path d=\"M12 12h9M18 12v4M15 12v3\"/></svg><div><b>Autenticação</b><span>prova</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"9\" r=\"6\"/><path d=\"m9.500 9 1.800 1.800L15 7.500M8.500 14 7 21.500l5-2.500 5 2.500-1.500-7.500\"/></svg><div><b>Autorização</b><span>o que pode</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx rx\"><div><b>Auditoria</b><span>o que fez</span></div></div></div></figure>"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>Fatores de autenticação</figcaption><div class=\"cards\"><div class=\"cd am\"><b>O que você sabe</b>senha, PIN, resposta secreta</div><div class=\"cd vd\"><b>O que você tem</b>celular, token, cartão, chave FIDO</div><div class=\"cd \"><b>O que você é</b>digital, rosto, íris, voz</div></div><p class=\"leg\">MFA precisa de pelo menos dois cartões diferentes.</p></figure>"
   ],
   [
    3,
    "tab"
   ]
  ],
  "explicacao": "<p>Entrar em um sistema tem quatro momentos. <b>Identificação</b>: sou a Ana. <b>Autenticação</b>: aqui está a prova. <b>Autorização</b>: Ana pode ler, não pode apagar. <b>Auditoria</b>: fica registrado o que ela fez. Os três últimos formam o <b>AAA</b>.</p>\n\n<p>As provas são de três tipos, os <b>fatores</b>: algo que você <b>sabe</b> (senha, PIN), algo que você <b>tem</b> (celular, token, smartcard) e algo que você <b>é</b> (digital, rosto, íris). <b>MFA</b> exige provas de <b>tipos diferentes</b>. Senha mais pergunta secreta <b>não</b> é MFA, porque as duas são coisas que se sabe.</p>\n\n<p>Boa <b>senha</b> é longa e única. Uma frase com quatro palavras é mais forte que oito letras com símbolos, e mais fácil de lembrar. Use <b>gerenciador de senhas</b>. O sistema não deve guardar a senha, e sim o <b>hash</b> dela com <b>salt</b>, um valor aleatório que faz senhas iguais terem hashes diferentes.</p>\n\n<p>O <b>menor privilégio</b> dá a cada pessoa só o acesso necessário para o trabalho, pelo tempo necessário. A <b>segregação de funções</b> separa tarefas críticas: quem pede a compra não aprova. Existem modelos para distribuir o acesso.</p>\n<p><b>CAPTCHA</b> separa pessoas de robôs. <b>Bloqueio por tentativas</b> freia força bruta.</p>\n\n<p>O ciclo de vida da conta importa tanto quanto a senha. Ao entrar, criar com o mínimo. Ao mudar de setor, <b>tirar</b> o acesso antigo. Ao sair, <b>bloquear na hora</b>. Conta compartilhada impede saber quem fez, por isso cada um tem a sua.</p>\n<p><b>OTP</b> é senha de uso único. <b>TOTP</b> muda a cada 30 segundos, como no Google Authenticator. SMS é o segundo fator mais fraco, por causa do golpe do chip (<b>SIM swap</b>). <b>Passkey</b> e <b>FIDO2</b> trocam a senha por um par de chaves e resistem a phishing.</p>\n<p><b>SSO</b> é entrar uma vez e usar vários sistemas. Protocolos: SAML, OAuth 2.0 e OpenID Connect. Biometria tem dois erros: <b>FAR</b> aceita o impostor e <b>FRR</b> recusa o verdadeiro.</p>\n<p>Recomendação atual (NIST): priorizar o <b>tamanho</b> e não forçar troca periódica sem motivo. Muitas políticas e provas ainda pedem complexidade e troca.</p>",
  "nomeCurto": "Senhas e acesso",
  "fontes": [
   [
    "oficial",
    "NIST, taxa de falsa aceitação",
    "https://csrc.nist.gov/glossary/term/false_accept_rate"
   ],
   [
    "oficial",
    "NIST, login único (SSO)",
    "https://csrc.nist.gov/glossary/term/single_sign_on"
   ],
   [
    "oficial",
    "NIST SP 800-63B, senhas e autenticação",
    "https://pages.nist.gov/800-63-4/sp800-63b.html"
   ],
   [
    "oficial",
    "CERT.br, cartilha de autenticação",
    "https://cartilha.cert.br/fasciculos/autenticacao/fasciculo-autenticacao.pdf"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "Hash",
    "resumo de tamanho fixo que não permite voltar ao original",
    "t11-cripto"
   ]
  ],
  "videos": [
   {
    "id": "apvrjmYOzq8",
    "titulo": "O que é MFA",
    "canal": "Dicionário de Informática",
    "tempo": "4 min",
    "ano": 2026,
    "topicos": [
     "t11-acesso"
    ],
    "mostra": "Os fatores de autenticação e como combinar.",
    "falta": "o menor privilégio"
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFGD 2025, Téc. TI Suporte",
    "numero": 43,
    "resumo": "Autenticação e autorização",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFGD 2025, Téc. TI Suporte",
    "numero": 44,
    "resumo": "O que não serve sozinho como credencial",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Erros da biometria",
    "pergunta": "Um leitor de digitais reconheceu uma pessoa NÃO cadastrada como se fosse um usuário válido. Esse erro é medido pela taxa:",
    "opcoes": [
     "FRR",
     "FAR",
     "FCR",
     "MTTR",
     "TOTP"
    ],
    "resposta": 1,
    "porque": "FAR é a falsa aceitação, a mais perigosa. FRR é a falsa rejeição do usuário verdadeiro.",
    "fonte": [
     "oficial",
     "NIST, taxa de falsa aceitação",
     "https://csrc.nist.gov/glossary/term/false_accept_rate"
    ]
   },
   {
    "resumo": "Entrar uma vez só",
    "pergunta": "Com um único login, o servidor acessa e-mail, sistema acadêmico e intranet, sem digitar a senha de novo. O recurso é o:",
    "opcoes": [
     "SSO",
     "OTP",
     "MFA",
     "CAPTCHA",
     "ACL"
    ],
    "resposta": 0,
    "porque": "Single sign-on. MFA é usar mais de um fator, e OTP é a senha de uso único.",
    "fonte": [
     "oficial",
     "NIST, login único (SSO)",
     "https://csrc.nist.gov/glossary/term/single_sign_on"
    ]
   },
   {
    "resumo": "Dois fatores de verdade",
    "pergunta": "Assinale a alternativa que apresenta autenticação multifator.",
    "opcoes": [
     "Senha e PIN",
     "Senha e pergunta secreta",
     "Impressão digital e reconhecimento facial",
     "Senha e código gerado em um aplicativo no celular",
     "Dois códigos de cartões diferentes"
    ],
    "resposta": 3,
    "porque": "É preciso juntar tipos diferentes: algo que se sabe e algo que se tem. As outras repetem o mesmo tipo.",
    "fonte": [
     "oficial",
     "NIST SP 800-63B, senhas e autenticação",
     "https://pages.nist.gov/800-63-4/sp800-63b.html"
    ]
   },
   {
    "resumo": "Para que serve o salt",
    "pergunta": "Ao guardar o hash de uma senha, o sistema acrescenta antes um valor aleatório, diferente para cada usuário. Esse valor, o salt, faz com que:",
    "opcoes": [
     "a senha possa ser recuperada pelo administrador",
     "senhas iguais gerem hashes diferentes",
     "o usuário não precise decorar a senha",
     "o hash fique mais curto",
     "a senha trafegue sem criptografia"
    ],
    "resposta": 1,
    "porque": "Sem o salt, uma tabela pronta de hashes serviria para atacar todas as contas de uma vez.",
    "fonte": [
     "oficial",
     "NIST SP 800-63B, senhas e autenticação",
     "https://pages.nist.gov/800-63-4/sp800-63b.html"
    ]
   },
   {
    "resumo": "Troca de senha",
    "pergunta": "Segundo o NIST, no guia SP 800-63B, o sistema deve obrigar o usuário a trocar a senha:",
    "opcoes": [
     "a cada 15 dias",
     "todo mês, sem exceção",
     "sempre que o usuário fizer login",
     "somente quando o usuário completar um ano de conta",
     "quando houver indício de que ela foi comprometida"
    ],
    "resposta": 4,
    "porque": "Trocas periódicas sem motivo levam a senhas fracas e previsíveis, então o guia não as recomenda.",
    "fonte": [
     "oficial",
     "NIST SP 800-63B, senhas e autenticação",
     "https://pages.nist.gov/800-63-4/sp800-63b.html"
    ]
   }
  ]
 },
 {
  "id": "t11-cripto",
  "nome": "Criptografia, hash, assinatura e certificado digital",
  "importancia": 10,
  "prioridade": "alta",
  "frase": "Criptografia esconde, hash confere, assinatura prova o autor e certificado diz de quem é a chave.",
  "tabela": {
   "titulo": "Simétrica, assimétrica e hash",
   "colunas": [
    "",
    "Simétrica",
    "Assimétrica",
    "Hash"
   ],
   "linhas": [
    [
     "Chaves",
     "1, compartilhada",
     "2, pública e privada",
     "nenhuma"
    ],
    [
     "Velocidade",
     "rápida",
     "lenta",
     "rápida"
    ],
    [
     "Tem volta",
     "sim",
     "sim",
     "não"
    ],
    [
     "Serve para",
     "muito dado, disco",
     "trocar chave, assinar",
     "conferir, guardar senha"
    ],
    [
     "Exemplos",
     "AES, 3DES, RC4",
     "RSA, ECC",
     "SHA-256, bcrypt, MD5"
    ]
   ]
  },
  "exemplo": "<p>Ana quer mandar um contrato <b>sigiloso e assinado</b> a Beto. Ela assina com a <b>privada dela</b> e cifra com a <b>pública de Beto</b>. Ele abre com a <b>privada dele</b> e confere com a <b>pública de Ana</b>. Quatro chaves, cada uma com um papel.</p>",
  "decorar": [
   "Simétrica: uma chave, rápida, AES.",
   "Assimétrica: par de chaves, lenta, RSA.",
   "Sigilo: pública do destinatário.",
   "Assinatura: privada do remetente.",
   "Hash não tem volta e tem tamanho fixo.",
   "Certificado liga a chave pública ao dono."
  ],
  "pegadinhas": [
   "Dizer que se assina com a chave pública.",
   "Dizer que a assinatura digital garante sigilo.",
   "Dizer que o certificado contém a chave privada do dono na parte que é distribuída.",
   "Dizer que hash é criptografia que se pode descriptografar.",
   "Assinatura digitalizada é a foto da assinatura. Não tem valor de digital."
  ],
  "figuras": [
   [
    1,
    "<figure class=\"fig\"><figcaption>As duas formas de usar o par de chaves</figcaption><div class=\"cards\"><div class=\"cd am\"><b>Sigilo</b><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4.500 3.500-7 8-7s8 2.500 8 7\"/></svg><b>Ana</b></div><div class=\"setas\"><div class=\"lin d am\"><span>cifra com a PÚBLICA de Beto</span></div><div class=\"meio vd\">Beto abre com a PRIVADA dele</div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4.500 3.500-7 8-7s8 2.500 8 7\"/></svg><b>Beto</b></div></div></div><div class=\"cd rx\"><b>Assinatura</b><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4.500 3.500-7 8-7s8 2.500 8 7\"/></svg><b>Ana</b></div><div class=\"setas\"><div class=\"lin d rx\"><span>assina com a PRIVADA de Ana</span></div><div class=\"meio vd\">Beto confere com a PÚBLICA dela</div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4.500 3.500-7 8-7s8 2.500 8 7\"/></svg><b>Beto</b></div></div></div></div><p class=\"leg\">No sigilo usam-se as chaves do destinatário. Na assinatura, as do remetente.</p></figure>"
   ],
   [
    2,
    "tab"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>Assinar e conferir</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>Documento</b><span>texto visível</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>Hash</b><span>resumo de tamanho fixo</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx rx\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"8\" cy=\"12\" r=\"4\"/><path d=\"M12 12h9M18 12v4M15 12v3\"/></svg><div><b>Privada do autor</b><span>cifra o resumo</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"9\" r=\"6\"/><path d=\"m9.500 9 1.800 1.800L15 7.500M8.500 14 7 21.500l5-2.500 5 2.500-1.500-7.500\"/></svg><div><b>Assinatura</b><span>vai junto</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>Conferência</b><span>pública abre e os hashes batem</span></div></div></div></figure>"
   ],
   [
    5,
    "<figure class=\"fig\"><figcaption>Cadeia de confiança</figcaption><div class=\"pilha\"><div class=\"rx\"><b>AC Raiz</b><span><em>ITI, assina as de baixo</em></span></div><div class=\"am\"><b>AC</b><span><em>emite certificados</em></span></div><div class=\"lj\"><b>AR</b><span><em>confere a pessoa e os documentos</em></span></div><div class=\"vd\"><b>Certificado</b><span><em>e-CPF, site, sistema</em></span></div></div></figure>"
   ]
  ],
  "explicacao": "<p><b>Criptografar</b> é embaralhar com uma chave, de modo que só quem tem a chave certa desembaralha. Na <b>simétrica</b>, a <b>mesma chave</b> fecha e abre. É muito rápida. O problema é entregar a chave ao outro sem ninguém ver. Exemplos: <b>AES</b>, 3DES, RC4, ChaCha20.</p>\n\n<p>Na <b>assimétrica</b> cada pessoa tem <b>duas chaves</b>: a <b>pública</b>, que se distribui, e a <b>privada</b>, que não sai de casa. O que uma fecha, só a outra abre. Resolve a entrega, mas é lenta. Exemplos: <b>RSA</b>, ECC, ElGamal. Imagine uma caixa de correio: qualquer um põe a carta (pública), só o dono abre (privada).</p>\n\n<p>O <b>hash</b> é diferente: não tem chave e <b>não tem volta</b>. Ele transforma qualquer conteúdo em um resumo de tamanho fixo, como uma impressão digital. O mesmo conteúdo dá sempre o mesmo resumo, e mudar uma vírgula muda tudo. Serve para conferir integridade e guardar senhas. Exemplos: <b>SHA-256</b>, bcrypt e os antigos <b>MD5</b> e SHA-1, hoje inseguros.</p>\n<p><b>Colisão</b>: dois conteúdos com o mesmo hash. Foi o que aposentou MD5 e SHA-1. <b>SHA-256</b> gera 256 bits, que são <b>64 algarismos hexadecimais</b> (cada um vale 4 bits). MD5: 128 bits, 32 algarismos. SHA-1: 160 bits, 40.</p>\n\n<p>A <b>assinatura digital</b> junta os dois. Calcula-se o hash do documento e cifra-se esse hash com a chave <b>privada</b> do autor. Quem recebe confere com a pública. Ela dá <b>autenticidade, integridade e não repúdio</b>, mas <b>não esconde</b> o texto.</p>\n\n<p>Falta uma peça: como sei que aquela chave pública é mesmo do banco? O <b>certificado digital</b> responde. É um documento que liga a chave <b>pública</b> a um dono, assinado por uma <b>Autoridade Certificadora (AC)</b>. Tem titular, validade, emissor e a chave pública, <b>nunca a privada</b>. No Brasil, a cadeia oficial é a <b>ICP-Brasil</b>, com a AC Raiz no ITI.</p>\n<p>Certificados ICP-Brasil: <b>A1</b> fica em arquivo no computador, com validade de até 1 ano. <b>A3</b> fica em token, cartão ou nuvem, com validade maior. <b>Certificado em um site</b>, na ordem: gerar o par de chaves, enviar o <b>CSR</b> à autoridade certificadora, receber o certificado e <b>configurar o servidor</b>.</p>\n\n<p>O <b>TLS</b>, do HTTPS, mistura tudo: usa a <b>assimétrica</b> e o certificado para se apresentar e combinar uma chave, e a <b>simétrica</b> para o resto da conversa, porque é rápida. É a criptografia <b>híbrida</b>.</p>\n<p>Certificado vencido ou comprometido entra na <b>LCR</b> (lista de revogados, CRL). O <b>OCSP</b> consulta na hora. A <b>AC</b> emite e revoga. A <b>AR</b> confere a identidade de quem pede.</p>\n<p><b>Diffie-Hellman</b> combina uma chave em canal público. <b>HMAC</b> é hash com chave, para autenticar mensagens. <b>Esteganografia</b> esconde a existência da mensagem, por exemplo dentro de uma foto.</p>\n<p>A Lei 14.063/2020 define assinatura eletrônica <b>simples, avançada e qualificada</b>. A qualificada usa ICP-Brasil. <b>Cifra de César</b> troca cada letra por outra a distância fixa. É a simétrica mais simples.</p>\n<p><b>Procuração digital</b>: o <b>outorgante</b> concede o poder e o <b>outorgado</b> recebe.</p>",
  "nomeCurto": "Criptografia",
  "fontes": [
   [
    "oficial",
    "NIST FIPS 180-4, funções SHA",
    "https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf"
   ],
   [
    "oficial",
    "RFC 6960, OCSP",
    "https://www.rfc-editor.org/rfc/rfc6960"
   ],
   [
    "oficial",
    "ITI, certificado digital",
    "https://www.gov.br/iti/pt-br/assuntos/certificado-digital"
   ],
   [
    "educação",
    "Wikipédia em inglês, criptografia de chave pública",
    "https://en.wikipedia.org/wiki/Public-key_cryptography"
   ],
   [
    "educação",
    "Wikipédia em inglês, assinatura digital",
    "https://en.wikipedia.org/wiki/Digital_signature"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "-2vFngNFT4E",
    "titulo": "Criptografia simétrica e assimétrica",
    "canal": "Dicionário de Informática",
    "tempo": "7 min",
    "ano": 2023,
    "topicos": [
     "t11-cripto"
    ],
    "mostra": "Uma chave só ou um par de chaves."
   },
   {
    "id": "UlRCVihN3pE",
    "titulo": "Assinatura digital e hash",
    "canal": "Dicionário de Informática",
    "tempo": "6 min",
    "ano": 2016,
    "topicos": [
     "t11-cripto"
    ],
    "mostra": "Como o hash e a chave privada garantem a assinatura."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFGD 2025, Téc. TI Suporte",
    "numero": 37,
    "resumo": "Como guardar senhas",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Tamanho do hash",
    "pergunta": "Um resumo gerado por SHA-256 é mostrado em hexadecimal. A quantidade de algarismos exibidos é:",
    "opcoes": [
     "32",
     "256",
     "40",
     "64",
     "128"
    ],
    "resposta": 3,
    "porque": "Cada algarismo hexadecimal vale 4 bits: 256 / 4 = 64.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Consulta de revogação",
    "pergunta": "Para saber na hora se UM certificado digital foi revogado, sem baixar a lista completa, usa-se o:",
    "opcoes": [
     "LCR (CRL)",
     "Diffie-Hellman",
     "OCSP",
     "HMAC",
     "CSR"
    ],
    "resposta": 2,
    "porque": "A LCR é a lista inteira dos revogados. O CSR é o pedido de emissão do certificado.",
    "fonte": [
     "oficial",
     "RFC 6960, OCSP",
     "https://www.rfc-editor.org/rfc/rfc6960"
    ]
   },
   {
    "resumo": "Mensagem secreta",
    "pergunta": "Ana quer enviar a Beto uma mensagem que só ele consiga ler, usando criptografia assimétrica. Ela deve cifrar com:",
    "opcoes": [
     "a chave privada de Beto",
     "a chave pública de Ana",
     "a chave pública de Beto",
     "a chave privada de Ana",
     "o hash da mensagem"
    ],
    "resposta": 2,
    "porque": "O que se cifra com a pública de Beto só abre com a privada dele. A privada de Ana serviria para assinar.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, criptografia de chave pública",
     "https://en.wikipedia.org/wiki/Public-key_cryptography"
    ]
   },
   {
    "resumo": "Uma letra alterada",
    "pergunta": "Uma única letra de um documento foi trocada. Comparado ao anterior, o novo hash SHA-256 terá:",
    "opcoes": [
     "o mesmo tamanho e valor diferente",
     "o mesmo tamanho e o mesmo valor",
     "um bit a mais",
     "tamanho maior e valor parecido",
     "metade do tamanho"
    ],
    "resposta": 0,
    "porque": "O resultado tem sempre 256 bits, e uma pequena mudança altera o hash por completo. Assim se percebe a alteração.",
    "fonte": [
     "oficial",
     "NIST FIPS 180-4, funções SHA",
     "https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf"
    ]
   },
   {
    "resumo": "O que a assinatura não garante",
    "pergunta": "Um documento em texto claro recebeu apenas assinatura digital. Essa assinatura NÃO garante:",
    "opcoes": [
     "a autoria",
     "a integridade",
     "o não repúdio",
     "o sigilo do conteúdo",
     "a detecção de alterações"
    ],
    "resposta": 3,
    "porque": "Quem recebe o arquivo consegue ler. Para manter sigilo, é preciso também criptografar.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, assinatura digital",
     "https://en.wikipedia.org/wiki/Digital_signature"
    ]
   }
  ]
 },
 {
  "id": "t11-backup",
  "nome": "Backup: tipos, periodicidade, armazenamento e testes",
  "importancia": 9,
  "prioridade": "alta",
  "frase": "O completo copia tudo, o incremental copia o que mudou desde o último backup e o diferencial, desde o último completo.",
  "tabela": {
   "titulo": "Comparação dos tipos",
   "colunas": [
    "",
    "Completo",
    "Incremental",
    "Diferencial"
   ],
   "linhas": [
    [
     "Copia",
     "tudo",
     "desde o último backup",
     "desde o último completo"
    ],
    [
     "Tempo para fazer",
     "maior",
     "menor",
     "médio, crescente"
    ],
    [
     "Espaço",
     "maior",
     "menor",
     "médio"
    ],
    [
     "Restaurar precisa de",
     "1 conjunto",
     "completo + todos os incrementais",
     "completo + último diferencial"
    ],
    [
     "Bit de arquivamento",
     "limpa",
     "limpa",
     "não limpa"
    ]
   ]
  },
  "exemplo": "<p>Rotina de uma secretaria: completo no domingo, incremental de segunda a sábado, guardar 4 semanas, cópia diária para outro campus e um disco mensal desligado no cofre. Uma vez por mês, o técnico <b>restaura</b> uma pasta sorteada em outra máquina e anota se abriu.</p>",
  "decorar": [
   "Incremental: desde o último backup qualquer.",
   "Diferencial: desde o último completo.",
   "Restaurar incremental exige todos, diferencial exige dois.",
   "3-2-1: três cópias, duas mídias, uma fora.",
   "RPO é perda de dado, RTO é tempo parado.",
   "O diferencial não limpa o bit de arquivamento."
  ],
  "pegadinhas": [
   "Trocar incremental com diferencial. É a pegadinha número um.",
   "Dizer que o incremental restaura mais rápido. Ele copia mais rápido e restaura mais devagar.",
   "Dizer que RAID ou snapshot substitui backup.",
   "Guardar a cópia no mesmo computador ou na mesma sala."
  ],
  "figuras": [
   [
    1,
    "<figure class=\"fig\"><figcaption>Completo no domingo, 10 GB novos por dia</figcaption><div class=\"barras\"><div class=\"\"><span>Dom, completo</span><div><i style=\"width:100%\"></i></div><b>100 GB</b></div><div class=\"vd\"><span>Seg, incremental</span><div><i style=\"width:10%\"></i></div><b>10 GB</b></div><div class=\"vd\"><span>Ter, incremental</span><div><i style=\"width:10%\"></i></div><b>10 GB</b></div><div class=\"vd\"><span>Qua, incremental</span><div><i style=\"width:10%\"></i></div><b>10 GB</b></div><div class=\"am\"><span>Seg, diferencial</span><div><i style=\"width:10%\"></i></div><b>10 GB</b></div><div class=\"am\"><span>Ter, diferencial</span><div><i style=\"width:20%\"></i></div><b>20 GB</b></div><div class=\"am\"><span>Qua, diferencial</span><div><i style=\"width:30%\"></i></div><b>30 GB</b></div></div></figure>"
   ],
   [
    2,
    "tab"
   ],
   [
    5,
    "<figure class=\"fig\"><figcaption>Regra 3-2-1</figcaption><div class=\"cards\"><div class=\"cd \"><b>3 cópias</b>a original e mais duas</div><div class=\"cd am\"><b>2 mídias</b>disco e fita, ou disco e nuvem</div><div class=\"cd vd\"><b>1 fora</b>outro prédio ou nuvem</div></div></figure>"
   ],
   [
    6,
    "<figure class=\"fig\"><figcaption>RPO olha para trás, RTO para a frente</figcaption><div class=\"faixa\"><div class=\"am\" style=\"flex-grow:3\"><b>último backup</b><span>RPO: o que se perde</span></div><div class=\"vm\" style=\"flex-grow:1\"><b>falha</b><span></span></div><div class=\"vd\" style=\"flex-grow:3\"><b>serviço de volta</b><span>RTO: tempo parado</span></div></div></figure>"
   ]
  ],
  "explicacao": "<p>Backup é uma cópia <b>separada</b> para voltar no tempo. Protege contra defeito, erro humano, roubo, incêndio e ransomware. Não confunda com RAID (disco espelhado) nem sincronização em nuvem: neles, um arquivo apagado some em todos os lugares.</p>\n\n<p>Os três tipos diferem no <b>ponto de referência</b>. <b>Completo</b> (full, normal): tudo. <b>Incremental</b>: o que mudou desde o <b>último backup, seja qual for</b>. <b>Diferencial</b>: o que mudou desde o <b>último completo</b>, então cresce a cada dia.</p>\n\n<p>A diferença aparece na <b>restauração</b>. Se o disco quebra na quinta de manhã: com <b>incremental</b>, você precisa do completo e de <b>todos</b> os incrementais, na ordem (domingo, segunda, terça e quarta). Com <b>diferencial</b>, bastam <b>dois</b>: o completo e o último diferencial (domingo e quarta).</p>\n\n<p>O Windows marca arquivos alterados com o <b>bit de arquivamento</b>. O completo e o incremental <b>limpam</b> a marca. O diferencial <b>não limpa</b>, por isso copia de novo no dia seguinte. É detalhe, mas cai.</p>\n<p>Backup de <b>cópia</b> copia tudo sem mexer no bit de arquivamento. O <b>diário</b> copia o que mudou no dia.</p>\n\n<p>Onde guardar? A regra <b>3-2-1</b>: <b>3</b> cópias dos dados, em <b>2</b> tipos de mídia, com <b>1</b> fora do local. A versão atual pede ainda uma cópia <b>offline ou imutável</b>, que o ransomware não alcança.</p>\n\n<p>Com que frequência? Depende de dois números. O <b>RPO</b> é <b>quanto dado</b> se aceita perder: se são 4 horas, o backup roda a cada 4 horas. O <b>RTO</b> é <b>em quanto tempo</b> o serviço precisa voltar.</p>\n<p><b>Retenção</b> é por quanto tempo se guarda. <b>Janela de backup</b> é o horário em que ele pode rodar.</p>\n\n<p>Por fim, <b>teste a restauração</b>. Backup que nunca foi restaurado é só esperança. Marque testes periódicos, confira o conteúdo e registre o resultado e o tempo que levou.</p>\n<p>Rotação <b>GFS</b> (avô, pai e filho): cópias mensais, semanais e diárias. <b>Hot, warm e cold site</b>: local reserva pronto para uso, parcialmente pronto ou só o espaço.</p>\n<p><b>Deduplicação</b> guarda uma só vez os blocos repetidos. Backup com dado pessoal também segue a LGPD: criptografe e controle quem acessa.</p>\n<p><b>Plano de continuidade</b> (PCN) cuida do negócio todo. <b>Plano de recuperação de desastres</b> (PRD) cuida da TI.</p>",
  "nomeCurto": "Backup",
  "fontes": [
   [
    "oficial",
    "CERT.br, cartilha de backup",
    "https://cartilha.cert.br/fasciculos/backup/fasciculo-backup.pdf"
   ],
   [
    "educação",
    "Wikipédia em inglês, backup incremental",
    "https://en.wikipedia.org/wiki/Incremental_backup"
   ],
   [
    "oficial",
    "NIST SP 800-34, planos de contingência e locais reserva",
    "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf"
   ],
   [
    "educação",
    "Wikipédia em inglês, rotação de mídias",
    "https://en.wikipedia.org/wiki/Backup_rotation_scheme"
   ],
   [
    "educação",
    "Wikipédia em inglês, backup diferencial",
    "https://en.wikipedia.org/wiki/Differential_backup"
   ],
   [
    "oficial",
    "CISA, regra 3-2-1",
    "https://www.cisa.gov/sites/default/files/publications/data_backup_options.pdf"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "LGPD",
    "lei brasileira de proteção de dados pessoais",
    "t11-lgpd1"
   ]
  ],
  "videos": [
   {
    "id": "ApEpJMvR1zE",
    "titulo": "Backup normal, incremental e diferencial",
    "canal": "Professor Danilo Vilanova",
    "tempo": "14 min",
    "ano": 2022,
    "topicos": [
     "t11-backup"
    ],
    "mostra": "O que cada tipo copia e o que faz com a marcação do arquivo."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FURG 2024, Técnico de TI Serviços de Rede",
    "numero": 20,
    "resumo": "Full, incremental e diferencial",
    "fapec": false
   },
   {
    "origem": "IFPB 2019, Técnico em TI",
    "numero": 36,
    "resumo": "Copia o alterado desde o completo",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Local reserva",
    "pergunta": "Um órgão mantém outro local com equipamentos ligados e dados atualizados, pronto para assumir a operação quase na hora. Esse local é um:",
    "opcoes": [
     "warm site",
     "cluster de um nó",
     "cold site",
     "backup diferencial",
     "hot site"
    ],
    "resposta": 4,
    "porque": "Cold site é só o espaço com infraestrutura básica. Warm site fica no meio.",
    "fonte": [
     "oficial",
     "NIST SP 800-34, planos de contingência e locais reserva",
     "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf"
    ]
   },
   {
    "resumo": "Rotação de mídias",
    "pergunta": "No esquema de rotação GFS (avô, pai e filho), as cópias costumam ser, respectivamente:",
    "opcoes": [
     "semanais, mensais e diárias",
     "anuais, diárias e por hora",
     "diárias, semanais e mensais",
     "mensais, semanais e diárias",
     "completas, espelhadas e em nuvem"
    ],
    "resposta": 3,
    "porque": "O avô é a cópia mais antiga, a mensal. O filho é a mais recente, a diária.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, rotação de mídias",
     "https://en.wikipedia.org/wiki/Backup_rotation_scheme"
    ]
   },
   {
    "resumo": "Quantas cópias restaurar",
    "pergunta": "O backup completo é feito no domingo e o INCREMENTAL de segunda a sábado. O disco falhou na quinta de manhã, antes do backup do dia. Para restaurar, são necessários:",
    "opcoes": [
     "só o de quarta",
     "o completo e o de quarta",
     "só o completo",
     "o completo e os de segunda, terça e quarta",
     "todos, inclusive o de quinta"
    ],
    "resposta": 3,
    "porque": "Cada incremental guarda só o que mudou desde o backup anterior, então todos são usados, em ordem. No diferencial bastariam o completo e o de quarta.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, backup incremental",
     "https://en.wikipedia.org/wiki/Incremental_backup"
    ]
   },
   {
    "resumo": "Restaurar o diferencial",
    "pergunta": "O backup completo é feito no domingo e o DIFERENCIAL de segunda a sábado, à noite. O disco falhou na quinta de manhã. Para restaurar, são necessários:",
    "opcoes": [
     "somente o de quarta",
     "o completo e o de quarta",
     "o completo e os de segunda, terça e quarta",
     "os de segunda, terça e quarta",
     "o completo e o de segunda"
    ],
    "resposta": 1,
    "porque": "Cada diferencial traz tudo que mudou desde o completo, então basta o último. No incremental, seriam precisos todos.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, backup diferencial",
     "https://en.wikipedia.org/wiki/Differential_backup"
    ]
   },
   {
    "resumo": "Regra 3-2-1",
    "pergunta": "Assinale a alternativa que atende à regra 3-2-1 de backup.",
    "opcoes": [
     "Dados no servidor e uma cópia no mesmo disco",
     "Três cópias no mesmo servidor",
     "Dados no servidor e um RAID 1",
     "Dados no servidor e duas cópias em discos na mesma sala",
     "Dados no servidor, uma cópia em disco externo e outra na nuvem"
    ],
    "resposta": 4,
    "porque": "São três cópias, em dois tipos de mídia, com uma fora do local.",
    "fonte": [
     "oficial",
     "CISA, regra 3-2-1",
     "https://www.cisa.gov/sites/default/files/publications/data_backup_options.pdf"
    ]
   }
  ]
 },
 {
  "id": "t11-incidentes",
  "nome": "Tratamento de incidentes de segurança",
  "importancia": 7,
  "prioridade": "média",
  "frase": "Percebeu algo errado? Contenha, preserve as provas, registre e avise quem cuida. Não formate nem esconda.",
  "tabela": {
   "titulo": "Quem é quem",
   "colunas": [
    "Sigla",
    "Papel"
   ],
   "linhas": [
    [
     "ETIR",
     "equipe de resposta a incidentes de cada órgão público federal"
    ],
    [
     "CSIRT",
     "nome internacional desse tipo de equipe"
    ],
    [
     "CERT.br",
     "grupo nacional que recebe notificações e publica cartilhas"
    ],
    [
     "CTIR Gov",
     "coordena os incidentes nas redes do governo federal"
    ],
    [
     "CAIS/RNP",
     "atende a rede acadêmica, onde estão as universidades"
    ],
    [
     "ANPD",
     "recebe a comunicação quando há dado pessoal com risco relevante"
    ],
    [
     "SOC",
     "centro que monitora a segurança o tempo todo"
    ]
   ]
  },
  "exemplo": "<p>Um servidor clicou em phishing e digitou a senha. Passos: <b>trocar a senha</b> já e encerrar as sessões abertas (contenção), conferir se foi criada regra de encaminhamento no e-mail e se houve acesso estranho (análise), registrar o chamado, avisar a ETIR e buscar quem mais recebeu a mensagem.</p>",
  "decorar": [
   "Preparar, detectar, conter, erradicar, recuperar, aprender.",
   "Isolar da rede vem antes de limpar.",
   "Preserve as provas: não formate de imediato.",
   "ETIR é a equipe do órgão, CTIR Gov coordena o governo.",
   "Incidente com dado pessoal e risco relevante vai à ANPD e aos titulares."
  ],
  "pegadinhas": [
   "Colocar erradicação antes da contenção.",
   "Achar que resolveu e não precisa registrar.",
   "Dizer que todo evento é incidente.",
   "Notebook furtado também é incidente de segurança, mesmo sem invasão."
  ],
  "figuras": [
   [
    2,
    "<figure class=\"fig\"><figcaption>Etapas do tratamento</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>Preparar</b><span>plano, contatos, ferramentas</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2 12s4-6.500 10-6.500S22 12 22 12s-4 6.500-10 6.500S2 12 2 12z\"/><circle cx=\"12\" cy=\"12\" r=\"2.8\"/></svg><div><b>Detectar</b><span>o que, quando, quem</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vm\"><div><b>Conter</b><span>isolar da rede</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vm\"><div><b>Erradicar</b><span>tirar a causa</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>Recuperar</b><span>restaurar e vigiar</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>Aprender</b><span>relatório e melhoria</span></div></div></div></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Primeiros minutos</figcaption><div class=\"cards\"><div class=\"cd vd\"><b>Faça</b>isolar da rede<br>anotar data, hora e sintomas<br>fotografar a tela<br>avisar a equipe de segurança<br>registrar o chamado</div><div class=\"cd vm\"><b>Não faça</b>formatar logo<br>pagar resgate<br>apagar logs<br>investigar por conta própria<br>comentar em redes sociais</div></div></figure>"
   ],
   [
    5,
    "tab"
   ]
  ],
  "explicacao": "<p><b>Evento</b> é qualquer ocorrência observável, como um login. <b>Incidente de segurança</b> é o evento que compromete ou ameaça um dos pilares: conta invadida, vazamento, malware, site fora do ar por ataque, notebook furtado.</p>\n<p><b>Indicadores de comprometimento</b> (IoC): IPs, arquivos e domínios ligados a um ataque.</p>\n\n<p>O tratamento segue etapas. As mais usadas vêm do <b>NIST</b>: preparação, detecção e análise, contenção, erradicação e recuperação, e lições aprendidas.</p>\n\n<p>Para o técnico de suporte, o começo é o mais importante. Diante de um computador com ransomware: <b>tire da rede</b> (cabo e Wi-Fi), mas em geral <b>não desligue nem formate</b> antes de consultar a equipe de segurança, porque a memória e o disco guardam provas. Fotografe a tela e anote a hora.</p>\n<p><b>Hash</b> da cópia do disco prova que ela não foi alterada. Ordem de coleta: do mais <b>volátil</b> (memória) para o menos (disco).</p>\n\n<p>O <b>registro</b> precisa permitir que outra pessoa entenda: quem relatou, quando, qual equipamento, o que foi visto, o que já foi feito, que dados podem ter sido atingidos e a gravidade. O <b>encaminhamento</b> segue o caminho definido: central de serviços, equipe de resposta a incidentes (<b>ETIR</b> ou CSIRT), gestor e encarregado de dados, se houver dado pessoal.</p>\n<p><b>Cadeia de custódia</b> documenta quem pegou a prova, quando e como, para que ela valha depois. Marco Civil da Internet (Lei 12.965/2014): provedor de conexão guarda registros por <b>1 ano</b> e o de aplicações por <b>6 meses</b>.</p>\n<p>Invadir dispositivo é crime: art. 154-A do Código Penal, da <b>Lei Carolina Dieckmann</b> (12.737/2012). <b>Planos</b>: <b>administração de crise</b> (quem decide e comunica), <b>continuidade operacional</b> (manter o trabalho do dia a dia) e <b>recuperação de desastres</b> (restaurar o ambiente original).</p>\n<p><b>Marco Civil da Internet</b> (Lei 12.965/2014), <b>neutralidade da rede</b>: tratar os pacotes de forma igual, sem distinguir conteúdo, origem, destino, serviço ou aplicação.</p>",
  "nomeCurto": "Incidentes de segurança",
  "fontes": [
   [
    "oficial",
    "RFC 3227, coleta de evidências",
    "https://www.rfc-editor.org/rfc/rfc3227"
   ],
   [
    "oficial",
    "Planalto, Lei 12.965/2014, Marco Civil da Internet",
    "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm"
   ],
   [
    "oficial",
    "NIST SP 800-61, resposta a incidentes",
    "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r2.pdf"
   ],
   [
    "oficial",
    "Planalto, Lei 12.737/2012",
    "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12737.htm"
   ],
   [
    "oficial",
    "Planalto, Lei 12.527/2011, acesso à informação",
    "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm"
   ],
   [
    "oficial",
    "Planalto, Lei 14.063/2020, assinaturas eletrônicas",
    "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l14063.htm"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "flu6JPRHW04",
    "titulo": "Tratamento de incidentes de segurança",
    "canal": "NICbrvideos",
    "tempo": "7 min",
    "ano": 2014,
    "topicos": [
     "t11-incidentes"
    ],
    "mostra": "O que é um CSIRT e como ele age."
   },
   {
    "id": "sYlJ-wX36wE",
    "titulo": "Resposta a incidentes, do alerta à recuperação",
    "canal": "Hacker VS Golpista",
    "tempo": "6 min",
    "ano": 2025,
    "topicos": [
     "t11-incidentes"
    ],
    "mostra": "As etapas da resposta: preparar, conter, erradicar e recuperar."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FURG 2024, Técnico de TI Serviços de Rede",
    "numero": 24,
    "resumo": "Gerenciar incidentes",
    "fapec": false
   },
   {
    "origem": "FUNDEP, UFOP 2024, Técnico de TI",
    "numero": 17,
    "resumo": "Plano dos trabalhos diários",
    "fapec": false
   },
   {
    "origem": "FURG 2024, Técnico de TI Serviços de Rede",
    "numero": 22,
    "resumo": "Neutralidade da rede",
    "fapec": false
   },
   {
    "origem": "FURG 2024, Técnico de TI Serviços de Rede",
    "numero": 23,
    "resumo": "Atribuições da equipe de incidentes",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Ordem de coleta",
    "pergunta": "Ao investigar um computador invadido que ainda está ligado, a evidência que deve ser coletada PRIMEIRO, por ser a mais volátil, é:",
    "opcoes": [
     "os arquivos gravados em DVD",
     "o backup da semana anterior",
     "o manual do equipamento",
     "a imagem do disco rígido",
     "o conteúdo da memória RAM"
    ],
    "resposta": 4,
    "porque": "A RAM se perde ao desligar. O disco permanece e vem depois.",
    "fonte": [
     "oficial",
     "RFC 3227, coleta de evidências",
     "https://www.rfc-editor.org/rfc/rfc3227"
    ]
   },
   {
    "resumo": "Guarda de registros no Marco Civil",
    "pergunta": "Segundo o Marco Civil da Internet (Lei 12.965/2014), o provedor de conexão e o provedor de aplicações com fins econômicos devem guardar os registros de acesso, respectivamente, por:",
    "opcoes": [
     "6 meses e 1 ano",
     "1 ano e 6 meses",
     "5 anos e 1 ano",
     "1 ano e 5 anos",
     "30 dias e 90 dias"
    ],
    "resposta": 1,
    "porque": "Conexão: 1 ano (art. 13). Aplicações: 6 meses (art. 15).",
    "fonte": [
     "oficial",
     "Planalto, Lei 12.965/2014, Marco Civil da Internet",
     "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm"
    ]
   },
   {
    "resumo": "Primeira contenção",
    "pergunta": "Confirmou-se que um computador está sendo criptografado por ransomware. Na fase de contenção, a primeira medida adequada é:",
    "opcoes": [
     "formatar o disco de imediato",
     "pagar o resgate",
     "isolar o computador da rede",
     "restaurar o backup no mesmo computador ainda infectado",
     "escrever o relatório final"
    ],
    "resposta": 2,
    "porque": "Isolar evita que o ataque chegue a outras máquinas. Erradicar e recuperar vêm depois.",
    "fonte": [
     "oficial",
     "NIST SP 800-61, resposta a incidentes",
     "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r2.pdf"
    ]
   },
   {
    "resumo": "Invasão de dispositivo",
    "pergunta": "A Lei nº 12.737/2012, conhecida como Lei Carolina Dieckmann, incluiu no Código Penal o crime de:",
    "opcoes": [
     "invasão de dispositivo informático",
     "tratamento de dados sem encarregado",
     "envio de spam",
     "quebra de contrato de internet",
     "uso de software livre"
    ],
    "resposta": 0,
    "porque": "Os dados pessoais são tratados pela LGPD, e o uso da internet pelo Marco Civil.",
    "fonte": [
     "oficial",
     "Planalto, Lei 12.737/2012",
     "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12737.htm"
    ]
   },
   {
    "resumo": "Depois de resolver",
    "pergunta": "Após a recuperação dos sistemas, a equipe se reúne para avaliar o que falhou, o que funcionou e o que mudar. Essa atividade é chamada de:",
    "opcoes": [
     "contenção",
     "detecção",
     "erradicação",
     "lições aprendidas",
     "triagem"
    ],
    "resposta": 3,
    "porque": "É o passo que melhora a preparação para o próximo incidente.",
    "fonte": [
     "oficial",
     "NIST SP 800-61, resposta a incidentes",
     "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r2.pdf"
    ]
   }
  ]
 },
 {
  "id": "t11-lgpd1",
  "nome": "LGPD: conceitos, princípios e bases legais",
  "importancia": 10,
  "prioridade": "alta",
  "frase": "A LGPD diz que dado pessoal só pode ser tratado com finalidade clara e com uma base legal que o autorize.",
  "tabela": {
   "titulo": "Os 10 princípios (art. 6º)",
   "colunas": [
    "Princípio",
    "Em poucas palavras"
   ],
   "linhas": [
    [
     "Finalidade",
     "propósito legítimo, específico e informado"
    ],
    [
     "Adequação",
     "compatível com o que foi informado"
    ],
    [
     "Necessidade",
     "o mínimo de dados"
    ],
    [
     "Livre acesso",
     "consulta fácil e gratuita pelo titular"
    ],
    [
     "Qualidade dos dados",
     "exatos e atualizados"
    ],
    [
     "Transparência",
     "informação clara"
    ],
    [
     "Segurança",
     "medidas técnicas e administrativas"
    ],
    [
     "Prevenção",
     "agir antes do dano"
    ],
    [
     "Não discriminação",
     "nunca para fim ilícito ou abusivo"
    ],
    [
     "Responsabilização e prestação de contas",
     "provar que cumpre"
    ]
   ]
  },
  "exemplo": "<p>A universidade guarda nome, CPF e notas do aluno. Precisa de consentimento? <b>Não</b>: há obrigação legal e política pública de ensino. E para usar a foto dele em um cartaz de divulgação? Aí a finalidade é outra, e o caminho natural é pedir <b>consentimento</b>.</p>",
  "decorar": [
   "Lei 13.709/2018, vale também para papel.",
   "Sensível: raça, religião, política, sindicato, saúde, vida sexual, genética, biometria.",
   "Dez princípios e dez bases no art. 7º.",
   "Consentimento: livre, informado e inequívoco, revogável.",
   "Legítimo interesse não vale para dado sensível."
  ],
  "pegadinhas": [
   "Dizer que todo tratamento precisa de consentimento.",
   "Chamar CPF ou salário de dado sensível.",
   "Dizer que a LGPD protege dados de empresas.",
   "Dizer que só vale para meio digital.",
   "Trocar finalidade, adequação e necessidade."
  ],
  "figuras": [
   [
    2,
    "<figure class=\"fig\"><figcaption>Dados sensíveis (art. 5º, II)</figcaption><div class=\"cards\"><div class=\"cd am\"><b>Origem e crença</b>origem racial ou étnica<br>convicção religiosa<br>opinião política<br>filiação a sindicato ou a organização religiosa, filosófica ou política</div><div class=\"cd vm\"><b>Corpo</b>saúde<br>vida sexual<br>genético<br>biométrico</div></div><p class=\"leg\">CPF, endereço, renda e conta bancária são pessoais, mas não estão na lista de sensíveis.</p></figure>"
   ],
   [
    4,
    "tab"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>Os três que confundem</figcaption><table class=\"regra\"><tr><th>Princípio</th><th>Pergunta</th><th>Exemplo de violação</th></tr><tr><td>Finalidade</td><td class=\"x\">para quê?</td><td>coletar para matrícula e usar em propaganda</td></tr><tr><td>Adequação</td><td class=\"x\">combina com o que foi dito?</td><td>dizer que é cadastro e fazer perfil de consumo</td></tr><tr><td>Necessidade</td><td class=\"x\">preciso de tudo isso?</td><td>pedir religião para emprestar livro</td></tr></table></figure>"
   ],
   [
    5,
    "<figure class=\"fig\"><figcaption>As dez bases do art. 7º</figcaption><div class=\"cards\"><div class=\"cd vd\"><b>Mais comuns no serviço público</b>cumprimento de obrigação legal<br>execução de políticas públicas<br>estudos por órgão de pesquisa<br>exercício de direitos em processo</div><div class=\"cd am\"><b>Do dia a dia</b>consentimento<br>execução de contrato<br>legítimo interesse<br>proteção do crédito</div><div class=\"cd vm\"><b>Vida e saúde</b>proteção da vida<br>tutela da saúde</div></div></figure>"
   ]
  ],
  "explicacao": "<p>A <b>Lei 13.709/2018</b> protege os direitos de liberdade e privacidade. Vale para pessoa física e jurídica, <b>pública ou privada</b>, em meio digital <b>ou em papel</b>. Protege dados de <b>pessoas naturais</b>, não de empresas.</p>\n<p><b>Fundamentos</b> (art. 2º): respeito à privacidade, autodeterminação informativa, liberdade de expressão, inviolabilidade da intimidade, desenvolvimento econômico, livre iniciativa, direitos humanos. <b>Alcance</b>: vale se o tratamento ocorre no Brasil, se oferece bens ou serviços a quem está aqui ou se os dados foram coletados aqui, mesmo com empresa estrangeira.</p>\n\n<p><b>Dado pessoal</b> é o que identifica alguém ou permite identificar: nome, CPF, RGA, IP, localização. <b>Dado sensível</b> é o que pode gerar discriminação e tem proteção maior. A lista é fechada, então vale decorar.</p>\n\n<p><b>Tratamento</b> é <b>qualquer operação</b> com o dado: coletar, ver, guardar, copiar, enviar, apagar. Só guardar já é tratar. <b>Dado anonimizado</b> não permite chegar à pessoa e, em regra, sai da lei. Se der para reverter com esforço razoável, volta a ser pessoal. O <b>pseudonimizado</b> só fica oculto por uma chave guardada à parte e continua sendo pessoal.</p>\n\n<p>O tratamento segue a <b>boa-fé</b> e <b>10 princípios</b> (art. 6º). Os três primeiros são os mais cobrados, porque se parecem.</p>\n\n<p>Além do princípio, é preciso uma <b>base legal</b>, a autorização. O <b>consentimento</b> é a mais famosa, mas é só <b>uma de dez</b> (art. 7º). Órgão público quase sempre usa outras.</p>\n<p>Dados tornados públicos pelo titular dispensam consentimento, mas os princípios continuam valendo.</p>\n\n<p>O <b>consentimento</b> deve ser <b>livre, informado e inequívoco</b>, para finalidade determinada. Autorização genérica é nula. Pode ser <b>revogado</b> a qualquer momento, de forma gratuita e fácil. Para dado sensível (art. 11) ele deve ser <b>específico e destacado</b>, e <b>não valem</b> as bases legítimo interesse, proteção do crédito nem execução de contrato comum.</p>\n<p><b>Não se aplica</b> (art. 4º) a: uso particular sem fim econômico, fim jornalístico, artístico ou acadêmico (com ressalvas), segurança pública, defesa nacional e investigação penal. <b>Crianças</b> (art. 14): tratamento no melhor interesse, e a lei prevê consentimento específico de um dos pais ou responsável.</p>\n<p>A proteção de dados é <b>direito fundamental</b> na Constituição (art. 5º, LXXIX, desde a EC 115/2022).</p>",
  "nomeCurto": "LGPD: princípios e bases",
  "fontes": [
   [
    "oficial",
    "Planalto, Lei 13.709/2018, LGPD",
    "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm"
   ],
   [
    "oficial",
    "Planalto, Constituição Federal, art. 5º",
    "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"
   ],
   [
    "concurso",
    "Estratégia Concursos, resumo da LGPD",
    "https://www.estrategiaconcursos.com.br/blog/resumo-da-lgpd-para-o-tcu/"
   ],
   [
    "concurso",
    "Estratégia Concursos, bases legais da LGPD",
    "https://concursos.estrategia.com/portal/bases-legais-lgpd/"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "UFrkMsXp6sg",
    "titulo": "LGPD: artigos 1º ao 6º e os 10 princípios",
    "canal": "Pingu Concursos",
    "tempo": "14 min",
    "ano": 2026,
    "topicos": [
     "t11-lgpd1"
    ],
    "mostra": "Conceitos e princípios da lei.",
    "falta": "as bases legais do artigo 7º"
   },
   {
    "id": "So9Lhgbq2sk",
    "titulo": "Resumo da LGPD",
    "canal": "Me Julga, Cíntia Brunelli",
    "tempo": "13 min",
    "ano": 2023,
    "topicos": [
     "t11-lgpd1"
    ],
    "mostra": "Visão geral da lei, com o consentimento do titular."
   },
   {
    "id": "XbuniaIh_Tc",
    "titulo": "LGPD: conceitos e características",
    "canal": "Professor Raphael Pinho",
    "tempo": "30 min",
    "ano": 2023,
    "topicos": [
     "t11-lgpd1",
     "t11-lgpd2"
    ],
    "mostra": "Dados sensíveis, controlador e operador."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FURG 2024, Técnico de TI Serviços de Rede",
    "numero": 21,
    "resumo": "Objetivo da LGPD",
    "fapec": false
   },
   {
    "origem": "UFES 2023, Técnico em TI",
    "numero": 18,
    "resumo": "Pesquisa em saúde pública",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Quando a LGPD não se aplica",
    "pergunta": "Assinale a alternativa com um tratamento de dados ao qual a LGPD NÃO se aplica.",
    "opcoes": [
     "Agenda de contatos de uma pessoa, para uso particular e sem fim econômico",
     "Cadastro de clientes de uma loja física",
     "Lista de e-mails usada por uma empresa para propaganda",
     "Ficha de alunos de uma universidade pública",
     "Banco de currículos de uma empresa estrangeira com candidatos no Brasil"
    ],
    "resposta": 0,
    "porque": "O art. 4º exclui o uso particular sem fim econômico. Órgão público e empresa seguem a lei.",
    "fonte": [
     "oficial",
     "Planalto, Lei 13.709/2018, LGPD",
     "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm"
    ]
   },
   {
    "resumo": "Alcance e fundamentos da LGPD",
    "pergunta": "Sobre a LGPD, analise as afirmativas:<br>I. A autodeterminação informativa é um dos fundamentos da proteção de dados.<br>II. A lei não alcança empresa estrangeira que ofereça serviços a pessoas no Brasil.<br>III. A proteção de dados pessoais está prevista como direito fundamental na Constituição.<br>Está correto o que se afirma em:",
    "opcoes": [
     "I, apenas",
     "I e II, apenas",
     "I e III, apenas",
     "II e III, apenas",
     "I, II e III"
    ],
    "resposta": 2,
    "porque": "O art. 3º alcança quem oferece bens ou serviços a pessoas no Brasil, mesmo com sede fora.",
    "fonte": [
     "oficial",
     "Planalto, Lei 13.709/2018, LGPD",
     "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm"
    ]
   },
   {
    "resumo": "Dado pessoal sensível",
    "pergunta": "Segundo a LGPD, é dado pessoal SENSÍVEL:",
    "opcoes": [
     "o CPF",
     "o endereço residencial",
     "a filiação a sindicato",
     "o número de telefone",
     "a data de nascimento"
    ],
    "resposta": 2,
    "porque": "O artigo 5º lista, entre outros, saúde, religião, opinião política, filiação a sindicato, dado genético e biométrico. CPF e endereço são pessoais, mas não sensíveis.",
    "fonte": [
     "oficial",
     "Planalto, Lei 13.709/2018, LGPD",
     "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm"
    ]
   },
   {
    "resumo": "Dados demais no formulário",
    "pergunta": "O formulário de inscrição em uma palestra gratuita exige religião e renda familiar, sem relação com o evento. O princípio da LGPD mais diretamente violado é o da:",
    "opcoes": [
     "livre acesso",
     "necessidade",
     "prevenção",
     "qualidade dos dados",
     "segurança"
    ],
    "resposta": 1,
    "porque": "A necessidade limita o tratamento ao mínimo para a finalidade. Religião ainda é dado sensível.",
    "fonte": [
     "oficial",
     "Planalto, Lei 13.709/2018, LGPD",
     "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm"
    ]
   },
   {
    "resumo": "Mudar de ideia",
    "pergunta": "Um titular consentiu com o uso de seus dados e depois mudou de ideia. Segundo a LGPD, o consentimento:",
    "opcoes": [
     "não pode ser revogado",
     "só pode ser revogado após um ano",
     "só pode ser revogado por decisão judicial",
     "pode ser revogado mediante pagamento de taxa",
     "pode ser revogado a qualquer momento, por procedimento gratuito e facilitado"
    ],
    "resposta": 4,
    "porque": "A revogação depende de manifestação expressa do titular. O que foi tratado antes continua válido.",
    "fonte": [
     "oficial",
     "Planalto, Lei 13.709/2018, LGPD",
     "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm"
    ]
   }
  ]
 },
 {
  "id": "t11-lgpd2",
  "nome": "LGPD: agentes, direitos, compartilhamento e segurança",
  "importancia": 9,
  "prioridade": "alta",
  "frase": "O controlador decide, o operador executa, o encarregado faz a ponte e o titular é o dono dos direitos.",
  "tabela": {
   "titulo": "Direitos do titular (art. 18)",
   "colunas": [
    "Direito",
    "Na prática"
   ],
   "linhas": [
    [
     "Confirmação e acesso",
     "vocês têm meus dados? quais?"
    ],
    [
     "Correção",
     "meu endereço está errado"
    ],
    [
     "Anonimização, bloqueio ou eliminação",
     "do que é desnecessário ou irregular"
    ],
    [
     "Portabilidade",
     "levar para outro fornecedor"
    ],
    [
     "Eliminação",
     "dos dados tratados com consentimento"
    ],
    [
     "Informação",
     "com quem foi compartilhado"
    ],
    [
     "Saber que pode negar",
     "e o que acontece se não consentir"
    ],
    [
     "Revogar",
     "retirar o consentimento"
    ]
   ]
  },
  "exemplo": "<p>A UFMS contrata uma empresa para hospedar o sistema acadêmico. A UFMS é a <b>controladora</b> e a empresa é a <b>operadora</b>. Se a empresa decide usar os dados para vender cursos, saiu das ordens recebidas e passa a responder <b>como controladora</b> por esse uso.</p>",
  "decorar": [
   "Controlador decide, operador executa.",
   "Encarregado é o canal com titulares e ANPD.",
   "Multa: 2% do faturamento, até R$ 50 milhões por infração.",
   "Incidente relevante: ANPD e titulares, em 3 dias úteis.",
   "Poder público não paga multa, mas recebe outras sanções."
  ],
  "pegadinhas": [
   "Trocar controlador com operador.",
   "Dizer que o funcionário é operador. Quem age como parte da instituição não é operador separado.",
   "Dizer que o encarregado aplica multas. É a ANPD.",
   "Dizer que o titular sempre consegue apagar tudo. Dado guardado por obrigação legal permanece.",
   "Usar 2% sem o limite de 50 milhões."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Quem faz o quê</figcaption><div class=\"fluxo\"><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4.500 3.500-7 8-7s8 2.500 8 7\"/></svg><div><b>Titular</b><span>aluno</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"9\" r=\"6\"/><path d=\"m9.500 9 1.800 1.800L15 7.500M8.500 14 7 21.500l5-2.500 5 2.500-1.500-7.500\"/></svg><div><b>Controlador</b><span>universidade, decide</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><div><b>Operador</b><span>empresa contratada, executa</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx rx\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 5h18v14H3zM3 9.700h18M3 14.300h18M9 5v4.700M15 5v4.700M6 9.700v4.600M12 9.700v4.600M18 9.700v4.600M9 14.300V19M15 14.300V19\"/></svg><div><b>ANPD</b><span>fiscaliza e pune</span></div></div></div></figure>"
   ],
   [
    4,
    "tab"
   ],
   [
    6,
    "<figure class=\"fig\"><figcaption>Compartilhar com quem?</figcaption><div class=\"cards\"><div class=\"cd vd\"><b>Outro órgão público</b>pode, para política pública<br>respeitando os princípios</div><div class=\"cd vm\"><b>Empresa privada</b>em regra não pode<br>só nas exceções do art. 26</div><div class=\"cd vm\"><b>Curiosidade de colega</b>nunca<br>ter acesso ao sistema não é ter motivo</div></div></figure>"
   ],
   [
    9,
    "<figure class=\"fig\"><figcaption>Sanções (art. 52)</figcaption><div class=\"cards\"><div class=\"cd am\"><b>Leves</b>advertência<br>publicização da infração</div><div class=\"cd vm\"><b>Multa</b>até <b>2% do faturamento</b> no Brasil<br>limite de <b>R$ 50 milhões</b> por infração<br>simples ou diária</div><div class=\"cd \"><b>Sobre os dados</b>bloqueio<br>eliminação<br>suspensão ou proibição do tratamento</div></div><p class=\"leg\">A multa não se aplica a órgãos públicos, mas as outras sanções sim.</p></figure>"
   ]
  ],
  "explicacao": "<p>A lei dá nome a cada personagem. O <b>titular</b> é a pessoa a quem o dado se refere. O <b>controlador</b> toma as <b>decisões</b>: por que e como tratar. O <b>operador</b> trata <b>em nome</b> do controlador, seguindo ordens. Os dois últimos são os <b>agentes de tratamento</b>.</p>\n<p><b>Registro das operações</b> de tratamento é dever do controlador e do operador (art. 37). Responsabilidade: quem causa dano repara. O operador responde <b>solidariamente</b> se descumprir a lei ou as ordens lícitas (art. 42).</p>\n\n<p>O <b>encarregado</b> (DPO) é o canal entre controlador, titulares e ANPD. Recebe reclamações e orienta os funcionários. O contato dele deve ser público. Ele <b>não</b> é agente de tratamento. A <b>ANPD</b> regula, fiscaliza e aplica sanções. Desde a <b>Lei 15.352/2026</b> ela se chama <b>Agência</b> Nacional de Proteção de Dados. Antes era Autoridade, e provas antigas usam esse nome.</p>\n<p><b>RIPD</b> é o relatório de impacto à proteção de dados: descreve o tratamento, os riscos e as medidas.</p>\n\n<p>O titular pode pedir, <b>de graça</b> e a qualquer momento (art. 18), uma série de coisas ao controlador.</p>\n<p>O titular pode pedir <b>revisão de decisão automatizada</b> que afete seus interesses (art. 20).</p>\n\n<p>O <b>poder público</b> tem capítulo próprio. Pode tratar dados para atender <b>finalidade pública</b> e executar suas competências (art. 23), informando com clareza o que faz, em geral no site, e indicando um encarregado. O <b>compartilhamento</b> entre órgãos é permitido para políticas públicas. Para <b>empresas privadas</b>, a regra é <b>proibido</b>, com exceções no art. 26, como execução descentralizada de atividade pública, previsão legal ou contrato, e prevenção a fraudes.</p>\n<p><b>Término do tratamento</b> (arts. 15 e 16): alcançada a finalidade, os dados são eliminados, salvo obrigação legal, pesquisa e outros casos previstos.</p>\n\n<p>Sobre <b>segurança</b> (art. 46), os agentes devem adotar medidas <b>técnicas e administrativas</b> desde a criação do produto: é o <b>privacy by design</b>. Na prática: controle de acesso, criptografia, log, treinamento e apagar o que não é mais necessário.</p>\n\n<p>Se houver <b>incidente</b> com risco ou dano relevante, o controlador comunica à <b>ANPD e aos titulares</b>. A lei fala em prazo razoável, e a <b>Resolução 15/2024</b> da ANPD fixou <b>3 dias úteis</b> a partir de quando se soube que dados pessoais foram atingidos.</p>\n<p><b>Transferência internacional</b> só para país com proteção adequada, com garantias como cláusulas-padrão, ou nas demais hipóteses do art. 33.</p>",
  "nomeCurto": "LGPD: agentes e direitos",
  "fontes": [
   [
    "oficial",
    "Planalto, Lei 13.709/2018, LGPD",
    "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm"
   ],
   [
    "oficial",
    "ANPD, comunicação de incidente",
    "https://www.gov.br/anpd/pt-br/canais_atendimento/agente-de-tratamento/comunicado-de-incidente-de-seguranca-cis"
   ],
   [
    "oficial",
    "Planalto, Lei 15.352/2026",
    "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15352.htm"
   ],
   [
    "oficial",
    "CERT.br, cartilha de proteção de dados",
    "https://cartilha.cert.br/fasciculos/protecao-de-dados/fasciculo-protecao-de-dados.pdf"
   ],
   [
    "concurso",
    "Estratégia Concursos, resumo da LGPD",
    "https://www.estrategiaconcursos.com.br/blog/resumo-da-lgpd-para-o-tcu/"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "XbuniaIh_Tc",
    "titulo": "LGPD: conceitos e características",
    "canal": "Professor Raphael Pinho",
    "tempo": "30 min",
    "ano": 2023,
    "topicos": [
     "t11-lgpd1",
     "t11-lgpd2"
    ],
    "mostra": "Dados sensíveis, controlador e operador."
   },
   {
    "id": "0mUEVW7uNpk",
    "titulo": "LGPD: agentes, segurança e pegadinhas",
    "canal": "Tática Concurso",
    "tempo": "11 min",
    "ano": 2025,
    "topicos": [
     "t11-lgpd2"
    ],
    "mostra": "Os artigos 37 a 51, com controlador, operador e encarregado.",
    "falta": "os direitos do titular"
   }
  ],
  "jaCaiu": [
   {
    "origem": "UFV 2023, Técnico de TI",
    "numero": 14,
    "resumo": "Agentes de tratamento",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Relatório de impacto",
    "pergunta": "O documento em que o controlador descreve o tratamento de dados, os riscos aos titulares e as medidas para reduzi-los é o:",
    "opcoes": [
     "RIPD",
     "CSR",
     "CMDB",
     "SLA",
     "PCN"
    ],
    "resposta": 0,
    "porque": "Relatório de Impacto à Proteção de Dados Pessoais. O PCN é o plano de continuidade.",
    "fonte": [
     "oficial",
     "Planalto, Lei 13.709/2018, LGPD",
     "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm"
    ]
   },
   {
    "resumo": "Decisão automatizada",
    "pergunta": "Um banco negou crédito a uma pessoa com base apenas em análise automática de seus dados. Segundo a LGPD, essa pessoa pode:",
    "opcoes": [
     "aplicar multa diretamente ao banco",
     "exigir o crédito sem nova análise",
     "solicitar a revisão da decisão",
     "impedir o banco de tratar dados de qualquer cliente",
     "obter os dados de outros clientes"
    ],
    "resposta": 2,
    "porque": "O art. 20 dá ao titular o direito de pedir revisão. Multa administrativa é da ANPD.",
    "fonte": [
     "oficial",
     "Planalto, Lei 13.709/2018, LGPD",
     "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm"
    ]
   },
   {
    "resumo": "Quem decide sobre o tratamento",
    "pergunta": "Uma universidade contrata uma empresa para processar a folha de pagamento, seguindo as instruções da universidade. Na LGPD, universidade e empresa são, respectivamente:",
    "opcoes": [
     "titular e controladora",
     "operadora e controladora",
     "encarregada e titular",
     "controladora e encarregada",
     "controladora e operadora"
    ],
    "resposta": 4,
    "porque": "O controlador toma as decisões sobre o tratamento. O operador trata os dados em nome dele.",
    "fonte": [
     "oficial",
     "Planalto, Lei 13.709/2018, LGPD",
     "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm"
    ]
   },
   {
    "resumo": "Limite da multa",
    "pergunta": "A multa simples da LGPD é de até 2% do faturamento da empresa no Brasil no último exercício, sem os tributos, limitada, por infração, a:",
    "opcoes": [
     "R$ 50 milhões",
     "R$ 5 milhões",
     "R$ 100 milhões",
     "R$ 500 mil",
     "R$ 2 bilhões"
    ],
    "resposta": 0,
    "porque": "É o artigo 52. Há outras sanções, como advertência, multa diária e bloqueio dos dados.",
    "fonte": [
     "oficial",
     "Planalto, Lei 13.709/2018, LGPD",
     "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm"
    ]
   },
   {
    "resumo": "Canal com o titular",
    "pergunta": "Segundo a LGPD, quem recebe reclamações dos titulares, presta esclarecimentos e recebe as comunicações da autoridade nacional é o:",
    "opcoes": [
     "controlador adjunto",
     "operador",
     "encarregado",
     "relator",
     "titular"
    ],
    "resposta": 2,
    "porque": "O controlador indica o encarregado, também chamado de DPO. O operador trata dados em nome do controlador.",
    "fonte": [
     "oficial",
     "Planalto, Lei 13.709/2018, LGPD",
     "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm"
    ]
   }
  ]
 }
];
