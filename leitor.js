// Leitura em voz alta da explicação e cópia do texto para o Claude. Usa só as vozes gratuitas do navegador.
window.criarLeitor = ({ avisar }) => {
  const $ = s => document.querySelector(s), sint = window.speechSynthesis, CHAVE = "mapa-ufms-ti-voz";
  const LER = /^(Explicação|Exemplo|O que decorar|Pegadinhas)/;
  let pref = { voz: "", vel: 1 }; try { Object.assign(pref, JSON.parse(localStorage.getItem(CHAVE))); } catch (x) {}
  const guardar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(pref)); } catch (x) {} };

  /* ---------- texto ---------- */
  const limpo = s => s.replace(/\s+/g, " ").trim();
  function textoDe(el) {
    const c = el.cloneNode(true);
    c.querySelectorAll("sup").forEach(s => s.textContent = " elevado a " + s.textContent);
    c.querySelectorAll("br").forEach(b => b.replaceWith(". "));
    return limpo(c.textContent);
  }
  const partesDe = el => { el.querySelectorAll("p,.cd").forEach(p => { if (!p.querySelector("div,table")) p.textContent = textoDe(p); }); const o = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const t = limpo(w.currentNode.data); if (t) o.push(t); } return o; };
  /* Troca símbolos por palavras, para a voz não engasgar. */
  const falado = s => limpo(s
    .replace(/\bGb\/s/g, "gigabits por segundo").replace(/\bMb\/s/g, "megabits por segundo").replace(/\bMB\/s/g, "megabytes por segundo").replace(/\bE\/S\b/g, "entrada e saída").replace(/(\d)\+(?=\d)/g, "$1 mais ").replace(/km\/h/g, "quilômetros por hora").replace(/\bm\/s\b/g, "metros por segundo")
    .replace(/(?<![\d.,])(\d{1,3})\/(\d{1,3})(?![\d/])/g, "$1 sobre $2")
    .replace(/cm²/g, "centímetros quadrados").replace(/m²/g, "metros quadrados").replace(/cm³/g, "centímetros cúbicos").replace(/m³/g, "metros cúbicos").replace(/²/g, " ao quadrado").replace(/³/g, " ao cubo")
    .replace(/½/g, "um meio").replace(/⅓/g, "um terço").replace(/¼/g, "um quarto").replace(/⅙/g, "um sexto")
    .replace(/×/g, " vezes ").replace(/÷/g, " dividido por ").replace(/=/g, " igual a ")
    .replace(/~(?=[~(]*[pqrsVFAPQ]\b|\()|¬/g, " não ").replace(/^\s*→(?=\s*(é|e) )/, "a seta simples ").replace(/⇒/g, " implica logicamente ").replace(/[⇔≡]/g, " equivale a ").replace(/≠/g, " diferente de ").replace(/≤/g, " menor ou igual a ").replace(/≥/g, " maior ou igual a ").replace(/↔/g, " se, e somente se, ").replace(/∧/g, " e ").replace(/∨/g, " ou ").replace(/[⊻⊕]/g, " ou exclusivo ").replace(/∀/g, " para todo ").replace(/∃!/g, " existe um único ").replace(/∃/g, " existe ").replace(/ⁿ/g, " elevado a n ")
    .replace(/((?:^|[\s(])[pqrsVFPQ]|\))\s*→\s*(?=(?:[~(]|\s|não)*[pqrsVFPQ](?![\wà-ú]))/g, "$1 implica ").replace(/→/g, ", depois ")
    .replace(/(\d) - (?=\d)/g, "$1 menos ").replace(/ \+ /g, " mais ")
    .replace(/(?<![\d.,])(?!10+(?!\d))[01]{4,}(?![\d.,]\d)/g, m => [...m].join(" ")));
  const frases = s => { // pedaços curtos, porque alguns navegadores cortam falas longas
    const o = []; let a = "";
    for (const f of falado(s).split(/(?<=[.!?:;])\s+/)) { if (a && (a + " " + f).length > 220) { o.push(a); a = f; } else a = a ? a + " " + f : f; }
    if (a) o.push(a); return o;
  };
  function blocos() {
    const o = [], add = (el, t) => { if (t) o.push({ el, fs: frases(t) }); };
    const c = $("#conteudo"), h = c.querySelector("h1"), f = c.querySelector(".frase");
    if (h) add(h, textoDe(h) + "."); if (f) add(f, textoDe(f));
    c.querySelectorAll("details").forEach(d => {
      const s = d.querySelector("summary"); if (!LER.test(s.textContent.trim())) return;
      add(s, textoDe(s) + ".");
      d.querySelectorAll(":scope > div > *").forEach(el => {
        if (el.matches(".fig")) { const l = el.querySelector(".leg"); add(el, "Diagrama: " + textoDe(el.querySelector("figcaption")) + ". " + (l ? textoDe(l) : "")); }
        else if (el.matches(".rolar")) { const q = el.querySelector("caption"); add(el, "Tabela na tela: " + (q ? textoDe(q) : "") + "."); }
        else if (el.matches(".seq")) add(el, "Sequência: " + textoDe(el.querySelector("h3")) + ". " + [...el.querySelectorAll(".msg span")].map(textoDe).join(". ") + ".");
        else if (el.matches("ul,ol")) el.querySelectorAll("li").forEach(li => add(li, textoDe(li)));
        else add(el, textoDe(el));
      });
    });
    return o;
  }

  /* ---------- vozes ---------- */
  let vozes = [], semRede = false;
  const natural = v => /natural/i.test(v.name), nomeVoz = v => v.name.replace(/^(Microsoft|Google) /, "").replace(/ Online \(Natural\)/i, "").replace(/ multilíngue/i, "").replace(/ - .*$/, "") + (natural(v) ? "" : ", simples");
  const nota = v => (natural(v) ? 4 : /google/i.test(v.name) ? 2 : 0) + (/Francisca/.test(v.name) ? 1 : 0);
  function carregarVozes() {
    if (!sint) return;
    const pt = sint.getVoices().filter(v => /^pt[-_]BR/i.test(v.lang));
    vozes = (pt.length ? pt : sint.getVoices().filter(v => /^pt/i.test(v.lang))).sort((a, b) => nota(b) - nota(a));
    $("#lerVoz").innerHTML = vozes.map(v => `<option value="${v.name.replace(/"/g, "&quot;")}">${nomeVoz(v)}</option>`).join("");
    const v = voz(); if (v) $("#lerVoz").value = v.name;
    $("#lerDica").textContent = !vozes.length || vozes.some(natural) ? "" : "Para uma voz mais natural, abra este mapa no Edge.";
  }
  const voz = () => (semRede && vozes.find(v => v.localService)) || vozes.find(v => v.name === pref.voz) || vozes[0];
  if (sint) { carregarVozes(); sint.addEventListener?.("voiceschanged", carregarVozes); }

  /* ---------- tocar ---------- */
  let lista = [], ib = 0, ifr = 0, tocando = false, vez = 0, fala = null, vigia = 0;
  const aberto = () => !$("#leitor").hidden;
  function calar() { vez++; clearTimeout(vigia); if (sint) sint.cancel(); }
  function rotulo() { $("#lerPausa").textContent = tocando ? "Pausar" : "Continuar"; document.body.classList.toggle("ouvindo", aberto()); }
  function marcar() {
    document.querySelectorAll(".lendo").forEach(e => e.classList.remove("lendo"));
    const b = lista[ib]; if (!b) return;
    b.el.classList.add("lendo");
    const d = b.el.closest("details"), abrir = d && !d.open; if (abrir) d.open = true;
    const minha = b; setTimeout(() => {
      if (lista[ib] !== minha) return;
      const r = b.el.getBoundingClientRect(), p = $("#painel").getBoundingClientRect(), pe = $("#leitor").offsetHeight;
      if (r.top < p.top + 70 || r.bottom > p.bottom - pe - 20) $("#painel").scrollBy({ top: r.top - p.top - Math.max(80, Math.min(p.height * .3, p.height - pe - r.height - 30)), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }, abrir ? 430 : 0);
  }
  function falar() {
    calar(); const eu = vez, b = lista[ib];
    if (!b) { fechar(); avisar("Fim da leitura deste tópico."); return; }
    tocando = true; rotulo();
    const v = voz(); fala = new SpeechSynthesisUtterance(b.fs[ifr]);
    if (v) fala.voice = v; fala.lang = v ? v.lang : "pt-BR"; fala.rate = pref.vel;
    const falhou = () => {
      if (eu !== vez) return;
      if (v && !v.localService && vozes.some(x => x.localService)) { semRede = true; avisar("A voz natural precisa de internet. Continuando com a voz do computador."); $("#lerVoz").value = voz().name; falar(); }
      else { calar(); tocando = false; rotulo(); avisar("O navegador não conseguiu falar. Tente de novo ou escolha outra voz."); }
    };
    fala.onstart = () => { if (eu === vez) clearTimeout(vigia); };
    fala.onend = () => { if (eu !== vez) return; if (++ifr >= b.fs.length) { ib++; ifr = 0; marcar(); } falar(); };
    fala.onerror = falhou;
    vigia = setTimeout(falhou, 9000);
    sint.speak(fala);
  }
  function irPara(i) { ib = Math.max(0, Math.min(lista.length - 1, i)); ifr = 0; marcar(); falar(); }
  function pausar() { calar(); tocando = false; rotulo(); }
  function alternar() { if (tocando) pausar(); else { marcar(); falar(); } }
  function abrir() {
    if (!sint || !window.SpeechSynthesisUtterance) { avisar("Este navegador não tem leitura em voz alta."); return; }
    if (!vozes.length) carregarVozes();
    if (!vozes.length) { avisar("Nenhuma voz em português foi encontrada. Tente abrir o mapa no Edge."); return; }
    if (aberto()) { alternar(); return; }
    document.querySelectorAll("#conteudo video").forEach(v => v.pause());
    semRede = false; $("#lerVoz").value = voz().name; lista = blocos(); $("#leitor").hidden = false; irPara(0);
  }
  function fechar() { calar(); tocando = false; lista = []; $("#leitor").hidden = true; marcar(); rotulo(); }

  $("#ouvir").onclick = abrir; $("#lerPausa").onclick = alternar; $("#lerFim").onclick = fechar;
  $("#lerAntes").onclick = () => irPara(ib - 1); $("#lerDepois").onclick = () => irPara(ib + 1);
  $("#lerVel").value = String(pref.vel); if (!$("#lerVel").value) { pref.vel = 1; $("#lerVel").value = "1"; }
  $("#lerVel").onchange = e => { pref.vel = +e.target.value; guardar(); if (tocando) falar(); };
  $("#lerVoz").onchange = e => { pref.voz = e.target.value; semRede = false; guardar(); if (tocando) falar(); };
  $("#conteudo").addEventListener("click", e => {
    if (!aberto() || e.target.closest("button,summary,textarea,a") || String(getSelection())) return;
    const i = lista.findIndex(b => b.el.contains(e.target)); if (i >= 0) irPara(i);
  });
  addEventListener("pagehide", calar);

  /* ---------- copiar ---------- */
  function textoTopico(n) {
    const html = h => { const d = document.createElement("div"); d.innerHTML = h || ""; return d; };
    const pars = h => [...html(h).children].map(textoDe).filter(Boolean).join("\n\n"), itens = l => l.map(x => "- " + x).join("\n");
    const cam = []; for (let p = n.pai; p && p.pai; p = p.pai) cam.unshift(p.nome);
    const figs = (n.figuras || []).filter(f => f[1] !== "tab" && f[1] !== "seq").map(f => "- " + partesDe(html(f[1])).join(" | "));
    return [
      "Estou estudando para o concurso de Técnico em TI da UFMS (banca FAPEC). O texto abaixo é o meu material sobre um tópico, e estou com ele aberto na tela.",
      "Como quero que você me ajude, de preferência por voz:\n- Quando eu pedir para ler, siga a ordem e as palavras do texto, um parágrafo por vez.\n- Quando eu interromper com uma dúvida, explique com palavras simples e um exemplo curto, e depois pergunte se pode continuar.\n- Quando eu disser \"continua\", volte de onde parou.\n- Se algo não estiver no texto, avise que está usando conhecimento seu.\n- Não invente questões de prova. Use só as que estão no texto.",
      "TEMA: " + cam.join(" > "), "TÓPICO: " + n.nome, "EM UMA FRASE\n" + n.frase, "EXPLICAÇÃO\n" + pars(n.explicacao),
      n.tabela && "TABELA: " + n.tabela.titulo + "\n" + [n.tabela.colunas, ...n.tabela.linhas].map(l => l.join(" | ")).join("\n"),
      n.sequencia && "SEQUÊNCIA: " + n.sequencia.titulo + "\n" + n.sequencia.msgs.map(([a, b, t], i) => `${i + 1}. ${n.sequencia.atores[a]} para ${n.sequencia.atores[b]}: ${t}`).join("\n"),
      figs.length && "DIAGRAMAS (texto de cada um)\n" + figs.join("\n"),
      "EXEMPLO\n" + pars(n.exemplo), "O QUE DECORAR\n" + itens(n.decorar), "PEGADINHAS\n" + itens(n.pegadinhas),
      ...[["QUESTÕES DA BANCA", deBanca(n)], ["QUESTÕES CRIADAS, não caíram em prova", n.criados || []]].map(([r, qs]) => qs.length && r + " (só mostre o gabarito depois que eu responder)\n" + qs.map(t => `${t.criada ? "Questão criada " + t.numero : `${t.origem}, questão ${t.numero}`}\n${textoDe(html(t.pergunta))}\n${t.opcoes.map((o, i) => "ABCDE"[i] + ") " + o).join("\n")}\nGabarito${t.criada ? "" : " oficial"}: ${"ABCDE"[t.resposta]}. ${t.porque}`).join("\n\n"))
    ].filter(Boolean).join("\n\n");
  }
  async function copiarTexto(t) {
    let ok = false;
    try { await navigator.clipboard.writeText(t); ok = true; } catch (x) {
      const a = document.createElement("textarea"); a.value = t; a.style.cssText = "position:fixed;opacity:0"; document.body.append(a); a.select();
      try { ok = document.execCommand("copy"); } catch (y) {} a.remove();
    }
    return ok;
  }
  async function copiar(n) {
    const ok = await copiarTexto(textoTopico(n));
    avisar(ok ? "Copiado. Cole em um chat do Claude e ligue a voz." : "Não consegui copiar. Verifique a permissão do navegador.");
  }
  /* chamado sempre que o painel troca de conteúdo */
  const trocou = n => { if (aberto()) fechar(); $("#ouvir").hidden = $("#copiar").hidden = !(n && n.frase); };
  return { trocou, copiar, copiarTexto, textoTopico, falado };
};
