# Bolhas de Estudo

Mapa mental interativo para estudar para o concurso de Técnico em Tecnologia da Informação da UFMS (edital 152/2026).

**[Abrir o site](https://gabrielpossasb.github.io/bolhas-de-estudo/)**

![HTML5](https://img.shields.io/badge/HTML5-1f1f22?logo=html5) ![CSS3](https://img.shields.io/badge/CSS3-1f1f22?logo=css) ![JavaScript](https://img.shields.io/badge/JavaScript-1f1f22?logo=javascript) ![Sem dependências](https://img.shields.io/badge/depend%C3%AAncias-0-5a4b85)

![Mapa do tema Serviços de Rede, com o teste geral ao lado](docs/mapa.png)

## O que é

O conteúdo do edital vira um mapa de bolhas: matéria, tema e tópico. Cada bolha cresce conforme os pontos da matéria e a frequência com que o assunto caiu em provas anteriores, então dá para ver por onde começar.

Cada tópico pronto tem explicação com diagramas, exemplo, pegadinhas e exercícios. Hoje são 13 temas completos, com 119 tópicos e 238 exercícios. Os outros temas mostram só o roteiro do edital.

Não há servidor nem cadastro, de propósito: é uma ferramenta de uso individual. O progresso fica no navegador de quem estuda e, se a pessoa quiser, em um arquivo na própria conta do GitHub.

## Decisões técnicas

**Funciona abrindo o arquivo, sem servidor.** O conteúdo é carregado por `<script>`, e não por `fetch` ou módulos ES, que o navegador bloqueia em `file://`. Assim o mesmo código roda com dois cliques no computador e no GitHub Pages.

**O teste geral sorteia por tópico, não no monte.** Um sorteio simples deixaria tópicos de fora. Aqui cada tópico contribui com a mesma quantidade, e dentro dele vêm primeiro as questões não respondidas, depois as erradas e por último as certas.

**O conteúdo saiu do edital, não das provas.** Escrever a partir das questões antigas ensina só o que já caiu. As explicações de TI foram escritas pelo edital e depois medidas com 135 questões de outras bancas: cobriam 102, e as 33 lacunas foram completadas.

**As questões reais ficaram de fora.** O site cita prova, número e assunto do que já caiu, sem reproduzir enunciados. Os exercícios foram criados para o projeto.

**Sincroniza sem servidor próprio.** Com um código de acesso do GitHub limitado a Gists, o site guarda o progresso em um gist não listado. A cada troca ele compara os dois lados com a última versão em comum, item por item: assim o que foi feito em dois navegadores se junta, e o que foi desmarcado em um some no outro. O código de acesso fica só no `localStorage` do navegador.

## Stack

| Função | Tecnologia |
| :--- | :--- |
| Interface | HTML, CSS e JavaScript puros, sem framework nem build |
| Diagramas | SVG e HTML |
| Leitura em voz alta | Web Speech API, com as vozes do navegador |
| Progresso | `localStorage`, com exportação e importação em JSON, e API de Gists do GitHub (opcional) |
| Hospedagem | GitHub Pages |

## Como rodar

Pré-requisito: um navegador atual. Não há instalação.

```bash
git clone https://github.com/Gabrielpossasb/bolhas-de-estudo.git
cd bolhas-de-estudo
```

Abra o `index.html` no navegador.

## Estrutura de pastas

```
├── index.html
├── app.js          mapa, painel, exercícios, bateria e progresso
├── leitor.js       leitura em voz alta e cópia do texto
├── sincronia.js    progresso igual em todos os navegadores, pelo GitHub
├── estilo.css
├── conteudo/
│   ├── estrutura.js   matérias e temas do edital
│   ├── t01.js ...     tópicos de cada tema, um arquivo por tema
│   └── montar.js      junta os temas na árvore
├── docs/           imagem do README
└── videos/         vídeo de um dos tópicos
```

## Avisos

Projeto pessoal, sem vínculo com a UFMS ou com a FAPEC. Confira sempre o edital e as normas oficiais.

Código, textos e exercícios foram feitos com ajuda de IA (Claude). Se achar um erro, abra uma issue.
