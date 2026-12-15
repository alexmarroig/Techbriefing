---
title: "GPT-6.3 Astra pode voltar a trechos de um vídeo para conferir detalhes"
description: "O GPT-6.3 Astra pode revisitar trechos de vídeo na Responses API. Entenda como funciona a análise, o envio dos arquivos e a cobrança."
category: "Desenvolvimento"
author: "Equipe Tech Briefing"
readTime: "2 min"
image: "/images/editorial/gpt-6-3-astra-analise-video-api.webp"
imageAlt: "Uma lente iluminada em âmbar destaca um quadro e o áudio numa faixa de filme escura."
sourceUrl: "https://openai.com/index/introducing-gpt-6-3-astra/"
sourceName: "OpenAI"
tags: ["OpenAI", "GPT-6.3 Astra", "Vídeo", "Responses API"]
date: "2026-12-15"
editorialType: "news"
---

Em 11 de dezembro, a [OpenAI lançou o GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/) e adicionou uma ferramenta de análise de vídeo à Responses API. Com ela, o modelo pode escolher um trecho da gravação, voltar a ele e pedir mais quadros por segundo ou ouvir o áudio daquele intervalo. Isso abre espaço para perguntas que uma transcrição sozinha não responde.

Imagine a gravação de uma aula sobre um software. A pessoa diz “agora funcionou”, mas não explica qual opção marcou. Em vez de procurar a frase na transcrição e parar ali, o modelo pode usar a fala como pista, voltar alguns segundos e inspecionar o que mudou na tela. A resposta ainda precisa ser conferida no vídeo: a ferramenta analisa amostras, e um clique rápido ou um texto pequeno pode passar despercebido. [Guia técnico da OpenAI](https://developers.openai.com/api/docs/guides/tools-video-understanding).

## O que muda na integração

Na Responses API, a ferramenta se chama `video_read` e, no lançamento, só o GPT-6.3 Astra é compatível. O aplicativo pode enviar o arquivo inteiro pela Files API ou manter o original no próprio armazenamento e entregar apenas os quadros e trechos de áudio solicitados. Nessa segunda opção, as amostras ainda vão para a API. A cobrança depende do que o modelo processa: se ele reler o mesmo trecho, as duas leituras entram na conta. [Documentação de integração e custos](https://developers.openai.com/api/docs/guides/tools-video-understanding#estimate-cost).

Para quem edita aulas ou tutoriais, o primeiro uso que eu testaria é localizar momentos que merecem revisão, antes de automatizar cortes. O exemplo acima é hipotético; o Tech Briefing não testou a API nesta edição.

**Leia também:** [Como transformar vídeos longos em cortes curtos](https://www.techbriefing.com.br/guias/como-criar-cortes-virais-com-ia).

*Capa: ilustração editorial gerada com IA.*
