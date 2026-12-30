// Tela de prova completa: caderno original de um lado, cartão-resposta do outro. Tudo salvo junto com o resto do progresso.
window.criarProvas = ({ esc, avisar, copiarTexto, ir, porId, ler, salvar }) => {
  const LISTA = window.PROVAS || [], achar = id => LISTA.find(p => p.id === id), L = "ABCDE", total = p => p.gab.length;
  const tela = document.createElement("section"); tela.id = "prova"; tela.hidden = true; tela.setAttribute("aria-label", "Prova completa"); document.body.append(tela);
  const dia = d => new Date(d).toLocaleDateString("pt-BR"), tempo = s => `${Math.floor(s / 3600)}h${String(Math.floor(s / 60) % 60).padStart(2, "0")}`, qts = n => n === 1 ? "1 questão" : `${n} questões`;
  const area = (p, q) => p.areas.find(a => q >= a[1] && q <= a[2]), pct = (a, b) => b ? Math.round(a / b * 100) : 0;
  const vazio = () => ({ andamento: {}, feitas: [] });
  /* Aceita só o que tem o formato certo. r = uma resposta por questão: "" em branco, "A" marcada, "A?" chute. */
  const resp = (p, r) => p.gab.split("").map((_, i) => new RegExp(`^[${L.slice(0, p.opcoes)}]?\\??$`).test(r?.[i] ?? "") ? r?.[i] ?? "" : "");
  function limpar(d) {
    const o = vazio(), seg = s => Number.isFinite(s) && s > 0 ? Math.round(s) : 0;
    for (const p of LISTA) { const a = d?.andamento?.[p.id]; if (a && Array.isArray(a.r)) o.andamento[p.id] = { r: resp(p, a.r), seg: seg(a.seg), pausa: !!a.pausa }; }
    if (Array.isArray(d?.feitas)) o.feitas = d.feitas.filter(f => f && achar(f.p) && Array.isArray(f.r) && !isNaN(Date.parse(f.d))).map(f => ({ d: f.d, p: f.p, seg: seg(f.seg), r: resp(achar(f.p), f.r) })).slice(-60);
    return o;
  }
  const meu = () => ler().provas, certa = (p, r, q) => r[q - 1][0] === p.gab[q - 1], chute = (r, q) => r[q - 1].endsWith("?");
  const faixa = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i), marcadas = r => r.filter(x => /^[A-E]/.test(x)).length;

  /* ---------- correção ---------- */
  function corrigir(p, f) {
    const todas = faixa(1, total(p)), ok = todas.filter(q => certa(p, f.r, q)), ch = todas.filter(q => /^[A-E]\?$/.test(f.r[q - 1]));
    const areas = p.areas.map(([nome, a, b, peso]) => { const qs = faixa(a, b), n = qs.filter(q => certa(p, f.r, q)).length; return { nome, n, de: qs.length, peso, pts: n * peso, max: qs.length * peso }; });
    const comPontos = areas.every(a => a.peso != null), pts = areas.reduce((s, a) => s + a.pts, 0), zerou = areas.filter(a => !a.n).map(a => a.nome);
    const temas = Object.entries(p.temas).map(([id, qs]) => ({ id, qs, n: qs.filter(q => certa(p, f.r, q)).length })).sort((a, b) => a.n / a.qs.length - b.n / b.qs.length || b.qs.length - a.qs.length);
    return { ok, ch, chOk: ch.filter(q => certa(p, f.r, q)), brancos: todas.filter(q => !/^[A-E]/.test(f.r[q - 1])), erros: todas.filter(q => !certa(p, f.r, q)), areas, comPontos, pts, zerou, passou: pts >= 50 && !zerou.length, temas };
  }
  const nomeTema = id => porId[id] ? porId[id].nome : id, assunto = (p, q) => { const t = Object.keys(p.temas).find(t => p.temas[t].includes(q)); return t ? nomeTema(t) : p.fora.find(x => x[0] === q)?.[1] || area(p, q)[0]; };
  function texto(f) {
    const p = achar(f.p), c = corrigir(p, f);
    return `Prova completa: ${p.nome} (${p.banca}, aplicada em ${p.data})\nFeita em ${dia(f.d)}, tempo ${tempo(f.seg)}\nAcertos: ${c.ok.length} de ${total(p)}, ${pct(c.ok.length, total(p))}%${c.comPontos ? `\nPontos com os pesos da prova de 2027: ${c.pts} de 100${c.zerou.length ? `, zerei ${c.zerou.join(" e ")}` : ""}` : ""}\nChutes: ${c.ch.length}, certos ${c.chOk.length}. Em branco: ${c.brancos.length}\n\nPor área:\n${c.areas.map(a => `- ${a.nome}: ${a.n} de ${a.de}`).join("\n")}\n\nPor tema:\n${c.temas.map(t => `- ${nomeTema(t.id)} (${t.id}): ${t.n} de ${t.qs.length}`).join("\n")}\n\nErros:\n${c.erros.map(q => `- q${q}, ${assunto(p, q)}: ${/^[A-E]/.test(f.r[q - 1]) ? `marquei ${f.r[q - 1][0]}${chute(f.r, q) ? " no chute" : ""}` : "em branco"}. Certa: ${p.gab[q - 1]}`).join("\n") || "- nenhum"}\n\nAcertei no chute: ${c.chOk.map(q => `q${q}`).join(", ") || "nenhuma"}`;
  }
  const textoTudo = () => meu().feitas.map(texto).join("\n\n----------\n\n");

  /* ---------- telas ---------- */
  let aberta = null, vendo = null, relogio = 0, antes = 0;
  const barra = (titulo, extra = "") => `<div class="pbar"><button type="button" data-p="voltar">‹ Voltar</button><b>${titulo}</b>${extra}</div>`;
  function lista() {
    const { andamento, feitas } = meu();
    tela.className = "plista"; tela.innerHTML = barra("Prova completa") + `<div class="pcorpo"><h1>Prova completa</h1><p>A prova original abre na tela e você marca no cartão-resposta. O gabarito oficial só aparece quando você finaliza. Pode parar e continuar depois.</p>${LISTA.map(p => {
      const a = andamento[p.id], fs = feitas.map((f, i) => ({ f, i })).filter(x => x.f.p === p.id).reverse();
      return `<article><h2>${esc(p.nome)}</h2><p class="meta">Banca ${esc(p.banca)}, aplicada em ${p.data}. ${qts(total(p))}, ${p.horas} horas.</p><p>${esc(p.nota)}</p><p class="meta">${p.areas.map(([n, a, b]) => `${n} ${b - a + 1}`).join(", ")}</p>
      <div class="navq"><button type="button" class="pri1" data-abrir="${p.id}">${a ? `Continuar, ${marcadas(a.r)} de ${total(p)}` : fs.length ? "Fazer de novo" : "Começar"}</button></div>
      ${fs.length ? `<ul class="lista placar">${fs.map(({ f, i }) => { const n = corrigir(p, f).ok.length; return `<li><button type="button" data-feita="${i}"><b>${dia(f.d)}</b><em>${n} de ${total(p)}</em><small>Tempo ${tempo(f.seg)}. Ver resultado</small></button></li>`; }).join("")}</ul>` : ""}</article>`;
    }).join("")}</div>`;
    tela.scrollTop = 0;
  }
  /* O caderno fica fixo e só o lado direito é redesenhado, para a prova não voltar ao começo. */
  function moldura(p) {
    if (tela.dataset.caderno === p.id && tela.querySelector("iframe")) return;
    tela.className = "pfazer"; tela.dataset.caderno = p.id;
    tela.innerHTML = barra(esc(p.nome), `<span id="ptempo"></span><button type="button" data-p="pausa" id="ppausa"></button><a href="${p.pdf}" target="_blank" rel="noopener noreferrer">Abrir a prova em outra aba</a>`) + `<div class="pdois"><iframe title="Caderno de ${esc(p.nome)}" src="${innerWidth > 900 ? p.pdf + "#navpanes=0&view=FitH" : "about:blank"}"></iframe><div id="pcartao"></div></div>`;
  }
  function linha(p, a, q) {
    const v = a.r[q - 1];
    return `<li data-q="${q}"><b>${q}</b>${L.slice(0, p.opcoes).split("").map(x => `<button type="button" data-l="${x}" aria-pressed="${v[0] === x}" aria-label="Questão ${q}, letra ${x}">${x}</button>`).join("")}<button type="button" class="ch" data-l="?" aria-pressed="${v.endsWith("?")}" aria-label="Questão ${q}, foi chute" title="Marque se foi chute">?</button></li>`;
  }
  function cartao(p) {
    const a = meu().andamento[p.id]; moldura(p);
    const c = tela.querySelector("#pcartao");
    c.innerHTML = `<h2>Cartão-resposta</h2><p class="meta">Toque de novo para desmarcar. Use o <b>?</b> quando for chute.</p>${p.areas.map(([n, i, f]) => `<h3>${esc(n)}</h3><ol class="pcart">${faixa(i, f).map(q => linha(p, a, q)).join("")}</ol>`).join("")}<div class="pfim"><span id="pconta"></span><button type="button" class="pri1" data-p="finalizar">Finalizar e corrigir</button></div>`;
    c.scrollTop = 0; contar(p); ligar(p);
  }
  function contar(p) { const a = meu().andamento[p.id]; tela.querySelector("#pconta").textContent = `${marcadas(a.r)} de ${total(p)} marcadas`; }
  function mostrarTempo(p) { const a = meu().andamento[p.id]; if (!a) return; tela.querySelector("#ptempo").textContent = `${tempo(a.seg)} de ${p.horas}h`; const b = tela.querySelector("#ppausa"); b.textContent = a.pausa ? "Continuar" : "Pausar"; b.setAttribute("aria-pressed", a.pausa); }
  /* O relógio conta também com a prova aberta em outra aba. Um intervalo sem uso maior que 30 minutos conta só 30. */
  function somar(p) { const a = meu().andamento[p.id], t = Date.now(); if (a && !a.pausa) a.seg += Math.min(1800, (t - antes) / 1000); antes = t; }
  function ligar(p) { desligar(); aberta = p; antes = Date.now(); mostrarTempo(p); let n = 0; relogio = setInterval(() => { somar(p); mostrarTempo(p); if (++n % 3 === 0) salvar(); }, 10000); }
  function desligar() { if (!aberta) return; clearInterval(relogio); if (meu().andamento[aberta.id]) { somar(aberta); salvar(); } aberta = null; }
  function resultado(i) {
    const f = meu().feitas[i], p = achar(f.p), c = corrigir(p, f); vendo = f; moldura(p);
    tela.querySelector("#ptempo").textContent = ""; tela.querySelector("#ppausa").hidden = true;
    const b = tela.querySelector("#pcartao"), bar = (n, de) => `<i class="barra"><i style="width:${pct(n, de)}%"></i></i>`;
    b.innerHTML = `<h2>${c.ok.length} de ${total(p)} certas, ${pct(c.ok.length, total(p))}%</h2><p class="meta">${dia(f.d)}, tempo ${tempo(f.seg)}. ${c.ch.length ? `Chutes certos: ${c.chOk.length} de ${c.ch.length}. ` : ""}${c.brancos.length ? `Em branco: ${c.brancos.length}.` : ""}</p>
    ${c.comPontos ? `<p class="pnota ${c.passou ? "ok" : "nao"}"><b>${c.pts} de 100 pontos</b> com os pesos da sua prova. ${c.passou ? "Passaria do mínimo." : c.zerou.length ? `Seria eliminado por zerar ${esc(c.zerou.join(" e "))}.` : "Ficaria abaixo do mínimo de 50."}</p>` : ""}
    <div class="navq"><button type="button" class="pri1" data-p="copiar">Copiar resultado</button></div>
    <h3>Por área</h3><ul class="pareas">${c.areas.map(a => `<li><b>${esc(a.nome)}</b><span>${a.n} de ${a.de}${a.peso != null ? `, ${a.pts} de ${a.max} pontos` : ""}</span>${bar(a.n, a.de)}</li>`).join("")}</ul>
    <h3>Por tema, do mais fraco ao mais forte</h3><ul class="lista placar">${c.temas.map(t => `<li><button type="button" data-tema="${t.id}"><b>${esc(nomeTema(t.id))}</b><em>${t.n} de ${t.qs.length}</em><small>Questões ${t.qs.join(", ")}</small></button></li>`).join("")}</ul>
    ${p.fora.length ? `<p class="meta">Não entram nos temas: ${p.fora.map(([q, m]) => `q${q} (${esc(m)})`).join(", ")}.</p>` : ""}
    <h3>Questão por questão</h3><p class="meta">Gabarito oficial definitivo. <a href="${p.gabarito}" target="_blank" rel="noopener noreferrer">Ver o documento</a></p><ul class="pquest">${faixa(1, total(p)).map(q => { const v = f.r[q - 1], ok = certa(p, f.r, q); return `<li class="${ok ? "certa" : "errada"}"><b>${q}</b><span>${ok ? `${v[0]}, certa` : `${/^[A-E]/.test(v) ? `Marcou ${v[0]}` : "Em branco"}, certa ${p.gab[q - 1]}`}${v.length > 1 ? " (chute)" : ""}</span></li>`; }).join("")}</ul>`;
    b.scrollTop = 0;
  }
  /* Chamado a cada mudança de endereço. Devolve se a tela de provas está aberta. */
  function rota(h) {
    desligar(); vendo = null;
    const m = /^prova-([a-z0-9]+)(?:-r(\d+))?$/.exec(h), p = m && achar(m[1]), sim = h === "provas" || !!p;
    document.body.classList.toggle("emprova", sim); tela.hidden = !sim;
    if (!sim || !p) { delete tela.dataset.caderno; tela.innerHTML = ""; if (sim) lista(); return sim; }
    if (m[2] != null) { if (meu().feitas[+m[2]]?.p === p.id) resultado(+m[2]); else ir("provas"); return true; }
    if (!meu().andamento[p.id]) { meu().andamento[p.id] = { r: resp(p, []), seg: 0, pausa: false }; salvar(); }
    cartao(p); return true;
  }
  tela.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.abrir) return ir("prova-" + b.dataset.abrir);
    if (b.dataset.feita) return ir(`prova-${meu().feitas[+b.dataset.feita].p}-r${b.dataset.feita}`);
    if (b.dataset.tema) return ir(b.dataset.tema);
    if (b.dataset.l) {
      const li = b.closest("li"), q = +li.dataset.q, a = meu().andamento[aberta.id], v = a.r[q - 1], letra = v.replace("?", ""), x = b.dataset.l;
      if (a.pausa) { a.pausa = false; antes = Date.now(); mostrarTempo(aberta); }
      a.r[q - 1] = x === "?" ? letra + (v.endsWith("?") ? "" : "?") : letra === x ? "" : x + (v.endsWith("?") ? "?" : "");
      const n = a.r[q - 1]; li.querySelectorAll("button").forEach(k => k.setAttribute("aria-pressed", k.dataset.l === "?" ? n.endsWith("?") : n[0] === k.dataset.l));
      contar(aberta); salvar(); return;
    }
    switch (b.dataset.p) {
      case "voltar": ir(location.hash === "#provas" ? "inicio" : "provas"); break;
      case "pausa": { somar(aberta); const a = meu().andamento[aberta.id]; a.pausa = !a.pausa; mostrarTempo(aberta); salvar(); break; }
      case "copiar": copiarTexto(texto(vendo), "Resultado copiado. Cole no chat."); break;
      case "finalizar": {
        const p = aberta, a = meu().andamento[p.id], m = marcadas(a.r), falta = total(p) - m;
        if (!m) { avisar("Marque pelo menos uma questão antes de finalizar."); return; }
        if (!confirm(falta ? `${falta === 1 ? "Há 1 questão em branco, que conta" : `Há ${falta} questões em branco, que contam`} como erro. Finalizar mesmo assim?` : "Finalizar e ver a correção? Depois não dá para mudar as respostas.")) return;
        somar(p); meu().feitas.push({ d: new Date().toISOString(), p: p.id, seg: Math.round(a.seg), r: [...a.r] }); meu().feitas = meu().feitas.slice(-60); delete meu().andamento[p.id]; salvar();
        ir(`prova-${p.id}-r${meu().feitas.length - 1}`);
      }
    }
  });
  addEventListener("pagehide", () => { if (aberta) { somar(aberta); salvar(); } });
  return { rota, limpar, vazio, textoTudo, redesenhar: () => { if (!tela.hidden) rota(location.hash.slice(1)); } };
};
