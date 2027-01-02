// Versão pública: mantém o progresso igual em todos os navegadores, em um arquivo não listado (gist) na conta do GitHub de quem estuda.
// Sem o código de acesso, o progresso fica só no navegador. O código fica guardado neste navegador e só é enviado para api.github.com.
window.criarLigacao = ({ ler, aplicar, avisar, mudou, chave }) => {
  const API = "https://api.github.com/gists", ARQ = "bolhas-de-estudo-progresso.json", K = chave + "-github", KBASE = chave + "-base";
  const CRIAR = "https://github.com/settings/personal-access-tokens/new?name=Bolhas+de+Estudo&description=Progresso+igual+em+todos+os+navegadores&expires_in=90&gists=write";
  const ESPERA = 4000, INTERVALO = 8000;
  const pegar = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (x) { return null; } };
  const guardar = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); return true; } catch (x) { return false; } };
  let conta = pegar(K), base = pegar(KBASE); // conta = { codigo, id }, base = { id, d: progresso na última vez em que os dois lados ficaram iguais }
  let estado = conta ? "ligado" : "desligado", motivo = "", ultima = null, sujo = false, rodando = null, relogio = 0, fim = 0;
  const por = (e, m = "") => { const igual = e === estado && m === motivo; estado = e; motivo = m; if (!igual || e === "ligado") mudou(); };

  /* ---------- juntar os dois lados ---------- */
  const copia = x => JSON.parse(JSON.stringify(x)), txt = x => JSON.stringify(x), porData = (a, b) => a.d.localeCompare(b.d);
  const indexar = (l, id) => Object.fromEntries((l || []).map(x => [id(x), x])), tem = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  /* Item por item: se só um lado mudou desde a base, vale esse lado, inclusive quando apagou. Se os dois mudaram, decide quem desempata. */
  function campo(b, meu, outro, desempate) {
    const o = {}; b ||= {}; meu ||= {}; outro ||= {};
    for (const k of new Set([...Object.keys(outro), ...Object.keys(meu)])) {
      const m = tem(meu, k) ? txt(meu[k]) : undefined, r = tem(outro, k) ? txt(outro[k]) : undefined, v = tem(b, k) ? txt(b[k]) : undefined;
      const lado = m === r || m === v ? outro : r === v ? meu : m === undefined ? outro : r === undefined ? meu : desempate(k) ? meu : outro;
      if (tem(lado, k)) o[k] = lado[k];
    }
    return o;
  }
  function juntar(b, meu, outro) {
    const novo = () => (meu.salvo || 0) >= (outro.salvo || 0), o = {};
    for (const k of ["estado", "quando", "notas", "respostas"]) o[k] = campo(b?.[k], meu[k], outro[k], novo);
    const lista = (f, id) => Object.values(campo(indexar(f(b || {}), id), indexar(f(meu), id), indexar(f(outro), id), novo)).sort(porData);
    o.testes = lista(x => x.testes, t => t.d + t.n + t.tipo);
    o.provas = { andamento: campo(b?.provas?.andamento, meu.provas?.andamento, outro.provas?.andamento, novo), feitas: lista(x => x.provas?.feitas, f => f.d + f.p) };
    /* Cartão mudado nos dois: vale o de quem respondeu por último. */
    const vez = (x, i) => Math.max(0, ...(x.memoria?.feitos || []).filter(f => f.i === i && !f.t).map(f => f.h || Date.parse(f.d)));
    o.memoria = { cartas: campo(b?.memoria?.cartas, meu.memoria?.cartas, outro.memoria?.cartas, i => vez(meu, i) >= vez(outro, i)),
      feitos: lista(x => x.memoria?.feitos, f => `${f.d} ${f.i} ${f.h || ""} ${f.t || ""}`).sort((x, y) => porData(x, y) || (x.h || 0) - (y.h || 0)) };
    o.salvo = Math.max(meu.salvo || 0, outro.salvo || 0); return o;
  }
  const ordenado = x => Array.isArray(x) ? x.map(ordenado) : x && typeof x === "object" ? Object.fromEntries(Object.keys(x).sort().map(k => [k, ordenado(x[k])])) : x;
  const igual = (a, b) => { const f = x => { const { app, salvo, ...r } = x; return txt(ordenado(r)); }; return f(a) === f(b); };

  /* ---------- GitHub ---------- */
  const erro = (m, tipo) => Object.assign(Error(m), { tipo });
  async function pedir(url, op = {}) {
    let r;
    try { r = await fetch(url, { ...op, cache: "no-store", headers: { Authorization: "Bearer " + conta.codigo, "X-GitHub-Api-Version": "2022-11-28", ...(op.body ? { "Content-Type": "application/json" } : {}) } }); }
    catch (x) { throw erro("sem conexão com o GitHub", "rede"); }
    if (r.ok) return r.json();
    if (r.status === 401) throw erro("o código não vale mais ou foi colado errado", "codigo");
    if (r.status === 429 || (r.status === 403 && (r.headers.get("x-ratelimit-remaining") === "0" || r.headers.get("retry-after")))) throw erro("o GitHub pediu para esperar um pouco", "rede");
    if (r.status === 403) throw erro("o código não tem a permissão Gists", "codigo");
    if (r.status === 404) throw erro("arquivo não encontrado", "sumiu");
    throw erro("o GitHub respondeu com erro " + r.status, "rede");
  }
  async function achar() { for (let p = 1; p <= 10; p++) { const l = await pedir(`${API}?per_page=100&page=${p}`), g = l.find(x => x.files?.[ARQ]); if (g) return g.id; if (l.length < 100) return null; } return null; }
  async function buscar() {
    if (!conta.id) conta.id = await achar();
    if (!conta.id) return null;
    let g;
    try { g = await pedir(`${API}/${conta.id}`); } catch (x) { if (x.tipo !== "sumiu") throw x; conta.id = await achar(); if (!conta.id) return null; g = await pedir(`${API}/${conta.id}`); }
    const f = g.files?.[ARQ]; if (!f) return null;
    let t = f.content;
    if (f.truncated) { try { const r = await fetch(f.raw_url, { cache: "no-store" }); if (!r.ok) throw 0; t = await r.text(); } catch (x) { throw erro("sem conexão com o GitHub", "rede"); } }
    let d; try { d = JSON.parse(t); } catch (x) { throw erro("o arquivo no GitHub está com problema, não gravei por cima", "arquivo"); }
    if (d?.app !== chave) throw erro("o arquivo no GitHub não é deste mapa, não gravei por cima", "arquivo");
    return d;
  }
  async function enviar(d) {
    const body = JSON.stringify({ description: "Progresso do Bolhas de Estudo", files: { [ARQ]: { content: JSON.stringify({ app: chave, ...d }) } }, ...(conta.id ? {} : { public: false }) });
    const g = await pedir(conta.id ? `${API}/${conta.id}` : API, { method: conta.id ? "PATCH" : "POST", body }); conta.id = g.id;
  }

  /* ---------- sincronizar ---------- */
  async function passo() {
    const outro = await buscar(), meu = copia(ler());
    sujo = false;
    /* Navegador vazio ou arquivo novo não contam como "apagou tudo". */
    const b = base && base.id === conta.id && meu.salvo ? base.d : null, tudo = outro ? juntar(b, meu, outro) : meu;
    if (outro && !igual(tudo, meu)) aplicar(copia(tudo));
    const visto = copia(ler());
    if (!outro || !igual(tudo, outro)) await enviar(tudo);
    guardar(K, conta); base = { id: conta.id, d: visto }; guardar(KBASE, base); ultima = new Date();
  }
  function sincronizar() {
    if (!conta) return Promise.resolve(false);
    if (rodando) return rodando;
    clearTimeout(relogio); relogio = 0;
    return rodando = passo().then(() => { por("ligado"); return true; }, x => {
      console.info("sincronia:", x.message); sujo = true;
      if (!conta) return false;
      const antes = estado; por(x.tipo === "rede" ? "esperando" : "parado", x.message || "erro inesperado");
      if (estado === "parado" && antes !== "parado") avisar(`A sincronização parou: ${motivo}. Seu progresso continua salvo neste navegador.`);
      return false;
    }).finally(() => { rodando = null; fim = Date.now(); if (sujo && conta && estado !== "parado") marcar(estado === "esperando" ? 30000 : ESPERA); });
  }
  function marcar(ms) { if (!relogio) relogio = setTimeout(() => { relogio = 0; sincronizar(); }, Math.max(ms, fim + INTERVALO - Date.now())); }
  function gravar() { if (!conta) return; sujo = true; if (!rodando && estado !== "parado") marcar(ESPERA); }

  async function conectar() {
    const campoCodigo = document.querySelector("#codigoSinc"), codigo = campoCodigo?.value.trim();
    if (estado === "parado" && !codigo) { await sincronizar(); return; }
    if (!codigo) { avisar("Cole o código no campo primeiro."); campoCodigo?.focus(); return; }
    if (!/^[\x21-\x7e]+$/.test(codigo)) { avisar("Esse código parece incompleto ou colado errado."); return; }
    if (rodando) await rodando;
    const antes = conta, estadoAntes = estado, motivoAntes = motivo; conta = { codigo, id: antes?.id || null }; estado = "ligando"; mudou();
    try { await (rodando = passo()); rodando = null; fim = Date.now(); por("ligado"); avisar("Pronto. Este navegador está sincronizado."); if (sujo) marcar(ESPERA); }
    catch (x) { rodando = null; conta = antes; por(estadoAntes, motivoAntes); mudou(); avisar(`Não consegui ligar: ${x.message}.`); }
  }
  function desligar() {
    if (!confirm("Desligar a sincronização neste navegador? Seu progresso continua aqui e no GitHub.")) return;
    conta = base = null; clearTimeout(relogio); relogio = 0; sujo = false; guardar(K, null); guardar(KBASE, null); por("desligado");
  }
  function iniciar() {
    /* Outra aba do mesmo navegador mudou o progresso ou a ligação: esta aba acompanha. */
    addEventListener("storage", e => {
      if (e.key === chave && e.newValue) { try { const d = JSON.parse(e.newValue); if (!igual(d, ler())) aplicar(d); } catch (x) { console.info(x); } }
      if (e.key === KBASE) base = pegar(KBASE);
      if (e.key === K) { conta = pegar(K); por(conta ? "ligado" : "desligado"); }
    });
    document.addEventListener("visibilitychange", () => { if (!conta || estado === "parado") return; if (!document.hidden ? Date.now() - fim > 3000 : sujo) sincronizar(); });
    addEventListener("online", () => { if (estado !== "parado") sincronizar(); });
    sincronizar();
  }
  const html = () => {
    const hora = ultima && ultima.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    const formulario = rotulo => `<label for="codigoSinc">${rotulo}</label><div class="navq"><input id="codigoSinc" type="password" autocomplete="off" spellcheck="false" placeholder="Cole o código aqui"><button type="button" class="pri1" id="ligarArquivo">Ligar</button></div>`;
    const sair = `<button type="button" id="desligarSinc">Desligar aqui</button>`, link = t => `<a class="link" href="${CRIAR}" target="_blank" rel="noopener noreferrer">${t}</a>`;
    const corpo = {
      desligado: `<p>Use o mesmo código em cada navegador e no celular. Só precisa fazer uma vez em cada um.</p><ol><li>${link("Crie o código no GitHub")}. O formulário já abre preenchido, é só descer e confirmar.</li><li>Copie o código, que começa com <b>github_pat_</b>, e guarde para usar nos outros navegadores.</li><li>Cole abaixo e toque em Ligar.</li></ol>${formulario("Código do GitHub")}<p class="meta">O código é como uma senha: não mande para ninguém.</p>`,
      ligando: "<p>Ligando...</p>",
      ligado: `<p>${hora ? `Ligado. Atualizado às ${hora}.` : "Ligado. Buscando seu progresso..."}</p><div class="navq"><button type="button" id="sincAgora">Atualizar agora</button>${sair}</div>`,
      esperando: `<p>Ainda não atualizei: ${motivo}. Tento de novo sozinho, e seu progresso está salvo neste navegador.</p><div class="navq"><button type="button" id="sincAgora">Tentar agora</button>${sair}</div>`,
      parado: `<p>A sincronização parou: ${motivo}. Seu progresso continua salvo neste navegador.</p><p>Se o código venceu, ${link("crie outro no GitHub")} e cole abaixo.</p>${formulario("Código novo")}<div class="navq"><button type="button" id="sincAgora">Tentar de novo</button>${sair}</div>`
    }[estado];
    return `<div class="obs sinc"><b>Mesmo progresso em todos os navegadores</b>${corpo}</div>`;
  };
  return { gravar, conectar, desligar, agora: async () => { if (await sincronizar()) avisar("Progresso atualizado."); else if (conta) avisar(`Não consegui atualizar: ${motivo}.`); }, ligada: () => !!conta, iniciar, html, juntar };
};
