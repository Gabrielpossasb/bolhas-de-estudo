// Liga os tópicos de cada tema à árvore. Carregar depois de todos os temas.
(function ligar(lista) {
  lista.forEach(n => {
    if (typeof n.filhos === "string") n.filhos = window.TOPICOS[n.filhos];
    if (n.filhos) return ligar(n.filhos);
    if (n.jaCaiu) n.teste = [];
    if (n.criados) n.criados.forEach((q, i) => Object.assign(q, { origem: "criado " + n.id, numero: i + 1, criada: true }));
  });
})(window.CONTEUDO);
