// Treino de memória: treinos separados por tema, mais a revisão do dia com os cartões na hora de voltar. Salvo junto com o resto do progresso.
window.criarMemoria = ({ esc, copiarTexto, ir, porId, ler, salvar }) => {
  const DIAS = window.MEMORIA || [], TODOS = DIAS.flatMap(x => x.cartoes.map(c => ({ ...c, titulo: x.titulo }))), achar = id => TODOS.find(c => c.id === id);
  const CADERNO = window.CADERNO || [], TEMAS = window.MEMORIA_TEMAS || [];
  const VOLTA = [1, 2, 4, 7], MAX_REVER = 10; // dias até voltar, conforme os acertos seguidos
  const tela = document.createElement("section"); tela.id = "memoria"; tela.hidden = true; tela.setAttribute("aria-label", "Treino de memória"); document.body.append(tela);
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`, hoje = () => iso(new Date()), somar = n => { const d = new Date(); d.setDate(d.getDate() + n); return iso(d); };
  const br = s => s.split("-").reverse().join("/"), qts = n => n === 1 ? "1 cartão" : `${n} cartões`, DIA = /^\d{4}-\d\d-\d\d$/;
  const vazio = () => ({ cartas: {}, feitos: [] });
  /* cartas: n = acertos seguidos, p = dia em que volta. feitos = histórico de toda resposta: d = dia, i = cartão, ok, r = resposta dada,
     h = hora em milissegundos, t = "r" refeita no fim do treino, "l" treino livre, sem t = a que vale ponto. */
  function limpar(d) {
    const o = vazio();
    for (const c of TODOS) { const x = d?.cartas?.[c.id]; if (x && Number.isInteger(x.n) && x.n >= 0 && DIA.test(x.p)) o.cartas[c.id] = { n: x.n, p: x.p }; }
    if (Array.isArray(d?.feitos)) o.feitos = d.feitos.filter(f => f && achar(f.i) && DIA.test(f.d)).map(f => ({ d: f.d, i: f.i, ok: f.ok === true, r: String(f.r ?? "").slice(0, 200), ...(Number.isFinite(f.h) ? { h: f.h } : {}), ...(["r", "l"].includes(f.t) ? { t: f.t } : {}) })).slice(-4000);
    return o;
  }
  const meu = () => ler().memoria;
  const primeiras = l => l.filter(f => !f.t), conta = l => `${l.filter(f => f.ok).length} de ${l.length}`;
  function conteudos(d) { // o que foi treinado no dia, separando cartão novo de revisão
    const todas = primeiras(meu().feitos), m = new Map();
    for (const f of todas.filter(f => f.d === d)) {
      const nome = (todas.find(x => x.i === f.i).d < d ? "Revisão de " : "") + DIAS.find(x => x.cartoes.some(c => c.id === f.i)).titulo;
      m.set(nome, [...(m.get(nome) || []), f]);
    }
    return [...m].map(([nome, l]) => ({ nome, l })).sort((a, b) => a.nome.startsWith("Revisão") - b.nome.startsWith("Revisão"));
  }
  function deHoje() {
    const { cartas } = meu(), h = hoje();
    const devidos = TODOS.filter(c => cartas[c.id] && cartas[c.id].p <= h).sort((a, b) => cartas[a.id].n - cartas[b.id].n || cartas[a.id].p.localeCompare(cartas[b.id].p));
    const tema = devidos[0]?.titulo, rever = devidos.filter(c => c.titulo === tema).slice(0, MAX_REVER); // um conteúdo por vez
    return { rever, tema, faltam: devidos.length };
  }
  const plano = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/^\s*porta\s+/, "").replace(/[^a-z0-9]/g, "");
  const misturar = l => { const a = [...l]; do for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } while (a.length > 1 && a.every((x, i) => x === l[i])); return a; };
  const certaDe = c => c.tipo === "escreva" ? c.r[0] : c.tipo === "escolha" ? c.o[c.r] : c.tipo === "ordem" ? c.o.join(", ") : c.o.map(([a, b]) => `${a}: ${b}`).join("; ");

  /* ---------- sessão ---------- */
  let s = null; // fila, i, placar, livre, vez = resposta em montagem, visto = já conferiu
  function comecar(cartoes, livre) { s = { fila: cartoes.map(c => ({ c })), i: 0, livre, n: cartoes.length, ok: 0 }; preparar(); }
  function preparar() { const c = s.fila[s.i]?.c; s.visto = null; s.vez = c && ["ordem", "pares"].includes(c.tipo) ? c.o.map(() => null) : null; s.fichas = c?.tipo === "ordem" ? misturar(c.o) : c?.tipo === "pares" ? misturar(c.o.map(x => x[1])) : null; desenhar(); }
  function conferir(resp) {
    const item = s.fila[s.i], c = item.c; let ok, dita;
    if (resp === null) { ok = false; dita = "não lembrei"; }
    else if (c.tipo === "escreva") { ok = c.r.some(x => plano(x) === plano(resp)); dita = resp.trim(); }
    else if (c.tipo === "escolha") { ok = resp === c.r; dita = c.o[resp]; }
    else { const alvo = c.tipo === "ordem" ? c.o : c.o.map(x => x[1]); ok = alvo.every((x, i) => x === s.vez[i]); dita = c.tipo === "ordem" ? s.vez.join(", ") : c.o.map((x, i) => `${x[0]}: ${s.vez[i]}`).join("; "); }
    s.visto = { ok, resp, dita };
    if (!item.repetida) {
      if (ok) s.ok++;
      if (!s.livre) { const m = meu(), n = ok ? (m.cartas[c.id]?.n || 0) + 1 : 0; m.cartas[c.id] = { n, p: somar(VOLTA[Math.max(0, Math.min(n, VOLTA.length) - 1)]) }; }
    }
    const m = meu(); m.feitos.push({ d: hoje(), i: c.id, ok, r: dita, h: Date.now(), ...(s.livre ? { t: "l" } : item.repetida ? { t: "r" } : {}) }); m.feitos = m.feitos.slice(-4000); salvar();
    if (!ok) s.fila.push({ c, repetida: true });
    desenhar();
  }

  /* ---------- telas ---------- */
  const topo = extra => `<div class="pbar"><button type="button" data-m="voltar">‹ Voltar</button><b>Treino de memória</b>${extra || ""}</div>`;
  let folha = null, grupo = null, voltaAo = null; // número da tabela do caderno e tema abertos
  function pagina() {
    const daqui = CADERNO.filter(x => DIAS.some(y => y.grupo === grupo && y.caderno.includes(x.n))), i = daqui.findIndex(x => x.n === folha), x = daqui[i], a = daqui[i - 1], b = daqui[i + 1];
    tela.innerHTML = topo() + `<div class="pcorpo mfolha"><h1>${x.n}. ${esc(x.nome)}</h1><p class="meta">${esc(x.frase)}</p>${x.html}<div class="navq">${a ? `<button type="button" data-folha="${a.n}">‹ ${esc(a.nome)}</button>` : ""}${b ? `<button type="button" data-folha="${b.n}">${esc(b.nome)} ›</button>` : ""}</div></div>`;
  }
  const situacao = x => { const c = x.cartoes.filter(c => meu().cartas[c.id]), ok = c.filter(c => meu().cartas[c.id].n > 0).length; return { vistos: c.length, ok, total: x.cartoes.length, feito: c.length === x.cartoes.length }; };
  const treinosDe = g => DIAS.filter(x => x.grupo === g.id), topicosDe = g => g.temas.map(id => porId[id]).filter(Boolean);
  /* Onde o conteúdo está no mapa: o próprio tópico, se for um só, ou a bolha de cada tema. */
  function noMapa(cartoes) {
    const l = [...new Set(cartoes.map(c => c.topico))].map(id => porId[id]).filter(Boolean), alvos = l.length === 1 ? l : [...new Set(l.map(f => f.pai))];
    return alvos.map(n => `<button type="button" class="msec" data-topico="${n.id}">${alvos.length > 1 ? `Mapa: ${esc(n.nomeCurto)}` : "Ver no mapa"}</button>`).join("");
  }
  const comCartao = new Set(TODOS.map(c => c.topico));
  function inicio() {
    const { rever, tema, faltam } = deHoje(), feitos = primeiras(meu().feitos), agora = feitos.filter(f => f.d === hoje()), dias = [...new Set(feitos.map(f => f.d))].reverse();
    tela.innerHTML = topo() + `<div class="pcorpo"><h1>Treino de memória</h1>
      ${rever.length ? `<article><h2>Revisão de hoje, ${qts(rever.length)}</h2><p class="meta">${esc(tema)}${faltam > rever.length ? `. Depois deste, ainda há ${qts(faltam - rever.length)} para rever hoje` : ""}</p><p>Responda sem olhar o caderno. O que você errar aparece de novo no fim e volta amanhã.</p><div class="navq"><button type="button" class="pri1" data-m="comecar">Começar</button></div></article>`
        : agora.length ? `<article><h2>Revisão em dia</h2><p>Hoje você lembrou de ${agora.filter(f => f.ok).length} em ${agora.length}. Para continuar, escolha um tema.</p><div class="navq"><button type="button" data-m="livre">Treinar os de hoje, sem contar</button></div></article>` : ""}
      <h2>Temas de TI</h2><ul class="lista mtemas">${TEMAS.map((g, i) => { const l = treinosDe(g), f = l.filter(x => situacao(x).feito).length, n = topicosDe(g).reduce((s, t) => s + t.filhos.length, 0); return `<li><button type="button" data-tema="${g.id}"><b>${i + 1}. ${esc(g.nome)}</b><span class="meta abre">Abrir ›</span><small>${n} assuntos, ${f} de ${l.length} ${l.length === 1 ? "treino feito" : "treinos feitos"}</small><i class="barra"><i style="width:${l.length ? f / l.length * 100 : 0}%"></i></i></button></li>`; }).join("")}</ul>
      ${dias.length ? `<h2>Seus dias</h2><ul class="mdias">${dias.slice(0, 20).map(d => { const l = feitos.filter(f => f.d === d); return `<li><span>${br(d)}</span><b>${conta(l)}</b>${conteudos(d).map((c, i, a) => `<small>${esc(c.nome)}${a.length > 1 ? `, ${conta(c.l)}` : ""}</small>`).join("")}</li>`; }).join("")}</ul><div class="navq"><button type="button" data-m="copiar">Copiar resultado</button></div>` : ""}</div>`;
  }
  function paginaTema() {
    const g = TEMAS.find(x => x.id === grupo), l = treinosDe(g); let num = 0;
    tela.innerHTML = topo() + `<div class="pcorpo"><h1>${TEMAS.indexOf(g) + 1}. ${esc(g.nome)}</h1><p>Copie a tabela no caderno, feche e responda de memória.</p>
      ${l.map((x, k) => { const s = situacao(x), i = DIAS.indexOf(x), t = CADERNO.filter(c => x.caderno.includes(c.n));
        return `<article><h2>Treino ${k + 1} de ${l.length}<br>${esc(x.titulo)}</h2><p class="meta">${!s.vistos ? `${qts(s.total)}, ainda não feito` : s.feito ? `Feito, lembra de ${s.ok} em ${s.total}` : `Parou no meio, ${s.vistos} de ${s.total}`}</p><div class="navq"><button type="button" class="pri1" data-treino="${i}">${!s.vistos ? "Começar" : s.feito ? "Treinar de novo" : "Continuar"}</button>${t.map(c => `<button type="button" class="msec" data-folha="${c.n}">${t.length > 1 ? `Tabela ${c.n}` : "Ver a tabela"}</button>`).join("")}${noMapa(x.cartoes)}</div></article>`; }).join("")}
      <h2>Tudo o que estudar</h2><p class="meta">Toque em um assunto para abrir a explicação.</p>
      ${topicosDe(g).map(t => `<h3>${esc(t.nome.replace(/^\d+\. /, ""))}</h3><ul class="lista massuntos">${t.filhos.map(f => `<li><button type="button" data-topico="${f.id}"><b>${++num}. ${esc(f.nome)}</b><small>${comCartao.has(f.id) ? "com cartões" : "cartões em breve"}</small></button></li>`).join("")}</ul>`).join("")}</div>`;
  }
  function pergunta() {
    const item = s.fila[s.i], c = item.c, v = s.visto; let corpo;
    if (c.tipo === "escreva") corpo = `<form id="mform"><input id="mtexto" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Sua resposta" placeholder="Escreva a resposta" ${/^\d+$/.test(c.r[0]) ? 'inputmode="numeric"' : ""} ${v ? `disabled value="${esc(v.resp ?? "")}"` : ""}></form>`;
    else if (c.tipo === "escolha") corpo = `<div class="mops">${c.o.map((o, i) => `<button type="button" data-op="${i}" ${v ? "disabled" : ""} class="${v ? i === c.r ? "certa" : i === v.resp ? "errada" : "" : ""}">${esc(o)}</button>`).join("")}</div>`;
    else {
      const alvo = c.tipo === "ordem" ? c.o : c.o.map(x => x[1]);
      corpo = `<ol class="mvagas">${c.o.map((x, i) => `<li><b>${c.tipo === "ordem" ? i + 1 : esc(x[0])}</b><button type="button" data-vaga="${i}" ${v || !s.vez[i] ? "disabled" : ""} class="${v ? s.vez[i] === alvo[i] ? "certa" : "errada" : ""}" aria-label="${s.vez[i] ? "Tirar " + esc(s.vez[i]) : "Vazio"}">${s.vez[i] ? esc(s.vez[i]) : "..."}</button></li>`).join("")}</ol>${v ? "" : `<p class="meta">Toque nas respostas na ordem das linhas. Toque em uma linha para tirar.</p><div class="mfichas">${s.fichas.map((f, i) => s.vez.includes(f) ? "" : `<button type="button" data-ficha="${i}">${esc(f)}</button>`).join("")}</div>`}`;
    }
    const pode = c.tipo === "escreva" || (s.vez && s.vez.every(Boolean)), t = porId[c.topico];
    tela.innerHTML = topo(`<span class="meta">${item.repetida ? "De novo" : `${s.i + 1} de ${s.n}`}</span>`) + `<div class="pcorpo"><div class="barra"><i style="width:${Math.min(100, s.i / s.fila.length * 100)}%"></i></div><h1 id="mperg" tabindex="-1">${esc(c.p)}</h1>${corpo}
      ${v ? `<div class="pnota ${v.ok ? "ok" : ""}" role="status"><b>${v.ok ? "Certo" : v.resp === null ? "Tudo bem, agora guarde" : "Ainda não"}</b>${v.ok ? "" : `<p>Resposta: <b>${esc(certaDe(c))}</b></p>`}<p>${esc(c.dica)}</p></div><div class="navq"><button type="button" class="pri1" data-m="proxima">Próximo</button>${t ? `<button type="button" data-topico="${c.topico}">Ver a explicação</button>` : ""}</div>`
        : `<div class="navq">${c.tipo === "escolha" ? "" : `<button type="button" class="pri1" data-m="conferir" ${pode ? "" : "disabled"}>Conferir</button>`}<button type="button" data-m="esqueci">Não lembro</button></div>`}</div>`;
    (v ? tela.querySelector("[data-m=proxima]") : tela.querySelector("#mtexto") || tela.querySelector("#mperg")).focus({ preventScroll: !v });
  }
  function fim() {
    const erradas = [...new Set(s.fila.filter(x => x.repetida).map(x => x.c))];
    tela.innerHTML = topo() + `<div class="pcorpo"><h1>Você lembrou de ${s.ok} em ${s.n}</h1>${erradas.length ? `<p>Escreva estes no caderno. ${s.livre ? "" : "Eles voltam amanhã."}</p><ul class="merros">${erradas.map(c => `<li><span>${esc(c.p)}</span><b>${esc(certaDe(c))}</b></li>`).join("")}</ul>` : "<p>Tudo certo de primeira.</p>"}<div class="navq"><button type="button" class="pri1" data-m="fechar">Concluir</button>${s.livre ? "" : '<button type="button" data-m="copiar">Copiar resultado</button>'}${noMapa(s.fila.map(x => x.c))}</div></div>`;
  }
  function desenhar() { if (folha) pagina(); else if (!s) grupo ? paginaTema() : inicio(); else if (s.i < s.fila.length) pergunta(); else fim(); }
  function texto() {
    const l = meu().feitos; if (!l.length) return "";
    return "Treino de memória\n" + [...new Set(l.map(f => f.d))].reverse().map(d => {
      const x = l.filter(f => f.d === d), e = primeiras(x).filter(f => !f.ok), livres = x.filter(f => f.t === "l");
      const erro = f => { const c = achar(f.i), re = x.filter(y => y.i === f.i && y.t === "r"); return `- ${c.p} [${c.id}, ${c.topico}] Respondi: ${f.r || "em branco"}. Certa: ${certaDe(c)}.${re.length ? ` Refiz: ${re.map(y => y.ok ? "acertei" : `errei (${y.r || "em branco"})`).join(", ")}.` : ""}`; };
      const livre = livres.length ? `\nTreino livre: ${livres.filter(f => f.ok).length} de ${livres.length}${livres.filter(f => !f.ok).map(f => `\n- errei [${f.i}] ${achar(f.i).p} Respondi: ${f.r || "em branco"}`).join("")}` : "";
      return `\n${br(d)}: ${conta(primeiras(x))}\n${conteudos(d).map(c => `${c.nome}: ${conta(c.l)}`).join("\n")}\n${e.map(erro).join("\n") || "- nenhum erro"}${livre}`;
    }).join("\n");
  }

  tela.addEventListener("submit", e => { e.preventDefault(); const v = tela.querySelector("#mtexto").value; if (v.trim() && !s.visto) conferir(v); });
  tela.addEventListener("click", e => {
    e.stopPropagation(); // o mapa também escuta cliques e usa os mesmos nomes de atributo
    const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
    if (d.folha) { folha = +d.folha; desenhar(); tela.scrollTop = 0; return; }
    if (d.tema) { grupo = d.tema; desenhar(); tela.scrollTop = 0; return; }
    if (d.treino) { // cartão ainda não visto ou na hora de voltar vale ponto. Se não há nenhum, é treino livre
      const l = DIAS[+d.treino].cartoes, c = meu().cartas, valem = l.filter(x => !c[x.id] || c[x.id].p <= hoje());
      comecar((valem.length ? valem : misturar(l)).map(x => achar(x.id)), !valem.length); tela.scrollTop = 0; return;
    }
    if (d.op) return conferir(+d.op);
    if (d.ficha) { s.vez[s.vez.indexOf(null)] = s.fichas[+d.ficha]; return desenhar(); }
    if (d.vaga) { s.vez[+d.vaga] = null; return desenhar(); }
    if (d.topico) { s = null; voltaAo = grupo; return ir(d.topico); } // ao voltar para a Memória, reabre o mesmo tema
    switch (d.m) {
      case "voltar": if (folha) { folha = null; desenhar(); tela.scrollTop = 0; } else if (s) { s = null; desenhar(); } else if (grupo) { grupo = null; desenhar(); tela.scrollTop = 0; } else ir("inicio"); break;
      case "comecar": comecar(deHoje().rever); break;
      case "livre": comecar(misturar([...new Set(primeiras(meu().feitos).filter(f => f.d === hoje()).map(f => f.i))].map(achar)), true); break;
      case "conferir": { const i = tela.querySelector("#mtexto"); if (!i) conferir(); else if (i.value.trim()) conferir(i.value); else i.focus(); break; }
      case "esqueci": conferir(null); break;
      case "proxima": s.i++; preparar(); break;
      case "fechar": s = null; desenhar(); break;
      case "copiar": copiarTexto(texto(), "Resultado copiado. Cole no chat."); break;
    }
  });
  function rota(h) { const sim = h === "memoria"; document.body.classList.toggle("emmemoria", sim); tela.hidden = !sim; if (sim) { grupo ??= voltaAo; voltaAo = null; desenhar(); tela.scrollTop = 0; } else { s = folha = grupo = null; tela.innerHTML = ""; } }
  return { rota, limpar, vazio, texto, faltam: () => { const h = deHoje(); return h.faltam; }, redesenhar: () => { if (!tela.hidden && !s) desenhar(); } };
};
