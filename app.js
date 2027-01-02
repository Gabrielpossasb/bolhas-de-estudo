"use strict";
(() => {
const $ = s => document.querySelector(s);
const CHAVE = "mapa-ufms-ti-v1";
const NOME_ESTADO = { novo: "Não estudei", revendo: "Já estudei", sei: "Já domino" };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const semTag = s => String(s).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
const norm = s => semTag(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const plural = n => n === 1 ? "1 questão" : n + " questões";
/* Total de exercícios do tópico (banca e criados), diferente de n.q, que conta só o que caiu na FAPEC. */
const totalEx = n => n.folha ? (n.teste ? doTopico(n).length : 0) : n.filhos.reduce((s, f) => s + totalEx(f), 0);
const contagem = n => { const e = totalEx(n), c = n.q ? `${plural(n.q)} da FAPEC` : "nenhuma da FAPEC"; return e ? `${e} exercícios (${c})` : `ainda sem exercícios (${c})`; };

/* ---------- dados ---------- */
const raiz = { id: "inicio", nome: "UFMS 2026, Técnico em TI", nomeCurto: "UFMS Técnico em\u00a0TI", cor: "#f3f3f3", filhos: window.CONTEUDO };
const porId = {}, questoes = {}, idQ = (origem, numero) => norm(origem + "-" + numero).replace(/[^a-z0-9]+/g, "-");
(function indexar(n, pai, mat) {
  if (porId[n.id]) console.error("id repetido", n.id);
  porId[n.id] = n; n.pai = pai; n.mat = mat || (pai === raiz ? n : null);
  n.cor = n.cor || (n.mat && n.mat.cor);
  (n.filhos || []).forEach(f => indexar(f, n, n.mat));
  n.folha = !(n.filhos && n.filhos.length);
  const num = /^(\d\d)\. (.+)/.exec(n.nome); if (num) [, n.num, n.nome] = num; // o número do tema sai do nome, para não brigar com o passo da trilha
  (n.filhos || []).forEach((f, i) => f.passo = i + 1);
  n.tema = /^t\d\d$/.test(n.id);
  if (n.caiu) n.q = Object.values(n.caiu).flat().length;
  else if (n.teste) n.q = (n.jaCaiu || n.teste).filter(t => t.fapec && !t.vizinha).length;
  else n.q = (n.filhos || []).reduce((s, f) => s + f.q, 0);
  [...(n.teste || []), ...(n.reforco || []), ...(n.criados || [])].forEach(t => { t.id = idQ(t.origem, t.numero); questoes[t.id] = questoes[t.id] || t; });
})(raiz, null, null);
const folhas = n => n.folha ? [n] : n.filhos.flatMap(folhas);
const temas = Object.values(porId).filter(n => n.tema);
/* Trilha: todos os tópicos com explicação, na ordem de estudo definida em conteudo/trilha.js. */
const rota = folhas(raiz).filter(n => n.frase), vizinho = (n, d) => rota[rota.indexOf(n) + d];
/* Peso de cada tema = metade dos pontos da matéria dividida por igual + metade pela frequência nas provas. */
raiz.filhos.forEach(m => {
  const ts = temas.filter(t => t.mat === m), tot = ts.reduce((s, t) => s + t.q + 1, 0);
  ts.forEach(t => {
    t.peso = m.pontos * (0.5 / ts.length + 0.5 * (t.q + 1) / tot);
    t.prioridade = t.peso >= 3 ? "alta" : t.peso >= 1.8 ? "média" : "baixa";
    const si = (t.filhos || []).reduce((s, f) => s + f.importancia, 0);
    (t.filhos || []).forEach(f => f.peso = t.peso * f.importancia / si);
  });
});
(function somar(n) { (n.filhos || []).forEach(somar); if (n.peso == null) n.peso = n.filhos.reduce((s, f) => s + f.peso, 0); })(raiz);
/* O que já foi produzido: 0 = só o roteiro, 1 = tem explicação, 2 = tem explicação e vídeo. */
const pronto = n => { const fs = folhas(n), e = fs.filter(f => f.frase).length, v = fs.filter(f => f.video || f.videos).length; return { nivel: !e ? 0 : v === fs.length ? 2 : 1, v, total: fs.length }; };
const textoPronto = n => { const p = pronto(n); return !p.nivel ? "só o roteiro" : n.folha ? (p.v ? "com explicação e vídeo" : "com explicação, sem vídeo") : p.v ? `com explicação, vídeo em ${p.v} de ${p.total}` : "com explicação, sem vídeo"; };
const ordem = { alta: 0, "média": 1, baixa: 2 };
(function pri(n) { (n.filhos || []).forEach(pri); if (!n.prioridade && n.filhos) n.prioridade = n.filhos.map(f => f.prioridade).sort((a, b) => ordem[a] - ordem[b])[0]; })(raiz);

/* ---------- estado salvo ---------- */
/* testes: histórico, cada um { d: data, n: tópico, tipo, r: [[id da questão, opção marcada ou -1, acertou]] } */
let dados;
const provas = window.criarProvas({ esc, avisar: m => avisar(m), copiarTexto: (t, m) => copiarTexto(t, m), ir: id => ir(id), porId, ler: () => dados, salvar: () => salvar() });
const memoria = window.criarMemoria({ esc, copiarTexto: (t, m) => copiarTexto(t, m), ir: id => ir(id), porId, ler: () => dados, salvar: () => salvar() });
const vazio = () => ({ estado: {}, notas: {}, respostas: {}, testes: [], quando: {}, provas: provas.vazio(), memoria: memoria.vazio(), salvo: 0 });
function limpar(d) {
  const o = vazio();
  if (!d || typeof d !== "object") return o;
  for (const [k, v] of Object.entries(d.estado || {})) if (porId[k] && NOME_ESTADO[v]) o.estado[k] = v;
  for (const [k, v] of Object.entries(d.notas || {})) if (porId[k] && typeof v === "string") o.notas[k] = v;
  for (const [k, v] of Object.entries(d.respostas || {})) if (typeof v === "boolean") o.respostas[k] = v;
  for (const [k, v] of Object.entries(d.quando || {})) if (o.estado[k] && !isNaN(Date.parse(v))) o.quando[k] = v;
  o.provas = provas.limpar(d.provas); o.memoria = memoria.limpar(d.memoria);
  if (Number.isFinite(d.salvo)) o.salvo = d.salvo;
  if (Array.isArray(d.testes)) o.testes = d.testes.filter(x => x && porId[x.n] && !isNaN(Date.parse(x.d)) && Array.isArray(x.r)).map(x => ({ d: x.d, n: x.n, tipo: ["reforco", "bateria", "criados", "geral"].includes(x.tipo) ? x.tipo : "teste", r: x.r.filter(q => Array.isArray(q) && questoes[q[0]]).map(q => [q[0], Number.isInteger(q[1]) ? q[1] : -1, q[2] === true]) })).slice(-300);
  return o;
}
dados = vazio();
try { dados = limpar(JSON.parse(localStorage.getItem(CHAVE))); } catch (e) { console.warn(e); }
const guardarLocal = () => { try { localStorage.setItem(CHAVE, JSON.stringify(dados)); } catch (e) { avisar("Não consegui salvar neste navegador. Use Exportar."); } };
function salvar() { dados.salvo = Date.now(); guardarLocal(); ligacao.gravar(); }
const estado = n => dados.estado[n.id] || "novo";
const progresso = n => {
  const fs = folhas(n), t = fs.reduce((s, f) => s + f.peso, 0);
  return fs.reduce((s, f) => s + f.peso * (estado(f) === "novo" ? 0 : 1), 0) / t;
};
/* Próximo passo: o primeiro tópico da trilha que ainda não foi marcado como estudado. */
const seguir = (n = raiz) => rota.find(f => estado(f) === "novo" && (n === raiz || folhas(n).includes(f)));
const contem = (n, f) => { for (; f; f = f.pai) if (f === n) return true; return false; };
let tAviso;
function avisar(m) { const a = $("#aviso"); a.textContent = m; a.hidden = false; clearTimeout(tAviso); tAviso = setTimeout(() => a.hidden = true, 3500); }

/* ---------- navegação ---------- */
let atual = raiz, filtro = "tudo", modoRevisao = false;
const nivel = () => atual.folha ? atual.pai : atual;
function ir(id) { if (location.hash.slice(1) === id) aoMudar(); else location.hash = id; }
function expandir(sim) {
  document.body.classList.toggle("largo", sim);
  const b = $("#expandir"); b.setAttribute("aria-pressed", sim); b.textContent = sim ? "⤡ Voltar ao mapa" : "⤢ Expandir";
}
const semMov = matchMedia("(prefers-reduced-motion: reduce)");
const CURVA = "cubic-bezier(.22,1,.36,1)";
/* Troca de layout com transição suave, quando o navegador permite. */
function suave(fn) { if (document.startViewTransition && !semMov.matches) document.startViewTransition(fn); else fn(); }
function rotuloSecoes() {
  const ds = [...document.querySelectorAll("#conteudo details")], b = $("#abrirTudo");
  b.hidden = ds.length < 2; b.textContent = ds.every(d => d.open) ? "Fechar tudo" : "Abrir tudo";
}
function subir() { if (atual.pai) ir(atual.pai.id); }
let nivelDesenhado = null;
function aoMudar() {
  atual = porId[location.hash.slice(1)] || raiz;
  fecharBateria(); modoRevisao = false;
  document.body.classList.toggle("painel", atual.folha);
  if (!atual.folha) expandir(false);
  desenharTrilha();
  if (nivelDesenhado !== nivel()) desenharMapa(true); else marcarSel();
  desenharPainel();
  provas.rota(location.hash.slice(1)); memoria.rota(location.hash.slice(1));
}
function desenharTrilha() {
  const c = []; for (let n = atual; n; n = n.pai) c.unshift(n);
  $("#trilha").innerHTML = c.map((n, i) => {
    const nome = n === raiz ? "Prova" : esc(n.nomeCurto);
    return i === c.length - 1 ? `<b>${nome}</b>` : `<button type="button" data-ir="${n.id}">${nome}</button><span>›</span>`;
  }).join("");
  $("#voltar").disabled = atual === raiz;
}

/* ---------- mapa ---------- */
function posicionar(nos, W, H, raioCentro) {
  const area = W * H * 0.33, soma = nos.reduce((s, n) => s + n.valor, 0) || 1;
  const k = Math.sqrt(area / Math.PI / soma), max = Math.min(W, H) * 0.2;
  nos.forEach((n, i) => {
    n.r = Math.max(W < 600 ? 52 : 44, // no celular a bolha mínima é maior, para a letra não sumir
      Math.min(max, k * Math.sqrt(n.valor)));
    const a = (i / nos.length) * 2 * Math.PI - Math.PI / 2 - (nos.length > 2 ? .35 : 0); // o passo 1 fica no alto e os outros seguem no sentido do relógio
    n.x = W / 2 + Math.cos(a) * W * 0.32;
    n.y = H / 2 + Math.sin(a) * H * 0.32;
  });
  const centro = { x: W / 2, y: H / 2, r: raioCentro, fixo: true };
  const todos = [centro, ...nos];
  for (let q = 0; q < 500; q++) {
    for (const n of nos) { n.x += (centro.x - n.x) * 0.004; n.y += (centro.y - n.y) * 0.004; }
    for (let i = 0; i < todos.length; i++) for (let j = i + 1; j < todos.length; j++) {
      const a = todos[i], b = todos[j];
      let dx = b.x - a.x, dy = b.y - a.y;
      const d = Math.hypot(dx, dy) || 1;
      const falta = a.r + b.r + (a.fixo ? 18 : 10) - d;
      if (falta > 0) {
        dx /= d; dy /= d;
        const p = a.fixo ? 1 : 0.5;
        b.x += dx * falta * p; b.y += dy * falta * p;
        if (!a.fixo) { a.x -= dx * falta * 0.5; a.y -= dy * falta * 0.5; }
      }
    }
    for (const n of nos) {
      n.x = Math.max(n.r + 8, Math.min(W - n.r - 8, n.x));
      n.y = Math.max(n.r + 16, Math.min(H - n.r - 38, n.y));
    }
  }
  return { centro, nos };
}
const sobrepoe = p => { const t = [p.centro, ...p.nos]; return t.some((a, i) => t.some((b, j) => j > i && Math.hypot(a.x - b.x, a.y - b.y) < a.r + b.r)); };

const ctx = document.createElement("canvas").getContext("2d");
const fonte = getComputedStyle(document.body).fontFamily;
/* Quebra o nome em linhas que cabem dentro do círculo, da maior letra para a menor. */
function encaixar(nome, sub, r) {
  const R = r - 9, pals = nome.split(" ");
  for (let fs = Math.min(20, Math.round(r / 3.6)); fs >= 9; fs--) {
    const fsub = Math.max(11, Math.min(14, fs - 2)), lh = fs * 1.15, hs = sub ? fsub * 1.15 + 2 : 0;
    ctx.font = `500 ${fs}px ${fonte}`;
    for (let n = 1; n <= Math.min(4, pals.length); n++) {
      const alt = n * lh + hs, linhas = []; let k = 0, ok = alt / 2 < R;
      for (let i = 0; i < n && ok; i++) {
        const y0 = -alt / 2 + i * lh, y = Math.max(Math.abs(y0), Math.abs(y0 + lh));
        const larg = 2 * Math.sqrt(Math.max(0, R * R - y * y)); let l = "";
        while (k < pals.length && ctx.measureText(l ? l + " " + pals[k] : pals[k]).width <= larg) l = l ? l + " " + pals[k++] : pals[k++];
        if (!l) ok = false; linhas.push(l);
      }
      if (!ok || k < pals.length) continue;
      if (sub) { ctx.font = `350 ${fsub}px ${fonte}`; const y = alt / 2; if (ctx.measureText(sub).width > 2 * Math.sqrt(Math.max(0, R * R - y * y))) { ctx.font = `500 ${fs}px ${fonte}`; continue; } }
      return { linhas, fs, fsub };
    }
  }
  console.warn("nome não coube", nome); return { linhas: pals, fs: 9, fsub: 9 };
}
const passa = f => filtro === "tudo" || (filtro === "importantes" ? f.prioridade === "alta" : estado(f) === "novo");
const visivel = n => filtro === "importantes" && !n.folha ? n.prioridade === "alta" : n.folha ? passa(n) : folhas(n).some(passa);

function bolha(n, p, centro, proximo) {
  const b = document.createElement("button"), r = p.r, feito = progresso(n) > .999;
  b.type = "button"; const pt = pronto(n), selo = !centro && pt.v && (n.folha || n.tema) ? (n.folha ? "▶" : `▶ ${pt.v}/${pt.total}`) : "";
  b.className = "bolha" + (centro ? " centro" : (pt.nivel ? "" : " falta") + (proximo ? " segue" : "")); b.dataset.id = n.id;
  b.style.cssText = `left:${p.x - r}px;top:${p.y - r}px;width:${2 * r}px;height:${2 * r}px;--c:${n.cor}`;
  const ex = totalEx(n), sub = ex ? ex + " exercícios" : "em breve", curto = r < 62 && ex ? ex + " q." : sub, t = encaixar(n.nomeCurto, curto, r), pr = progresso(n), c = 2 * Math.PI * (r - 2);
  b.setAttribute("aria-label", `${centro ? "" : `Passo ${n.passo}${proximo ? ", continue por aqui" : ""}: `}${n.nome}, ${sub}, ${Math.round(pr * 100)}% estudado${centro ? "" : ", " + textoPronto(n)}${centro && n.pai ? ", voltar um nível" : ""}`);
  b.innerHTML = `<span class="disco"></span><svg class="anel" viewBox="0 0 ${2 * r} ${2 * r}"><circle class="t" cx="${r}" cy="${r}" r="${r - 2}"/>${pr > 0 ? `<circle class="p" cx="${r}" cy="${r}" r="${r - 2}" stroke-dasharray="${c * pr} ${c}"/>` : ""}</svg><span class="rot" style="font-size:${t.fs}px">${t.linhas.map(l => `<span>${esc(l)}</span>`).join("")}<small style="font-size:${t.fsub}px">${curto}</small></span>${selo ? `<span class="selo">${selo}</span>` : ""}${centro ? "" : `<span class="passo${feito ? " feito" : ""}">${n.passo}</span>`}`;
  b.onclick = () => centro ? (n.pai ? ir(n.pai.id) : abrirPainel()) : ir(n.id);
  return b;
}
/* O nível antigo se despede em uma cópia, crescendo ao entrar em uma bolha e encolhendo ao voltar. */
function despedir(palco, de, para) {
  if (!de || de === para || !palco.firstChild) return;
  let entrando = false; for (let n = para; n; n = n.pai) if (n.pai === de) entrando = true;
  const alvo = entrando && palco.querySelector(`[data-id="${para.id}"]`), c = palco.cloneNode(true);
  document.querySelectorAll(".saindo").forEach(x => x.remove());
  const capa = document.createElement("div"); capa.className = "saindo"; capa.setAttribute("aria-hidden", "true"); capa.inert = true;
  c.removeAttribute("id"); capa.append(c);
  c.style.transformOrigin = alvo ? `${alvo.offsetLeft + alvo.offsetWidth / 2}px ${alvo.offsetTop + alvo.offsetHeight / 2}px` : "50% 50%";
  palco.before(capa);
  c.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: `scale(${entrando ? 1.25 : .85})` }], { duration: 260, easing: "ease-out", fill: "forwards" }).finished.then(() => capa.remove(), () => capa.remove());
}
function desenharMapa(animar) {
  const no = nivel(), palco = $("#palco"), W = $("#mapa").clientWidth, H0 = $("#mapa").clientHeight;
  if (!W || !H0) return;
  const mexe = animar && !semMov.matches;
  const desliza = !animar && nivelDesenhado === no && !semMov.matches, antes = new Map();
  if (desliza) palco.querySelectorAll(".bolha").forEach(b => antes.set(b.dataset.id, b.getBoundingClientRect()));
  if (mexe) despedir(palco, nivelDesenhado, no);
  nivelDesenhado = no;
  const vis = no.filhos.filter(visivel);
  let H = H0, pos;
  for (let i = 0; i < 25; i++, H += 50) {
    const rc = Math.max(62, Math.min(96, Math.min(W, H0) * 0.15));
    pos = posicionar(vis.map(n => ({ n, valor: n.peso })), W, H, rc);
    if (!sobrepoe(pos)) break;
  }
  palco.style.height = H > H0 ? H + "px" : "100%";
  palco.innerHTML = `<svg class="linhas" width="${W}" height="${H}">${pos.nos.slice(1).map((p, i) => `<line x1="${pos.nos[i].x}" y1="${pos.nos[i].y}" x2="${p.x}" y2="${p.y}"/>`).join("")}</svg>`;
  const prox = seguir(no);
  if (mexe) palco.firstChild.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 180, easing: "ease-out", fill: "backwards" });
  pos.nos.forEach((p, i) => {
    const b = bolha(p.n, p, false, contem(p.n, prox)); palco.append(b);
    if (mexe) b.animate([{ transform: `translate(${(pos.centro.x - p.x) * .45}px,${(pos.centro.y - p.y) * .45}px) scale(.55)`, opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 700, delay: 130 + i * 28, easing: CURVA, fill: "backwards" });
  });
  const meio = bolha(no, pos.centro, true); palco.append(meio);
  if (mexe) meio.animate([{ transform: "scale(.8)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 600, delay: 110, easing: CURVA, fill: "backwards" });
  if (!vis.length) palco.insertAdjacentHTML("beforeend", `<p class="vazio">Nenhum tópico aqui com esse filtro. Escolha "Tudo" para ver todos.</p>`);
  if (vis.length) palco.insertAdjacentHTML("beforeend", `<p class="legenda" aria-hidden="true">${vis.some(n => contem(n, prox)) ? `<span class="lg1">Continue por aqui</span>` : ""}${vis.some(n => pronto(n).v) ? `<span class="lg2">Com vídeo</span>` : ""}${vis.some(n => !pronto(n).nivel) ? `<span class="lg0">Ainda sem explicação</span>` : ""}</p>`);
  marcarSel();
  if (antes.size) deslizar(palco, antes, pos);
}
/* Mudou o tamanho do mapa: cada bolha sai de onde estava e vai até o novo lugar, e as linhas acompanham. */
let quadro = 0;
function deslizar(palco, antes, pos) {
  const base = palco.getBoundingClientRect(), bs = [...palco.querySelectorAll(".bolha")], ls = [...palco.querySelectorAll("line")], tempo = 420;
  bs.forEach(b => {
    const a = antes.get(b.dataset.id), d = b.getBoundingClientRect(); if (!a) return;
    const dx = a.x + a.width / 2 - d.x - d.width / 2, dy = a.y + a.height / 2 - d.y - d.height / 2, k = a.width / d.width;
    if (Math.abs(dx) + Math.abs(dy) > .5 || Math.abs(k - 1) > .005) b.animate([{ transform: `translate(${dx}px,${dy}px) scale(${k})` }, { transform: "none" }], { duration: tempo, easing: CURVA });
  });
  cancelAnimationFrame(quadro);
  const fim = performance.now() + tempo + 40, no = id => { const r = id.getBoundingClientRect(); return [r.x + r.width / 2 - base.x, r.y + r.height / 2 - palco.getBoundingClientRect().y]; };
  const meio = bs[bs.length - 1];
  (function passo() {
    if (!meio.isConnected) return;
    ls.forEach((l, i) => { const [cx, cy] = no(bs[i]), [x, y] = no(bs[i + 1]); l.setAttribute("x1", cx); l.setAttribute("y1", cy); l.setAttribute("x2", x); l.setAttribute("y2", y); });
    if (performance.now() < fim) quadro = requestAnimationFrame(passo);
  })();
}
function marcarSel() { document.querySelectorAll("#palco .bolha").forEach(b => b.classList.toggle("sel", atual.folha && b.dataset.id === atual.id)); }

/* ---------- painel ---------- */
function abrirPainel() { document.body.classList.add("painel"); $("#painel").scrollTop = 0; }
const pri = p => `<span class="pri ${p}">${p}</span>`;
const item = (n, extra) => `<li><button type="button" data-ir="${n.id}"><b>${esc(n.nome)}</b>${pri(n.prioridade)}<small>${extra || `${contagem(n)}, ${n.folha ? NOME_ESTADO[estado(n)].toLowerCase() : Math.round(progresso(n) * 100) + "% estudado"}, ${textoPronto(n)}`}</small></button></li>`;
/* Lista na ordem da trilha: número, nome e situação. */
const passos = (l, extra, ini = 0) => { const prox = seguir(l === temas ? raiz : l[0].pai); return `<ol class="lista passos">${l.map((n, i) => `<li${contem(n, prox) ? ' class="segue"' : ""}><button type="button" data-ir="${n.id}"><i class="passo${progresso(n) > .999 ? " feito" : ""}">${ini + i + 1}</i><b>${esc(n.nome)}</b>${pri(n.prioridade)}<small>${extra(n)}</small></button></li>`).join("")}</ol>`; };
/* Vídeos do YouTube: abrem em outra aba. No tema, cada parte mostra os seus e diz quais tópicos eles explicam. */
const cartaoVideo = (v, temas) => `<li><a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener noreferrer"><i aria-hidden="true">▶</i><b>${esc(v.titulo)}</b><small>${esc(v.canal)}, ${v.ano}, ${v.tempo}</small></a><p>${esc(v.mostra)}${v.falta ? ` Não mostra ${esc(v.falta)}, veja na explicação.` : ""}</p>${temas ? `<p class="explica">Explica: ${v.topicos.filter(t => temas.includes(t)).map(t => esc(porId[t].nomeCurto)).join(", ")}</p>` : ""}</li>`;
const listaVideos = (l, temas) => `<ul class="yt">${l.map(v => cartaoVideo(v, temas)).join("")}</ul>`;
const plVideos = q => q === 1 ? "1 vídeo" : `${q} vídeos`;
const blocoPartes = n => { let ini = 0; return n.partes.map((p, i) => { const l = p.topicos.map(t => porId[t]), vs = [...new Map(l.flatMap(f => f.videos).map(v => [v.id, v])).values()], h = `<h3 class="parte">Parte ${i + 1}: ${esc(p.nome)}</h3>${passos(l, situacao, ini)}${secao("Vídeos desta parte", listaVideos(vs, p.topicos), false, plVideos(vs.length))}`; ini += l.length; return h; }).join(""); };
const situacao = n => !pronto(n).nivel ? "ainda sem explicação" : `${n.folha ? NOME_ESTADO[estado(n)].toLowerCase() : Math.round(progresso(n) * 100) + "% estudado"}, ${contagem(n)}`;
const botaoSeguir = n => { const f = seguir(n); return f ? `<div class="navq"><button type="button" class="pri1 seguir" data-ir="${f.id}">${folhas(n).some(x => x.frase && estado(x) !== "novo") ? "Continuar" : "Começar"}: ${esc(f.nomeCurto)}</button></div>` : ""; };
const navTopico = n => { const a = vizinho(n, -1), d = vizinho(n, 1), rot = f => `${esc(f.nomeCurto)}${f.pai !== n.pai ? `<small>${esc(f.pai.nomeCurto)}</small>` : ""}`; return `<nav class="vai" aria-label="Trilha de estudo">${a ? `<button type="button" data-ir="${a.id}"><small>‹ Anterior</small>${rot(a)}</button>` : "<span></span>"}${d ? `<button type="button" class="dep" data-ir="${d.id}"><small>Próximo ›</small>${rot(d)}</button>` : ""}</nav>`; };
const blocoTermos = n => n.termos ? secao("Palavras que você ainda vai estudar", `<p>Aparecem aqui, mas são explicadas mais à frente. Por enquanto, basta isto:</p><ul class="termos">${n.termos.map(([t, d, id]) => `<li><b>${esc(t)}</b>: ${esc(d)}. <button type="button" class="link" data-ir="${id}">Ver tópico</button></li>`).join("")}</ul>`, false, n.termos.length === 1 ? "1 palavra" : `${n.termos.length} palavras`) : "";
const tabela = t => `<div class="rolar"><table><caption>${esc(t.titulo)}</caption><thead><tr>${t.colunas.map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${t.linhas.map(l => `<tr>${l.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
function sequencia(s) {
  const n = s.atores.length, x = i => (i + .5) / n * 100;
  return `<div class="seq"><h3>${esc(s.titulo)}</h3><div class="atores">${s.atores.map(a => `<span>${esc(a)}</span>`).join("")}</div><div class="corpo">${s.atores.map((_, i) => `<i class="vida" style="left:${x(i)}%"></i>`).join("")}${s.msgs.map(([a, b, t], i) => `<div class="msg ${b > a ? "d" : "e"}" style="margin-left:${x(Math.min(a, b))}%;width:${Math.abs(b - a) / n * 100}%"><span>${i + 1}. ${esc(t)}</span></div>`).join("")}</div></div>`;
}
/* Os exercícios do tópico em uma lista só. Cada questão traz a etiqueta "Da banca" ou "Criada". */
const blocoTeste = n => `<div id="teste">${n.aviso ? `<p class="obs">${esc(n.aviso)}</p>` : ""}<div class="ultimo">${ultimo(n)}</div>${doTopico(n).map(htmlQuestao).join("")}<div class="navq"><button type="button" class="pri1" id="finalizar">Finalizar teste</button><button type="button" id="refazer">Limpar e refazer</button></div><div class="resultado" role="status"></div></div>`;
const linkFonte = ([, nome, url]) => url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(nome)}</a>` : esc(nome);
const blocoFontes = n => n.fontes ? secao("Fontes", `<p>Os pontos principais da explicação e os exercícios criados foram conferidos em ${n.conferido} com estas páginas. O texto é próprio, não é cópia.</p><ul class="fontes">${n.fontes.map(f => `<li><span>${esc(f[0])}</span> ${linkFonte(f)}</li>`).join("")}</ul>`, false, `${n.fontes.length} páginas`) : "";
const etiqueta = t => `<span class="et${t.criada ? " cri" : ""}">${t.criada ? "Criada" : "Da banca"}</span>`;
/* Encaixa cada diagrama logo depois do parágrafo que ele ilustra. */
function explicacao(n) {
  const pecas = { seq: n.sequencia ? sequencia(n.sequencia) : "", tab: n.tabela ? tabela(n.tabela) : "" };
  const figs = n.figuras || [], usadas = new Set(figs.map(f => f[1]));
  const ps = n.explicacao.split("</p>").slice(0, -1).map((p, i) => p + "</p>" + figs.filter(f => f[0] === i).map(f => pecas[f[1]] ?? f[1]).join(""));
  return ps.join("") + ["seq", "tab"].filter(k => !usadas.has(k)).map(k => pecas[k]).join("");
}
const listaCaiu = c => Object.entries(c).map(([p, qs]) => `<tr><td>${esc(p)}</td><td class="num">${qs.join(", ")}</td></tr>`).join("");
const secao = (t, corpo, aberto, nota) => `<details${aberto ? " open" : ""}><summary>${t}${nota ? ` <span>${nota}</span>` : ""}</summary><div>${corpo}</div></details>`;
const comum = n => `<h2>Minhas anotações</h2><textarea id="nota" aria-label="Anotações deste tópico" placeholder="Escreva aqui. Salva sozinho.">${esc(dados.notas[n.id] || "")}</textarea>`;
const botoesEstado = n => `<div class="estado" role="group" aria-label="Seu progresso">${Object.entries(NOME_ESTADO).map(([k, v]) => `<button type="button" data-estado="${k}" aria-pressed="${estado(n) === k}">${v}</button>`).join("")}</div>`;

const bin = s => s.replace(/(?<![\d.,>])[01]{4,}(?![\d.,]\d)/g, m => `<span class="bin">${m}</span>`);
function htmlQuestao(t, i) {
  return `<div class="q" data-q="${i}"><div class="fonte">${etiqueta(t)} ${t.criada ? "não caiu em prova" : `${esc(t.origem)}, questão ${t.numero}`}${t.resumida ? ", enunciado resumido" : ""}${t.cega ? ", teste cego" : ""}${t.vizinha ? `, ligada ao ${t.vizinha}` : ""}</div><div class="enun">${bin(t.pergunta)}</div>${t.opcoes.map((o, k) => `<button type="button" class="op" data-op="${k}"><b>${"ABCDE"[k]}</b><span>${bin(esc(o))}</span></button>`).join("")}<div class="res"></div></div>`;
}
function responder(div, t, k) {
  div.querySelectorAll(".op").forEach((b, i) => { b.disabled = true; if (i === t.resposta) b.classList.add("ok"); else if (i === k) b.classList.add("no"); });
  const certo = k === t.resposta;
  div.querySelector(".res").innerHTML = `<div class="pq"><b class="${certo ? "ok" : "no"}">${certo ? "Certo." : "Errado."} Gabarito${t.criada ? "" : " oficial"}: ${"ABCDE"[t.resposta]}.</b> ${bin(esc(t.porque))}${t.fonte ? `<small class="fq">Fonte: ${linkFonte(t.fonte)}</small>` : ""}</div>`;
  dados.respostas[t.id] = certo; sessao[t.id] = [k, certo]; salvar();
  return certo;
}

/* ---------- resultados e reforço ---------- */
let sessao = {}; // respostas do teste que está aberto agora
const data = d => new Date(d).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
const acertos = r => r.filter(q => q[2]).length;
const nomeQ = t => t.criada ? `Questão criada ${t.numero}` : `${t.origem}, questão ${t.numero}`;
/* deBanca: as questões da FAPEC e parecidas ou, sem elas, as reais de outras bancas. Se a lista ficar com menos de 5, entram também as do reforço. doTopico: essas e as criadas. */
const deBanca = n => n.teste?.length ? [...n.teste, ...(n.reforco || []).slice(0, Math.max(0, 5 - n.teste.length - (n.criados || []).length))] : n.reforco || [], doTopico = n => [...deBanca(n), ...(n.criados || [])], todasDe = n => [...doTopico(n), ...doReforco(n)];
const doReforco = n => { const v = new Set(deBanca(n).map(t => t.id)); return [...(n.reforco || []), ...(n.reforcoDe || []).map(([o, k]) => { const t = questoes[idQ(o, k)]; if (!t) console.error("reforço não encontrado", o, k); return t; }).filter(Boolean)].filter(t => !v.has(t.id)); };
/* Lista: primeiro as questões que ainda não foram respondidas, depois as erradas. */
function montarReforco(n) {
  const extra = doReforco(n), novas = extra.filter(t => !(t.id in dados.respostas)), erradas = todasDe(n).filter(t => dados.respostas[t.id] === false);
  return { novas, erradas, fila: [...novas, ...erradas] };
}
function botoesReforco(n) {
  const { novas, erradas, fila } = montarReforco(n);
  return (fila.length ? `<button type="button" class="pri1" data-reforco="${n.id}">Lista de reforço, ${plural(fila.length)}</button>` : "");
}
const textoReforco = n => { const { novas, erradas } = montarReforco(n); const e = erradas.length ? `${plural(erradas.length)} que você errou, para refazer` : ""; return novas.length ? `A lista tem ${plural(novas.length)} de prova que você ainda não fez${e ? ` e ${e}` : ""}.` : `Você já fez os exercícios novos da lista.${e ? ` A lista tem ${e}.` : ""} ${(n.criados || []).some(t => !(t.id in dados.respostas)) ? "Você ainda tem exercícios para fazer neste tópico." : "Para uma revisão maior, faça o teste geral do tema."}`; };
const linhasTeste = r => `<ul class="gab">${r.map(([id, k, ok]) => { const t = questoes[id]; return `<li class="${ok ? "certa" : "errada"}"><b>${ok ? "Certa" : k < 0 ? "Em branco" : "Errada"}</b><span>${esc(t.resumo)}<small>${etiqueta(t)} ${esc(nomeQ(t))}. ${k < 0 ? "" : `Você marcou ${"ABCDE"[k]}. `}Gabarito: ${"ABCDE"[t.resposta]}.</small></span></li>`; }).join("")}</ul>`;
function ultimo(n) {
  const x = dados.testes.filter(x => x.n === n.id).at(-1); if (!x) return "";
  return `<p class="obs">Último resultado: ${acertos(x.r)} de ${x.r.length}, em ${data(x.d)}. <button type="button" class="link" data-relatorio="${n.id}">Ver relatório</button></p>`;
}
function guardarTeste(n, tipo, r) { dados.testes.push({ d: new Date().toISOString(), n: n.id, tipo, r }); dados.testes = dados.testes.slice(-300); salvar(); }
function finalizar() {
  const bloco = $("#teste"), r = doTopico(atual).map(t => [t.id, ...(sessao[t.id] || [-1, false])]), feitas = r.filter(q => q[1] >= 0).length;
  if (!feitas) { avisar("Responda pelo menos uma questão antes de finalizar."); return; }
  guardarTeste(atual, "teste", r); bloco.querySelector(".ultimo").innerHTML = ultimo(atual);
  bloco.querySelectorAll(".q .op").forEach(b => b.disabled = true); $("#finalizar").disabled = true;
  const caixa = bloco.querySelector(".resultado"); caixa.innerHTML = `<h3>Você acertou ${acertos(r)} de ${r.length}</h3><p>${divisao(r)}. Salvo em Resultados.</p>${linhasTeste(r)}${acertos(r) < r.length || montarReforco(atual).novas.length ? `<p>${textoReforco(atual)}</p>` : ""}<div class="navq">${estudado(atual) ? "" : `<button type="button" id="marcarFeito">Marcar como já estudado</button>`}${botoesReforco(atual)}${botaoCopiar(atual)}</div>${navTopico(atual)}`;
  surgir(caixa); caixa.scrollIntoView({ block: "start", behavior: semMov.matches ? "auto" : "smooth" });
}
/* Situação atual de cada tópico: vale a última resposta de cada questão. */
function resumoTopicos() {
  return folhas(raiz).map(n => { const ts = questoesDe(n).filter(t => t.id in dados.respostas); return { n, ts, ok: ts.filter(t => dados.respostas[t.id]).length }; }).filter(x => x.ts.length).sort((a, b) => a.ok / a.ts.length - b.ok / b.ts.length || b.ts.length - a.ts.length);
}
/* "De banca: 3 de 4. Criados: 1 de 2." */
const separado = ts => [["Da banca", ts.filter(t => !t.criada)], ["Criadas", ts.filter(t => t.criada)]].filter(x => x[1].length).map(([r, l]) => `${r}: ${l.filter(t => dados.respostas[t.id]).length} de ${l.length}`).join(". ");
/* A mesma divisão para um teste salvo: r é a lista [id, opção, acertou]. */
const divisao = r => [["Da banca", r.filter(q => !questoes[q[0]].criada)], ["Criadas", r.filter(q => questoes[q[0]].criada)]].filter(x => x[1].length).map(([nome, l]) => `${nome}: ${acertos(l)} de ${l.length}`).join(". ");
const corpoTeste = r => `<p class="obs">${divisao(r)}</p>${linhasTeste(r)}`;
const NOME_TESTE = { reforco: "reforço", criados: "exercícios criados", teste: "exercícios", geral: "teste geral" };
function mostrarResultados(id) {
  fecharBateria(); modoRevisao = true; fila = []; abrirPainel(); leitor.trocou(null);
  const c = $("#conteudo"), sair = `<button type="button" id="sairRev">Voltar</button>`; $("#abrirTudo").hidden = true; c.style.setProperty("--cor", "#5a4b85");
  if (id) {
    const n = porId[id], hist = dados.testes.filter(x => x.n === id).reverse(), errou = todasDe(n).filter(t => dados.respostas[t.id] === false);
    c.innerHTML = `<h1>${esc(n.nome)}</h1><p class="meta">Relatório deste tópico</p>${errou.length ? `<h2>Para reforçar</h2><ul class="gab">${errou.map(t => `<li class="errada"><b>Errada</b><span>${esc(t.resumo)}<small>${esc(nomeQ(t))}</small></span></li>`).join("")}</ul>` : `<p class="frase">Nenhum erro pendente neste tópico.</p>`}<p>${textoReforco(n)}</p><div class="navq">${botoesReforco(n)}</div>
    <h2>Testes feitos</h2>${hist.length ? hist.map((x, i) => secao(`${data(x.d)}, ${NOME_TESTE[x.tipo]}`, corpoTeste(x.r), i === 0, `${acertos(x.r)} de ${x.r.length}`)).join("") : "<p>Nenhum teste finalizado ainda.</p>"}<div class="navq">${botaoCopiar(n)}<button type="button" id="verResultados">Todos os resultados</button><button type="button" data-ir="${n.id}">Ir para a explicação</button></div>`;
  } else {
    const l = resumoTopicos(), tot = l.reduce((s, x) => s + x.ts.length, 0), ok = l.reduce((s, x) => s + x.ok, 0), baterias = dados.testes.filter(x => x.tipo === "bateria" || x.tipo === "geral").reverse();
    c.innerHTML = `<h1>Meus resultados</h1>${!l.length ? `<p>Você ainda não respondeu nenhuma questão. Abra um tópico e faça os exercícios.</p><div class="navq">${sair}</div>` : `<p class="frase">${ok} certas de ${tot} respondidas, ${Math.round(ok / tot * 100)}%.</p><p class="meta">${separado(l.flatMap(x => x.ts))}. Vale a última resposta de cada questão. Os tópicos com mais erros vêm primeiro.</p>
    <ul class="lista placar">${l.map(({ n, ts, ok }) => `<li><button type="button" data-relatorio="${n.id}"><b>${esc(n.nome)}</b><em>${ok} de ${ts.length}</em><small>${ok === ts.length ? "Sem erros pendentes" : `${plural(ts.length - ok)} para reforçar`}. ${separado(ts)}</small><i class="barra"><i style="width:${ok / ts.length * 100}%"></i></i></button></li>`).join("")}</ul>
    ${baterias.length ? `<h2>Baterias e testes gerais</h2>${baterias.map(x => secao(data(x.d) + (x.tipo === "geral" ? `, teste geral de ${esc(porId[x.n].nomeCurto)}` : ", bateria"), corpoTeste(x.r), false, `${acertos(x.r)} de ${x.r.length}`)).join("")}` : ""}<div class="navq">${botaoCopiar(raiz)}${sair}</div>`}`;
  }
  surgir(c);
}
const copiarTexto = (t, msg) => leitor.copiarTexto(t).then(ok => avisar(ok ? msg : "Não consegui copiar. Verifique a permissão do navegador."));
/* Copiar resultados: o mesmo texto serve para um tópico, um tema, uma matéria ou tudo. Traz cada erro de todos os testes, com a opção marcada, mesmo que depois a questão tenha sido acertada. */
const nivelDe = n => n === raiz ? "tudo" : n.tema ? "deste tema" : n.folha ? "deste tópico" : n.mat === n ? "desta matéria" : "deste grupo";
const botaoCopiar = n => `<button type="button" data-copiar="${n.id}">${n === raiz ? "Copiar todos os meus resultados" : `Copiar resultados ${nivelDe(n)}`}</button>`;
function resultadosTexto(n) {
  const fs = folhas(n), tent = new Map(), vistas = new Set();
  dados.testes.forEach(x => x.r.forEach(([id, k, ok]) => { if (!tent.has(id)) tent.set(id, []); tent.get(id).push({ x, k, ok }); }));
  const nomeTeste = x => x.tipo === "bateria" ? "bateria" : NOME_TESTE[x.tipo], dia = x => data(x.d);
  const blocos = fs.map(f => {
    const ts = (n.folha ? todasDe(f) : questoesDe(f)).filter(t => !vistas.has(t.id) && (t.id in dados.respostas || tent.has(t.id))); ts.forEach(t => vistas.add(t.id));
    if (!ts.length) return "";
    const resp = ts.filter(t => t.id in dados.respostas), certas = resp.filter(t => dados.respostas[t.id]).length;
    const erros = ts.map(t => {
      const l = tent.get(t.id) || [], e = l.filter(a => !a.ok);
      if (!e.length && dados.respostas[t.id] !== false) return "";
      const como = e.map(a => `${dia(a.x)} (${nomeTeste(a.x)}) ${a.k < 0 ? "deixei em branco" : a.k === t.resposta ? "acertei no chute" : `marquei ${"ABCDE"[a.k]}`}`);
      if (!e.length) como.push("errei fora de um teste finalizado");
      return `- ${t.resumo} [${t.id}]: ${como.join("; ")}. Certa: ${"ABCDE"[t.resposta]}. ${dados.respostas[t.id] ? "Depois acertei." : "Ainda não acertei."}`;
    }).filter(Boolean);
    return `${f.nome} (${f.id}): ${certas} certas de ${resp.length} respondidas${resp.length ? ` (${separado(resp)})` : ""}\n${erros.length ? erros.join("\n") : "- Nenhum erro"}`;
  }).filter(Boolean);
  const completas = n === raiz ? [provas.textoTudo(), memoria.texto()].filter(Boolean).join("\n\n----------\n\n") : "";
  if (!blocos.length) return completas;
  const testes = dados.testes.filter(x => n === raiz || (x.n !== raiz.id && contem(n, porId[x.n])));
  return `Meus resultados no mapa mental, ${data(new Date())}\n${n === raiz ? "Tudo" : `${n.nome} (${n.id})`}\nEstudei ${fs.filter(estudado).length} de ${fs.length} tópicos, ${Math.round(progresso(n) * 100)}% do conteúdo.\n\n${blocos.join("\n\n")}\n\nTestes finalizados:\n${testes.map(x => `- ${dia(x)}, ${x.n === raiz.id ? "" : porId[x.n].nomeCurto + ", "}${nomeTeste(x)}: ${acertos(x.r)} de ${x.r.length}`).join("\n") || "- nenhum"}\n\nJá estudei:\n${fs.filter(estudado).map(f => `- ${f.nome} (${f.id})${dados.quando[f.id] ? ", " + data(dados.quando[f.id]) : ""}${estado(f) === "sei" ? ", já domino" : ""}`).join("\n") || "- nada marcado"}${completas ? `\n\nProvas completas e treino de memória:\n\n${completas}` : ""}`;
}
function copiarResultados(n) {
  const t = resultadosTexto(n); if (!t) { avisar("Você ainda não respondeu questões aqui."); return; }
  copiarTexto(t, `${n === raiz ? "Todos os resultados copiados" : `Resultados de ${n.nomeCurto} copiados`}. Cole no chat.`);
}
const leitor = window.criarLeitor({ avisar });
const ligacao = window.criarLigacao({ avisar, chave: CHAVE, ler: () => dados, resumo: () => resultadosTexto(raiz) || "Nenhuma questão respondida.",
  aplicar: d => { dados = limpar(d); guardarLocal(); desenharMapa(false); if (modoRevisao && $("#ligacao")) mostrarEstudos(true); else if (!modoRevisao && !Object.keys(sessao).length && document.activeElement?.id !== "nota") desenharPainel(); provas.redesenhar(); memoria.redesenhar(); },
  mudou: () => { if ($("#ligacao")) $("#ligacao").innerHTML = ligacao.html(); } });
function surgir(c) { if (!semMov.matches) c.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 450, easing: CURVA }); }
function desenharPainel() {
  const n = atual, c = $("#conteudo"); let h = "";
  c.style.setProperty("--cor", n.cor);
  if (n === raiz) {
    const p = Math.round(progresso(raiz) * 100), r = Object.values(dados.respostas), ok = r.filter(Boolean).length;
    const dias = Math.ceil((new Date(2027, 0, 17) - new Date()) / 864e5);
    h = `<h1>Técnico em Tecnologia da Informação, UFMS</h1><p class="meta">Edital PROGEP/UFMS nº 152/2026, banca FAPEC. Prova em 17/01/2027${dias > 0 ? `, faltam ${dias} dias` : ""}.</p>
    <b>Progresso geral: ${p}%</b><div class="barra"><i style="width:${p}%"></i></div><p class="meta">${r.length ? `Questões respondidas no mapa: ${r.length}, com ${ok} acerto${ok === 1 ? "" : "s"}.` : "Nenhuma questão respondida ainda."}</p>${r.length ? `<div class="acoes"><button type="button" id="verResultados">Ver meus resultados</button><button type="button" id="irEstudos">Meus estudos</button>${botaoCopiar(raiz)}</div>` : `<div class="acoes"><button type="button" id="irEstudos">Meus estudos</button></div>`}
    <h2>Trilha de estudo</h2><p>Siga os números, do básico ao que depende dele. ${temas.filter(t => pronto(t).nivel).length} de ${temas.length} temas já têm explicação completa.</p>${botaoSeguir(raiz)}${passos(temas, t => `${t.mat.nomeCurto}, ${pronto(t).nivel ? Math.round(progresso(t) * 100) + "% estudado" : "ainda sem explicação"}`)}
    ${tabela({ titulo: "Peso de cada matéria", colunas: ["Matéria", "Pontos", "Na prova", "Já caiu"], linhas: raiz.filhos.map(m => [m.nomeCurto, m.pontos, m.questoesProva + " q.", m.q + " q."]) })}
    <p class="rodape">A bolha cresce com os pontos do edital e com o número de vezes que o assunto caiu nas 6 provas da FAPEC analisadas (cinco de Técnico de TI, da UFMS 2018, 2020 e 2022 e da UFGD 2025, e a de Assistente em Administração da UFMS 2018). Questões anuladas ou fora do edital atual não entram.</p>
    <h2>Seu progresso</h2><p>Fica salvo neste navegador. Exporte para guardar uma cópia ou levar para o celular.</p><div class="acoes"><button type="button" id="exportar">Exportar</button><button type="button" id="importar">Importar</button></div><div id="ligacao">${ligacao.html()}</div>`;
  } else if (!n.folha) {
    h = `<h1>${esc(n.nome)}</h1><p class="meta">${pri(n.prioridade)} ${n.num ? `Tema ${n.num}, ` : ""}${contagem(n)}, ${Math.round(progresso(n) * 100)}% estudado</p>
    ${botaoSeguir(n)}${folhas(n).some(f => questoesDe(f).length) ? `<div class="acoes">${botaoCopiar(n)}</div>` : ""}${n.resumo ? `<p>${esc(n.resumo)}</p>` : ""}${n.edital ? secao("O que o edital pede", `<p>${esc(n.edital)}</p>`) : ""}${n.cobertura ? secao("Cobertura do edital", `<p>Cada item que o edital pede neste tema e onde ele é explicado.</p><ul class="lista cob">${n.cobertura.map(([t, ...ids]) => `<li><b>${esc(t)}</b><span>${ids.map(i => `<button type="button" data-ir="${i}">${esc(porId[i].nomeCurto)}</button>`).join("")}</span></li>`).join("")}</ul>`, false, plural(n.cobertura.length).replace("questões", "itens").replace("questão", "item")) : ""}${n.caiu ? secao("Questões por prova", `<table>${listaCaiu(n.caiu)}</table>`) : ""}
    <h2>Ordem de estudo</h2>${n.partes ? blocoPartes(n) : passos(n.filhos, situacao)}${n.tema && folhas(n).some(f => questoesDe(f).length) ? blocoGeral(n) : ""}`;
  } else if (!n.frase) {
    h = `<h1>${esc(n.nome)}</h1><p class="meta">${pri(n.prioridade)} ${n.num ? `Tema ${n.num}, ` : ""}${contagem(n)}</p>${botoesEstado(n)}
    <p class="obs">A explicação deste tema ainda não foi escrita. Por enquanto você tem o que o edital pede e onde o assunto já caiu.</p>
    <h2>O que o edital pede</h2><p>${esc(n.edital)}</p>${n.mat.id === "leg" ? "<p>Confira a versão atual da norma antes de estudar.</p>" : ""}
    <h2>Como já caiu</h2>${n.q ? `<table><thead><tr><th>Prova</th><th>Questões</th></tr></thead><tbody>${listaCaiu(n.caiu)}</tbody></table>` : "<p>Não apareceu nas 6 provas da FAPEC analisadas, mas está no edital e pode cair.</p>"}${comum(n)}`;
  } else {
    const fap = (n.jaCaiu || []).filter(t => t.fapec), out = (n.jaCaiu || []).filter(t => !t.fapec), mais = doReforco(n).length;
    const li = t => `<li>${esc(t.origem)}, questão ${t.numero}: ${esc(t.resumo)}${t.vizinha ? ` (ligada ao ${t.vizinha})` : ""}</li>`;
    h = `<h1>${esc(n.nome)}</h1><p class="meta">Passo ${n.passo} de ${n.pai.filhos.length} em ${esc(n.pai.nomeCurto)}. ${pri(n.prioridade)} ${contagem(n)}</p>${botoesEstado(n)}
    <p class="frase">${esc(n.frase)}</p>${n.video ? `<figure class="video"><video controls preload="metadata" playsinline poster="${n.video.capa}" src="${n.video.arquivo}"></video><figcaption>Vídeo da explicação, ${n.video.tempo}</figcaption></figure>` : ""}${blocoTermos(n)}${secao("Explicação", explicacao(n), true)}${n.videos ? secao("Vídeos para reforçar", listaVideos(n.videos), true, plVideos(n.videos.length)) : ""}
    ${secao("Exemplo", n.exemplo)}${secao("O que decorar", `<ul>${n.decorar.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`)}${secao("Pegadinhas", `<ul>${n.pegadinhas.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`)}
    ${secao("Como já caiu", (fap.length ? `<p><b>FAPEC</b></p><ul>${fap.map(li).join("")}</ul>` : "<p>Não apareceu nas 6 provas da FAPEC analisadas.</p>") + (out.length ? `<p><b>Outras bancas</b></p><ul>${out.map(li).join("")}</ul>` : ""))}
    ${secao("Exercícios", blocoTeste(n), false, `${plural(doTopico(n).length)}${mais ? `, mais ${mais} no reforço` : ""}`)}
    ${blocoFontes(n)}
    ${questoesDe(n).length ? `<div class="acoes">${botaoCopiar(n)}</div>` : ""}${navTopico(n)}${comum(n)}<p class="rodape">A explicação, o exemplo, as dicas e os exercícios criados foram escritos para este mapa, não são texto do edital.${n.fontes ? "" : " Este tópico ainda não foi conferido com fontes externas."}</p>`;
  }
  sessao = {}; c.innerHTML = h; if ($("[data-geral]")) contarGeral(n); $("#painel").scrollTop = 0; rotuloSecoes(); leitor.trocou(n); surgir(c);
}

/* ---------- revisão ---------- */
let fila = [], iq = 0, placar = 0, reforcoDe = null, geralDe = null, feitas = [];
function iniciarReforco(n) { modoRevisao = true; reforcoDe = n; geralDe = null; fila = montarReforco(n).fila.map(t => ({ t, f: n })); iq = placar = 0; feitas = []; abrirPainel(); mostrarRevisao(); }
const misturar = l => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
/* Bateria: sorteia por igual entre os tópicos. Em cada um, primeiro as não respondidas, depois as erradas, por fim as certas. */
function iniciarBateria(topicos, quantas, questoes = questoesDe, geral = null) {
  const vistas = new Set(), nota = t => !(t.id in dados.respostas) ? 0 : dados.respostas[t.id] ? 2 : 1;
  const pilhas = misturar(topicos.map(f => ({ f, l: misturar(questoes(f)).sort((a, b) => nota(a) - nota(b)) })));
  modoRevisao = true; reforcoDe = null; geralDe = geral; feitas = []; iq = placar = 0; fila = [];
  while (fila.length < quantas && pilhas.some(p => p.l.length)) for (const p of pilhas) {
    let t; while ((t = p.l.shift()) && vistas.has(t.id));
    if (t && fila.length < quantas) { vistas.add(t.id); fila.push({ t, f: p.f }); }
  }
  misturar(fila); abrirPainel(); mostrarRevisao();
}
/* Fecha a bateria: guarda o que foi respondido, mesmo que ela pare no meio. */
function fecharBateria() { if (!reforcoDe && feitas.length) guardarTeste(geralDe || raiz, geralDe ? "geral" : "bateria", feitas); feitas = []; }
/* Teste geral: revisão de um tema inteiro. Pega a mesma quantidade de cada tópico, para nenhum ficar de fora. */
let porTopico = 1;
function filaGeral(n) {
  const vistas = new Set(), nota = t => !(t.id in dados.respostas) ? 0 : dados.respostas[t.id] ? 2 : 1;
  return folhas(n).map(f => { const l = misturar(questoesDe(f)).sort((a, b) => nota(a) - nota(b)).filter(t => !vistas.has(t.id)).slice(0, porTopico); l.forEach(t => vistas.add(t.id)); return { f, l }; }).filter(x => x.l.length);
}
function iniciarGeral(n) { const g = new Map(filaGeral(n).map(x => [x.f, x.l])); iniciarBateria([...g.keys()], 999, f => g.get(f), n); }
/* Acertos por tópico, dos piores para os melhores. */
const porTopicoDe = pares => { const por = new Map(); pares.forEach(([f, ok]) => { const x = por.get(f) || [0, 0]; x[0] += ok; x[1]++; por.set(f, x); }); return [...por].sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]); };
const placarTopicos = l => `<ul class="lista placar">${l.map(([f, [ok, q]]) => `<li><button type="button" data-relatorio="${f.id}"><b>${esc(f.nome)}</b><em>${ok} de ${q}</em><small>${ok === q ? "Tudo certo" : "Ver o que reforçar"}</small></button></li>`).join("")}</ul>`;
function contarGeral(n) {
  const l = filaGeral(n), q = l.reduce((s, x) => s + x.l.length, 0), fora = folhas(n).length - l.length, b = $("[data-geral]");
  b.textContent = q ? `Começar, ${plural(q)}` : "Sem questões"; b.disabled = !q;
  $("#notaGeral").textContent = fora ? `${fora === 1 ? "1 tópico não tem" : `${fora} tópicos não têm`} questão e fica${fora === 1 ? "" : "m"} de fora.` : "Todos os tópicos do tema entram.";
}
function blocoGeral(n) {
  const op = (v, l) => l.map(([k, r]) => `<option value="${k}"${k == v ? " selected" : ""}>${r}</option>`).join(""), feitos = dados.testes.filter(x => x.tipo === "geral" && x.n === n.id).reverse(), donos = new Map(folhas(n).flatMap(f => questoesDe(f).map(t => [t.id, f])).reverse());
  return `<h2>Teste geral</h2><p>Revisão completa: mistura questões de todos os tópicos deste tema.</p><div class="navq"><select id="porTopico" aria-label="Tamanho do teste">${op(porTopico, [[1, "1 por tópico"], [2, "2 por tópico"], [3, "3 por tópico"], [999, "Todas"]])}</select><button type="button" class="pri1" data-geral="${n.id}"></button></div><p class="obs" id="notaGeral"></p>
    ${feitos.map((x, i) => secao(`Teste de ${data(x.d)}`, placarTopicos(porTopicoDe(x.r.filter(q => donos.has(q[0])).map(q => [donos.get(q[0]), q[2]]))) + corpoTeste(x.r), false, `${acertos(x.r)} de ${x.r.length}`)).join("")}`;
}

/* ---------- meus estudos ---------- */
const estudado = n => estado(n) !== "novo", questoesDe = n => [...(n.teste || []), ...(n.reforco || []), ...(n.criados || [])];
function marcarEstado(n, v) { if (v === "novo") { delete dados.estado[n.id]; delete dados.quando[n.id]; } else { dados.estado[n.id] = v; if (!dados.quando[n.id]) dados.quando[n.id] = new Date().toISOString(); } }
const contaTemas = l => l.filter(t => folhas(t).every(estudado)).length;
let foraDaBateria = new Set(), tamanho = 10;
const caixinha = n => { const fs = folhas(n), k = fs.filter(estudado).length; return `<label class="marca"><input type="checkbox" data-marca="${n.id}"${k === fs.length ? " checked" : ""}${k && k < fs.length ? ` data-meio="1"` : ""}><span>${esc(n.nome)}${n.folha ? "" : `<small>${k} de ${fs.length} tópicos</small>`}</span></label>`; };
function mostrarEstudos(manter) {
  modoRevisao = true; fila = []; if (!manter) { abrirPainel(); leitor.trocou(null); }
  const c = $("#conteudo"), topo = $("#painel").scrollTop, abertos = manter ? [...c.querySelectorAll("details[open]")].map(d => d.dataset.k) : [], foco = manter && document.activeElement?.dataset?.marca;
  $("#abrirTudo").hidden = true; c.style.setProperty("--cor", "#5a4b85");
  const feitos = folhas(raiz).filter(estudado).sort((a, b) => (dados.quando[b.id] || "").localeCompare(dados.quando[a.id] || "")), comQ = feitos.filter(f => questoesDe(f).length), semQ = feitos.length - comQ.length, p = Math.round(progresso(raiz) * 100);
  const bloco = (k, t, corpo, nota) => `<details data-k="${k}"${abertos.includes(k) ? " open" : ""}><summary>${t} <span>${nota}</span></summary><div>${corpo}</div></details>`;
  const linha = f => { const ts = questoesDe(f).filter(t => t.id in dados.respostas), ok = ts.filter(t => dados.respostas[t.id]).length; return `<li><button type="button" data-ir="${f.id}"><b>${esc(f.nome)}</b><em>${ts.length ? `${ok} de ${ts.length}` : ""}</em><small>${[f.tema ? f.mat.nomeCurto : f.pai.nomeCurto, dados.quando[f.id] && data(dados.quando[f.id]), estado(f) === "sei" ? "já domino" : ""].filter(Boolean).join(", ")}</small></button></li>`; };
  c.innerHTML = `<h1>Meus estudos</h1><p class="frase">${p}% do conteúdo estudado</p><div class="barra"><i style="width:${p}%"></i></div><p class="meta">${contaTemas(temas)} de ${temas.length} temas completos. O percentual considera o peso de cada tema na prova.</p>
  <ul class="materias">${raiz.filhos.map(m => { const ts = temas.filter(t => t.mat === m), q = Math.round(progresso(m) * 100); return `<li><b>${esc(m.nomeCurto)}</b><span>${contaTemas(ts)} de ${ts.length} temas, ${q}%</span><i class="barra"><i style="width:${q}%"></i></i></li>`; }).join("")}</ul>
  <div id="ligacao">${ligacao.html()}</div>
  <h2>Bateria de exercícios</h2>${comQ.length ? `<p>Só do que você já estudou. Toque em um tópico para tirar ou colocar.</p><div class="fichas">${comQ.map(f => `<button type="button" data-ficha="${f.id}" aria-pressed="${!foraDaBateria.has(f.id)}">${esc(f.nomeCurto)}</button>`).join("")}</div>
    <div class="navq"><select id="tamanho" aria-label="Quantidade de questões">${[5, 10, 20, 30].map(q => `<option value="${q}">${q} questões</option>`).join("")}<option value="999">Todas</option></select><button type="button" class="pri1" id="comecarBateria"></button></div>` : `<p>Marque abaixo o que você já estudou para liberar a bateria.</p>`}${semQ ? `<p class="obs">${semQ === 1 ? "1 item marcado ainda não tem" : `${semQ} itens marcados ainda não têm`} exercícios.</p>` : ""}
  <h2>O que já estudei</h2>${feitos.length ? `<ul class="lista placar">${feitos.map(linha).join("")}</ul>` : "<p>Nada marcado ainda.</p>"}
  <h2>Marcar temas</h2>${raiz.filhos.map(m => { const ts = temas.filter(t => t.mat === m); return bloco(m.id, esc(m.nomeCurto), ts.map(t => caixinha(t) + (t.folha ? "" : `<div class="dentro">${t.filhos.map(caixinha).join("")}</div>`)).join(""), `${contaTemas(ts)} de ${ts.length}`); }).join("")}
  <div class="navq">${botaoCopiar(raiz)}<button type="button" id="sairRev">Voltar</button></div>`;
  c.querySelectorAll("[data-meio]").forEach(i => i.indeterminate = true);
  if ($("#tamanho")) { $("#tamanho").value = tamanho; contarBateria(); }
  if (manter) { $("#painel").scrollTop = topo; if (foco) c.querySelector(`[data-marca="${foco}"]`)?.focus({ preventScroll: true }); } else surgir(c);
}
const escolhidos = () => folhas(raiz).filter(f => estudado(f) && questoesDe(f).length && !foraDaBateria.has(f.id));
function contarBateria() { const q = Math.min(tamanho, new Set(escolhidos().flatMap(questoesDe).map(t => t.id)).size), b = $("#comecarBateria"); b.textContent = q ? `Começar, ${plural(q)}` : "Escolha um tópico"; b.disabled = !q; }
function mostrarRevisao() {
  leitor.trocou(null);
  const c = $("#conteudo"); $("#painel").scrollTop = 0; $("#abrirTudo").hidden = true; c.style.setProperty("--cor", "#5a4b85");
  const sair = `<button type="button" id="sairRev">${reforcoDe ? "Sair da lista" : geralDe ? "Parar o teste" : "Parar a bateria"}</button>`;
  if (reforcoDe && iq >= fila.length) {
    const n = reforcoDe; guardarTeste(n, "reforco", feitas);
    c.innerHTML = `<h1>Reforço concluído</h1><p class="frase">Você acertou ${placar} de ${fila.length}.</p>${corpoTeste(feitas)}<p>${textoReforco(n)}</p><div class="navq">${botoesReforco(n)}<button type="button" data-relatorio="${n.id}">Ver relatório</button>${sair}</div>`; surgir(c); return;
  }
  if (iq >= fila.length) {
    const r = feitas, por = porTopicoDe(fila.map(({ f }, i) => [f, r[i][2]])); fecharBateria();
    c.innerHTML = `<h1>${geralDe ? "Teste geral concluído" : "Bateria concluída"}</h1>${geralDe ? `<p class="meta">${esc(geralDe.nome)}</p>` : ""}<p class="frase">Você acertou ${placar} de ${r.length}, ${Math.round(placar / r.length * 100)}%.</p><h2>Por tópico</h2>${placarTopicos(por)}<h2>Questões</h2>${corpoTeste(r)}<div class="navq">${geralDe ? `<button type="button" class="pri1" data-geral="${geralDe.id}">Outro teste geral</button>` : `<button type="button" class="pri1" id="irEstudos">Nova bateria</button>`}${botaoCopiar(geralDe || raiz)}<button type="button" id="sairRev">Sair</button></div>`; surgir(c); return;
  }
  const { t, f } = fila[iq];
  c.innerHTML = `<h1>${reforcoDe ? "Lista de reforço" : geralDe ? `Teste geral, ${esc(geralDe.nomeCurto)}` : "Bateria de exercícios"}</h1><p class="meta">Questão ${iq + 1} de ${fila.length}, tópico ${esc(f.nomeCurto)}. Acertos: ${placar}${reforcoDe ? (t.id in dados.respostas ? ". Você errou esta antes" : ". Questão nova") : ""}</p>${htmlQuestao(t, 0)}<div class="navq">${sair}</div>`; surgir(c);
}

/* ---------- eventos ---------- */
document.addEventListener("click", e => {
  const alvo = e.target.closest("button"); 
  if (!e.target.closest(".busca")) $("#resultados").hidden = true;
  if (!alvo) return;
  if (alvo.dataset.ir) { $("#resultados").hidden = true; if (modoRevisao && alvo.dataset.ir === atual.id) { modoRevisao = false; desenharPainel(); } else ir(alvo.dataset.ir); return; }
  if (alvo.dataset.relatorio) { mostrarResultados(alvo.dataset.relatorio); return; }
  if (alvo.dataset.copiar) { copiarResultados(porId[alvo.dataset.copiar]); return; }
  if (alvo.dataset.geral) { iniciarGeral(porId[alvo.dataset.geral]); return; }
  if (alvo.dataset.reforco) { iniciarReforco(porId[alvo.dataset.reforco]); return; }
  if (alvo.dataset.ficha) { const id = alvo.dataset.ficha, tirar = !foraDaBateria.has(id); foraDaBateria[tirar ? "add" : "delete"](id); alvo.setAttribute("aria-pressed", !tirar); contarBateria(); return; }
  if (alvo.dataset.estado) {
    marcarEstado(atual, alvo.dataset.estado); salvar();
    document.querySelectorAll("[data-estado]").forEach(b => b.setAttribute("aria-pressed", b === alvo));
    desenharMapa(false); return;
  }
  if (alvo.dataset.op != null) {
    const div = alvo.closest(".q"), t = modoRevisao ? fila[iq].t : doTopico(atual)[+div.dataset.q];
    const certo = responder(div, t, +alvo.dataset.op);
    if (!modoRevisao && doTopico(atual).every(t => sessao[t.id])) finalizar();
    if (modoRevisao) $("#conteudo .navq").insertAdjacentHTML("afterbegin", certo ? `<button type="button" class="pri1" data-rev="1">Acertei</button><button type="button" data-rev="0">Chutei, contar como erro</button>` : `<button type="button" class="pri1" data-rev="0">Entendi, próxima</button>`);
    return;
  }
  if (alvo.id === "finalizar") { finalizar(); return; }
  if (alvo.id === "refazer") {
    const bloco = $("#teste"), l = doTopico(atual); sessao = {};
    bloco.querySelector(".resultado").innerHTML = ""; $("#finalizar").disabled = false; bloco.querySelectorAll(".q").forEach((d, i) => d.outerHTML = htmlQuestao(l[i], i)); bloco.querySelector(".q").scrollIntoView({ block: "center" }); return;
  }
  if (alvo.dataset.rev) { const v = alvo.dataset.rev === "1"; if (v) placar++; const q = fila[iq].t; feitas.push([q.id, sessao[q.id][0], v]); dados.respostas[q.id] = v; salvar(); iq++; mostrarRevisao(); return; }
  if (alvo.dataset.f) { filtro = alvo.dataset.f; marcarFiltro(); desenharMapa(true); return; }
  switch (alvo.id) {
    case "voltar": subir(); break;
    case "abrirPainel": abrirPainel(); break;
    case "expandir": suave(() => expandir(!document.body.classList.contains("largo"))); break;
    case "abrirTudo": { const ds = [...document.querySelectorAll("#conteudo details")], abrir = !ds.every(d => d.open); ds.forEach(d => d.open = abrir); rotuloSecoes(); break; }
    case "copiar": leitor.copiar(atual); break;
    case "fechar": fecharPainel(); break;
    case "provasBt": ir("provas"); break;
    case "memoriaBt": ir("memoria"); break;
    case "estudosBt": case "irEstudos": fecharBateria(); mostrarEstudos(); break;
    case "ligarArquivo": ligacao.conectar(); break;
    case "desligarSinc": ligacao.desligar(); break;
    case "sincAgora": ligacao.agora(); break;
    case "comecarBateria": iniciarBateria(escolhidos(), tamanho); break;
    case "marcarFeito": marcarEstado(atual, "revendo"); salvar(); alvo.remove(); document.querySelectorAll("[data-estado]").forEach(b => b.setAttribute("aria-pressed", b.dataset.estado === "revendo")); desenharMapa(false); avisar("Marcado como já estudado."); break;
    case "sairRev": fecharBateria(); modoRevisao = false; desenharPainel(); if (!atual.folha && atual !== geralDe) document.body.classList.remove("painel"); break;
    case "resultadosBt": case "verResultados": mostrarResultados(); break;
    case "exportar": {
      const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: CHAVE, ...dados }, null, 2)], { type: "application/json" }));
      a.download = "progresso-mapa-ufms.json"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); avisar("Progresso exportado."); break; }
    case "importar": $("#arquivo").click(); break;
  }
});
function fecharPainel() {
  leitor.trocou(atual);
  document.body.classList.remove("painel");
  if (modoRevisao) { fecharBateria(); modoRevisao = false; desenharPainel(); }
  if (atual.folha) subir();
}
$("#arquivo").onchange = async e => {
  const f = e.target.files[0]; e.target.value = ""; if (!f) return;
  try {
    const d = JSON.parse(await f.text());
    if (d.app !== CHAVE) throw new Error("arquivo de outro lugar");
    if (!confirm(`Importar substitui o progresso e as anotações ${ligacao.ligada?.() ? "de todos os navegadores ligados" : "deste navegador"}. Continuar?`)) return;
    dados = limpar(d); salvar(); desenharMapa(false); desenharPainel(); avisar("Progresso importado.");
  } catch (x) { avisar("Esse arquivo não é um progresso exportado por este mapa."); }
};
$("#conteudo").addEventListener("toggle", rotuloSecoes, true);
$("#conteudo").addEventListener("change", e => {
  if (e.target.id === "porTopico") { porTopico = +e.target.value; contarGeral(atual); return; }
  if (e.target.id === "tamanho") { tamanho = +e.target.value; contarBateria(); return; }
  if (!e.target.dataset.marca) return;
  const sim = e.target.checked; folhas(porId[e.target.dataset.marca]).forEach(f => { if (sim !== estudado(f)) marcarEstado(f, sim ? "revendo" : "novo"); });
  salvar(); desenharMapa(false); mostrarEstudos(true);
});
$("#conteudo").addEventListener("play", () => leitor.trocou(atual), true);
$("#conteudo").addEventListener("input", e => { if (e.target.id === "nota") { dados.notas[atual.id] = e.target.value; salvar(); } });
function marcarFiltro() { document.querySelectorAll("[data-f]").forEach(b => b.setAttribute("aria-pressed", b.dataset.f === filtro)); }

const indice = folhas(raiz).concat(temas.filter(t => !t.folha)).map(n => ({ n, nome: norm(`${n.num ? `tema ${n.num} ` : ""}${n.nome} ${n.nomeCurto}`),
  texto: semTag([n.frase, n.edital, n.explicacao, n.exemplo, ...(n.decorar || []), ...(n.pegadinhas || []), ...(n.tabela ? n.tabela.linhas.map(l => l.join(" ")) : [])].filter(Boolean).join(" ")) }));
indice.forEach(i => i.t = i.texto.normalize("NFC").replace(/./gu, c => norm(c) || c));
$("#busca").addEventListener("input", e => {
  const pal = norm(e.target.value).trim().split(" ").filter(Boolean), cx = $("#resultados");
  if (!pal.length) { cx.hidden = true; return; }
  const ach = indice.map(i => ({ i, p: pal.every(p => i.nome.includes(p)) ? 1000 : pal.every(p => (i.nome + " " + i.t).includes(p)) ? 1 + i.t.split(pal[0]).length : 0 })).filter(a => a.p).sort((a, b) => b.p - a.p).slice(0, 10);
  cx.innerHTML = ach.length ? ach.map(({ i }) => {
    const k = i.t.indexOf(pal[pal.length - 1]), ini = Math.max(0, k - 35);
    return `<button type="button" data-ir="${i.n.id}">${esc(i.n.nome)}<small>${k < 0 ? esc(i.n.mat.nomeCurto) : (ini ? "..." : "") + esc(i.texto.slice(ini, k + 60)) + "..."}</small></button>`;
  }).join("") : "<p>Nada encontrado. Tente outra palavra.</p>";
  cx.hidden = false;
});
$("#busca").addEventListener("keydown", e => { if (e.key === "Enter") { const b = $("#resultados button"); if (b && !$("#resultados").hidden) b.click(); } });
document.addEventListener("keydown", e => {
  if (e.key !== "Escape" || document.body.classList.contains("emprova") || document.body.classList.contains("emmemoria")) return;
  if (!$("#resultados").hidden) { $("#resultados").hidden = true; return; }
  if (e.target.id === "nota") { e.target.blur(); return; }
  if (document.body.classList.contains("largo")) { suave(() => expandir(false)); return; }
  if (modoRevisao || (document.body.classList.contains("painel") && innerWidth <= 900)) { fecharPainel(); if (!atual.folha) desenharPainel(); return; }
  subir();
});
/* Redesenha no máximo a cada 60 ms enquanto o tamanho muda, e uma última vez no fim. */
let tR = 0; new ResizeObserver(() => { if (!tR) tR = setTimeout(() => { tR = 0; desenharMapa(false); }, 60); }).observe($("#mapa"));

/* ---------- barra de divisão ---------- */
const divisor = $("#divisor"), LARG = "mapa-ufms-ti-largura", PADRAO = 480;
const maxLado = () => Math.max(320, innerWidth - 360), limitar = v => Math.round(Math.max(320, Math.min(maxLado(), v)));
let lado = PADRAO; try { lado = +localStorage.getItem(LARG) || PADRAO; } catch (x) {}
function aplicarLado(v, guardar) {
  if (v != null) lado = limitar(v);
  const l = limitar(lado); document.documentElement.style.setProperty("--lado", l + "px");
  divisor.setAttribute("aria-valuenow", l); divisor.setAttribute("aria-valuemin", 320); divisor.setAttribute("aria-valuemax", maxLado());
  if (guardar) try { localStorage.setItem(LARG, lado); } catch (x) {}
}
let pega = null;
divisor.addEventListener("pointerdown", e => { if (e.button) return; pega = e.clientX - divisor.getBoundingClientRect().right; divisor.setPointerCapture(e.pointerId); document.body.classList.add("ajustando"); });
divisor.addEventListener("pointermove", e => { if (pega != null) aplicarLado(innerWidth - (e.clientX - pega)); });
const soltar = () => { if (pega == null) return; pega = null; document.body.classList.remove("ajustando"); aplicarLado(lado, true); };
divisor.addEventListener("pointerup", soltar); divisor.addEventListener("pointercancel", soltar); divisor.addEventListener("lostpointercapture", soltar);
divisor.addEventListener("dblclick", () => aplicarLado(PADRAO, true));
divisor.addEventListener("keydown", e => { const v = { ArrowLeft: lado + 40, ArrowRight: lado - 40, Home: maxLado(), End: 320, Enter: PADRAO }[e.key]; if (v != null) { e.preventDefault(); aplicarLado(v, true); } });
addEventListener("resize", () => aplicarLado());
aplicarLado();
addEventListener("hashchange", aoMudar);
marcarFiltro(); aoMudar(); ligacao.iniciar();
})();
