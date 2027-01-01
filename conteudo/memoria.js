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
  ] }
];
