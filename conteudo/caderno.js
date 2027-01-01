// Gerado por publicar.js a partir de caderno_memoria.md. Não editar aqui.
window.CADERNO = [
 {
  "n": 1,
  "nome": "Site",
  "frase": "peço a página, e o servidor responde",
  "html": "<div class=\"rolar\"><table><thead><tr><th>Peça</th><th>O que é</th></tr></thead><tbody><tr><td>HTTP</td><td>porta <b>80</b>, sem cadeado</td></tr><tr><td>HTTPS</td><td>porta <b>443</b>, HTTP + TLS, com cadeado</td></tr><tr><td>GET / HEAD</td><td>busca a página / busca só o cabeçalho</td></tr><tr><td>POST</td><td>envia dados, como um formulário</td></tr><tr><td>PUT / PATCH</td><td>troca tudo / troca uma parte</td></tr><tr><td>DELETE</td><td>apaga</td></tr><tr><td>OPTIONS</td><td>pergunta quais métodos são aceitos</td></tr><tr><td>TRACE / CONNECT</td><td>teste de eco / abre túnel</td></tr></tbody></table></div>\n<div class=\"rolar\"><table><thead><tr><th>Código</th><th>Família</th><th>Exemplo</th></tr></thead><tbody><tr><td>1xx</td><td>informação</td><td>100 continue</td></tr><tr><td>2xx</td><td>deu certo</td><td>200 OK</td></tr><tr><td>3xx</td><td>mudou de lugar</td><td>301 de vez, 302 por enquanto</td></tr><tr><td>4xx</td><td>erro <b>seu</b> (cliente)</td><td>401 falta entrar, 403 proibido, 404 não achei</td></tr><tr><td>5xx</td><td>erro <b>do servidor</b></td><td>500 erro interno, 503 indisponível</td></tr></tbody></table></div>"
 },
 {
  "n": 2,
  "nome": "E-mail",
  "frase": "envio, baixo ou leio lá",
  "html": "<div class=\"rolar\"><table><thead><tr><th>Protocolo</th><th>Faz</th><th>Porta</th><th>Com criptografia</th></tr></thead><tbody><tr><td>SMTP</td><td>envia</td><td><b>25</b></td><td>587 ou 465</td></tr><tr><td>POP3</td><td>baixa</td><td><b>110</b></td><td>995</td></tr><tr><td>IMAP</td><td>lê no servidor, em vários aparelhos</td><td><b>143</b></td><td>993</td></tr></tbody></table></div>\n<p>Contra e-mail falso: <b>SPF</b> (lista de quem pode enviar), <b>DKIM</b> (assinatura), <b>DMARC</b> (o que fazer se falhar).</p>"
 },
 {
  "n": 3,
  "nome": "Agenda",
  "frase": "DNS, porta 53",
  "html": "<div class=\"rolar\"><table><thead><tr><th>Registro</th><th>Guarda</th><th>Gancho</th></tr></thead><tbody><tr><td>A</td><td>nome para IPv4</td><td>1 letra, o menor</td></tr><tr><td>AAAA</td><td>nome para IPv6</td><td>4 letras, 4 vezes maior</td></tr><tr><td>CNAME</td><td>apelido</td><td><i>name</i> = nome</td></tr><tr><td>MX</td><td>servidor de e-mail</td><td><b>M</b> de mail</td></tr><tr><td>NS</td><td>servidor de nomes</td><td><i>name server</i></td></tr><tr><td>PTR</td><td>IP para nome</td><td>o caminho ao contrário</td></tr><tr><td>TXT</td><td>texto livre</td><td>usado por SPF e DKIM</td></tr></tbody></table></div>"
 },
 {
  "n": 4,
  "nome": "Recepção",
  "frase": "DHCP, que entrega o IP",
  "html": "<div class=\"rolar\"><table><thead><tr><th>Peça</th><th>Resposta</th></tr></thead><tbody><tr><td>Ordem</td><td><b>DORA</b>: Discover, Offer, Request, ACK</td></tr><tr><td>Portas</td><td>servidor <b>67</b>, cliente <b>68</b>, UDP</td></tr><tr><td>DHCP não respondeu</td><td>IP <b>169.254</b>.x.x (APIPA)</td></tr><tr><td>Windows</td><td><code>ipconfig /release</code> solta, <code>/renew</code> pede outro, <code>/all</code> mostra tudo</td></tr></tbody></table></div>"
 },
 {
  "n": 5,
  "nome": "Técnico",
  "frase": "acesso remoto e arquivos",
  "html": "<div class=\"rolar\"><table><thead><tr><th>Protocolo</th><th>Porta</th><th>Gancho</th></tr></thead><tbody><tr><td>FTP</td><td><b>20</b> dados, <b>21</b> controle</td><td>21 dá as ordens</td></tr><tr><td>SSH, e SFTP dentro dele</td><td><b>22</b></td><td>com criptografia</td></tr><tr><td>Telnet</td><td><b>23</b></td><td>igual ao SSH, mas sem criptografia</td></tr><tr><td>TFTP</td><td><b>69</b>, UDP</td><td>simples, sem login</td></tr><tr><td>RDP</td><td><b>3389</b></td><td>tela do Windows</td></tr><tr><td>SMB / NFS</td><td><b>445</b> / <b>2049</b></td><td>pastas no Windows / no Linux</td></tr></tbody></table></div>"
 },
 {
  "n": 6,
  "nome": "Vigia",
  "frase": "acesso e monitoramento",
  "html": "<div class=\"rolar\"><table><thead><tr><th>Peça</th><th>Resposta</th></tr></thead><tbody><tr><td>Autenticação / autorização / auditoria</td><td>quem é você / o que pode / o que fez</td></tr><tr><td>Permissão no Linux</td><td>r = <b>4</b>, w = <b>2</b>, x = <b>1</b></td></tr><tr><td>DAC / MAC / RBAC</td><td>o dono decide / o sistema decide / o cargo decide</td></tr><tr><td>LDAP / Kerberos</td><td><b>389</b> / <b>88</b></td></tr><tr><td>SNMP</td><td><b>161</b> consulta, <b>162</b> aviso (trap), UDP</td></tr><tr><td>ping / tracert</td><td>o destino responde? / onde o caminho para?</td></tr></tbody></table></div>"
 },
 {
  "n": 7,
  "nome": "Prédio",
  "frase": "as 7 camadas do OSI",
  "html": "<p>De baixo para cima: <b>F</b>ui <b>E</b>ncontrar <b>R</b>ita, <b>T</b>odo <b>S</b>ábado <b>A</b>ma <b>A</b>çaí.</p>\n<div class=\"rolar\"><table><thead><tr><th>Camada</th><th>Palavra-chave</th><th>Nome do dado</th></tr></thead><tbody><tr><td>7 Aplicação</td><td>HTTP, FTP, SMTP, DNS</td><td>dados</td></tr><tr><td>6 Apresentação</td><td>formato, criptografia, compressão</td><td>dados</td></tr><tr><td>5 Sessão</td><td>abre e fecha a conversa</td><td>dados</td></tr><tr><td>4 Transporte</td><td>TCP e UDP, portas</td><td>segmento</td></tr><tr><td>3 Rede</td><td>IP, roteador</td><td>pacote</td></tr><tr><td>2 Enlace</td><td>MAC, switch</td><td>quadro</td></tr><tr><td>1 Física</td><td>cabo, sinal</td><td>bit</td></tr></tbody></table></div>\n<p>No <b>TCP/IP</b>, as camadas 5, 6 e 7 viram uma só: Aplicação.</p>"
 }
];
