// Treino de memória: cartões do dia. Novos dias sempre no fim da lista. O "id" nunca muda, porque é a chave do progresso salvo.
// Cada cartão: { id, topico, tipo, p: pergunta, dica: gancho mostrado depois da resposta }
// escreva: r = respostas aceitas (a primeira é a mostrada). escolha: o = opções, r = índice da certa.
// ordem: o = itens na ordem certa. pares: o = [[esquerda, direita]].
// caderno = números das tabelas de caderno_memoria.md que ele copia antes do treino do dia.
window.MEMORIA = [
  { d: "2026-12-30", titulo: "Site e camadas", caderno: [1, 7], cartoes: [
    { id: "m001", topico: "t07-portas", tipo: "escreva", p: "Qual é a porta do HTTP, o site sem cadeado?", r: ["80"], dica: "HTTP é o 80, sem criptografia." },
    { id: "m002", topico: "t07-http", tipo: "pares", p: "Ligue cada método ao que ele faz.", o: [["GET", "busca a página"], ["HEAD", "busca só o cabeçalho"], ["POST", "envia dados, como um formulário"], ["DELETE", "remove"]], dica: "HEAD é cabeça: traz só o cabeçalho." },
    { id: "m003", topico: "t05-osi", tipo: "ordem", p: "Monte o modelo OSI, de baixo (1) para cima (7).", o: ["Física", "Enlace", "Rede", "Transporte", "Sessão", "Apresentação", "Aplicação"], dica: "Fui Encontrar Rita, Todo Sábado Ama Açaí." },
    { id: "m004", topico: "t07-http", tipo: "escreva", p: "O site abriu com cadeado. Qual porta foi usada?", r: ["443"], dica: "HTTPS é HTTP + TLS, na 443." },
    { id: "m005", topico: "t07-http", tipo: "pares", p: "Ligue cada família de código ao significado.", o: [["2xx", "deu certo"], ["3xx", "mudou de lugar"], ["4xx", "erro do cliente"], ["5xx", "erro do servidor"]], dica: "4 é erro seu, 5 é erro do servidor." },
    { id: "m006", topico: "t07-portas", tipo: "escolha", p: "HTTP, FTP, SMTP e DNS ficam em qual camada do TCP/IP?", o: ["Transporte", "Internet", "Aplicação", "Acesso à rede"], r: 2, dica: "Se a pessoa ou o programa usa direto, é Aplicação. No Transporte ficam TCP e UDP." },
    { id: "m007", topico: "t07-http", tipo: "escreva", p: "Você digitou um endereço que não existe no site. Qual código aparece?", r: ["404"], dica: "404: não encontrado. Começa com 4, erro do cliente." },
    { id: "m008", topico: "t07-http", tipo: "escolha", p: "Qual destes NÃO é um método HTTP?", o: ["PATCH", "OPTIONS", "CONNECT", "BODY"], r: 3, dica: "BODY e META são tags do HTML, não métodos." },
    { id: "m009", topico: "t07-http", tipo: "pares", p: "Ligue o código à situação.", o: [["200", "página entregue"], ["301", "mudou de vez"], ["403", "acesso recusado"], ["500", "o servidor falhou"]], dica: "O primeiro número já entrega a família." },
    { id: "m010", topico: "t05-osi", tipo: "pares", p: "Ligue a camada ao nome do dado nela.", o: [["Transporte", "segmento"], ["Rede", "pacote"], ["Enlace", "quadro"], ["Física", "bit"]], dica: "De cima para baixo: segmento, pacote, quadro, bit." }
  ] },
  { d: "2026-12-31", titulo: "E-mail", caderno: [2, 3], cartoes: [
    { id: "m011", topico: "t07-email", tipo: "escreva", p: "Qual é a porta padrão do SMTP, que envia o e-mail?", r: ["25"], dica: "SMTP: Sua Mensagem Tá Partindo, na 25." },
    { id: "m012", topico: "t07-email", tipo: "pares", p: "Ligue o protocolo ao que ele faz.", o: [["SMTP", "envia"], ["POP3", "baixa para o aparelho"], ["IMAP", "lê direto no servidor"]], dica: "Envio, baixo ou leio lá." },
    { id: "m013", topico: "t07-email", tipo: "escreva", p: "Qual é a porta do POP3, sem criptografia?", r: ["110"], dica: "POP3 é 110. A 25 é do SMTP, não confunda." },
    { id: "m014", topico: "t07-email", tipo: "escolha", p: "Bia recebe e-mails normalmente, mas não consegue enviar. Qual protocolo verificar?", o: ["IMAP", "SMTP", "POP3", "DNS"], r: 1, dica: "Enviar é com o SMTP." },
    { id: "m015", topico: "t07-email", tipo: "escreva", p: "Qual é a porta do IMAP, sem criptografia?", r: ["143"], dica: "POP3 110, IMAP 143." },
    { id: "m016", topico: "t07-dns", tipo: "escreva", p: "Qual registro do DNS indica o servidor que recebe o e-mail do domínio?", r: ["MX", "registro MX"], dica: "MX: M de mail." },
    { id: "m017", topico: "t07-email", tipo: "pares", p: "Ligue o protocolo à porta com criptografia.", o: [["SMTP", "587"], ["IMAP", "993"], ["POP3", "995"]], dica: "O SMTP também usa a 465." },
    { id: "m018", topico: "t07-email", tipo: "escolha", p: "Léo quer ver a mesma caixa de e-mail no celular e no computador, tudo igual. Qual usar?", o: ["SMTP", "POP3", "FTP", "IMAP"], r: 3, dica: "No IMAP a mensagem fica no servidor, então todos os aparelhos veem o mesmo." },
    { id: "m019", topico: "t07-email", tipo: "pares", p: "Ligue cada proteção contra e-mail falso.", o: [["SPF", "lista de servidores que podem enviar"], ["DKIM", "assinatura digital"], ["DMARC", "o que fazer quando a checagem falha"]], dica: "Lista, assinatura e decisão." },
    { id: "m020", topico: "t07-portas", tipo: "escolha", p: "Quais destes são protocolos da camada de Transporte?", o: ["SMTP e POP3", "IP e ICMP", "TCP e UDP", "FTP e TCP"], r: 2, dica: "No Transporte, guarde só TCP e UDP. FTP é de Aplicação." }
  ] },
  { d: "2027-01-01", titulo: "Agenda, DNS", caderno: [3], cartoes: [
    { id: "m021", topico: "t07-dns", tipo: "escreva", p: "Qual é a porta do DNS?", r: ["53"], dica: "DNS é 53, em UDP nas consultas comuns e em TCP nas respostas grandes e cópias de zona." },
    { id: "m022", topico: "t07-dns", tipo: "pares", p: "Ligue o registro ao que ele guarda.", o: [["A", "nome para IPv4"], ["AAAA", "nome para IPv6"], ["CNAME", "apelido de outro nome"], ["PTR", "IP para nome"]], dica: "A tem 1 letra, IPv4. AAAA tem 4 letras, IPv6, 4 vezes maior." },
    { id: "m023", topico: "t07-dns", tipo: "escolha", p: "O ping 8.8.8.8 responde, mas o ping www.ufms.br diz que não encontrou o host. O que falhou?", o: ["O cabo de rede", "O DHCP", "O DNS", "O roteador"], r: 2, dica: "Funciona pelo número e não pelo nome: o problema é a agenda, o DNS." },
    { id: "m024", topico: "t07-dns", tipo: "escreva", p: "Qual registro do DNS aponta um nome para um endereço IPv6?", r: ["AAAA", "registro AAAA", "quad A"], dica: "4 letras A: o IPv6 é 4 vezes maior que o IPv4." },
    { id: "m025", topico: "t07-dns", tipo: "escolha", p: "Qual é a função principal do DNS?", o: ["Traduzir nome em IP", "Distribuir IP às máquinas", "Traduzir IP em endereço MAC", "Criptografar o site"], r: 0, dica: "Distribuir IP é DHCP. Traduzir IP em MAC é ARP." },
    { id: "m026", topico: "t07-dns", tipo: "pares", p: "Ligue o registro à função.", o: [["MX", "servidor de e-mail"], ["NS", "servidor de nomes"], ["TXT", "texto livre"]], dica: "MX de mail, NS de name server, TXT de texto." },
    { id: "m027", topico: "t07-dns", tipo: "ordem", p: "Coloque a busca de www.ufms.br na ordem, do topo para baixo.", o: ["Servidor raiz", "Servidor do .br", "Servidor do ufms.br"], dica: "O nome termina no topo: a busca lê de trás para frente." },
    { id: "m028", topico: "t07-dns", tipo: "escreva", p: "Você tem o IP e quer descobrir o nome. Qual registro usar?", r: ["PTR", "registro PTR"], dica: "PTR faz o caminho ao contrário: IP para nome." },
    { id: "m029", topico: "t07-dns", tipo: "escolha", p: "Qual destes NÃO é um tipo de registro do DNS?", o: ["CNAME", "DORA", "MX", "TXT"], r: 1, dica: "DORA é a ordem das mensagens do DHCP." },
    { id: "m030", topico: "t07-dns", tipo: "escolha", p: "loja.exemplo.com deve ser só um apelido de www.exemplo.com. Qual registro criar?", o: ["MX", "NS", "PTR", "CNAME"], r: 3, dica: "CNAME é o apelido: um nome que aponta para outro nome." }
  ] },
  { d: "2027-01-01", titulo: "Recepção, DHCP", caderno: [4], cartoes: [
    { id: "m031", topico: "t07-dhcp", tipo: "ordem", p: "Coloque as 4 mensagens do DHCP na ordem.", o: ["Discover", "Offer", "Request", "ACK"], dica: "DORA: procuro, ofereço, peço, confirmado." },
    { id: "m032", topico: "t07-dhcp", tipo: "escreva", p: "Qual porta o servidor DHCP usa?", r: ["67"], dica: "Servidor 67, cliente 68. O servidor vem primeiro." },
    { id: "m033", topico: "t07-dhcp", tipo: "escolha", p: "Um computador apareceu com o IP 169.254.33.7. O que isso indica?", o: ["O DNS está fora do ar", "O DHCP não respondeu", "O IP foi reservado para ele", "Está tudo certo"], r: 1, dica: "169.254 é o APIPA: o Windows escolheu sozinho porque ninguém entregou um IP." },
    { id: "m034", topico: "t07-dhcp", tipo: "pares", p: "Ligue o comando ao que ele faz.", o: [["ipconfig /release", "solta o IP"], ["ipconfig /renew", "pede outro IP"], ["ipconfig /all", "mostra tudo"]], dica: "Release solta, renew renova, all é tudo." },
    { id: "m035", topico: "t07-dhcp", tipo: "escreva", p: "Qual porta o cliente DHCP usa?", r: ["68"], dica: "Servidor 67, cliente 68." },
    { id: "m036", topico: "t07-dhcp", tipo: "pares", p: "Ligue a mensagem ao que ela diz.", o: [["Discover", "tem algum servidor aí?"], ["Offer", "ofereço este IP"], ["Request", "quero esse IP"], ["ACK", "confirmado, é seu"]], dica: "O cliente fala, o servidor responde, e de novo." },
    { id: "m037", topico: "t07-dhcp", tipo: "escolha", p: "Quais mensagens são enviadas pelo servidor DHCP?", o: ["Discover e Request", "Discover e Offer", "Request e ACK", "Offer e ACK"], r: 3, dica: "Discover e Request são do cliente. Offer e ACK são do servidor." },
    { id: "m038", topico: "t07-dhcp", tipo: "escolha", p: "O DHCP usa qual protocolo de transporte?", o: ["UDP", "TCP", "ICMP", "HTTP"], r: 0, dica: "DHCP é UDP, nas portas 67 e 68." },
    { id: "m039", topico: "t07-dhcp", tipo: "escreva", p: "Como se chama o endereço 169.254.x.x que o Windows escolhe sozinho? Escreva a sigla.", r: ["APIPA"], dica: "APIPA aparece quando o DHCP não responde." },
    { id: "m040", topico: "t07-dhcp", tipo: "escolha", p: "Qual destes itens o DHCP NÃO entrega ao computador?", o: ["Endereço IP", "Máscara de rede", "Endereço MAC", "Gateway"], r: 2, dica: "O MAC já vem de fábrica na placa de rede." }
  ] },
  { d: "2027-01-01", titulo: "Técnico, acesso e arquivos", caderno: [5], cartoes: [
    { id: "m041", topico: "t07-ssh", tipo: "escreva", p: "Qual é a porta do SSH?", r: ["22"], dica: "SSH é 22, e o SFTP vai junto, na mesma porta." },
    { id: "m042", topico: "t07-ftp", tipo: "pares", p: "Ligue cada porta do grupo ao seu uso.", o: [["20", "dados do FTP"], ["21", "controle do FTP"], ["22", "SSH"], ["23", "Telnet"]], dica: "20, 21, 22, 23 em sequência: dados, ordens, seguro, sem segurança." },
    { id: "m043", topico: "t07-ssh", tipo: "escolha", p: "Qual a diferença entre o SSH e o Telnet?", o: ["O SSH só copia arquivos", "O Telnet tem tela gráfica", "O SSH criptografa, o Telnet não", "O Telnet é mais novo"], r: 2, dica: "SSH é carta lacrada, Telnet é cartão-postal." },
    { id: "m044", topico: "t07-ssh", tipo: "escreva", p: "Você vai acessar a tela de um servidor Windows de longe, por RDP. Qual porta liberar?", r: ["3389"], dica: "RDP 3389, a tela do Windows." },
    { id: "m045", topico: "t07-ftp", tipo: "escolha", p: "SFTP é:", o: ["o FTP com TLS", "transferência de arquivos por dentro do SSH", "o FTP sem senha", "o FTP em UDP"], r: 1, dica: "S na frente, SSH, porta 22. O FTP com TLS é o FTPS, com S no fim." },
    { id: "m046", topico: "t07-compart", tipo: "pares", p: "Ligue o protocolo de compartilhamento à porta.", o: [["SMB", "445"], ["NFS", "2049"], ["RDP", "3389"]], dica: "SMB é das pastas do Windows, NFS é das do Linux, RDP é a tela." },
    { id: "m047", topico: "t07-ftp", tipo: "escreva", p: "No FTP, qual porta leva os comandos, como usuário e senha?", r: ["21"], dica: "21 dá as ordens. A 20 leva os dados no modo ativo." },
    { id: "m048", topico: "t07-ftp", tipo: "escolha", p: "Um switch baixa um arquivo por um protocolo simples, sem login, em UDP. Qual é?", o: ["FTP", "SFTP", "SSH", "TFTP"], r: 3, dica: "TFTP, porta 69, UDP, sem usuário nem senha." },
    { id: "m049", topico: "t07-ssh", tipo: "escreva", p: "Qual é a porta do Telnet?", r: ["23"], dica: "Logo depois do SSH: 22 com criptografia, 23 sem." },
    { id: "m050", topico: "t07-compart", tipo: "escolha", p: "Dois servidores Linux vão compartilhar uma pasta. Qual protocolo é o nativo entre eles?", o: ["NFS", "RDP", "SMB", "Telnet"], r: 0, dica: "NFS no Linux, porta 2049. SMB é do mundo Windows, e o Samba leva o SMB ao Linux." }
  ] },
  { d: "2027-01-01", titulo: "Vigia, acesso e monitoramento", caderno: [6], cartoes: [
    { id: "m051", topico: "t07-acesso", tipo: "pares", p: "Ligue cada trabalho do vigia à pergunta.", o: [["Autenticação", "quem é você?"], ["Autorização", "o que você pode?"], ["Auditoria", "o que você fez?"]], dica: "Documento, crachá e livro de visitas." },
    { id: "m052", topico: "t07-acesso", tipo: "escreva", p: "No Linux, um arquivo dá ao dono permissão de ler e alterar. Qual número representa isso?", r: ["6"], dica: "r 4 + w 2 = 6." },
    { id: "m053", topico: "t07-acesso", tipo: "escolha", p: "Ana entrou no sistema com a senha certa, mas recebeu \"acesso negado\" em uma pasta. Qual etapa barrou?", o: ["Autenticação", "Auditoria", "Autorização", "Criptografia"], r: 2, dica: "Ela já provou quem é. Faltou permissão, que é autorização." },
    { id: "m054", topico: "t07-acesso", tipo: "pares", p: "Ligue o modelo a quem decide o acesso.", o: [["DAC", "o dono"], ["MAC", "o sistema"], ["RBAC", "o cargo"]], dica: "D de dono, M de mandatório, R de role, que é cargo." },
    { id: "m055", topico: "t07-monitor", tipo: "escreva", p: "Em qual porta o gerente SNMP pergunta ao agente?", r: ["161"], dica: "Primeiro a pergunta, 161. Depois o alarme, 162." },
    { id: "m056", topico: "t07-monitor", tipo: "escolha", p: "O switch avisou sozinho que uma porta caiu. Como se chama esse aviso do SNMP?", o: ["Trap", "Ping", "Ticket", "Request"], r: 0, dica: "Trap é o aviso espontâneo do agente, na porta 162." },
    { id: "m057", topico: "t07-acesso", tipo: "pares", p: "Ligue o protocolo à porta.", o: [["LDAP", "389"], ["Kerberos", "88"], ["SNMP, trap", "162"]], dica: "LDAP é a lista de usuários, Kerberos é a pulseira, trap é o alarme." },
    { id: "m058", topico: "t07-monitor", tipo: "escolha", p: "Você quer saber em que ponto do caminho a conexão para. Qual comando usar no Windows?", o: ["ping", "ipconfig", "nslookup", "tracert"], r: 3, dica: "ping diz se responde, tracert mostra onde para." },
    { id: "m059", topico: "t07-acesso", tipo: "escreva", p: "Um arquivo tem permissão rwxr-x---. Qual é o número?", r: ["750"], dica: "rwx é 7, r-x é 5, --- é 0. Ordem: dono, grupo, outros." },
    { id: "m060", topico: "t07-acesso", tipo: "escolha", p: "Qual protocolo usa tíquetes para você não enviar a senha a cada serviço?", o: ["LDAP", "Kerberos", "SNMP", "Telnet"], r: 1, dica: "Kerberos é a pulseira de festa, porta 88. LDAP só consulta a lista de usuários." }
  ] }
];
