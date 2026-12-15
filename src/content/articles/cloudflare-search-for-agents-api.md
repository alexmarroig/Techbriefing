---
title: "Cloudflare libera ativação por API da busca de sites para agentes de IA"
description: "A Cloudflare permite ativar por API a busca para agentes de IA. Veja o que o índice retorna, os limites do beta e como avaliar o recurso."
category: "Desenvolvimento"
author: "Equipe Tech Briefing"
readTime: "2 min"
image: "/images/editorial/cloudflare-search-for-agents-api.webp"
imageAlt: "Uma trilha âmbar traz uma ficha de um catálogo escuro para uma abertura."
sourceUrl: "https://developers.cloudflare.com/changelog/post/2026-12-11-search-for-agents-api/"
sourceName: "Cloudflare"
tags: ["Cloudflare", "AI Search", "Agentes de IA"]
date: "2026-12-15"
editorialType: "news"
---

A Cloudflare [liberou em 11 de dezembro](<https://developers.cloudflare.com/changelog/post/2026-12-11-search-for-agents-api/>) a ativação do Search for Agents pela API. A busca já podia ser ligada pelo painel desde novembro. A mudança interessa a quem administra vários sites: a configuração do domínio e a escolha do índice podem entrar no mesmo processo que prepara cada site, sem repetir a operação no painel. [Lançamento original](<https://developers.cloudflare.com/changelog/post/2026-11-25-search-for-agents/>).

## O que o agente encontra

Depois que o conteúdo é indexado, um agente compatível pode consultar `/.well-known/search` no próprio domínio e receber trechos relevantes em Markdown. O serviço recupera conteúdo do índice; não redige a resposta final. A configuração da API tem duas partes: ativar o recurso para a zona do domínio e vincular uma instância de AI Search ao endereço que vai responder. O domínio precisa estar na conta Cloudflare, e o recurso continua em beta, sujeito aos limites e aos preços do AI Search. [Documentação](<https://developers.cloudflare.com/ai-search/how-to/search-for-agents/>).

Para um site de documentação, eu começaria com um teste simples: escolher perguntas que clientes já fazem, conferir se o resultado aponta para o manual certo e verificar se uma mudança no manual aparece na busca. Ao vincular uma instância existente, todo o conteúdo já indexado nela pode ser consultado por esse endpoint. Antes de reutilizar um índice, confira o que ele contém. Para um primeiro teste, prefira uma instância separada que guarde apenas conteúdo público. [Como vincular uma instância](https://developers.cloudflare.com/ai-search/how-to/search-for-agents/#2-link-an-instance).

O resultado desse teste diz se **a busca do próprio site** funciona. Não diz se o ChatGPT, o Google ou outro serviço vai adotá-la ou citar a página. O Tech Briefing não ativou nem testou o recurso nesta edição.

Leia também: [Como criar e revisar conteúdo com IA](https://www.techbriefing.com.br/artigos/como-criar-conteudo-com-ia/).

*Capa: ilustração editorial gerada com IA.*
