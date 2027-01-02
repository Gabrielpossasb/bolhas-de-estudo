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
 },
 {
  "n": 8,
  "nome": "Redes",
  "frase": "equipamentos, TCP e cabos",
  "html": "<div class=\"rolar\"><table><thead><tr><th>Peça</th><th>Resposta</th></tr></thead><tbody><tr><td>Hub / switch / roteador</td><td>camada <b>1</b> / <b>2</b>, lê MAC / <b>3</b>, lê IP</td></tr><tr><td>TCP</td><td>com conexão, garante: <b>SYN, SYN-ACK, ACK</b></td></tr><tr><td>UDP</td><td>sem conexão, sem garantia, leve</td></tr><tr><td>ARP</td><td>tenho o IP, acho o MAC</td></tr><tr><td>Tamanho</td><td><b>PAN</b>, <b>LAN</b>, <b>MAN</b>, <b>WAN</b></td></tr><tr><td>Estrela</td><td>se o centro cai, tudo para</td></tr><tr><td>Par trançado</td><td>até <b>100 metros</b></td></tr><tr><td>Fibra monomodo / multimodo</td><td>fina, laser, longe / grossa, LED, perto</td></tr></tbody></table></div>"
 },
 {
  "n": 9,
  "nome": "Endereço IP",
  "frase": "a escada da máscara",
  "html": "<div class=\"rolar\"><table><thead><tr><th>Máscara</th><th>Prefixo</th><th>Hosts</th><th>Pulo</th></tr></thead><tbody><tr><td>0</td><td>/24</td><td>254</td><td>256</td></tr><tr><td>128</td><td>/25</td><td>126</td><td>128</td></tr><tr><td>192</td><td>/26</td><td>62</td><td>64</td></tr><tr><td>224</td><td>/27</td><td>30</td><td>32</td></tr><tr><td>240</td><td>/28</td><td>14</td><td>16</td></tr><tr><td>248</td><td>/29</td><td>6</td><td>8</td></tr><tr><td>252</td><td>/30</td><td>2</td><td>4</td></tr></tbody></table></div>\n<div class=\"rolar\"><table><thead><tr><th>Peça</th><th>Resposta</th></tr></thead><tbody><tr><td>IPv4 / IPv6</td><td><b>32</b> bits / <b>128</b> bits, sem broadcast e sem ARP</td></tr><tr><td>Privados</td><td><b>10</b>, <b>172.16 a 172.31</b>, <b>192.168</b></td></tr><tr><td>Menos 2</td><td>um é a rede, outro é o broadcast</td></tr><tr><td>IPv6</td><td>fe80 no trecho local, ff no grupo, ::1 sou eu</td></tr></tbody></table></div>"
 },
 {
  "n": 10,
  "nome": "Caminhos",
  "frase": "rotas, VLAN, VPN e Wi-Fi",
  "html": "<div class=\"rolar\"><table><thead><tr><th>Peça</th><th>Resposta</th></tr></thead><tbody><tr><td>RIP</td><td>conta saltos, máximo <b>15</b></td></tr><tr><td>OSPF</td><td>estado de enlace, menor custo</td></tr><tr><td>BGP</td><td>entre organizações, na internet</td></tr><tr><td>VLAN</td><td>rede separada no mesmo switch: acesso 1, tronco várias</td></tr><tr><td>NAT / VPN</td><td>troca privado por público / túnel criptografado</td></tr><tr><td>IPsec</td><td><b>AH</b> só autentica, <b>ESP</b> criptografa</td></tr><tr><td>Segurança do Wi-Fi</td><td>WEP, WPA, WPA2, <b>WPA3</b>, da pior à melhor</td></tr><tr><td>Wi-Fi 4, 5, 6, 7</td><td>n, ac, ax, be</td></tr><tr><td>Canais em 2,4 GHz</td><td><b>1, 6 e 11</b></td></tr></tbody></table></div>"
 },
 {
  "n": 11,
  "nome": "Bases",
  "frase": "tudo vira 0 e 1",
  "html": "<div class=\"rolar\"><table><thead><tr><th>Peça</th><th>Resposta</th></tr></thead><tbody><tr><td>Pesos</td><td>128, 64, 32, 16, 8, 4, 2, 1</td></tr><tr><td>Hexa</td><td>A 10, B 11, C 12, D 13, E 14, F 15</td></tr><tr><td>Hexa para binário</td><td>cada dígito vira <b>4 bits</b></td></tr><tr><td>Maior número com n bits</td><td>2 elevado a n, menos 1. Com 8 bits, <b>255</b></td></tr><tr><td>Nibble / byte / KiB</td><td>4 bits / 8 bits / 1024 bytes</td></tr><tr><td>b / B</td><td>bit, velocidade / byte, arquivo</td></tr><tr><td>Complemento de dois</td><td>inverte e soma 1</td></tr><tr><td>8 bits com sinal</td><td><b>-128 a 127</b></td></tr></tbody></table></div>"
 },
 {
  "n": 12,
  "nome": "Computador",
  "frase": "processador, memórias e discos",
  "html": "<div class=\"rolar\"><table><thead><tr><th>Peça</th><th>Resposta</th></tr></thead><tbody><tr><td>Mais rápida para a mais lenta</td><td>registrador, cache, RAM, SSD, HD</td></tr><tr><td>Volátil</td><td>registrador, cache e RAM</td></tr><tr><td>SRAM / DRAM</td><td>cache / RAM, precisa de refresh</td></tr><tr><td>CPU</td><td>unidade de controle, ULA e registradores</td></tr><tr><td>Ciclo</td><td>buscar, decodificar, executar</td></tr><tr><td>Barramentos</td><td>dados, endereços e controle</td></tr><tr><td><b>DMA</b> / <b>MMU</b></td><td>leva dados sem a CPU / traduz endereço</td></tr><tr><td>M.2 / NVMe / PCIe</td><td>formato / protocolo / barramento</td></tr><tr><td>32 bits</td><td>até <b>4 GB</b></td></tr><tr><td>FireWire</td><td>IEEE 1394, serial, conecta ligado</td></tr></tbody></table></div>"
 },
 {
  "n": 13,
  "nome": "Oficina",
  "frase": "montagem, BIOS e manutenção",
  "html": "<div class=\"rolar\"><table><thead><tr><th>Peça</th><th>Resposta</th></tr></thead><tbody><tr><td>BIOS / UEFI</td><td>MBR, até 2 TB / GPT, Secure Boot</td></tr><tr><td>POST</td><td>teste ao ligar</td></tr><tr><td>Data errada</td><td>bateria <b>CR2032</b></td></tr><tr><td>Desliga sozinho</td><td>calor: cooler, poeira, pasta</td></tr><tr><td>Preventiva / preditiva / corretiva</td><td>calendário / medição / já quebrou</td></tr><tr><td>Laser / jato / matricial</td><td>toner / tinta / fita</td></tr><tr><td>DDR3 / DDR4 / DDR5</td><td>1,5 V / 1,2 V / 1,1 V</td></tr><tr><td>USB 2.0 / 3.0 / USB4</td><td>480 Mb/s / 5 Gb/s / 40 Gb/s</td></tr><tr><td>SSD</td><td>TRIM, nunca desfragmentar</td></tr></tbody></table></div>"
 },
 {
  "n": 14,
  "nome": "Linguagem C",
  "frase": "o que mais confunde",
  "html": "<div class=\"rolar\"><table><thead><tr><th>Peça</th><th>Resposta</th></tr></thead><tbody><tr><td><code>%d</code> <code>%f</code> <code>%c</code> <code>%s</code></td><td>inteiro, real, caractere, texto</td></tr><tr><td><code>/</code> entre inteiros</td><td>corta a parte quebrada: 7 / 2 = 3</td></tr><tr><td><code>%</code></td><td>resto: 17 % 5 = 2</td></tr><tr><td><code>x++</code> / <code>++x</code></td><td>usa e soma / soma e usa</td></tr><tr><td><code>do while</code></td><td>roda ao menos uma vez</td></tr><tr><td><code>break</code> / <code>continue</code></td><td>sai do laço / próxima volta</td></tr><tr><td><code>&amp;</code> / <code>*</code></td><td>endereço / conteúdo</td></tr><tr><td>Vetor</td><td>começa em 0, vai até n - 1</td></tr><tr><td>fopen <code>r</code> <code>w</code> <code>a</code></td><td>lê, apaga e grava, acrescenta</td></tr></tbody></table></div>"
 },
 {
  "n": 15,
  "nome": "Estruturas",
  "frase": "pilha, fila, árvore e ordenação",
  "html": "<div class=\"rolar\"><table><thead><tr><th>Peça</th><th>Resposta</th></tr></thead><tbody><tr><td>Pilha, <b>LIFO</b></td><td>último entra, primeiro sai: push, pop</td></tr><tr><td>Fila, <b>FIFO</b></td><td>primeiro entra, primeiro sai: enqueue, dequeue</td></tr><tr><td>Pré-ordem</td><td><b>raiz</b>, esquerda, direita</td></tr><tr><td>Em ordem</td><td>esquerda, <b>raiz</b>, direita: sai crescente</td></tr><tr><td>Pós-ordem</td><td>esquerda, direita, <b>raiz</b></td></tr><tr><td>Busca binária</td><td>só com vetor ordenado</td></tr><tr><td>Bolha / seleção / inserção</td><td>O(n²)</td></tr><tr><td>Merge / quick</td><td>intercala / pivô</td></tr><tr><td>Recursão</td><td>precisa de caso base</td></tr></tbody></table></div>"
 },
 {
  "n": 16,
  "nome": "Objetos",
  "frase": "a planta e a casa",
  "html": "<div class=\"rolar\"><table><thead><tr><th>Peça</th><th>Resposta</th></tr></thead><tbody><tr><td>Classe / objeto</td><td>planta / casa construída</td></tr><tr><td>Atributo / método</td><td>característica / ação</td></tr><tr><td>Construtor</td><td>nome da classe, inicia o objeto</td></tr><tr><td>Encapsulamento / herança / polimorfismo</td><td>protege / reaproveita / varia</td></tr><tr><td>Quem herda</td><td>a <b>subclasse</b></td></tr><tr><td>Override / overload</td><td>mãe e filha / mesma classe</td></tr><tr><td>public / protected / private</td><td>todos / filhas / só ela</td></tr><tr><td>Classe abstrata</td><td><b>não</b> cria objeto</td></tr><tr><td>Agregação / composição</td><td>vive sozinha / depende do todo</td></tr><tr><td>Bom projeto</td><td><b>alta</b> coesão, <b>baixo</b> acoplamento</td></tr></tbody></table></div>"
 },
 {
  "n": 17,
  "nome": "Scripts",
  "frase": "Bash e PowerShell",
  "html": "<div class=\"rolar\"><table><thead><tr><th>Peça</th><th>Resposta</th></tr></thead><tbody><tr><td><code>$0</code> <code>$1</code> <code>$#</code> <code>$?</code></td><td>nome, primeiro, quantos, resultado</td></tr><tr><td>Código 0</td><td>deu certo</td></tr><tr><td>if / case / for</td><td>fecha com fi / esac / done</td></tr><tr><td>-eq -ne -gt -lt</td><td>igual, diferente, maior, menor</td></tr><tr><td>-f -d -e</td><td>arquivo, pasta, existe</td></tr><tr><td>cron</td><td>minuto, hora, dia, mês, semana</td></tr><tr><td>PowerShell</td><td>Verbo-Substantivo, passa <b>objetos</b>, <code>.ps1</code></td></tr><tr><td>ls / cat / cp / rm</td><td>Get-ChildItem / Get-Content / Copy-Item / Remove-Item</td></tr></tbody></table></div>"
 },
 {
  "n": 18,
  "nome": "Sistema por dentro",
  "frase": "processos e memória",
  "html": "<div class=\"rolar\"><table><thead><tr><th>Peça</th><th>Resposta</th></tr></thead><tbody><tr><td>Kernel / shell</td><td>núcleo / interface</td></tr><tr><td>Processo / thread</td><td>memória própria / divide a do processo</td></tr><tr><td>FIFO / SJF / Round Robin</td><td>chegada / mais curto / fatia de tempo</td></tr><tr><td>Deadlock</td><td>exclusão mútua, posse e espera, <b>sem</b> preempção, espera circular</td></tr><tr><td>MMU / TLB</td><td>traduz endereço / cache das traduções</td></tr><tr><td>Página / moldura</td><td>virtual / física</td></tr><tr><td>Page fault</td><td>a página não está na RAM</td></tr><tr><td>LRU</td><td>sai a que está há mais tempo sem uso</td></tr><tr><td>Buffer / cache / spool</td><td>ajusta / evita repetir / enfileira</td></tr><tr><td>Zumbi / órfão</td><td>pai não leu / pai morreu</td></tr></tbody></table></div>"
 },
 {
  "n": 19,
  "nome": "Discos",
  "frase": "arquivos, partições e RAID",
  "html": "<div class=\"rolar\"><table><thead><tr><th>Peça</th><th>Resposta</th></tr></thead><tbody><tr><td>FAT32</td><td>arquivo até <b>4 GB</b></td></tr><tr><td>NTFS / ReFS</td><td>Windows / Windows Server, mais novo</td></tr><tr><td>Ext4, XFS, Btrfs</td><td>Linux</td></tr><tr><td>/etc /var/log /home /dev</td><td>configuração, registros, usuários, dispositivos</td></tr><tr><td>MBR / GPT</td><td>2 TB e 4 primárias / sem esses limites</td></tr><tr><td>Disco novo</td><td>particionar, formatar, montar</td></tr></tbody></table></div>\n<div class=\"rolar\"><table><thead><tr><th>RAID</th><th>Mínimo de discos</th><th>Aguenta</th></tr></thead><tbody><tr><td>0</td><td>2</td><td>nenhuma falha</td></tr><tr><td>1</td><td>2</td><td>1, é o espelho</td></tr><tr><td>5</td><td>3</td><td>1, perde o espaço de 1 disco</td></tr><tr><td>6</td><td>4</td><td>2, perde o espaço de 2 discos</td></tr></tbody></table></div>"
 },
 {
  "n": 20,
  "nome": "Linux",
  "frase": "os comandos que mais caem",
  "html": "<div class=\"rolar\"><table><thead><tr><th>Comando</th><th>Faz</th></tr></thead><tbody><tr><td>pwd / ls / cd</td><td>onde estou / lista / muda de pasta</td></tr><tr><td>mkdir / cp / mv / rm</td><td>cria pasta / copia / move e renomeia / apaga</td></tr><tr><td>grep / find</td><td>acha texto / acha arquivo</td></tr><tr><td><code>></code> / <code>>></code></td><td>grava por cima / acrescenta</td></tr><tr><td>chmod / chown</td><td>muda permissão / muda dono</td></tr><tr><td>7, 6, 5, 4</td><td>rwx, rw-, r-x, r--</td></tr><tr><td>Ordem da permissão</td><td>dono, grupo, outros</td></tr><tr><td>apt update / upgrade</td><td>atualiza a lista / instala</td></tr><tr><td>start / enable</td><td>agora / junto com o sistema</td></tr><tr><td>kill / kill -9</td><td>pede / força</td></tr></tbody></table></div>"
 },
 {
  "n": 21,
  "nome": "Empresa",
  "frase": "domínio, virtualização e nuvem",
  "html": "<div class=\"rolar\"><table><thead><tr><th>Peça</th><th>Resposta</th></tr></thead><tbody><tr><td>IaaS / PaaS / SaaS</td><td>máquina / plataforma / programa pronto</td></tr><tr><td>Hipervisor tipo 1 / tipo 2</td><td>no hardware / sobre um sistema</td></tr><tr><td>Contêiner</td><td>divide o kernel, é leve</td></tr><tr><td>Controlador de domínio</td><td>guarda as contas da rede</td></tr><tr><td>GPO</td><td>local, site, domínio, OU: a última vence</td></tr><tr><td>Pasta pela rede</td><td>vale a <b>mais restritiva</b></td></tr><tr><td>Permitir e negar</td><td>negar vence</td></tr><tr><td>AD DS / IIS / WSUS</td><td>contas / web / atualizações</td></tr></tbody></table></div>"
 },
 {
  "n": 22,
  "nome": "Banco de dados",
  "frase": "chaves e modelagem",
  "html": "<div class=\"rolar\"><table><thead><tr><th>Peça</th><th>Resposta</th></tr></thead><tbody><tr><td>SGBD</td><td>o programa que cuida dos dados</td></tr><tr><td>PK / FK</td><td>única e não nula / aponta para outra tabela</td></tr><tr><td>Tupla / atributo</td><td>linha / coluna</td></tr><tr><td>Retângulo / elipse / losango</td><td>entidade / atributo / relacionamento</td></tr><tr><td>Ordem</td><td>conceitual, lógico, físico</td></tr><tr><td>1:N / N:M</td><td>FK no lado N / terceira tabela</td></tr><tr><td>1FN / 2FN / 3FN</td><td>valor único / chave inteira / só da chave</td></tr><tr><td>ACID</td><td>atomicidade, consistência, isolamento, durabilidade</td></tr></tbody></table></div>"
 },
 {
  "n": 23,
  "nome": "SQL",
  "frase": "pedir, filtrar e juntar",
  "html": "<div class=\"rolar\"><table><thead><tr><th>Peça</th><th>Resposta</th></tr></thead><tbody><tr><td>DDL</td><td>CREATE, ALTER, DROP</td></tr><tr><td>DML</td><td>INSERT, UPDATE, DELETE</td></tr><tr><td>DCL / TCL</td><td>GRANT, REVOKE / COMMIT, ROLLBACK</td></tr><tr><td>Ordem</td><td>SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY</td></tr><tr><td>WHERE / HAVING</td><td>filtra linhas / filtra grupos</td></tr><tr><td>LIKE 'A%'</td><td>começa com A</td></tr><tr><td>Nulo</td><td>IS NULL</td></tr><tr><td>INNER / LEFT / RIGHT / FULL</td><td>só pares / toda a esquerda / toda a direita / tudo</td></tr><tr><td>COUNT / SUM / AVG</td><td>quantidade / soma / média</td></tr></tbody></table></div>"
 },
 {
  "n": 24,
  "nome": "Ataques",
  "frase": "pilares, pragas e defesas",
  "html": "<div class=\"rolar\"><table><thead><tr><th>Peça</th><th>Resposta</th></tr></thead><tbody><tr><td>Viu / mudou / caiu / fingiu</td><td>confidencialidade / integridade / disponibilidade / autenticidade</td></tr><tr><td>Vírus / worm / trojan</td><td>precisa executar / anda sozinho / se disfarça</td></tr><tr><td>Ransomware</td><td>criptografa e pede resgate</td></tr><tr><td>Keylogger / rootkit / backdoor</td><td>grava teclas / esconde / deixa porta</td></tr><tr><td>Phishing / vishing / smishing</td><td>mensagem / voz / SMS</td></tr><tr><td>Pharming</td><td>endereço certo, site falso, pelo DNS</td></tr><tr><td>IDS / IPS</td><td>avisa / bloqueia</td></tr><tr><td>MFA</td><td>junta o que sabe, tem e é</td></tr><tr><td>DMZ</td><td>servidores expostos, fora da rede interna</td></tr></tbody></table></div>"
 },
 {
  "n": 25,
  "nome": "Cofre",
  "frase": "criptografia, backup e incidentes",
  "html": "<div class=\"rolar\"><table><thead><tr><th>Peça</th><th>Resposta</th></tr></thead><tbody><tr><td>Simétrica</td><td>1 chave, rápida: AES</td></tr><tr><td>Assimétrica</td><td>2 chaves, lenta: RSA</td></tr><tr><td>Hash</td><td>sem chave, sem volta: SHA-256</td></tr><tr><td>Sigilo</td><td><b>pública</b> de quem recebe</td></tr><tr><td>Assinatura</td><td><b>privada</b> de quem envia</td></tr><tr><td>Incremental</td><td>desde o último backup, restaura com todos</td></tr><tr><td>Diferencial</td><td>desde o último completo, restaura com 2</td></tr><tr><td>3-2-1</td><td>3 cópias, 2 mídias, 1 fora</td></tr><tr><td>RPO / RTO</td><td>perda de dados / tempo parado</td></tr><tr><td>Incidente</td><td>preparar, detectar, conter, erradicar, recuperar, aprender</td></tr></tbody></table></div>"
 },
 {
  "n": 26,
  "nome": "LGPD",
  "frase": "Lei 13.709 de 2018",
  "html": "<div class=\"rolar\"><table><thead><tr><th>Peça</th><th>Resposta</th></tr></thead><tbody><tr><td>Titular</td><td>dono dos dados</td></tr><tr><td>Controlador / operador</td><td>decide / executa</td></tr><tr><td>Encarregado</td><td>ponte com titulares e ANPD</td></tr><tr><td>Sensível</td><td>raça, religião, política, sindicato, saúde, vida sexual, genética, biometria</td></tr><tr><td>Consentimento</td><td>livre, informado e inequívoco, pode revogar</td></tr><tr><td>Legítimo interesse</td><td><b>não</b> vale para dado sensível</td></tr><tr><td>Incidente relevante</td><td>ANPD e titulares em <b>3 dias úteis</b></td></tr><tr><td>Multa</td><td>2% do faturamento, até <b>R$ 50 milhões</b></td></tr><tr><td>Poder público</td><td>não paga multa, recebe outras sanções</td></tr></tbody></table></div>"
 },
 {
  "n": 27,
  "nome": "Suporte",
  "frase": "chamados, acordos e ferramentas",
  "html": "<div class=\"rolar\"><table><thead><tr><th>Peça</th><th>Resposta</th></tr></thead><tbody><tr><td>Incidente / requisição</td><td>falhou / pediu</td></tr><tr><td>Problema / mudança</td><td>causa que repete / alterar o ambiente</td></tr><tr><td>Prioridade</td><td>impacto x urgência</td></tr><tr><td>SLA / OLA / UC</td><td>cliente / interno / fornecedor</td></tr><tr><td>MTBF / MTTR</td><td>entre falhas, alto é bom / reparo, baixo é bom</td></tr><tr><td>Níveis 1, 2, 3, 4</td><td>central, técnico, especialista, fornecedor</td></tr><tr><td>Escalar: funcional / hierárquico</td><td>conhecimento / autoridade</td></tr><tr><td>chkdsk / mdsched / sfc</td><td>disco / memória / arquivos do sistema</td></tr><tr><td>GPL / MIT / OEM</td><td>continua livre / pode fechar / presa à máquina</td></tr><tr><td>Encerrar</td><td>só com o usuário confirmando</td></tr></tbody></table></div>"
 }
];
