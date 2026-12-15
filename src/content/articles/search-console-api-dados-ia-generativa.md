---
title: "Google libera dados de IA na API do Search Console"
description: "A API do Search Console mostra cliques e impressões em recursos de IA do Google. Veja como usar os dados sem contar cliques duas vezes."
category: "SEO"
author: "Equipe Tech Briefing"
readTime: "2 min"
image: "/images/editorial/search-console-api-dados-ia-generativa.webp"
imageAlt: "Uma seção âmbar em uma placa grafite representa um recorte dos dados de busca."
sourceUrl: "https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms"
sourceName: "Google Search Central"
tags: ["Search Console", "SEO", "Google", "IA generativa"]
date: "2026-12-15"
editorialType: "news"
---

O Google [liberou em 9 de dezembro](https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms) os dados de desempenho em IA generativa na API do Search Console. Os números já apareciam no painel. A novidade é que equipes de SEO podem puxá-los automaticamente para planilhas e dashboards, sem exportar o relatório à mão.

Na Busca Web, o recorte reúne os cliques e as impressões das Visões gerais criadas por IA (AI Overviews) e do Modo IA (AI Mode). Dá para ver quais páginas aparecem nesses recursos, quais recebem cliques e qual é a taxa de cliques (CTR), com recortes por data, país ou dispositivo. Não dá para separar os dois recursos, ver o que foi digitado nem consultar a posição média. Visitas vindas do app Gemini, do ChatGPT ou do Claude ficam fora. [O que entra no relatório](https://support.google.com/webmasters/answer/16984139?hl=pt-BR).

## O total da Busca já inclui esses cliques

Para medir uma página, compare duas consultas à API de Search Analytics com o mesmo período, tipo de busca, filtros e forma de agrupar os dados. Use `type: "web"` nas duas e mude só o `scope`: `generativeAi` traz o recorte de IA; `overall` traz o total. Num exemplo fictício, se a página teve 100 cliques no total e 12 no recorte de IA, foram 100 cliques, não 112. [Referência da API](https://developers.google.com/webmaster-tools/v1/searchanalytics/query?hl=pt-BR).

O histórico começa em 18 de maio de 2026. Se for comparar tendências, anote uma ressalva no gráfico: uma [falha de medição do Google](https://support.google.com/webmasters/answer/6211453) reduziu o número de impressões de IA registradas na Busca de 9 a 11 de novembro. Uma queda nesses dias, sozinha, não indica que o site apareceu menos.

Leia também: [Como criar e revisar conteúdo com IA](https://www.techbriefing.com.br/artigos/como-criar-conteudo-com-ia/).

*Capa: ilustração editorial gerada com IA.*
