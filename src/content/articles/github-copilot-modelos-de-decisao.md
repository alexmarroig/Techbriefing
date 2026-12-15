---
title: "GitHub Copilot ganha modelos de decisão para triagem automática"
description: "Em prévia, os modelos de decisão do GitHub Copilot classificam casos em scripts. O SDK aceita até 32 perguntas sobre o mesmo contexto."
category: "Desenvolvimento"
author: "Equipe Tech Briefing"
readTime: "2 min"
image: "/images/editorial/github-copilot-modelos-de-decisao.webp"
imageAlt: "Uma ficha passa por um seletor que destaca uma de três saídas."
sourceUrl: "https://blog.github.com/changelog/2026-12-12-decision-models-in-github-copilot-cli-and-sdk/"
sourceName: "GitHub"
tags: ["GitHub Copilot", "Automação", "Desenvolvimento"]
date: "2026-12-15"
editorialType: "news"
---

Um script pode perguntar ao Copilot se um chamado precisa de revisão, a qual equipe ele pertence e se faltam informações, sem pedir uma resposta em texto livre para cada pergunta. Em 12 de dezembro, o GitHub abriu a prévia pública dos seus modelos de decisão para esse tipo de triagem. Eles respondem a perguntas de sim ou não, múltipla escolha e pontuação, com probabilidades para as respostas. [Anúncio do GitHub](<https://blog.github.com/changelog/2026-12-12-decision-models-in-github-copilot-cli-and-sdk/>)

Pelo SDK, uma chamada `decisions.ask` aceita até **32 perguntas sobre o mesmo contexto**. O limite é de perguntas sobre o material enviado, não de chamados processados em lote. No terminal, a opção `--decision` permite fazer perguntas de sim ou não ou de múltipla escolha sem abrir o chat. O GitHub anunciou a prévia para todos os planos do Copilot; os modelos não aparecem no seletor do chat. [Como usar e disponibilidade](https://blog.github.com/changelog/2026-12-12-decision-models-in-github-copilot-cli-and-sdk/#how-to-use-decision-models)

## Classificar uma pauta não é verificar a notícia

Numa fila editorial, por exemplo, o sistema poderia sugerir a editoria de uma pauta e sinalizar se o texto menciona uma fonte primária. Mencionar a fonte não significa que o link abre ou que sustenta a afirmação. Essas verificações continuam separadas, e decidir o que publicar continua sendo trabalho editorial.

Para avaliar se a troca compensa, eu começaria com registros fictícios ou já revisados, compararia as respostas com as humanas e mediria quantos itens foram parar na fila errada. A probabilidade devolvida pelo modelo não substitui esse teste. O Tech Briefing não testou a prévia nem mediu custo ou velocidade.

Leia também: [Como criar e revisar conteúdo com IA](https://www.techbriefing.com.br/artigos/como-criar-conteudo-com-ia/).

*Capa: ilustração editorial gerada com IA.*
