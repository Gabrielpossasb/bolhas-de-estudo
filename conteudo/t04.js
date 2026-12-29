// 04. Administração Windows/Linux, Diretórios, Virtualização e Nuvem
window.TOPICOS.t04 = [
 {
  "id": "t04-inst",
  "nome": "Instalação do Windows e do Linux",
  "importancia": 8,
  "prioridade": "alta",
  "frase": "Instalar é preparar a mídia, dividir o disco, copiar o sistema e gravar um carregador que o chame na próxima ligada.",
  "tabela": {
   "titulo": "Funções e recursos do Windows Server",
   "colunas": [
    "Recurso",
    "Para que serve"
   ],
   "linhas": [
    [
     "AD DS",
     "domínio, contas e autenticação"
    ],
    [
     "DNS e DHCP",
     "nomes e IPs da rede"
    ],
    [
     "WDS",
     "instalar sistemas pela rede"
    ],
    [
     "Hyper-V",
     "máquinas virtuais"
    ],
    [
     "IIS",
     "servidor web"
    ],
    [
     "Serviços de impressão",
     "compartilhar e gerenciar impressoras"
    ],
    [
     "WSUS",
     "distribuir atualizações"
    ],
    [
     "AD FS",
     "login único entre organizações"
    ],
    [
     "RDS",
     "área de trabalho remota para vários usuários"
    ]
   ]
  },
  "exemplo": "<p>O técnico instalou o Windows depois do Linux e o menu do GRUB sumiu. Nada foi perdido, só o carregador foi trocado. Iniciando por um pendrive Linux, ele <b>reinstala o GRUB</b> (<code>grub-install</code> e <code>update-grub</code>) e os dois sistemas voltam a aparecer.</p>",
  "decorar": [
   "WDS implanta Windows pela rede, com PXE.",
   "GRUB 2 é o carregador do Linux.",
   "Dual boot: Windows primeiro, Linux depois.",
   "Sysprep antes de clonar.",
   "Server Core é o Windows Server sem interface gráfica."
  ],
  "pegadinhas": [
   "Dizer que o GRUB verifica a integridade do sistema. Ele carrega o kernel.",
   "Confundir WDS (implanta o sistema) com WSUS (distribui atualizações).",
   "Dizer que nomes de arquivo no Windows diferenciam maiúsculas por padrão. Não diferenciam.",
   "Dizer que servidor Linux precisa de interface gráfica."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Roteiro da instalação</figcaption><div class=\"fluxo\"><div class=\"cx vm\"><div><b>Backup</b><span>formatar apaga tudo</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M8 3h8v7H8zM6 10h12v7a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4zM10.500 6.500h.01M13.500 6.500h.01\"/></svg><div><b>Mídia</b><span>pendrive com a ISO</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><ellipse cx=\"12\" cy=\"6\" rx=\"8\" ry=\"3\"/><path d=\"M4 6v12c0 1.700 3.600 3 8 3s8-1.300 8-3V6M4 12c0 1.700 3.600 3 8 3s8-1.300 8-3\"/></svg><div><b>Partições</b><span>onde vai cada coisa</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><div><b>Cópia</b><span>arquivos e carregador</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>Ajustes</b><span>drivers, atualizações, contas</span></div></div></div></figure>"
   ],
   [
    5,
    "<figure class=\"fig\"><figcaption>Instalação pela rede</figcaption><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/></svg><b>Máquina nova</b><span>boot PXE</span></div><div class=\"setas\"><div class=\"lin d \"><span>preciso de IP e de boot</span></div><div class=\"lin e am\"><span>aqui está, baixe por TFTP</span></div><div class=\"lin e vd\"><span>imagem do sistema</span></div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><b>Servidor WDS</b><span>guarda as imagens</span></div></div></figure>"
   ],
   [
    7,
    "tab"
   ]
  ],
  "explicacao": "<p>A instalação segue o mesmo roteiro em qualquer sistema. Você grava a imagem (<b>ISO</b>) em um pendrive, muda a ordem de boot, inicia por ele e responde às perguntas. O que muda é a linguagem.</p>\n<p><b>Live</b> é rodar o sistema do pendrive sem instalar. Bom para testar e recuperar arquivos.</p>\n\n<p>Todo sistema precisa de um <b>carregador de boot</b>. No Linux é o <b>GRUB 2</b>, que também mostra o menu quando há dois sistemas (<b>dual boot</b>). No Windows é o Gerenciador de Inicialização, com as opções guardadas no <b>BCD</b>. Se for instalar os dois na mesma máquina, instale o <b>Windows primeiro</b>, porque ele não reconhece o Linux e toma o lugar do carregador.</p>\n<p>Sequência do Linux ao ligar: <b>firmware, GRUB, kernel, initramfs, systemd</b>.</p>\n\n<p>A <b>estação</b> é o computador de quem trabalha: tem interface gráfica e programas. O <b>servidor</b> oferece serviços o tempo todo: tem IP fixo, poucos programas, atualização planejada e, muitas vezes, nenhuma tela gráfica. O Windows Server pode ser instalado como <b>Server Core</b>, sem janelas, que consome menos e tem menos pontos de ataque.</p>\n\n<p>Instalar um por um em 50 máquinas é inviável. Por isso existe a <b>implantação pela rede</b>. A máquina inicia por <b>PXE</b>, pega IP no DHCP e baixa a imagem do servidor. No Windows Server o papel se chama <b>WDS</b> (Windows Deployment Services). No Linux há <b>FAI</b> e <b>preseed</b> (Debian) e <b>Kickstart</b> (Red Hat).</p>\n<p><b>netinst</b> do Debian é uma imagem pequena que baixa o resto da internet.</p>\n\n<p>Outra saída é a <b>clonagem</b>: preparar uma máquina modelo e copiar o disco, com Clonezilla, por exemplo. No Windows, antes de clonar, roda-se o <b>Sysprep</b>, que apaga a identidade da máquina (SID e nome) para cada cópia gerar a sua.</p>\n<p><b>Edições</b>: o Windows Home não entra em domínio nem recebe conexão de Área de Trabalho Remota. O Pro sim. <b>LTS</b> no Ubuntu é a versão com suporte longo (5 anos), indicada para servidor.</p>\n<p>Reparo de boot no Windows: <code>bootrec /fixmbr</code>, <code>bootrec /fixboot</code> e <code>bcdboot</code>.</p>",
  "nomeCurto": "Instalação e boot",
  "fontes": [
   [
    "educação",
    "Manual do Administrador Debian, inicialização e serviços",
    "https://debian-handbook.info/browse/pt-BR/stable/unix-services.html"
   ],
   [
    "educação",
    "Wikipédia em inglês, edições do Windows 11",
    "https://en.wikipedia.org/wiki/Windows_11_editions"
   ],
   [
    "educação",
    "Manual do Administrador Debian, passos da instalação",
    "https://debian-handbook.info/browse/pt-BR/stable/sect.installation-steps.html"
   ],
   [
    "educação",
    "Manual do Administrador Debian, instalação automatizada",
    "https://debian-handbook.info/browse/pt-BR/stable/sect.automated-installation.html"
   ],
   [
    "educação",
    "Manual do Administrador Debian, GRUB",
    "https://debian-handbook.info/browse/pt-BR/stable/sect.config-bootloader.html"
   ],
   [
    "oficial",
    "Microsoft Learn, Sysprep",
    "https://learn.microsoft.com/pt-br/windows-hardware/manufacture/desktop/sysprep--generalize--a-windows-installation"
   ],
   [
    "oficial",
    "Microsoft Learn, WDS",
    "https://learn.microsoft.com/pt-br/windows/deployment/wds-boot-support"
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
    "Máquina virtual",
    "computador simulado por programa dentro de outro computador",
    "t04-virt"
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
    "id": "U61j4UrfSVo",
    "titulo": "Instalar o Windows 11 pelo pendrive",
    "canal": "J3 Informática",
    "tempo": "8 min",
    "ano": 2026,
    "topicos": [
     "t04-inst"
    ],
    "mostra": "O passo a passo da instalação do zero."
   },
   {
    "id": "QrsDuBwgF9Y",
    "titulo": "Ubuntu junto com o Windows 11",
    "canal": "MW Informática",
    "tempo": "15 min",
    "ano": 2024,
    "topicos": [
     "t04-inst"
    ],
    "mostra": "Instalação do Linux em dual boot."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2018, Técnico de TI",
    "numero": 59,
    "resumo": "Instalação do Debian",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2020, Técnico de TI",
    "numero": 37,
    "resumo": "Implantar Windows pela rede",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFMS 2020, Técnico de TI",
    "numero": 55,
    "resumo": "Afirmação errada sobre o Windows Server 2016",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Sequência de inicialização",
    "pergunta": "Assinale a alternativa que apresenta a ordem correta de inicialização de um Linux atual.",
    "opcoes": [
     "Firmware, kernel, GRUB, systemd e initramfs",
     "GRUB, firmware, systemd, kernel e initramfs",
     "Firmware, GRUB, kernel, initramfs e systemd",
     "Firmware, systemd, GRUB, initramfs e kernel",
     "Kernel, firmware, GRUB, initramfs e systemd"
    ],
    "resposta": 2,
    "porque": "O firmware acha o GRUB, que carrega o kernel com o initramfs. O systemd é o primeiro processo.",
    "fonte": [
     "educação",
     "Manual do Administrador Debian, inicialização e serviços",
     "https://debian-handbook.info/browse/pt-BR/stable/unix-services.html"
    ]
   },
   {
    "resumo": "Edição do Windows",
    "pergunta": "Um computador com Windows Home precisa ingressar no domínio da universidade. O técnico deve:",
    "opcoes": [
     "instalar o serviço DHCP no computador",
     "formatar o disco em exFAT",
     "criar um usuário local com o nome do domínio",
     "apenas ativar a Área de Trabalho Remota",
     "mudar a edição para Pro, Education ou Enterprise"
    ],
    "resposta": 4,
    "porque": "A edição Home não ingressa em domínio nem recebe conexão de Área de Trabalho Remota.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, edições do Windows 11",
     "https://en.wikipedia.org/wiki/Windows_11_editions"
    ]
   },
   {
    "resumo": "Preparar a imagem",
    "pergunta": "Antes de capturar a imagem de um Windows já configurado para instalá-la em 30 computadores, o técnico deve executar o:",
    "opcoes": [
     "chkdsk, para copiar os arquivos",
     "regedit, para apagar o Registro",
     "diskpart, para ativar o domínio",
     "Sysprep, para generalizar a instalação",
     "gpupdate, para criar a imagem"
    ],
    "resposta": 3,
    "porque": "O Sysprep retira as informações únicas daquele computador, para que cada máquina clonada receba as suas.",
    "fonte": [
     "oficial",
     "Microsoft Learn, Sysprep",
     "https://learn.microsoft.com/pt-br/windows-hardware/manufacture/desktop/sysprep--generalize--a-windows-installation"
    ]
   },
   {
    "resumo": "Respostas automáticas",
    "pergunta": "Para instalar o Debian em vários computadores sem responder às perguntas do instalador em cada um, usa-se:",
    "opcoes": [
     "o comando apt upgrade",
     "um arquivo de preconfiguração (preseed)",
     "uma partição de swap maior",
     "o serviço WSUS",
     "o modo de recuperação do GRUB"
    ],
    "resposta": 1,
    "porque": "O preseed traz as respostas prontas, e o instalador segue sozinho. O WSUS distribui atualizações do Windows.",
    "fonte": [
     "educação",
     "Manual do Administrador Debian, instalação automatizada",
     "https://debian-handbook.info/browse/pt-BR/stable/sect.automated-installation.html"
    ]
   },
   {
    "resumo": "Aplicar mudança no GRUB",
    "pergunta": "No Debian, o administrador alterou o tempo de espera do menu em /etc/default/grub. Para que a mudança tenha efeito na próxima inicialização, ele deve executar:",
    "opcoes": [
     "apt update",
     "systemctl enable grub",
     "mount -a",
     "fdisk -l",
     "update-grub"
    ],
    "resposta": 4,
    "porque": "O update-grub gera de novo o arquivo de configuração lido na inicialização, a partir de /etc/default/grub.",
    "fonte": [
     "educação",
     "Manual do Administrador Debian, GRUB",
     "https://debian-handbook.info/browse/pt-BR/stable/sect.config-bootloader.html"
    ]
   }
  ]
 },
 {
  "id": "t04-discos",
  "nome": "Particionamento, formatação, LVM e RAID",
  "importancia": 8,
  "prioridade": "alta",
  "frase": "Particionar divide o disco, formatar cria o sistema de arquivos e montar deixa o espaço disponível para uso.",
  "tabela": {
   "titulo": "Níveis de RAID",
   "colunas": [
    "Nível",
    "Mínimo",
    "Quantos podem falhar",
    "Espaço útil"
   ],
   "linhas": [
    [
     "RAID 0, striping",
     "2",
     "nenhum",
     "100%"
    ],
    [
     "RAID 1, espelho",
     "2",
     "1",
     "50%"
    ],
    [
     "RAID 5, paridade",
     "3",
     "1",
     "n - 1 discos"
    ],
    [
     "RAID 6, paridade dupla",
     "4",
     "2",
     "n - 2 discos"
    ],
    [
     "RAID 10 (1+0)",
     "4",
     "1 em cada par",
     "50%"
    ]
   ]
  },
  "exemplo": "<p>Quatro discos de 2 TB. Em <b>RAID 0</b>: 8 TB, sem proteção. Em <b>RAID 5</b>: (4 - 1) x 2 = <b>6 TB</b>, aguenta 1 falha. Em <b>RAID 6</b>: <b>4 TB</b>, aguenta 2. Em <b>RAID 10</b>: <b>4 TB</b>, mais rápido para gravar.</p>",
  "decorar": [
   "MBR: 2 TB e 4 primárias. GPT: sem esses limites.",
   "fdisk -l lista as partições.",
   "mkfs formata, mount monta, /etc/fstab torna permanente.",
   "RAID 0 sem proteção, 1 espelho, 5 uma falha, 6 duas falhas.",
   "RAID não substitui backup."
  ],
  "pegadinhas": [
   "Dizer que RAID 0 dá segurança. O zero lembra zero proteção.",
   "Dizer que RAID 5 funciona com 2 discos. O mínimo é 3.",
   "Dizer que formatação rápida apaga os dados. Ela só refaz o índice.",
   "ls -la /dev/sda mostra o arquivo do dispositivo, não as partições."
  ],
  "figuras": [
   [
    1,
    "<figure class=\"fig\"><figcaption>MBR e GPT</figcaption><div class=\"faixa\"><div class=\"\" style=\"flex-grow:3\"><b>Primária 1</b><span>C:</span></div><div class=\"vd\" style=\"flex-grow:2\"><b>Primária 2</b><span></span></div><div class=\"am\" style=\"flex-grow:2\"><b>Primária 3</b><span></span></div><div class=\"rx\" style=\"flex-grow:4\"><b>Estendida</b><span>lógica 5, 6, 7...</span></div></div><br><div class=\"faixa\"><div class=\"lj\" style=\"flex-grow:1\"><b>EFI</b><span>FAT32</span></div><div class=\"\" style=\"flex-grow:2\"><b>1</b><span></span></div><div class=\"vd\" style=\"flex-grow:2\"><b>2</b><span></span></div><div class=\"am\" style=\"flex-grow:2\"><b>3</b><span></span></div><div class=\"rx\" style=\"flex-grow:3\"><b>4 a 128</b><span>todas iguais</span></div><div class=\"cz\" style=\"flex-grow:1\"><b>cópia</b><span>da tabela</span></div></div><p class=\"leg\">Em cima, MBR com o truque da estendida. Embaixo, GPT, em que todas são iguais.</p></figure>"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>As três camadas do LVM</figcaption><div class=\"pilha\"><div class=\"vd\"><b>LV, volumes lógicos</b><span><em>raiz 50 GB</em><em>dados 900 GB</em></span></div><div class=\"am\"><b>VG, grupo</b><span><em>um só bolo de espaço</em></span></div><div class=\"cz\"><b>PV, discos físicos</b><span><em>sda2</em><em>sdb1</em></span></div></div></figure>"
   ],
   [
    6,
    "tab"
   ]
  ],
  "explicacao": "<p>Um disco novo é um terreno vazio. <b>Particionar</b> é dividir em lotes. <b>Formatar</b> é construir a casa, ou seja, criar o sistema de arquivos. <b>Montar</b> (Linux) ou atribuir letra (Windows) é abrir a porta para usar.</p>\n\n<p>O mapa dos lotes fica na <b>tabela de partições</b>. A antiga é a <b>MBR</b>: até 2 TB e só <b>4 partições primárias</b>. Para ter mais, uma delas vira <b>estendida</b> e recebe <b>lógicas</b> dentro. A atual é a <b>GPT</b>: muito acima de 2 TB, 128 partições no Windows, cópia de segurança da tabela no fim do disco e par natural da UEFI.</p>\n<p>Para <b>redimensionar</b> partição no terminal: <code>parted</code>, que lida com MBR e GPT. Depois, <code>resize2fs</code> ajusta o sistema de arquivos ext4.</p>\n\n<p>No Windows, use o <b>Gerenciamento de Disco</b> (<code>diskmgmt.msc</code>) ou o <code>diskpart</code>. No Linux, o <code>fdisk -l</code> <b>lista</b>, <code>fdisk /dev/sdb</code> altera, <code>mkfs.ext4 /dev/sdb1</code> formata e <code>mount /dev/sdb1 /dados</code> monta. Para montar sempre ao ligar, escreva no <code>/etc/fstab</code>.</p>\n\n<p>Partição comum é rígida. O <b>LVM</b> do Linux dá flexibilidade: junta discos (<b>PV</b>) em um grupo (<b>VG</b>) e corta volumes (<b>LV</b>) que podem crescer depois, até com o sistema ligado. No Windows, o papel parecido é dos <b>discos dinâmicos</b> e dos Espaços de Armazenamento.</p>\n<p>Comandos do Linux: <code>df -h</code> espaço livre por sistema montado, <code>du -sh pasta</code> tamanho de uma pasta, <code>lsblk</code> árvore dos discos, <code>blkid</code> mostra o UUID.</p>\n\n<p>O <b>RAID</b> junta discos para ganhar velocidade, segurança ou os dois. <b>Striping</b> divide o dado entre discos. <b>Espelhamento</b> repete o dado. <b>Paridade</b> guarda uma conta que permite reconstruir o que faltou. RAID <b>não é backup</b>: se você apagar um arquivo, ele some em todos os discos.</p>\n<p><b>Hot spare</b> é o disco reserva que entra sozinho no RAID quando outro falha. <b>DAS</b> é o disco ligado direto. <b>NAS</b> é a caixa de arquivos na rede (SMB, NFS). <b>SAN</b> entrega blocos por rede própria (Fibre Channel, iSCSI).</p>\n<p><b>Cota de disco</b> limita quanto cada usuário pode gravar. Swap: <code>mkswap</code> prepara, <code>swapon</code> ativa. <code>parted</code> trabalha bem com GPT.</p>\n<p>Converter no Windows: <code>mbr2gpt</code> passa um disco de sistema para GPT sem perder dados.</p>",
  "nomeCurto": "Discos e partições",
  "fontes": [
   [
    "oficial",
    "Debian, manual do du",
    "https://manpages.debian.org/bookworm/coreutils/du.1.en.html"
   ],
   [
    "concurso",
    "Gran Concursos, DAS, NAS e SAN",
    "https://blog.grancursosonline.com.br/meios-de-armazenamento-das-nas-e-san/"
   ],
   [
    "educação",
    "Manual do Administrador Debian, RAID e LVM",
    "https://debian-handbook.info/browse/pt-BR/stable/advanced-administration.html"
   ],
   [
    "oficial",
    "Microsoft Learn, GPT e MBR",
    "https://learn.microsoft.com/pt-br/windows-server/storage/disk-management/initialize-new-disks"
   ],
   [
    "oficial",
    "Debian, manual do fstab",
    "https://manpages.debian.org/bookworm/mount/fstab.5.en.html"
   ],
   [
    "oficial",
    "Dell, níveis de RAID",
    "https://www.dell.com/support/kbdoc/pt-br/000128635/dell-servers-what-are-the-raid-levels-and-their-specifications"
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
   ]
  ],
  "videos": [
   {
    "id": "Vd-CEeoonIM",
    "titulo": "Partições primárias, lógicas e estendidas",
    "canal": "Diolinux",
    "tempo": "9 min",
    "ano": 2019,
    "topicos": [
     "t04-discos"
    ],
    "mostra": "O que é partição e a diferença entre MBR e GPT."
   },
   {
    "id": "iq_moExtBnk",
    "titulo": "RAID 0, 1, 5 e 10",
    "canal": "Professora Nattane",
    "tempo": "9 min",
    "ano": 2024,
    "topicos": [
     "t04-discos"
    ],
    "mostra": "Como cada nível grava os dados e o que protege.",
    "falta": "o RAID 6"
   },
   {
    "id": "k5ZrQzwHW88",
    "titulo": "Estrutura do LVM em 5 minutos",
    "canal": "Mateus Muller",
    "tempo": "4 min",
    "ano": 2018,
    "topicos": [
     "t04-discos"
    ],
    "mostra": "Como o LVM organiza os discos em volumes."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2020, Técnico de TI",
    "numero": 53,
    "resumo": "Listar partições no Linux",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Espaço em disco no Linux",
    "pergunta": "Um servidor Linux avisa que o disco está cheio. O administrador quer saber quanto a pasta /var/log ocupa. O comando adequado é:",
    "opcoes": [
     "du -sh /var/log",
     "lsblk /var/log",
     "mkswap /var/log",
     "df -h /var/log",
     "blkid /var/log"
    ],
    "resposta": 0,
    "porque": "O du mede a pasta. O df mostra o espaço do sistema de arquivos inteiro.",
    "fonte": [
     "oficial",
     "Debian, manual do du",
     "https://manpages.debian.org/bookworm/coreutils/du.1.en.html"
    ]
   },
   {
    "resumo": "SAN e NAS",
    "pergunta": "Uma empresa quer que seus servidores enxerguem o armazenamento central como se fosse um disco local, em blocos, por Fibre Channel. A solução descrita é uma:",
    "opcoes": [
     "VLAN",
     "CDN",
     "NAS",
     "SAN",
     "DAS"
    ],
    "resposta": 3,
    "porque": "A SAN entrega blocos. O NAS entrega arquivos por SMB ou NFS, e o DAS é ligado direto ao servidor.",
    "fonte": [
     "concurso",
     "Gran Concursos, DAS, NAS e SAN",
     "https://blog.grancursosonline.com.br/meios-de-armazenamento-das-nas-e-san/"
    ]
   },
   {
    "resumo": "Capacidade do RAID 5",
    "pergunta": "Um servidor tem 4 discos de 2 TB em RAID 5. O espaço útil e o número de discos que podem falhar ao mesmo tempo, sem perda de dados, são:",
    "opcoes": [
     "4 TB e 2 discos",
     "6 TB e 2 discos",
     "6 TB e 1 disco",
     "8 TB e nenhum disco",
     "8 TB e 1 disco"
    ],
    "resposta": 2,
    "porque": "O RAID 5 usa o equivalente a um disco para a paridade: (4 - 1) x 2 = 6 TB, e tolera uma falha.",
    "fonte": [
     "educação",
     "Manual do Administrador Debian, RAID e LVM",
     "https://debian-handbook.info/browse/pt-BR/stable/advanced-administration.html"
    ]
   },
   {
    "resumo": "Camadas do LVM",
    "pergunta": "No LVM do Linux, a ordem correta de criação, do disco até a área que será formatada, é:",
    "opcoes": [
     "volume físico, grupo de volumes e volume lógico",
     "grupo de volumes, volume lógico e volume físico",
     "volume lógico, volume físico e grupo de volumes",
     "volume físico, volume lógico e grupo de volumes",
     "grupo de volumes, volume físico e volume lógico"
    ],
    "resposta": 0,
    "porque": "Os discos viram volumes físicos (PV), que se juntam em um grupo (VG), de onde saem os volumes lógicos (LV).",
    "fonte": [
     "educação",
     "Manual do Administrador Debian, RAID e LVM",
     "https://debian-handbook.info/browse/pt-BR/stable/advanced-administration.html"
    ]
   },
   {
    "resumo": "UUID no fstab",
    "pergunta": "No arquivo /etc/fstab, a vantagem de identificar uma partição pelo UUID, em vez de /dev/sdb1, é que o UUID:",
    "opcoes": [
     "torna a leitura do disco mais rápida",
     "criptografa a partição",
     "dispensa o ponto de montagem",
     "continua valendo se o nome do dispositivo mudar",
     "permite montar sem sistema de arquivos"
    ],
    "resposta": 3,
    "porque": "Ao acrescentar ou trocar discos, sdb pode virar sdc. O UUID acompanha o sistema de arquivos.",
    "fonte": [
     "oficial",
     "Debian, manual do fstab",
     "https://manpages.debian.org/bookworm/mount/fstab.5.en.html"
    ]
   }
  ]
 },
 {
  "id": "t04-terminal",
  "nome": "Terminal do Linux: comandos essenciais",
  "importancia": 8,
  "prioridade": "alta",
  "frase": "Todo comando segue a forma: comando, opções e alvo. Poucos deles resolvem a maior parte das questões.",
  "tabela": {
   "titulo": "Comandos por tarefa",
   "colunas": [
    "Tarefa",
    "Linux",
    "Windows (cmd)"
   ],
   "linhas": [
    [
     "Onde estou",
     "pwd",
     "cd"
    ],
    [
     "Listar",
     "ls",
     "dir"
    ],
    [
     "Mudar de pasta",
     "cd",
     "cd"
    ],
    [
     "Criar pasta",
     "mkdir",
     "mkdir ou md"
    ],
    [
     "Criar arquivo vazio",
     "touch",
     "type nul > arquivo"
    ],
    [
     "Copiar",
     "cp (pasta: cp -r)",
     "copy, xcopy, robocopy"
    ],
    [
     "Mover ou renomear",
     "mv",
     "move, ren"
    ],
    [
     "Apagar",
     "rm (pasta: rm -r)",
     "del, rmdir"
    ],
    [
     "Ver conteúdo",
     "cat, less",
     "type, more"
    ],
    [
     "Começo e fim",
     "head, tail",
     "não tem direto"
    ],
    [
     "Buscar texto",
     "grep",
     "findstr"
    ],
    [
     "Buscar arquivo",
     "find, locate",
     "dir /s"
    ],
    [
     "Compactar pasta",
     "tar -czf",
     "tar"
    ]
   ]
  },
  "exemplo": "<p>Acompanhar o log ao vivo e ver só falhas de login: <code>tail -f /var/log/auth.log | grep Failed</code>. O <b>tail -f</b> fica mostrando as linhas novas e o <b>grep</b> filtra. Achar arquivos maiores que 100 MB: <code>find / -size +100M</code>.</p>",
  "decorar": [
   "$ usuário comum, # root.",
   "| passa adiante, > sobrescreve, >> acrescenta.",
   "!3 repete o comando 3 do history, !! repete o último.",
   "tail -f acompanha o arquivo ao vivo.",
   "mv move e também renomeia."
  ],
  "pegadinhas": [
   "touch cria arquivo, mkdir cria pasta. Trocar os dois é clássico.",
   "rm não tem lixeira. rm -rf apaga tudo sem perguntar.",
   "Usar > no lugar de >> e perder o conteúdo.",
   "O Linux diferencia maiúsculas: Relatorio.txt e relatorio.txt são dois arquivos."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Partes de um comando</figcaption><div class=\"partes\"><div class=\"am\"><code>ls</code><span>o que fazer</span></div><div class=\"rx\"><code>-la</code><span>como: detalhes e ocultos</span></div><div class=\"vd\"><code>/etc</code><span>onde</span></div></div></figure>"
   ],
   [
    0,
    "tab"
   ],
   [
    2,
    "<figure class=\"fig\"><figcaption>Um pipe em ação</figcaption><div class=\"fluxo\"><div class=\"cx \"><div><b>cat acesso.log</b><span>mostra tudo</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>grep erro</b><span>só linhas com erro</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><div><b>sort | uniq</b><span>ordena e tira repetidas</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><div><b>wc -l</b><span>conta as linhas</span></div></div></div><p class=\"leg\">Cada comando faz uma coisa só, e juntos resolvem o problema.</p></figure>"
   ]
  ],
  "explicacao": "<p>No terminal você escreve <code>comando -opções alvo</code>. Em <code>ls -l /etc</code>, o comando é listar, a opção pede detalhes e o alvo é a pasta. O símbolo no fim do prompt diz quem você é: <b>$</b> é usuário comum e <b>#</b> é o administrador, o <b>root</b>.</p>\n\n<p>Caminho <b>absoluto</b> começa na raiz: <code>/home/ana/doc.txt</code>. Caminho <b>relativo</b> parte de onde você está: <code>doc.txt</code>. Atalhos: <b>.</b> é a pasta atual, <b>..</b> a de cima, <b>~</b> a sua pasta pessoal.</p>\n\n<p>A força do terminal é combinar. O <b>pipe</b> <code>|</code> entrega a saída de um comando para o outro. O <code>></code> grava a saída em arquivo, <b>apagando</b> o que havia. O <code>>></code> <b>acrescenta</b> no fim. O <code>2></code> desvia só os erros.</p>\n<p><code>whoami</code> mostra o usuário atual, <code>tail</code> mostra o fim do arquivo e <code>head</code> o começo.</p>\n\n<p>O comando <code>history</code> mostra os últimos digitados. <b>!3</b> repete o de número 3, <b>!!</b> repete o último e <b>!top</b> repete o último que começou com top. Para ajuda, <code>man comando</code> ou <code>comando --help</code>.</p>\n<p>tar: <b>c</b> cria, <b>x</b> extrai, <b>t</b> lista, <b>z</b> usa gzip, <b>j</b> usa bzip2, <b>v</b> mostra, <b>f</b> indica o arquivo. Editores: <b>nano</b> (simples) e <b>vi/vim</b>. No vi: <code>i</code> escreve, <code>Esc</code> volta, <code>:wq</code> salva e sai, <code>:q!</code> sai sem salvar.</p>\n<p>Informações: <code>uname -a</code> kernel, <code>uptime</code> tempo ligado, <code>free -h</code> memória, <code>who</code> quem está logado, <code>hostname</code> nome. <code>cut</code> corta colunas, <code>sed</code> substitui texto, <code>awk</code> processa colunas, <code>diff</code> compara.</p>\n<p>Encadear: <code>&&</code> roda o segundo só se o primeiro deu certo, <code>||</code> só se falhou, <code>;</code> sempre. Agendar: <b>cron</b>, com <code>crontab -e</code>. Veja o tema 09.</p>\n<p><code>grep -c palavra arquivo</code> <b>conta</b> as linhas com a palavra. <code>-i</code> ignora maiúsculas, <code>-v</code> inverte, <code>-n</code> numera, <code>-r</code> entra nas pastas. <b>Expressão regular</b>: <code>^</code> início da linha, <code>$</code> fim, <code>.</code> qualquer caractere, <code>\\d</code> ou <code>[0-9]</code> algarismo, <code>+</code> um ou mais, <code>*</code> zero ou mais, <code>|</code> ou. Para ponto de verdade, <code>\\.</code></p>",
  "nomeCurto": "Comandos Linux",
  "fontes": [
   [
    "oficial",
    "Debian, manual do grep",
    "https://manpages.debian.org/bookworm/grep/grep.1.en.html"
   ],
   [
    "oficial",
    "GNU, manual do Bash",
    "https://www.gnu.org/software/bash/manual/bash.html"
   ],
   [
    "oficial",
    "Debian, manual do find",
    "https://manpages.debian.org/bookworm/findutils/find.1.en.html"
   ],
   [
    "concurso",
    "Gran Concursos, Linux para concursos",
    "https://blog.grancursosonline.com.br/linux-para-concursos-comandos-e-conceitos-mais-cobrados/"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "cron",
    "agendador de tarefas do Linux",
    "t09-autom"
   ]
  ],
  "videos": [
   {
    "id": "JEhVB4VHsTI",
    "titulo": "Comandos básicos do Linux",
    "canal": "Diolinux",
    "tempo": "40 min",
    "ano": 2020,
    "topicos": [
     "t04-terminal"
    ],
    "mostra": "Os comandos essenciais, praticados no terminal do Ubuntu."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFMS 2022, Técnico de TI",
    "numero": 59,
    "resumo": "Repetir um comando do history",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Expressão regular com grep",
    "pergunta": "Assinale a alternativa com o comando que mostra apenas as linhas de acesso.log que COMEÇAM com a palavra ERRO.",
    "opcoes": [
     "grep \"ERRO$\" acesso.log",
     "grep \"^ERRO\" acesso.log",
     "grep -v \"ERRO\" acesso.log",
     "grep -c \"ERRO\" acesso.log",
     "grep \"*ERRO\" acesso.log"
    ],
    "resposta": 1,
    "porque": "^ é início de linha e $ é fim. O -v inverte a busca e o -c só conta.",
    "fonte": [
     "oficial",
     "Debian, manual do grep",
     "https://manpages.debian.org/bookworm/grep/grep.1.en.html"
    ]
   },
   {
    "resumo": "Encadear comandos",
    "pergunta": "No Linux, um administrador quer reiniciar o serviço somente se a cópia do arquivo der certo. O comando correto é:",
    "opcoes": [
     "cp novo.conf /etc/app.conf & systemctl restart app",
     "cp novo.conf /etc/app.conf ; systemctl restart app",
     "cp novo.conf /etc/app.conf > systemctl restart app",
     "cp novo.conf /etc/app.conf || systemctl restart app",
     "cp novo.conf /etc/app.conf && systemctl restart app"
    ],
    "resposta": 4,
    "porque": "&& roda o segundo só se o primeiro teve sucesso. || roda só na falha e ; roda sempre.",
    "fonte": [
     "oficial",
     "GNU, manual do Bash",
     "https://www.gnu.org/software/bash/manual/bash.html"
    ]
   },
   {
    "resumo": "Achar arquivos grandes",
    "pergunta": "O comando find /home -name \"*.log\" -size +10M:",
    "opcoes": [
     "apaga os arquivos .log com mais de 10 MiB em /home",
     "lista os arquivos .log com mais de 10 MiB em /home e nas subpastas",
     "mostra as 10 primeiras linhas de cada .log",
     "lista os .log alterados há mais de 10 minutos",
     "cria um arquivo .log de 10 MiB em /home"
    ],
    "resposta": 1,
    "porque": "O -name filtra pelo nome e o -size +10M pelo tamanho. Sem -delete, o find apenas mostra.",
    "fonte": [
     "oficial",
     "Debian, manual do find",
     "https://manpages.debian.org/bookworm/findutils/find.1.en.html"
    ]
   },
   {
    "resumo": "Acrescentar ao arquivo",
    "pergunta": "O arquivo lista.txt já tem 5 linhas. Após o comando echo fim >> lista.txt, ele terá:",
    "opcoes": [
     "1 linha, com fim",
     "5 linhas, com fim na primeira",
     "6 linhas, com fim na primeira",
     "5 linhas, pois o >> só mostra na tela",
     "6 linhas, com fim na última"
    ],
    "resposta": 4,
    "porque": "O >> acrescenta no final. Com um único >, o conteúdo antigo seria apagado e sobraria uma linha.",
    "fonte": [
     "oficial",
     "GNU, manual do Bash",
     "https://www.gnu.org/software/bash/manual/bash.html"
    ]
   },
   {
    "resumo": "Inverter o grep",
    "pergunta": "Para mostrar as linhas de status.txt que NÃO contêm a palavra OK, usa-se:",
    "opcoes": [
     "grep -i \"OK\" status.txt",
     "grep -c \"OK\" status.txt",
     "grep -v \"OK\" status.txt",
     "grep -n \"OK\" status.txt",
     "grep -r \"OK\" status.txt"
    ],
    "resposta": 2,
    "porque": "O -v inverte a seleção. O -i ignora maiúsculas, o -c conta, o -n numera e o -r percorre pastas.",
    "fonte": [
     "oficial",
     "Debian, manual do grep",
     "https://manpages.debian.org/bookworm/grep/grep.1.en.html"
    ]
   }
  ]
 },
 {
  "id": "t04-permlinux",
  "nome": "Usuários, grupos e permissões no Linux",
  "importancia": 10,
  "prioridade": "alta",
  "frase": "Cada arquivo tem permissões de leitura, escrita e execução para três públicos: dono, grupo e outros.",
  "tabela": {
   "titulo": "Números mais usados",
   "colunas": [
    "Número",
    "Letras",
    "Uso"
   ],
   "linhas": [
    [
     "777",
     "rwxrwxrwx",
     "todos fazem tudo, evitar"
    ],
    [
     "755",
     "rwxr-xr-x",
     "pastas e programas"
    ],
    [
     "750",
     "rwxr-x---",
     "só dono e grupo"
    ],
    [
     "700",
     "rwx------",
     "só o dono"
    ],
    [
     "644",
     "rw-r--r--",
     "arquivos comuns"
    ],
    [
     "600",
     "rw-------",
     "chave SSH privada"
    ],
    [
     "000",
     "---------",
     "ninguém, só o root"
    ]
   ]
  },
  "exemplo": "<p>Um <code>ls -l</code> mostra <code>-rw-r----- 1 ana ti 1200 notas.txt</code>. Beto, do grupo ti, pode <b>ler</b> e não pode alterar. Carla, de fora do grupo, não pode nem ler. Em número: rw- é 6, r-- é 4, --- é 0, então <b>640</b>.</p>",
  "decorar": [
   "Ordem: dono, grupo, outros.",
   "r 4, w 2, x 1.",
   "x em pasta é entrar.",
   "chmod muda permissão, chown muda dono.",
   "Senhas em hash ficam em /etc/shadow."
  ],
  "pegadinhas": [
   "Trocar chmod com chown.",
   "Dizer que x em diretório executa algo.",
   "777 resolve o erro, mas abre para todos. A banca aceita quando pede escrita para todos.",
   "runas é do Windows. No Linux é sudo ou su.",
   "usermod -G sem o -a tira a pessoa dos outros grupos."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Lendo -rwxr-x---</figcaption><div class=\"partes\"><div class=\"cz\"><code>-</code><span>tipo: - arquivo, d pasta, l link</span></div><div class=\"vd\"><code>rwx</code><span>dono: tudo</span></div><div class=\"am\"><code>r-x</code><span>grupo: lê e executa</span></div><div class=\"vm\"><code>---</code><span>outros: nada</span></div></div></figure>"
   ],
   [
    1,
    "tab"
   ],
   [
    7,
    "<figure class=\"fig\"><figcaption>root direto ou sudo</figcaption><div class=\"cards\"><div class=\"cd vm\"><b>Entrar como root</b>todos usam a mesma senha<br>ninguém sabe quem fez<br>um erro atinge tudo</div><div class=\"cd vd\"><b>Conta comum com sudo</b>cada um com a sua senha<br>fica registro no log<br>poder só naquele comando</div></div></figure>"
   ]
  ],
  "explicacao": "<p>Todo arquivo pertence a um <b>dono</b> e a um <b>grupo</b>. As permissões se repetem para três públicos, <b>sempre nesta ordem</b>: dono, grupo e outros. Cada um pode ter <b>r</b> (ler), <b>w</b> (escrever) e <b>x</b> (executar).</p>\n\n<p>Cada letra vale um número: <b>r = 4, w = 2, x = 1</b>. Some por público. Assim, rwx é 7, r-x é 5, rw- é 6 e r-- é 4. O arquivo acima é <b>750</b>. O comando <code>chmod</code> muda a permissão, por número (<code>chmod 750 script.sh</code>) ou por letra (<code>chmod u+x,o-r script.sh</code>), em que u é dono, g grupo, o outros e a todos.</p>\n\n<p>Em <b>pasta</b> o significado muda. <b>r</b> permite listar os nomes. <b>w</b> permite criar e apagar arquivos dentro dela. <b>x</b> permite <b>entrar</b> (acessar), e não executar. Por isso, para apagar um arquivo, o que conta é a escrita na <b>pasta</b>, não no arquivo.</p>\n\n<p>Para trocar o dono use <code>chown ana arquivo</code>, ou <code>chown ana:ti arquivo</code> para dono e grupo. Só o grupo: <code>chgrp ti arquivo</code>. Com <b>-R</b> a mudança vale para tudo dentro da pasta.</p>\n\n<p>As contas ficam em três arquivos. <code>/etc/passwd</code> tem os usuários, <code>/etc/shadow</code> tem as senhas em <b>hash</b> (só o root lê) e <code>/etc/group</code> tem os grupos. Comandos: <code>useradd</code> ou <code>adduser</code> cria, <code>usermod -aG ti ana</code> põe no grupo, <code>passwd ana</code> muda a senha, <code>userdel -r ana</code> remove com a pasta.</p>\n<p>O root tem <b>UID 0</b>. Usuários comuns começam em geral no 1000. <code>su - ana</code> troca de usuário. <code>id</code> e <code>groups</code> mostram a quais grupos você pertence.</p>\n<p>Membros de grupo: <code>gpasswd -a ana ti</code> inclui e <code>gpasswd -d ana ti</code> retira. <code>usermod -aG ti ana</code> também inclui.</p>\n\n<p>O <b>root</b> pode tudo, então não se deve trabalhar logado como ele. A boa prática é usar conta comum e o <b>sudo</b> só quando necessário: pede a sua própria senha, dá poder a um comando e <b>registra quem fez</b>. As regras ficam em <code>/etc/sudoers</code>, editado com <code>visudo</code>.</p>\n<p><b>umask</b> define o que tirar das permissões padrão. Com 022, arquivo nasce 644 e pasta 755. Bits especiais: <b>SUID</b> (4) executa como o dono, <b>SGID</b> (2) executa como o grupo ou faz a pasta passar o grupo adiante, <b>sticky bit</b> (1) deixa apagar só o que é seu, como em /tmp (1777).</p>\n<p><b>DAC</b> é o controle em que o dono decide (as permissões comuns). <b>MAC</b> é imposto pelo sistema, como <b>SELinux</b> e AppArmor. <b>ACL</b> dá permissão a uma pessoa específica: <code>setfacl</code> e <code>getfacl</code>.</p>\n<p>Para usar <b>ACL</b>, a partição precisa estar montada com a opção <b>acl</b>. Nos sistemas atuais ela costuma já vir ligada.</p>",
  "nomeCurto": "Permissões no Linux",
  "fontes": [
   [
    "oficial",
    "Debian, manual do umask",
    "https://manpages.debian.org/bookworm/manpages-dev/umask.2.en.html"
   ],
   [
    "oficial",
    "Debian, manual do chmod",
    "https://manpages.debian.org/bookworm/coreutils/chmod.1.en.html"
   ],
   [
    "oficial",
    "Debian, manual do usermod",
    "https://manpages.debian.org/bookworm/passwd/usermod.8.en.html"
   ],
   [
    "educação",
    "Manual do Administrador Debian, permissões",
    "https://debian-handbook.info/browse/pt-BR/stable/sect.rights-management.html"
   ],
   [
    "concurso",
    "Gran Concursos, Linux para concursos",
    "https://blog.grancursosonline.com.br/linux-para-concursos-comandos-e-conceitos-mais-cobrados/"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "SSH",
    "acesso protegido ao terminal de outro computador",
    "t07-ssh"
   ],
   [
    "Hash",
    "resumo de tamanho fixo que não permite voltar ao original",
    "t11-cripto"
   ]
  ],
  "videos": [
   {
    "id": "sq6pd18X63Q",
    "titulo": "Permissões no Linux com chmod",
    "canal": "Diolinux",
    "tempo": "14 min",
    "ano": 2023,
    "topicos": [
     "t04-permlinux"
    ],
    "mostra": "Dono, grupo, leitura, escrita, execução e números como 777.",
    "falta": "o comando chown"
   },
   {
    "id": "Xly1gMF46BI",
    "titulo": "Usuários: adduser, usermod e deluser",
    "canal": "Bóson Treinamentos",
    "tempo": "17 min",
    "ano": 2025,
    "topicos": [
     "t04-permlinux"
    ],
    "mostra": "Criar, alterar e remover usuários."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFGD 2025, Téc. TI Infraestrutura",
    "numero": 29,
    "resumo": "Ordem das permissões e o x em pasta",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFGD 2025, Téc. TI Infraestrutura",
    "numero": 39,
    "resumo": "Boa prática com root e sudo",
    "fapec": true
   },
   {
    "origem": "FAPEC, UFGD 2025, Téc. TI Suporte",
    "numero": 48,
    "resumo": "Criar pasta com escrita para todos",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Efeito do umask",
    "pergunta": "Em um servidor Linux, o umask está definido como 027. Uma pasta nova criada por um usuário comum terá as permissões:",
    "opcoes": [
     "640",
     "777",
     "750",
     "755",
     "027"
    ],
    "resposta": 2,
    "porque": "Pasta parte de 777. Tirando 027 fica 750. Um arquivo, que parte de 666, ficaria 640.",
    "fonte": [
     "conta",
     "resultado conferido por cálculo"
    ]
   },
   {
    "resumo": "Sticky bit",
    "pergunta": "Em uma pasta compartilhada com permissão 1777, como o /tmp, o primeiro algarismo garante que:",
    "opcoes": [
     "cada usuário só apague os arquivos que são seus",
     "os arquivos novos herdem o grupo da pasta",
     "somente o root possa criar arquivos",
     "nenhum usuário consiga listar a pasta",
     "os programas rodem com o usuário dono do arquivo"
    ],
    "resposta": 0,
    "porque": "1 é o sticky bit. SUID (4) roda como o dono e SGID (2) faz a pasta passar o grupo adiante.",
    "fonte": [
     "oficial",
     "Debian, manual do chmod",
     "https://manpages.debian.org/bookworm/coreutils/chmod.1.en.html"
    ]
   },
   {
    "resumo": "Permissão 640",
    "pergunta": "Após o comando chmod 640 notas.txt, as permissões do arquivo serão:",
    "opcoes": [
     "rw-r-----",
     "rw-r--r--",
     "rwxr-----",
     "rw-rw----",
     "r--rw----"
    ],
    "resposta": 0,
    "porque": "6 é rw- para o dono, 4 é r-- para o grupo e 0 é --- para os outros.",
    "fonte": [
     "oficial",
     "Debian, manual do chmod",
     "https://manpages.debian.org/bookworm/coreutils/chmod.1.en.html"
    ]
   },
   {
    "resumo": "Incluir em um grupo",
    "pergunta": "Para incluir a usuária ana no grupo projeto SEM retirá-la dos outros grupos, o comando correto é:",
    "opcoes": [
     "usermod -G projeto ana",
     "chmod -aG projeto ana",
     "chown projeto ana",
     "usermod -aG projeto ana",
     "groupdel projeto ana"
    ],
    "resposta": 3,
    "porque": "O -a acrescenta. Só com -G, a lista de grupos extras é substituída, e ela sairia dos demais.",
    "fonte": [
     "oficial",
     "Debian, manual do usermod",
     "https://manpages.debian.org/bookworm/passwd/usermod.8.en.html"
    ]
   },
   {
    "resumo": "Dono e grupo",
    "pergunta": "O comando chown ana:ti relatorio.txt faz com que:",
    "opcoes": [
     "ana e ti recebam permissão de escrita",
     "o dono passe a ser ana e o grupo, ti",
     "o arquivo seja copiado para ana e ti",
     "o dono passe a ser ti e o grupo, ana",
     "o arquivo seja renomeado para ana:ti"
    ],
    "resposta": 1,
    "porque": "No chown, antes dos dois-pontos vem o dono e depois vem o grupo. As permissões não mudam, isso é com o chmod.",
    "fonte": [
     "educação",
     "Manual do Administrador Debian, permissões",
     "https://debian-handbook.info/browse/pt-BR/stable/sect.rights-management.html"
    ]
   }
  ]
 },
 {
  "id": "t04-prog",
  "nome": "Programas, atualizações, serviços e eventos",
  "importancia": 7,
  "prioridade": "alta",
  "frase": "No Linux o gerenciador de pacotes instala e atualiza tudo. Serviços rodam em segundo plano, e os logs contam o que aconteceu.",
  "tabela": {
   "titulo": "Gerenciadores de pacotes",
   "colunas": [
    "Família",
    "Pacote",
    "Com dependências",
    "Arquivo avulso"
   ],
   "linhas": [
    [
     "Debian, Ubuntu, Mint",
     ".deb",
     "apt install nome",
     "dpkg -i arquivo.deb"
    ],
    [
     "Red Hat, Rocky, Fedora",
     ".rpm",
     "dnf install nome (antes yum)",
     "rpm -ivh arquivo.rpm"
    ],
    [
     "openSUSE",
     ".rpm",
     "zypper install nome",
     "rpm -ivh"
    ],
    [
     "Arch",
     ".pkg.tar",
     "pacman -S nome",
     "pacman -U"
    ],
    [
     "Várias",
     "Snap, Flatpak",
     "snap install",
     "pacote com tudo dentro"
    ]
   ]
  },
  "exemplo": "<p>O site da intranet caiu. No servidor: <code>systemctl status apache2</code> mostra <b>failed</b>. <code>journalctl -u apache2</code> diz \"Address already in use\". Outro programa ocupou a porta 80. <code>ss -tulpn</code> mostra qual. Pare o intruso e dê <code>systemctl start apache2</code>.</p>",
  "decorar": [
   "apt update atualiza a lista, apt upgrade instala.",
   "dpkg e rpm não resolvem dependências sozinhos.",
   "start é agora, enable é na inicialização.",
   "Eventos: eventvwr. Serviços: services.msc. Registro: regedit.",
   "Logs do Linux: /var/log e journalctl."
  ],
  "pegadinhas": [
   "Confundir Registro (configurações) com Registro de Eventos (log).",
   "Dizer que apt update atualiza os programas.",
   "Dizer que systemctl enable inicia na hora.",
   "System32 é uma pasta de arquivos do sistema, não o editor do Registro."
  ],
  "figuras": [
   [
    0,
    "tab"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>start e enable</figcaption><div class=\"cards\"><div class=\"cd am\"><b>systemctl start nginx</b>liga <b>agora</b><br>não volta sozinho depois de reiniciar</div><div class=\"cd vd\"><b>systemctl enable nginx</b>liga <b>nas próximas</b> vezes<br>não inicia agora</div><div class=\"cd \"><b>enable --now</b>os dois ao mesmo tempo</div></div></figure>"
   ],
   [
    8,
    "<figure class=\"fig\"><figcaption>Chaves principais do Registro</figcaption><table class=\"regra\"><tr><th>Chave</th><th>Guarda</th></tr><tr><td class=\"x\">HKEY_LOCAL_MACHINE (HKLM)</td><td>configurações do computador, para todos</td></tr><tr><td class=\"x\">HKEY_CURRENT_USER (HKCU)</td><td>configurações de quem está logado</td></tr><tr><td>HKEY_CLASSES_ROOT</td><td>extensões e o programa que as abre</td></tr><tr><td>HKEY_USERS</td><td>todos os perfis carregados</td></tr><tr><td>HKEY_CURRENT_CONFIG</td><td>perfil de hardware atual</td></tr></table></figure>"
   ]
  ],
  "explicacao": "<p>No <b>Linux</b>, programas vêm em <b>pacotes</b> guardados em <b>repositórios</b>. O gerenciador baixa o pacote e tudo de que ele depende (as <b>dependências</b>). Cada família tem o seu.</p>\n<p><code>apt remove</code> tira o programa e deixa configurações. <code>apt purge</code> tira tudo. <code>apt autoremove</code> tira dependências sem uso.</p>\n\n<p>Repare na dupla do apt: <code>apt update</code> só atualiza a <b>lista</b> do que existe. <code>apt upgrade</code> é que <b>instala</b> as versões novas. Os endereços dos repositórios ficam em <code>/etc/apt/sources.list</code>.</p>\n\n<p>No <b>Windows</b>, os instaladores são <b>.exe</b> e <b>.msi</b>. O MSI é padronizado e permite instalação <b>silenciosa</b>, sem janelas (<code>msiexec /i programa.msi /quiet</code>), ideal para instalar em massa por política. Há também o <code>winget</code>, gerenciador pelo terminal. As atualizações vêm do <b>Windows Update</b> e, em empresas, do <b>WSUS</b>, que baixa uma vez e distribui após aprovação.</p>\n\n<p><b>Serviço</b> é um programa que roda sem janela, mesmo sem ninguém logado. No Windows são controlados em <code>services.msc</code>, com início <b>automático</b>, <b>manual</b> ou <b>desativado</b>. No Linux, pelo <b>systemd</b>, com o <code>systemctl</code>. Cuidado com dois pares: <b>start</b> inicia agora, <b>enable</b> faz iniciar junto com a máquina.</p>\n<p><b>init</b> (antigo) sobe os serviços por <b>runlevels</b>, um após o outro. <b>systemd</b> usa <b>units</b>, controla dependências e inicia em paralelo.</p>\n\n<p>Quando algo falha, a resposta está no <b>registro de eventos</b>. No Windows, abra o <b>Visualizador de Eventos</b> (<code>eventvwr.msc</code>). Os logs principais são <b>Aplicativo</b>, <b>Segurança</b> (logins) e <b>Sistema</b> (drivers e serviços), com níveis Informação, Aviso, Erro e Crítico.</p>\n<p>Eventos de segurança famosos no Windows: <b>4624</b> login com sucesso, <b>4625</b> falha de login, <b>4720</b> conta criada.</p>\n\n<p>No Linux, os logs ficam em <code>/var/log</code>, e o <code>journalctl</code> lê o diário do systemd: <code>journalctl -u nginx</code> mostra só aquele serviço. Já o <b>Registro do Windows</b> é outra coisa: é o banco de configurações do sistema e dos programas, editado com o <b>regedit</b>.</p>\n<p><b>logrotate</b> arquiva logs antigos para não encher o disco. <b>rsyslog</b> manda logs para um servidor central. Consoles do Windows: <code>msconfig</code> inicialização, <code>taskschd.msc</code> tarefas, <code>gpedit.msc</code> política local, <code>compmgmt.msc</code> computador, <code>perfmon</code> desempenho.</p>\n<p><b>Ponto de restauração</b> volta arquivos do sistema e o Registro, sem mexer nos seus documentos. Exporte a chave antes de editar o Registro. Não há desfazer.</p>",
  "nomeCurto": "Programas e serviços",
  "fontes": [
   [
    "educação",
    "Manual do Administrador Debian, apt",
    "https://debian-handbook.info/browse/pt-BR/stable/sect.apt-get.html"
   ],
   [
    "oficial",
    "Microsoft Learn, evento 4625",
    "https://learn.microsoft.com/pt-br/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4625"
   ],
   [
    "educação",
    "Manual do Administrador Debian, systemd",
    "https://debian-handbook.info/browse/pt-BR/stable/unix-services.html"
   ],
   [
    "oficial",
    "Debian, manual do journalctl",
    "https://manpages.debian.org/bookworm/systemd/journalctl.1.en.html"
   ],
   [
    "concurso",
    "Gran Concursos, Linux para concursos",
    "https://blog.grancursosonline.com.br/linux-para-concursos-comandos-e-conceitos-mais-cobrados/"
   ]
  ],
  "conferido": "27/12/2026",
  "termos": [
   [
    "Porta",
    "número que indica qual serviço do computador deve receber os dados",
    "t07-portas"
   ]
  ],
  "videos": [
   {
    "id": "CKGCMjvFZZc",
    "titulo": "Como instalar programas no Linux",
    "canal": "Diolinux",
    "tempo": "8 min",
    "ano": 2021,
    "topicos": [
     "t04-prog"
    ],
    "mostra": "Pacotes, apt e snap."
   },
   {
    "id": "Un83s9H6RLM",
    "titulo": "Serviços no Linux com systemctl",
    "canal": "Bóson Treinamentos",
    "tempo": "21 min",
    "ano": 2025,
    "topicos": [
     "t04-prog"
    ],
    "mostra": "Ver, iniciar, parar e habilitar serviços."
   },
   {
    "id": "ehXt4qN9XFY",
    "titulo": "Visualizador de Eventos do Windows",
    "canal": "Juninho da TI",
    "tempo": "13 min",
    "ano": 2023,
    "topicos": [
     "t04-prog",
     "t12-ferr"
    ],
    "mostra": "Onde o Windows registra erros e como ler esses registros."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFGD 2025, Téc. TI Infraestrutura",
    "numero": 27,
    "resumo": "Editor do Registro",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Remover pacote por completo",
    "pergunta": "No Ubuntu Server, deseja-se remover o pacote apache2 e também os arquivos de configuração dele. O comando é:",
    "opcoes": [
     "apt remove apache2",
     "dpkg -i apache2",
     "apt update apache2",
     "apt autoremove apache2 --keep",
     "apt purge apache2"
    ],
    "resposta": 4,
    "porque": "O remove deixa as configurações. O purge apaga tudo.",
    "fonte": [
     "educação",
     "Manual do Administrador Debian, apt",
     "https://debian-handbook.info/browse/pt-BR/stable/sect.apt-get.html"
    ]
   },
   {
    "resumo": "Evento de logon",
    "pergunta": "Investigando tentativas de invasão, um analista filtra, no log de Segurança do Windows, as FALHAS de logon. O identificador do evento é o:",
    "opcoes": [
     "514",
     "4625",
     "404",
     "4624",
     "4720"
    ],
    "resposta": 1,
    "porque": "4624 é logon com sucesso e 4720 é conta criada. 404 é código HTTP e 514 é a porta do syslog.",
    "fonte": [
     "oficial",
     "Microsoft Learn, evento 4625",
     "https://learn.microsoft.com/pt-br/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4625"
    ]
   },
   {
    "resumo": "Ativar serviço",
    "pergunta": "Em um servidor com systemd, o comando systemctl enable nginx, sem outras opções, faz com que o serviço:",
    "opcoes": [
     "seja iniciado agora, mas não após reiniciar",
     "seja reiniciado na hora",
     "seja instalado a partir do repositório",
     "mostre seus registros na tela",
     "passe a iniciar junto com o sistema, sem ser iniciado agora"
    ],
    "resposta": 4,
    "porque": "O enable vale para a inicialização. Para iniciar já, use start, ou enable --now para as duas coisas.",
    "fonte": [
     "educação",
     "Manual do Administrador Debian, systemd",
     "https://debian-handbook.info/browse/pt-BR/stable/unix-services.html"
    ]
   },
   {
    "resumo": "Registros de um serviço",
    "pergunta": "O comando que mostra, no journal do systemd, apenas as mensagens do serviço nginx é:",
    "opcoes": [
     "journalctl -k nginx",
     "systemctl start nginx",
     "journalctl -u nginx",
     "apt show nginx",
     "eventvwr nginx"
    ],
    "resposta": 2,
    "porque": "O -u filtra por unidade (unit). O -k mostra só as mensagens do kernel, e o eventvwr é do Windows.",
    "fonte": [
     "oficial",
     "Debian, manual do journalctl",
     "https://manpages.debian.org/bookworm/systemd/journalctl.1.en.html"
    ]
   },
   {
    "resumo": "Update e upgrade",
    "pergunta": "No Debian, os comandos apt update e apt upgrade servem, respectivamente, para:",
    "opcoes": [
     "atualizar a lista de pacotes e instalar as novas versões",
     "instalar as novas versões e atualizar a lista de pacotes",
     "atualizar o kernel e trocar a versão da distribuição",
     "remover pacotes e limpar o cache",
     "atualizar um pacote e atualizar todos"
    ],
    "resposta": 0,
    "porque": "O update só consulta os repositórios. Quem troca os programas pelas versões novas é o upgrade.",
    "fonte": [
     "educação",
     "Manual do Administrador Debian, apt",
     "https://debian-handbook.info/browse/pt-BR/stable/sect.apt-get.html"
    ]
   }
  ]
 },
 {
  "id": "t04-permwin",
  "nome": "Contas, permissões NTFS e compartilhamentos",
  "importancia": 7,
  "prioridade": "alta",
  "frase": "No Windows, a pasta compartilhada tem duas travas, a do compartilhamento e a do NTFS. Pela rede, vale a mais restritiva.",
  "tabela": {
   "titulo": "Permissões NTFS básicas",
   "colunas": [
    "Permissão",
    "O que deixa fazer"
   ],
   "linhas": [
    [
     "Leitura",
     "abrir e ver propriedades"
    ],
    [
     "Ler e executar",
     "leitura e rodar programas"
    ],
    [
     "Listar conteúdo",
     "ver os nomes na pasta"
    ],
    [
     "Gravação",
     "criar e alterar, sem apagar"
    ],
    [
     "Modificar",
     "ler, gravar, executar e apagar"
    ],
    [
     "Controle total",
     "tudo, e ainda mudar permissões e dono"
    ]
   ]
  },
  "exemplo": "<p>Beto está nos grupos Alunos (Leitura) e Monitores (Modificar). No NTFS as permissões <b>somam</b>, então ele tem <b>Modificar</b>. Agora alguém marca <b>Negar gravação</b> para Alunos. Beto deixa de gravar, porque negar vence, mesmo sendo monitor.</p>",
  "decorar": [
   "Pela rede, vale a mais restritiva entre NTFS e compartilhamento.",
   "No computador local, só vale o NTFS.",
   "Entre grupos, as permissões somam. Negar vence.",
   "$ no fim oculta o compartilhamento.",
   "SMB no Windows, Samba leva o SMB ao Linux, NFS entre Linux."
  ],
  "pegadinhas": [
   "Dizer que a permissão de compartilhamento protege quem está sentado na máquina.",
   "Dizer que gravação permite apagar. Quem inclui apagar é Modificar.",
   "FAT32 não tem permissão por usuário. Só NTFS e ReFS.",
   "Recriar a conta com o mesmo nome não recupera o acesso, por causa do SID."
  ],
  "figuras": [
   [
    1,
    "tab"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>Acesso pela rede: vence a menor</figcaption><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4.500 3.500-7 8-7s8 2.500 8 7\"/></svg><b>Ana</b><span>pela rede</span></div><div class=\"setas\"><div class=\"lin d vd\"><span>compartilhamento: controle total</span></div><div class=\"lin d am\"><span>NTFS: leitura</span></div><div class=\"lin e vm\"><span>resultado: só leitura</span></div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 6h6l2 2.500h10V19H3z\"/></svg><b>\\\\srv\\notas</b><span>pasta compartilhada</span></div></div></figure>"
   ]
  ],
  "explicacao": "<p>Uma <b>conta local</b> só existe naquele computador. Uma <b>conta de domínio</b> vale na rede toda. Cada conta tem um identificador interno, o <b>SID</b>. Se você apaga a conta ana e cria outra com o mesmo nome, o SID é novo e as permissões antigas não voltam.</p>\n\n<p>Em vez de dar permissão pessoa por pessoa, use <b>grupos</b>. Os embutidos mais citados são <b>Administradores</b> (tudo), <b>Usuários</b> (uso comum), <b>Convidados</b> e <b>Usuários da Área de Trabalho Remota</b>. O <b>UAC</b> é a janela que pede confirmação antes de uma ação de administrador, mesmo que você já seja um.</p>\n\n<p>As permissões do <b>NTFS</b> valem sempre, tanto no teclado quanto pela rede. Elas são <b>herdadas</b> da pasta de cima, e somadas quando a pessoa está em vários grupos. Mas <b>Negar vence Permitir</b>. Por isso negar só se usa em exceção.</p>\n\n<p>As permissões de <b>compartilhamento</b> são só três: Leitura, Alteração e Controle total, e valem <b>só pela rede</b>. Para quem acessa de longe, o sistema calcula as duas e aplica a <b>mais restritiva</b>. O costume é liberar no compartilhamento e controlar fino no NTFS.</p>\n\n<p>O caminho de rede se escreve no formato <b>UNC</b>: <code>\\\\servidor\\pasta</code>. Um <b>$</b> no fim esconde o compartilhamento, como em <code>\\\\srv\\backup$</code>, e o <code>C$</code> é o administrativo, criado pelo sistema. Para ligar uma letra à pasta: <code>net use Z: \\\\srv\\notas</code>.</p>\n<p>Comandos: <code>net user</code> contas, <code>net localgroup</code> grupos, <code>net share</code> compartilhamentos, <code>icacls</code> permissões, <code>takeown</code> toma posse.</p>\n\n<p>O protocolo do Windows para isso é o <b>SMB</b> (porta 445). No Linux, o <b>Samba</b> fala SMB e permite trocar arquivos com Windows, com a configuração em <code>/etc/samba/smb.conf</code>. Entre máquinas Linux, o comum é o <b>NFS</b>, com as pastas listadas em <code>/etc/exports</code>.</p>\n<p>Mover dentro do <b>mesmo volume NTFS</b> mantém as permissões. Copiar, ou mover para outro volume, herda as do destino. Ferramentas: <code>lusrmgr.msc</code> usuários locais e <code>secpol.msc</code> política de segurança local (não existem no Home).</p>\n<p><b>Acesso efetivo</b>, em Segurança avançada, mostra o resultado final para uma pessoa. O <b>SMBv1</b> é inseguro e deve ficar desligado. Foi a porta do WannaCry.</p>\n<p>Montar no Linux: <code>mount -t cifs //srv/notas /mnt</code>.</p>",
  "nomeCurto": "Permissões no Windows",
  "fontes": [
   [
    "oficial",
    "Microsoft Learn, permissões ao copiar e mover",
    "https://learn.microsoft.com/pt-br/troubleshoot/windows-client/windows-security/permissions-on-copying-moving-files"
   ],
   [
    "oficial",
    "Microsoft Learn, icacls",
    "https://learn.microsoft.com/pt-br/windows-server/administration/windows-commands/icacls"
   ],
   [
    "oficial",
    "Microsoft Learn, ordem das permissões",
    "https://learn.microsoft.com/pt-br/windows/win32/secauthz/order-of-aces-in-a-dacl"
   ],
   [
    "oficial",
    "Microsoft Learn, SID",
    "https://learn.microsoft.com/pt-br/windows-server/identity/ad-ds/manage/understand-security-identifiers"
   ],
   [
    "oficial",
    "Microsoft Learn, compartilhamento e NTFS",
    "https://learn.microsoft.com/pt-br/previous-versions/windows/it-pro/windows-server-2003/cc780823(v=ws.10)"
   ],
   [
    "oficial",
    "Microsoft Learn, UAC",
    "https://learn.microsoft.com/pt-br/windows/security/application-security/application-control/user-account-control/"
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
    "SMB",
    "protocolo de compartilhamento de arquivos do Windows",
    "t07-compart"
   ],
   [
    "NFS",
    "protocolo de compartilhamento de arquivos comum no Linux",
    "t07-compart"
   ]
  ],
  "videos": [
   {
    "id": "cUdKftGzK58",
    "titulo": "Permissões NTFS e de compartilhamento",
    "canal": "Leonardo Duarte",
    "tempo": "15 min",
    "ano": 2020,
    "topicos": [
     "t04-permwin"
    ],
    "mostra": "A diferença entre as duas e o que acontece quando se juntam."
   }
  ],
  "jaCaiu": [],
  "criados": [
   {
    "resumo": "Mover e copiar no NTFS",
    "pergunta": "Um arquivo foi MOVIDO de uma pasta para outra dentro do mesmo volume NTFS. Em relação às permissões explícitas do arquivo, elas:",
    "opcoes": [
     "são apagadas, e todos passam a ter acesso",
     "são convertidas em permissões de compartilhamento",
     "são trocadas pelas da pasta de destino",
     "são mantidas",
     "passam a valer só para o administrador"
    ],
    "resposta": 3,
    "porque": "Mover no mesmo volume só muda o endereço. Copiar, ou mover para outro volume, cria um arquivo novo, que herda do destino.",
    "fonte": [
     "oficial",
     "Microsoft Learn, permissões ao copiar e mover",
     "https://learn.microsoft.com/pt-br/troubleshoot/windows-client/windows-security/permissions-on-copying-moving-files"
    ]
   },
   {
    "resumo": "Comandos de administração",
    "pergunta": "Um técnico precisa ver e alterar permissões NTFS de uma pasta pelo prompt de comando do Windows. O comando adequado é:",
    "opcoes": [
     "net share",
     "icacls",
     "sfc",
     "net user",
     "netstat"
    ],
    "resposta": 1,
    "porque": "icacls trata permissões NTFS, net share trata compartilhamentos e net user trata contas.",
    "fonte": [
     "oficial",
     "Microsoft Learn, icacls",
     "https://learn.microsoft.com/pt-br/windows-server/administration/windows-commands/icacls"
    ]
   },
   {
    "resumo": "Compartilhamento e NTFS juntos",
    "pergunta": "Uma pasta tem permissão de compartilhamento Leitura e permissão NTFS Modificar para o mesmo usuário. Ao acessar a pasta PELA REDE, ele poderá:",
    "opcoes": [
     "ler e modificar, porque o NTFS sempre vence",
     "apenas ler, porque vale a mais restritiva",
     "ter controle total, porque as duas se somam",
     "nada, porque há conflito",
     "apenas apagar arquivos"
    ],
    "resposta": 1,
    "porque": "Pela rede valem as duas, e a mais restritiva decide. No próprio computador, só o NTFS valeria e ele poderia modificar.",
    "fonte": [
     "oficial",
     "Microsoft Learn, compartilhamento e NTFS",
     "https://learn.microsoft.com/pt-br/previous-versions/windows/it-pro/windows-server-2003/cc780823(v=ws.10)"
    ]
   },
   {
    "resumo": "Conta recriada",
    "pergunta": "A conta \"maria\" foi excluída por engano e o administrador criou outra com o mesmo nome e a mesma senha. Os acessos às pastas não voltaram porque:",
    "opcoes": [
     "a senha precisa ser diferente",
     "o Windows proíbe nomes repetidos",
     "a nova conta só funciona após 24 horas",
     "as permissões do NTFS vencem a cada troca de senha",
     "a nova conta tem outro SID, e as permissões apontam para o SID antigo"
    ],
    "resposta": 4,
    "porque": "O Windows identifica a conta pelo SID, que é único. O nome é só um rótulo.",
    "fonte": [
     "oficial",
     "Microsoft Learn, SID",
     "https://learn.microsoft.com/pt-br/windows-server/identity/ad-ds/manage/understand-security-identifiers"
    ]
   },
   {
    "resumo": "Negar e permitir",
    "pergunta": "Uma usuária está em dois grupos. Na mesma pasta, um grupo recebeu Permitir Gravação e o outro recebeu Negar Gravação, ambas de forma explícita. O resultado é que ela:",
    "opcoes": [
     "grava, porque as permissões somam",
     "grava apenas pela rede",
     "não grava, porque a negação é avaliada antes",
     "grava apenas se for a dona da pasta",
     "passa a ter Controle total"
    ],
    "resposta": 2,
    "porque": "Entre permissões explícitas, as de negação são lidas primeiro, então a gravação é bloqueada.",
    "fonte": [
     "oficial",
     "Microsoft Learn, ordem das permissões",
     "https://learn.microsoft.com/pt-br/windows/win32/secauthz/order-of-aces-in-a-dacl"
    ]
   }
  ]
 },
 {
  "id": "t04-virt",
  "nome": "Virtualização e contêineres",
  "importancia": 7,
  "prioridade": "alta",
  "frase": "A virtualização faz um computador físico se comportar como vários. O contêiner é mais leve, porque divide o mesmo kernel.",
  "tabela": {
   "titulo": "VM e contêiner",
   "colunas": [
    "",
    "Máquina virtual",
    "Contêiner"
   ],
   "linhas": [
    [
     "Leva",
     "sistema completo",
     "programa e bibliotecas"
    ],
    [
     "Kernel",
     "próprio",
     "o do hospedeiro"
    ],
    [
     "Tamanho",
     "gigabytes",
     "megabytes"
    ],
    [
     "Início",
     "minutos",
     "segundos"
    ],
    [
     "Isolamento",
     "forte",
     "menor"
    ],
    [
     "Exemplos",
     "Hyper-V, ESXi, KVM",
     "Docker, Podman, LXC"
    ]
   ]
  },
  "exemplo": "<p>Um sistema antigo só roda em Windows Server 2008. Em vez de manter uma máquina velha, o técnico cria uma <b>VM</b> isolada da rede externa. Não daria com contêiner em um hospedeiro Linux, porque o contêiner usa o kernel de quem hospeda.</p>",
  "decorar": [
   "Tipo 1 direto no hardware, tipo 2 sobre um sistema.",
   "Tipo 1: ESXi, Hyper-V, Xen, KVM. Tipo 2: VirtualBox, VMware Workstation.",
   "Contêiner divide o kernel do hospedeiro.",
   "Snapshot não é backup.",
   "Ative VT-x ou AMD-V no setup."
  ],
  "pegadinhas": [
   "Dizer que Hyper-V é tipo 2 porque se instala no Windows. Ele fica abaixo do Windows, é tipo 1.",
   "Dizer que contêiner tem sistema operacional completo.",
   "Dizer que virtualizar elimina o ponto único de falha. Sem cluster, ele aumenta o estrago.",
   "Trocar host (física) com guest (virtual)."
  ],
  "figuras": [
   [
    1,
    "<figure class=\"fig\"><figcaption>Tipo 1, tipo 2 e contêiner</figcaption><div class=\"cards\"><div class=\"cd \"><b>Tipo 1</b><div class=\"pilha\"><div class=\"vd\"><b>VMs</b><span><em>VM</em><em>VM</em></span></div><div class=\"am\"><b>Hipervisor</b><span></span></div><div class=\"cz\"><b>Hardware</b><span></span></div></div></div><div class=\"cd \"><b>Tipo 2</b><div class=\"pilha\"><div class=\"vd\"><b>VMs</b><span><em>VM</em><em>VM</em></span></div><div class=\"am\"><b>Hipervisor</b><span></span></div><div class=\"rx\"><b>Sistema comum</b><span></span></div><div class=\"cz\"><b>Hardware</b><span></span></div></div></div><div class=\"cd \"><b>Contêiner</b><div class=\"pilha\"><div class=\"vd\"><b>Contêineres</b><span><em>app</em><em>app</em></span></div><div class=\"am\"><b>Motor (Docker)</b><span></span></div><div class=\"rx\"><b>Um só sistema</b><span><em>kernel</em></span></div><div class=\"cz\"><b>Hardware</b><span></span></div></div></div></div></figure>"
   ],
   [
    1,
    "tab"
   ]
  ],
  "explicacao": "<p>Um servidor físico costuma passar o dia usando 10% da capacidade. Com <b>virtualização</b>, você roda vários servidores <b>virtuais</b> nele, cada um com seu sistema, isolados. A máquina física é o <b>hospedeiro</b> (host) e a virtual é a <b>convidada</b> (guest).</p>\n\n<p>Quem divide o hardware é o <b>hipervisor</b>. O de <b>tipo 1</b> (bare metal) roda <b>direto no hardware</b>: mais rápido, usado em data center. O de <b>tipo 2</b> (hospedado) é um programa <b>sobre</b> um sistema comum: bom para testes.</p>\n\n<p>As vantagens: melhor uso do hardware, menos energia, <b>isolamento</b> (uma VM infectada não atinge a outra), criação rápida e facilidade para mover. O <b>snapshot</b> guarda o estado da VM em um instante, ótimo antes de uma atualização. Mas <b>snapshot não é backup</b>, porque depende do disco original. O risco: se o hospedeiro cai, caem todas.</p>\n\n<p>Por isso existem <b>cluster</b> e <b>alta disponibilidade</b>: vários hospedeiros, e se um falha as VMs sobem em outro. A <b>migração ao vivo</b> (vMotion, Live Migration) move uma VM ligada sem parar.</p>\n\n<p>O <b>contêiner</b> não leva um sistema inteiro. Leva só o programa e suas bibliotecas, e usa o <b>kernel do hospedeiro</b>. Por isso ocupa megabytes, e não gigabytes, e inicia em segundos. O mais conhecido é o <b>Docker</b>. Para controlar centenas deles, usa-se o <b>Kubernetes</b>.</p>\n<p>Redes da VM: <b>bridge</b> (aparece na rede como uma máquina a mais), <b>NAT</b> (sai pelo IP do hospedeiro) e <b>host-only</b> (só conversa com o hospedeiro). <b>Virtualização total</b>: o convidado não sabe que é virtual. <b>Paravirtualização</b>: o convidado é adaptado e coopera com o hipervisor.</p>\n<p><b>P2V</b> converte máquina física em virtual. <b>Thin provisioning</b> só ocupa o disco conforme o uso. <b>VDI</b> é a virtualização da área de trabalho: o usuário usa um terminal simples e o sistema roda no servidor.</p>\n<p>Discos virtuais: <b>VHDX</b> (Hyper-V), <b>VMDK</b> (VMware), <b>VDI</b> (VirtualBox), <b>QCOW2</b> (KVM). No Docker, <b>imagem</b> é o modelo e <b>contêiner</b> é a imagem rodando. O <b>Dockerfile</b> é a receita.</p>\n<p><b>Proxmox VE</b> junta KVM e LXC em uma interface web. <b>Código aberto</b>: Xen, XenServer, KVM e VirtualBox. <b>Proprietários</b>: VMware ESXi e Hyper-V.</p>",
  "nomeCurto": "Virtualização",
  "fontes": [
   [
    "oficial",
    "VirtualBox, modos de rede",
    "https://www.virtualbox.org/manual/ch06.html"
   ],
   [
    "oficial",
    "Docker, imagens e contêineres",
    "https://docs.docker.com/get-started/docker-overview/"
   ],
   [
    "oficial",
    "Red Hat, hipervisor de tipo 1 e 2",
    "https://www.redhat.com/pt-br/topics/virtualization/what-is-a-hypervisor"
   ],
   [
    "oficial",
    "Microsoft Learn, Hyper-V",
    "https://learn.microsoft.com/pt-br/windows-server/virtualization/hyper-v/overview"
   ]
  ],
  "conferido": "27/12/2026",
  "videos": [
   {
    "id": "K756DRm2Vho",
    "titulo": "Máquina virtual e hypervisor",
    "canal": "Bóson Treinamentos",
    "tempo": "11 min",
    "ano": 2021,
    "topicos": [
     "t04-virt"
    ],
    "mostra": "O que é cada um e qual a relação entre eles."
   },
   {
    "id": "5uWEx1MfEdo",
    "titulo": "Contêineres e máquinas virtuais",
    "canal": "Descomplicando a TI",
    "tempo": "6 min",
    "ano": 2023,
    "topicos": [
     "t04-virt"
    ],
    "mostra": "As diferenças entre as duas formas de isolar sistemas."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FURG 2024, Técnico de TI Serviços de Rede",
    "numero": 11,
    "resumo": "vMotion e ESXi",
    "fapec": false
   },
   {
    "origem": "FURG 2024, Técnico de TI Serviços de Rede",
    "numero": 17,
    "resumo": "Máquinas virtuais no VMware",
    "fapec": false
   },
   {
    "origem": "IFPB 2019, Técnico em TI",
    "numero": 43,
    "resumo": "Vários sistemas em um computador",
    "fapec": false
   },
   {
    "origem": "FGV, DPE-RJ 2014, Téc. Superior Suporte",
    "numero": 56,
    "resumo": "Hypervisor bare metal de código aberto",
    "fapec": false
   }
  ],
  "criados": [
   {
    "resumo": "Rede da máquina virtual",
    "pergunta": "Uma máquina virtual precisa aparecer na rede local como se fosse mais um computador, com IP próprio dado pelo DHCP da rede. O modo de rede indicado é:",
    "opcoes": [
     "loopback",
     "bridge",
     "rede interna isolada",
     "NAT",
     "host-only"
    ],
    "resposta": 1,
    "porque": "No NAT ela sai pelo IP do hospedeiro. No host-only só conversa com ele.",
    "fonte": [
     "oficial",
     "VirtualBox, modos de rede",
     "https://www.virtualbox.org/manual/ch06.html"
    ]
   },
   {
    "resumo": "Imagem, contêiner e provisionamento",
    "pergunta": "Sobre virtualização e contêineres, analise as afirmativas:<br>I. No Docker, a imagem é o modelo e o contêiner é a imagem em execução.<br>II. Cada contêiner Docker carrega um kernel próprio, separado do hospedeiro.<br>III. No thin provisioning, o disco virtual ocupa espaço físico conforme é usado.<br>Está correto o que se afirma em:",
    "opcoes": [
     "I, apenas",
     "I e II, apenas",
     "I e III, apenas",
     "II e III, apenas",
     "I, II e III"
    ],
    "resposta": 2,
    "porque": "Contêineres compartilham o kernel do hospedeiro. Kernel próprio é da máquina virtual.",
    "fonte": [
     "oficial",
     "Docker, imagens e contêineres",
     "https://docs.docker.com/get-started/docker-overview/"
    ]
   },
   {
    "resumo": "Rede NAT no VirtualBox",
    "pergunta": "No VirtualBox, uma máquina virtual está no modo de rede NAT padrão. Nessa situação, ela:",
    "opcoes": [
     "não acessa a internet",
     "recebe IP da rede local como se fosse outro computador",
     "acessa a internet, mas não recebe conexões de fora sem redirecionamento de porta",
     "é acessada livremente por toda a rede",
     "só conversa com o hospedeiro"
    ],
    "resposta": 2,
    "porque": "O VirtualBox age como um roteador à frente da VM. Para ela aparecer na rede local, usa-se o modo bridge.",
    "fonte": [
     "oficial",
     "VirtualBox, modos de rede",
     "https://www.virtualbox.org/manual/ch06.html"
    ]
   },
   {
    "resumo": "Dados do contêiner",
    "pergunta": "Um contêiner Docker gravou arquivos dentro dele mesmo, sem usar volume. Se o contêiner for removido, esses arquivos:",
    "opcoes": [
     "são perdidos",
     "passam para a imagem original",
     "ficam guardados no Docker Hub",
     "são copiados para o próximo contêiner",
     "viram uma máquina virtual"
    ],
    "resposta": 0,
    "porque": "Mudanças fora do armazenamento persistente somem com o contêiner. Para manter dados, usa-se um volume.",
    "fonte": [
     "oficial",
     "Docker, imagens e contêineres",
     "https://docs.docker.com/get-started/docker-overview/"
    ]
   },
   {
    "resumo": "Tipo do Hyper-V",
    "pergunta": "Com o Hyper-V ativado, o hipervisor funciona:",
    "opcoes": [
     "como um programa comum do Windows, o que o torna de tipo 2",
     "dentro do navegador",
     "apenas em computadores sem processador de 64 bits",
     "direto sobre o hardware, com o Windows acima dele, o que o torna de tipo 1",
     "como um contêiner que divide o kernel"
    ],
    "resposta": 3,
    "porque": "Embora seja ativado pelo Windows, o Hyper-V passa a ficar abaixo dele. O VirtualBox é exemplo de tipo 2.",
    "fonte": [
     "oficial",
     "Microsoft Learn, Hyper-V",
     "https://learn.microsoft.com/pt-br/windows-server/virtualization/hyper-v/overview"
    ]
   }
  ]
 },
 {
  "id": "t04-dominio",
  "nome": "Domínio, Active Directory, LDAP e políticas",
  "importancia": 9,
  "prioridade": "alta",
  "frase": "No domínio, as contas ficam em um servidor central, então a pessoa usa o mesmo login em qualquer máquina e as regras valem para todas.",
  "sequencia": {
   "titulo": "Login com Kerberos, simplificado",
   "atores": [
    "Você",
    "Controlador de domínio",
    "Servidor de arquivos"
   ],
   "msgs": [
    [
     0,
     1,
     "sou a ana, prove que sei a senha"
    ],
    [
     1,
     0,
     "tíquete principal (TGT)"
    ],
    [
     0,
     1,
     "quero falar com o servidor de arquivos"
    ],
    [
     1,
     0,
     "tíquete para ele"
    ],
    [
     0,
     2,
     "aqui está o tíquete"
    ],
    [
     2,
     0,
     "acesso liberado"
    ]
   ]
  },
  "exemplo": "<p>Laboratório com 50 PCs. Com AD: os 50 entram no domínio, as contas dos alunos são criadas uma vez, uma <b>GPO</b> na OU Laboratórios bloqueia o painel de controle e mapeia a unidade Z:, e o <b>perfil móvel</b> leva a área de trabalho do aluno. Entrou máquina nova? Basta colocá-la na OU.</p>",
  "decorar": [
   "DC guarda as contas do domínio.",
   "LDAP 389, LDAPS 636, Kerberos 88.",
   "Floresta, árvore, domínio, OU.",
   "GPO: local, site, domínio, OU. A última vence.",
   "Kerberos usa tíquetes e tolera 5 minutos de diferença no relógio."
  ],
  "pegadinhas": [
   "Dizer que LDAP é um banco ou um produto da Microsoft. É um protocolo aberto.",
   "Confundir OU (para organizar e aplicar GPO) com grupo (para dar permissão).",
   "Dizer que o AD funciona sem DNS. Ele depende do DNS para achar o controlador.",
   "gpupdate aplica, gpresult mostra."
  ],
  "figuras": [
   [
    0,
    "<figure class=\"fig\"><figcaption>Grupo de trabalho e domínio</figcaption><div class=\"cards\"><div class=\"cd am\"><b>Grupo de trabalho</b>contas em cada máquina<br>sem controle central<br>bom até umas 10 máquinas</div><div class=\"cd vd\"><b>Domínio</b>contas em um lugar só<br>regras aplicadas a todos<br>login em qualquer máquina</div></div></figure>"
   ],
   [
    3,
    "<figure class=\"fig\"><figcaption>A estrutura do AD</figcaption><svg class=\"arv\" viewBox=\"0 0 420 270\" role=\"img\" aria-label=\"Árvore: , domínio, OUs, objetos\"><path class=\"s\" d=\"M235 42C235 64 235 62 235 84\"/><path class=\"\" d=\"M235 116C235 138 130 136 130 158\"/><path class=\"s\" d=\"M235 116C235 138 235 136 235 158\"/><path class=\"\" d=\"M235 116C235 138 340 136 340 158\"/><path class=\"s\" d=\"M235 190C235 212 185 210 185 232\"/><path class=\"\" d=\"M235 190C235 212 285 210 285 232\"/><text class=\"nv\" x=\"0\" y=\"31\"></text><g class=\"s\"><rect x=\"190\" y=\"10\" width=\"90\" height=\"32\" rx=\"7\"/><text x=\"235\" y=\"31\" text-anchor=\"middle\">floresta</text></g><text class=\"nv\" x=\"0\" y=\"105\">domínio</text><g class=\"s\"><rect x=\"194.5\" y=\"84\" width=\"81\" height=\"32\" rx=\"7\"/><text x=\"235\" y=\"105\" text-anchor=\"middle\">ufms.br</text></g><text class=\"nv\" x=\"0\" y=\"179\">OUs</text><g class=\"\"><rect x=\"94\" y=\"158\" width=\"72\" height=\"32\" rx=\"7\"/><text x=\"130\" y=\"179\" text-anchor=\"middle\">Alunos</text></g><g class=\"s\"><rect x=\"181\" y=\"158\" width=\"108\" height=\"32\" rx=\"7\"/><text x=\"235\" y=\"179\" text-anchor=\"middle\">Servidores</text></g><g class=\"\"><rect x=\"313\" y=\"158\" width=\"54\" height=\"32\" rx=\"7\"/><text x=\"340\" y=\"179\" text-anchor=\"middle\">Labs</text></g><text class=\"nv\" x=\"0\" y=\"253\">objetos</text><g class=\"s\"><rect x=\"162.5\" y=\"232\" width=\"45\" height=\"32\" rx=\"7\"/><text x=\"185\" y=\"253\" text-anchor=\"middle\">ana</text></g><g class=\"\"><rect x=\"240\" y=\"232\" width=\"90\" height=\"32\" rx=\"7\"/><text x=\"285\" y=\"253\" text-anchor=\"middle\">PC-TI-01</text></g></svg></figure>"
   ],
   [
    5,
    "seq"
   ]
  ],
  "explicacao": "<p>Em um <b>grupo de trabalho</b>, cada computador cuida das próprias contas. Com 5 máquinas, tudo bem. Com 50, uma troca de senha precisa ser feita 50 vezes. No <b>domínio</b>, existe um servidor que guarda as contas, o <b>controlador de domínio (DC)</b>, e todos perguntam a ele.</p>\n\n<p>O <b>serviço de diretório</b> é um banco de dados hierárquico, como uma lista telefônica da organização: pessoas, computadores, grupos, impressoras. O da Microsoft é o <b>Active Directory (AD DS)</b>. O protocolo para consultar diretórios é o <b>LDAP</b> (porta 389, ou 636 com TLS). No Linux há o <b>OpenLDAP</b> e o <b>Samba 4</b>, que age como controlador de domínio compatível com o AD.</p>\n<p><b>Microsoft Entra ID</b> (antigo Azure AD) é o diretório na nuvem.</p>\n\n<p>O AD se organiza em níveis. A <b>floresta</b> reúne árvores, a <b>árvore</b> reúne domínios com nome em comum (ufms.br, ti.ufms.br) e o <b>domínio</b> contém <b>unidades organizacionais (OU)</b>, que são pastas para arrumar usuários e computadores por setor.</p>\n<p><b>DN</b> (Distinguished Name) é o caminho completo e único do objeto no diretório: <code>CN=Ana,OU=TI,DC=ufms,DC=br</code>. CN é o nome, OU a unidade organizacional e DC as partes do domínio.</p>\n\n<p>A autenticação usa o <b>Kerberos</b> (porta 88). Você digita a senha uma vez e recebe um <b>tíquete</b>, como a pulseira de um evento. Depois mostra o tíquete a cada serviço, sem digitar de novo. É o <b>login único</b> (SSO). Como o tíquete tem horário, relógios com mais de <b>5 minutos</b> de diferença fazem o login falhar.</p>\n<p><b>RADIUS</b> centraliza login de rede (Wi-Fi, VPN). <b>TACACS+</b> é parecido, da Cisco. Ambos fazem <b>AAA</b>: autenticação, autorização e auditoria.</p>\n\n<p>As regras são distribuídas por <b>políticas de grupo (GPO)</b>: exigir senha forte, bloquear pendrive, mapear unidade de rede, instalar programa, definir papel de parede. A ordem é <b>local, site, domínio e OU</b> (LSDO). Se houver conflito, vence a <b>última aplicada</b>, a da OU. <code>gpupdate /force</code> aplica na hora e <code>gpresult /r</code> mostra o que valeu.</p>\n<p><b>Site</b> do AD representa um <b>local físico</b> (campus, filial). Serve para controlar a <b>replicação</b> entre controladores e poupar o link lento. OU é organização lógica, site é geografia.</p>\n\n<p>Com <b>perfil móvel</b> (roaming profile), a área de trabalho e as configurações ficam no servidor e seguem a pessoa para qualquer máquina.</p>\n<p>Um domínio deve ter <b>dois ou mais DCs</b>. Eles se replicam, e se um cair o outro atende. <b>Catálogo global</b> guarda um resumo dos objetos de toda a floresta. <b>RODC</b> é um DC só de leitura, para filiais.</p>\n<p><b>Relação de confiança</b> permite que usuários de um domínio usem recursos de outro. Ferramentas: <code>dsa.msc</code> usuários e computadores, <code>gpmc.msc</code> políticas.</p>",
  "nomeCurto": "Domínio e diretório",
  "fontes": [
   [
    "oficial",
    "RFC 4514, nomes no LDAP",
    "https://www.rfc-editor.org/rfc/rfc4514"
   ],
   [
    "oficial",
    "Microsoft Learn, sites do Active Directory",
    "https://learn.microsoft.com/pt-br/windows-server/identity/ad-ds/plan/understanding-active-directory-site-topology"
   ],
   [
    "oficial",
    "RFC 4511, LDAP",
    "https://www.rfc-editor.org/rfc/rfc4511"
   ],
   [
    "oficial",
    "RFC 4120, Kerberos",
    "https://www.rfc-editor.org/rfc/rfc4120"
   ],
   [
    "oficial",
    "Microsoft Learn, ordem das políticas de grupo",
    "https://learn.microsoft.com/pt-br/windows-server/identity/ad-ds/manage/group-policy/group-policy-processing"
   ],
   [
    "oficial",
    "Microsoft Learn, Active Directory",
    "https://learn.microsoft.com/pt-br/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview"
   ],
   [
    "oficial",
    "Microsoft Learn, ingresso no domínio",
    "https://learn.microsoft.com/pt-br/windows-server/identity/ad-ds/manage/join-computer-to-domain"
   ],
   [
    "oficial",
    "Microsoft Learn, problemas ao ingressar no domínio",
    "https://learn.microsoft.com/en-us/troubleshoot/windows-server/active-directory/active-directory-domain-join-troubleshooting-guidance"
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
   ]
  ],
  "videos": [
   {
    "id": "VUZtqqeRfsA",
    "titulo": "O que é o Active Directory",
    "canal": "TI Ninja",
    "tempo": "25 min",
    "ano": 2025,
    "topicos": [
     "t04-dominio"
    ],
    "mostra": "Para que serve o domínio e o que muda na administração da rede.",
    "falta": "florestas e LDAP"
   },
   {
    "id": "l8BwMlPRMF8",
    "titulo": "O que é LDAP",
    "canal": "Mateus Muller",
    "tempo": "21 min",
    "ano": 2019,
    "topicos": [
     "t04-dominio"
    ],
    "mostra": "O protocolo de diretório e a autenticação com ele."
   },
   {
    "id": "GORU-fc0viA",
    "titulo": "Como configurar GPO",
    "canal": "Leandro Santos",
    "tempo": "13 min",
    "ano": 2025,
    "topicos": [
     "t04-dominio"
    ],
    "mostra": "Políticas de grupo na prática, no Windows Server."
   }
  ],
  "jaCaiu": [
   {
    "origem": "FAPEC, UFGD 2025, Téc. TI Suporte",
    "numero": 50,
    "resumo": "Gerenciar 50 computadores",
    "fapec": true
   }
  ],
  "criados": [
   {
    "resumo": "Interpretar um DN",
    "pergunta": "No diretório LDAP, um usuário tem o nome CN=Ana,OU=TI,DC=ufms,DC=br. O trecho OU=TI indica:",
    "opcoes": [
     "o país do domínio",
     "a senha criptografada do usuário",
     "o nome do controlador de domínio",
     "a unidade organizacional em que o objeto está",
     "o grupo de administradores do servidor"
    ],
    "resposta": 3,
    "porque": "CN é o nome comum, OU a unidade organizacional e DC as partes do domínio, aqui ufms.br.",
    "fonte": [
     "oficial",
     "RFC 4514, nomes no LDAP",
     "https://www.rfc-editor.org/rfc/rfc4514"
    ]
   },
   {
    "resumo": "Filial com link lento",
    "pergunta": "Uma universidade tem um campus distante, ligado por um link lento, e quer controlar o horário da replicação do Active Directory. O recurso adequado é:",
    "opcoes": [
     "desativar o DNS do campus",
     "criar uma pasta compartilhada no campus",
     "criar um site do AD para o campus",
     "transformar as OUs em grupos de distribuição",
     "criar uma nova conta de administrador"
    ],
    "resposta": 2,
    "porque": "Site representa local físico e controla a replicação. OU é apenas organização lógica.",
    "fonte": [
     "oficial",
     "Microsoft Learn, sites do Active Directory",
     "https://learn.microsoft.com/pt-br/windows-server/identity/ad-ds/plan/understanding-active-directory-site-topology"
    ]
   },
   {
    "resumo": "Conflito de políticas",
    "pergunta": "Uma GPO ligada ao domínio define papel de parede azul, e outra, ligada à OU do setor, define verde. Sem imposição nem bloqueio de herança, os usuários do setor terão papel de parede:",
    "opcoes": [
     "azul, porque o domínio sempre vence",
     "azul, porque a política do domínio é aplicada por último",
     "verde, porque a OU é aplicada primeiro",
     "verde, porque a política da OU é aplicada por último",
     "nenhum, porque as políticas se anulam"
    ],
    "resposta": 3,
    "porque": "A ordem é local, site, domínio e OU. No conflito, vale a última aplicada.",
    "fonte": [
     "oficial",
     "Microsoft Learn, ordem das políticas de grupo",
     "https://learn.microsoft.com/pt-br/windows-server/identity/ad-ds/manage/group-policy/group-policy-processing"
    ]
   },
   {
    "resumo": "Relógio fora de hora",
    "pergunta": "Um computador do domínio está com o relógio 20 minutos adiantado e o usuário não consegue autenticar. A explicação é que:",
    "opcoes": [
     "o LDAP só funciona em horário comercial",
     "o Kerberos aceita só uma pequena diferença de horário",
     "o DHCP bloqueia relógios adiantados",
     "a GPO apaga contas com hora errada",
     "o DNS exige horário de verão"
    ],
    "resposta": 1,
    "porque": "Os tíquetes têm carimbo de tempo, e a tolerância usual é de 5 minutos. Isso evita o reuso de tíquetes capturados.",
    "fonte": [
     "oficial",
     "RFC 4120, Kerberos",
     "https://www.rfc-editor.org/rfc/rfc4120"
    ]
   },
   {
    "resumo": "Domínio não encontrado",
    "pergunta": "Um computador acessa a internet, mas, ao ingressar no domínio, aparece a mensagem de que o controlador não foi encontrado. A primeira configuração a conferir é:",
    "opcoes": [
     "o papel de parede do usuário",
     "a resolução do monitor",
     "o tamanho do arquivo de paginação",
     "o idioma do teclado",
     "o servidor DNS usado pelo computador"
    ],
    "resposta": 4,
    "porque": "O computador acha o controlador por registros no DNS do domínio. Com um DNS público, a internet abre, mas o domínio não aparece.",
    "fonte": [
     "oficial",
     "Microsoft Learn, problemas ao ingressar no domínio",
     "https://learn.microsoft.com/en-us/troubleshoot/windows-server/active-directory/active-directory-domain-join-troubleshooting-guidance"
    ]
   }
  ]
 },
 {
  "id": "t04-remoto",
  "nome": "Acesso remoto",
  "importancia": 6,
  "prioridade": "média",
  "frase": "SSH dá o terminal, RDP dá a tela do Windows e VNC mostra a tela de qualquer sistema. Todos precisam de proteção.",
  "tabela": {
   "titulo": "Formas de acesso remoto",
   "colunas": [
    "Forma",
    "Porta",
    "O que dá",
    "Criptografado"
   ],
   "linhas": [
    [
     "SSH",
     "22",
     "terminal, cópia, túnel",
     "sim"
    ],
    [
     "Telnet",
     "23",
     "terminal",
     "não, evitar"
    ],
    [
     "RDP",
     "3389",
     "tela do Windows",
     "sim"
    ],
    [
     "VNC",
     "5900",
     "tela de qualquer sistema",
     "depende, use túnel"
    ],
    [
     "WinRM",
     "5985 e 5986",
     "PowerShell remoto",
     "sim, por TLS na 5986 e, no domínio, na própria mensagem na 5985"
    ],
    [
     "AnyDesk, TeamViewer",
     "saída pela internet",
     "tela, sem abrir porta",
     "sim"
    ]
   ]
  },
  "exemplo": "<p>Usuária em Corumbá não consegue configurar a impressora. O técnico usa a <b>Assistência Rápida</b>, porque os dois precisam ver a mesma tela e ela pode autorizar cada passo. Para reiniciar um serviço no servidor à noite, ele usa <b>SSH</b>, sem tela.</p>",
  "decorar": [
   "SSH 22, Telnet 23, RDP 3389, VNC 5900.",
   "Telnet manda a senha em texto claro.",
   "Chave pública no servidor, privada com você.",
   "mstsc abre o cliente RDP.",
   "Nada de RDP aberto direto na internet."
  ],
  "pegadinhas": [
   "Dizer que a chave privada vai para o servidor.",
   "Dizer que o Windows Home recebe conexão RDP. Ele só se conecta a outros.",
   "Dizer que RDP e Assistência Remota são iguais.",
   "Trocar 3389 (RDP) por 389 (LDAP). Um dígito muda tudo."
  ],
  "figuras": [
   [
    0,
    "tab"
   ],
   [
    1,
    "<figure class=\"fig\"><figcaption>Entrar com chave</figcaption><div class=\"lig\"><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"8\" cy=\"12\" r=\"4\"/><path d=\"M12 12h9M18 12v4M15 12v3\"/></svg><b>Seu PC</b><span>guarda a privada</span></div><div class=\"setas\"><div class=\"lin d \"><span>sou a ana</span></div><div class=\"lin e am\"><span>prove: assine este desafio</span></div><div class=\"lin d vd\"><span>assinado com a privada</span></div><div class=\"lin e vd\"><span>confere com a pública, pode entrar</span></div></div><div class=\"no\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><b>Servidor</b><span>tem a pública</span></div></div><p class=\"leg\">A chave privada nunca viaja pela rede.</p></figure>"
   ],
   [
    5,
    "<figure class=\"fig\"><figcaption>Caminho seguro</figcaption><div class=\"fluxo\"><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4.500 3.500-7 8-7s8 2.500 8 7\"/></svg><div><b>Técnico</b><span>em casa</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx vd\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"5\" y=\"11\" width=\"14\" height=\"9\" rx=\"1.5\"/><path d=\"M8 11V8a4 4 0 0 1 8 0v3\"/></svg><div><b>VPN com MFA</b><span>túnel</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx am\"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 5h18v14H3zM3 9.700h18M3 14.300h18M9 5v4.700M15 5v4.700M6 9.700v4.600M12 9.700v4.600M18 9.700v4.600M9 14.300V19M15 14.300V19\"/></svg><div><b>Firewall</b><span>3389 só pela VPN</span></div></div><i class=\"seta\" aria-hidden=\"true\"></i><div class=\"cx \"><svg class=\"ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 16.5h.01M12 6.5h5M12 16.5h5\"/></svg><div><b>Servidor</b><span>dentro da rede</span></div></div></div></figure>"
   ]
  ],
  "explicacao": "<p>Administrar de longe economiza viagem, mas abre uma porta. A primeira escolha é se você precisa de <b>texto</b> ou de <b>tela</b>.</p>\n\n<p>O <b>SSH</b> (porta 22) é o padrão no Linux e já existe no Windows. Ele criptografa tudo e pode entrar por senha ou por <b>par de chaves</b>. Você cria o par com <code>ssh-keygen</code>, deixa a <b>pública</b> no servidor (<code>~/.ssh/authorized_keys</code>) e guarda a <b>privada</b> só com você.</p>\n<p><b>Túnel SSH</b>: <code>ssh -L 8080:interno:80 ana@srv</code> leva uma porta interna até você.</p>\n\n<p>O <b>RDP</b> (porta 3389) é a Área de Trabalho Remota do Windows. O cliente é o <code>mstsc</code>. O computador que recebe precisa de edição Pro, Enterprise ou Server, do recurso ativado e de usuário autorizado. No Windows comum, quem está na frente da tela é bloqueado enquanto outro usa. Já a <b>Assistência Remota</b> e a Assistência Rápida mostram a <b>mesma</b> tela para os dois.</p>\n<p>Peça autorização antes de assumir a tela de alguém e registre no chamado.</p>\n\n<p>Deixar a porta 22 ou 3389 aberta na internet atrai robôs testando senha o dia inteiro. A receita segura: acessar por <b>VPN</b>, usar <b>MFA</b>, limitar quem pode, bloquear após tentativas e manter tudo atualizado.</p>\n<p>Configuração do SSH: <code>/etc/ssh/sshd_config</code>. Boas práticas: <code>PermitRootLogin no</code> e <code>PasswordAuthentication no</code>. Copiar por SSH: <code>scp arquivo ana@srv:/tmp</code> e <code>rsync</code>, que envia só o que mudou.</p>\n<p><b>screen</b> e <b>tmux</b> mantêm a sessão viva se a conexão cair. <b>iLO, iDRAC e IPMI</b> dão acesso ao servidor até desligado, pela placa de gerenciamento.</p>",
  "nomeCurto": "Acesso remoto",
  "fontes": [
   [
    "oficial",
    "OpenSSH, manual do sshd_config",
    "https://man.openbsd.org/sshd_config"
   ],
   [
    "educação",
    "Wikipédia em inglês, gerenciamento fora de banda",
    "https://en.wikipedia.org/wiki/Out-of-band_management"
   ],
   [
    "oficial",
    "Microsoft Learn, Área de Trabalho Remota",
    "https://learn.microsoft.com/pt-br/windows-server/remote/remote-desktop-services/remotepc/remote-desktop-allow-access"
   ],
   [
    "oficial",
    "Microsoft Learn, Assistência Rápida",
    "https://learn.microsoft.com/pt-br/windows/client-management/client-tools/quick-assist"
   ],
   [
    "oficial",
    "Microsoft Learn, segurança do WinRM",
    "https://learn.microsoft.com/pt-br/powershell/scripting/security/remoting/winrm-security"
   ],
   [
    "educação",
    "Manual do Administrador Debian, acesso remoto",
    "https://debian-handbook.info/browse/pt-BR/stable/sect.remote-login.html"
   ],
   [
    "concurso",
    "Estratégia Concursos, VPN e RDP",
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
    "SSH",
    "acesso protegido ao terminal de outro computador",
    "t07-ssh"
   ],
   [
    "Firewall",
    "filtro que libera ou bloqueia o tráfego de rede",
    "t11-defesa"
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
   ]
  ],
  "videos": [
   {
    "id": "C6QA733CI4w",
    "titulo": "Área de Trabalho Remota do Windows",
    "canal": "OTX Tecnologia",
    "tempo": "6 min",
    "ano": 2023,
    "topicos": [
     "t04-remoto"
    ],
    "mostra": "Como habilitar e usar a conexão."
   },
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
  "jaCaiu": [],
  "criados": [
   {
    "resumo": "Endurecer o SSH",
    "pergunta": "Para reduzir ataques de senha em um servidor Linux exposto na internet, o administrador edita o /etc/ssh/sshd_config. A configuração mais adequada é:",
    "opcoes": [
     "PermitRootLogin no e PasswordAuthentication no",
     "PermitEmptyPasswords yes e PasswordAuthentication no",
     "PermitRootLogin yes e PermitEmptyPasswords yes",
     "PasswordAuthentication yes e PermitEmptyPasswords yes",
     "PermitRootLogin yes e PasswordAuthentication yes"
    ],
    "resposta": 0,
    "porque": "Assim o root não entra direto e só se entra com chave. É preciso cadastrar a chave antes.",
    "fonte": [
     "oficial",
     "OpenSSH, manual do sshd_config",
     "https://man.openbsd.org/sshd_config"
    ]
   },
   {
    "resumo": "Servidor desligado a distância",
    "pergunta": "Um servidor travou e está sem sistema operacional ativo. O técnico, em casa, precisa ligá-lo e ver a tela de inicialização. O recurso que permite isso é:",
    "opcoes": [
     "o rsync",
     "a Área de Trabalho Remota do Windows",
     "a placa de gerenciamento, como iLO ou iDRAC",
     "o tmux",
     "o SSH com chave pública"
    ],
    "resposta": 2,
    "porque": "iLO, iDRAC e IPMI funcionam fora do sistema operacional. RDP e SSH precisam dele rodando.",
    "fonte": [
     "educação",
     "Wikipédia em inglês, gerenciamento fora de banda",
     "https://en.wikipedia.org/wiki/Out-of-band_management"
    ]
   },
   {
    "resumo": "Quem recebe conexão RDP",
    "pergunta": "Um usuário quer acessar de casa, pela Área de Trabalho Remota (RDP), um computador do setor. Para RECEBER a conexão, esse computador precisa:",
    "opcoes": [
     "ter uma edição como a Pro ou a Enterprise, com o recurso ativado",
     "ter o Windows Home atualizado",
     "estar com o Telnet ativado",
     "usar um cabo cruzado",
     "ter o mesmo papel de parede do cliente"
    ],
    "resposta": 0,
    "porque": "O Windows Home pode se conectar a outros, mas não funciona como host do RDP. O usuário também precisa estar autorizado.",
    "fonte": [
     "oficial",
     "Microsoft Learn, Área de Trabalho Remota",
     "https://learn.microsoft.com/pt-br/windows-server/remote/remote-desktop-services/remotepc/remote-desktop-allow-access"
    ]
   },
   {
    "resumo": "Ver a mesma tela",
    "pergunta": "Uma servidora precisa que o técnico veja a tela dela e mostre os passos, com os dois acompanhando ao mesmo tempo. No Windows, o recurso feito para isso é:",
    "opcoes": [
     "o SSH",
     "o Agendador de Tarefas",
     "o WSUS",
     "a Assistência Rápida",
     "o Hyper-V"
    ],
    "resposta": 3,
    "porque": "Na Assistência Rápida a pessoa compartilha a própria tela com quem ajuda. No RDP comum, quem está na frente do computador fica bloqueado.",
    "fonte": [
     "oficial",
     "Microsoft Learn, Assistência Rápida",
     "https://learn.microsoft.com/pt-br/windows/client-management/client-tools/quick-assist"
    ]
   },
   {
    "resumo": "Portas do WinRM",
    "pergunta": "O PowerShell remoto usa o WinRM. As portas padrão dele em HTTP e em HTTPS são, respectivamente:",
    "opcoes": [
     "80 e 443",
     "22 e 23",
     "5985 e 5986",
     "3389 e 5900",
     "389 e 636"
    ],
    "resposta": 2,
    "porque": "5985 é HTTP e 5986 é HTTPS. 3389 é do RDP, 5900 do VNC e 389 e 636 do LDAP.",
    "fonte": [
     "oficial",
     "Microsoft Learn, segurança do WinRM",
     "https://learn.microsoft.com/pt-br/powershell/scripting/security/remoting/winrm-security"
    ]
   }
  ]
 },
 {
  "id": "t04-nuvem",
  "nome": "Computação em nuvem: IaaS, PaaS e SaaS",
  "importancia": 8,
  "prioridade": "alta",
  "frase": "Na nuvem você aluga computação pela rede. IaaS dá a máquina, PaaS dá o ambiente e SaaS dá o programa pronto.",
  "tabela": {
   "titulo": "Modelos de serviço",
   "colunas": [
    "Modelo",
    "Para quem",
    "Exemplos"
   ],
   "linhas": [
    [
     "IaaS",
     "administrador de sistemas",
     "Amazon EC2, Azure VMs, Google Compute Engine"
    ],
    [
     "PaaS",
     "desenvolvedor",
     "Heroku, Google App Engine, Azure App Service"
    ],
    [
     "SaaS",
     "usuário final",
     "Gmail, Microsoft 365, Google Docs"
    ],
    [
     "FaaS (serverless)",
     "desenvolvedor",
     "AWS Lambda, Azure Functions"
    ]
   ]
  },
  "exemplo": "<p>A universidade usa Gmail institucional: <b>SaaS</b>. A equipe publica um site enviando só o código, sem ver o servidor: <b>PaaS</b>. Contrata uma VM Linux e instala o banco por conta própria: <b>IaaS</b>. Na matrícula o site sobe de 2 para 10 servidores e depois volta: <b>elasticidade</b>.</p>",
  "decorar": [
   "IaaS máquina, PaaS plataforma, SaaS programa.",
   "No IaaS, o sistema operacional é por sua conta.",
   "Pública, privada, híbrida e comunitária.",
   "Elasticidade cresce e diminui.",
   "Cinco características do NIST: sob demanda, rede, agrupamento, elasticidade, medição."
  ],
  "pegadinhas": [
   "Dizer que no SaaS o provedor responde por tudo, até pela sua senha fraca. O acesso é seu.",
   "Dizer que nuvem privada precisa estar no prédio da empresa. Pode ser hospedada fora.",
   "Dizer que no PaaS você atualiza o sistema operacional.",
   "Virtualização é a tecnologia, nuvem é o modelo de serviço. Não são sinônimos."
  ],
  "figuras": [
   [
    2,
    "<figure class=\"fig\"><figcaption>Quem cuida de cada parte</figcaption><table class=\"regra\"><tr><th>Camada</th><th>Local</th><th>IaaS</th><th>PaaS</th><th>SaaS</th></tr><tr><td>Dados e acesso</td><td class=\"x\">você</td><td class=\"x\">você</td><td class=\"x\">você</td><td class=\"x\">você</td></tr><tr><td>Aplicação</td><td class=\"x\">você</td><td class=\"x\">você</td><td class=\"x\">você</td><td>provedor</td></tr><tr><td>Ambiente e banco</td><td class=\"x\">você</td><td class=\"x\">você</td><td>provedor</td><td>provedor</td></tr><tr><td>Sistema operacional</td><td class=\"x\">você</td><td class=\"x\">você</td><td>provedor</td><td>provedor</td></tr><tr><td>Virtualização e servidor</td><td class=\"x\">você</td><td>provedor</td><td>provedor</td><td>provedor</td></tr><tr><td>Rede e prédio</td><td class=\"x\">você</td><td>provedor</td><td>provedor</td><td>provedor</td></tr></table><p class=\"leg\">Os dados e quem pode acessá-los são sempre sua responsabilidade.</p></figure>"
   ],
   [
    2,
    "tab"
   ],
   [
    4,
    "<figure class=\"fig\"><figcaption>Vertical e horizontal</figcaption><div class=\"cards\"><div class=\"cd am\"><b>Vertical (scale up)</b>a mesma máquina ganha mais CPU e memória<br>tem limite e pode exigir parada</div><div class=\"cd vd\"><b>Horizontal (scale out)</b>entram mais máquinas lado a lado<br>com balanceador na frente</div></div></figure>"
   ]
  ],
  "explicacao": "<p>Nuvem é usar computadores de outra empresa pela rede e pagar pelo uso, como energia elétrica. O <b>NIST</b> define cinco características: <b>autosserviço sob demanda</b>, <b>acesso amplo pela rede</b>, <b>agrupamento de recursos</b> (vários clientes no mesmo hardware), <b>elasticidade rápida</b> e <b>serviço medido</b>.</p>\n<p><b>Responsabilidade compartilhada</b>: o provedor cuida da segurança <b>da</b> nuvem, o cliente cuida da segurança <b>na</b> nuvem.</p>\n\n<p>A diferença entre os modelos é <b>quem cuida do quê</b>. Pense em pizza. No <b>IaaS</b> você recebe a cozinha e faz tudo. No <b>PaaS</b> recebe a massa pronta e só põe o recheio. No <b>SaaS</b> a pizza chega assada.</p>\n\n<p>Quanto a <b>quem usa</b>, há quatro modelos de implantação. <b>Pública</b>: aberta a qualquer cliente. <b>Privada</b>: só de uma organização, no prédio dela ou não. <b>Híbrida</b>: junta as duas, com dados sensíveis na privada e picos na pública. <b>Comunitária</b>: dividida por organizações com o mesmo interesse, como universidades.</p>\n\n<p>Dois termos se confundem. <b>Escalabilidade</b> é poder crescer. <b>Elasticidade</b> é crescer <b>e diminuir</b> automaticamente, conforme a demanda. Crescer pode ser <b>vertical</b> (máquina mais forte) ou <b>horizontal</b> (mais máquinas).</p>\n\n<p>Vantagens: sem investimento inicial, rapidez e alcance. Cuidados: depende da internet, o custo pode disparar, há risco de ficar preso a um fornecedor (<b>vendor lock-in</b>) e é preciso cumprir a LGPD.</p>\n<p><b>Região</b> é o local geográfico e <b>zona de disponibilidade</b> é um data center separado dentro dela. Armazenamento: <b>objeto</b> (S3, arquivos soltos), <b>bloco</b> (disco de uma VM) e <b>arquivo</b> (pasta compartilhada).</p>\n<p><b>CapEx</b> é investir em comprar. <b>OpEx</b> é a despesa mensal. A nuvem troca o primeiro pelo segundo. <b>Infraestrutura como código</b> (Terraform) descreve servidores em arquivos.</p>\n<p><b>Multicloud</b> usa vários provedores públicos. Não é o mesmo que híbrida.</p>",
  "nomeCurto": "Nuvem",
  "fontes": [
   [
    "oficial",
    "Microsoft Learn, responsabilidade compartilhada",
    "https://learn.microsoft.com/pt-br/azure/security/fundamentals/shared-responsibility"
   ],
   [
    "oficial",
    "Microsoft Learn, CapEx e OpEx",
    "https://learn.microsoft.com/pt-br/training/modules/describe-cloud-compute/6-describe-consumption-based-model"
   ],
   [
    "oficial",
    "NIST SP 800-145, definição de nuvem",
    "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf"
   ],
   [
    "oficial",
    "AWS, responsabilidade compartilhada",
    "https://aws.amazon.com/pt/compliance/shared-responsibility-model/"
   ],
   [
    "oficial",
    "Microsoft Azure, computação elástica",
    "https://azure.microsoft.com/pt-br/resources/cloud-computing-dictionary/what-is-elastic-computing"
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
    "id": "5czsMlRc7Wk",
    "titulo": "IaaS, PaaS e SaaS",
    "canal": "Dicionário de Informática",
    "tempo": "9 min",
    "ano": 2023,
    "topicos": [
     "t04-nuvem"
    ],
    "mostra": "Os três modelos de serviço em nuvem."
   }
  ],
  "jaCaiu": [],
  "criados": [
   {
    "resumo": "Responsabilidade compartilhada",
    "pergunta": "Um órgão contratou máquinas virtuais em nuvem no modelo IaaS. Segundo a responsabilidade compartilhada, cabe ao órgão:",
    "opcoes": [
     "manter o hipervisor atualizado",
     "trocar discos físicos com defeito",
     "cuidar da refrigeração dos servidores",
     "atualizar o sistema operacional das máquinas virtuais",
     "proteger o prédio do data center"
    ],
    "resposta": 3,
    "porque": "No IaaS, o provedor cuida da infraestrutura física e do hipervisor. Do sistema para cima é com o cliente.",
    "fonte": [
     "oficial",
     "Microsoft Learn, responsabilidade compartilhada",
     "https://learn.microsoft.com/pt-br/azure/security/fundamentals/shared-responsibility"
    ]
   },
   {
    "resumo": "CapEx e OpEx",
    "pergunta": "Ao trocar a compra de servidores por um serviço em nuvem pago por uso, a organização passa de:",
    "opcoes": [
     "despesa operacional (OpEx) para investimento de capital (CapEx)",
     "escalabilidade vertical para horizontal",
     "nuvem privada para nuvem híbrida",
     "multicloud para nuvem comunitária",
     "investimento de capital (CapEx) para despesa operacional (OpEx)"
    ],
    "resposta": 4,
    "porque": "CapEx é comprar o bem. OpEx é pagar todo mês pelo uso.",
    "fonte": [
     "oficial",
     "Microsoft Learn, CapEx e OpEx",
     "https://learn.microsoft.com/pt-br/training/modules/describe-cloud-compute/6-describe-consumption-based-model"
    ]
   },
   {
    "resumo": "Elasticidade",
    "pergunta": "No período de matrículas, um sistema em nuvem passa sozinho de 2 para 10 servidores e, depois, volta a 2. Essa característica é a:",
    "opcoes": [
     "comunitária",
     "elasticidade rápida",
     "virtualização aninhada",
     "portabilidade de dados",
     "alta coesão"
    ],
    "resposta": 1,
    "porque": "Elasticidade é aumentar e diminuir recursos conforme a demanda. É uma das cinco características da nuvem segundo o NIST.",
    "fonte": [
     "oficial",
     "NIST SP 800-145, definição de nuvem",
     "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf"
    ]
   },
   {
    "resumo": "Plataforma como serviço",
    "pergunta": "Uma equipe envia apenas o código do sistema, e o provedor cuida de servidores, sistema operacional e ambiente de execução. O modelo de serviço é o:",
    "opcoes": [
     "IaaS",
     "SaaS",
     "nuvem privada",
     "on-premises",
     "PaaS"
    ],
    "resposta": 4,
    "porque": "No PaaS o cliente controla só a aplicação. No IaaS ele também cuidaria do sistema operacional, e no SaaS só usaria um programa pronto.",
    "fonte": [
     "oficial",
     "NIST SP 800-145, definição de nuvem",
     "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf"
    ]
   },
   {
    "resumo": "Nuvem híbrida",
    "pergunta": "Um órgão mantém dados sigilosos em uma nuvem privada e usa uma nuvem pública para atender picos de acesso, com as duas integradas. O modelo de implantação é o:",
    "opcoes": [
     "híbrido",
     "comunitário",
     "público",
     "privado",
     "de software como serviço"
    ],
    "resposta": 0,
    "porque": "Híbrida é a união de duas ou mais nuvens distintas que trabalham juntas. Comunitária é a dividida por organizações com o mesmo interesse.",
    "fonte": [
     "oficial",
     "NIST SP 800-145, definição de nuvem",
     "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf"
    ]
   }
  ]
 }
];
