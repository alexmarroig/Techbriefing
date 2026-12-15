---
title: "Proton lança Lumo Code, mas ainda não dá para compilá-lo só com o código público"
description: "Conheça o agente de programação da Proton, o limite atual para compilar o código e a diferença entre rodar um modelo local ou usar a API."
category: "Desenvolvimento"
author: "Equipe Tech Briefing"
readTime: "2 min"
image: "/images/editorial/proton-lumo-code-agente-programacao.webp"
imageAlt: "Uma lacuna iluminada em âmbar interrompe uma estrutura grafite."
sourceUrl: "https://proton.me/pt-br/blog/lumo-code-api"
sourceName: "Proton"
tags: ["Proton", "Lumo Code", "Agentes de programação"]
date: "2026-12-15"
editorialType: "news"
---

A [Proton lançou em 10 de dezembro](<https://proton.me/pt-br/blog/lumo-code-api>) o Lumo Code, um agente de programação para macOS, Windows e Linux. Ele trabalha no terminal: lê o projeto, edita arquivos, roda testes e mostra o que mudou. O código do cliente está disponível sob licença GPL-3.0. Mas o [próprio repositório](https://github.com/ProtonLumo/lumo-code#building-from-source) diz que a compilação ainda depende de bibliotecas Rust internas da Proton. Por enquanto, dá para inspecionar o código publicado, mas não gerar o executável apenas com o que está no GitHub.

## Onde o código é processado

O terminal roda na sua máquina. O modelo pode rodar em outro lugar. Com os modelos Lumo, as solicitações são processadas em servidores da Proton na Suíça e na União Europeia. Também dá para configurar um modelo local via Ollama ou LM Studio, ou usar uma chave de outro provedor. Nesse último caso, valem a cobrança e as regras de privacidade do serviço escolhido. O modo de privacidade é opcional: mascara dados como e-mails, telefones e chaves que reconhece, sem garantir que todo dado sensível fique fora da solicitação. [Documentação do produto](<https://proton.me/lumo/code>) · [Modo de privacidade](https://github.com/ProtonLumo/lumo-code/blob/main/docs/kb/privacy.md).

## O que a assinatura cobre

A API também estreou com suporte ao formato de *chat completions* da OpenAI. No Ultra, o preço anunciado de US$ 39,99 por mês é o equivalente na cobrança anual, de US$ 479,88. O plano inclui US$ 50 mensais em créditos de API, compartilhados entre o agente e os aplicativos que usam a mesma conta. A Proton lista o cliente Lumo Code no plano Free, mas não inclui nesse plano acesso à API do Lumo. Para usar os modelos hospedados pela Proton no cliente, a empresa indica uma chave do Ultra, de planos empresariais ou do Proton Visionary; também é possível usar uma chave de outro provedor compatível. [Planos da Proton](<https://proton.me/lumo/pricing>) · [API do Lumo](<https://proton.me/pt-br/lumo/api>).

Para avaliar o agente, eu começaria pedindo um plano para corrigir um teste em um repositório fictício, sem ligar conectores. Assim dá para avaliar o que ele propõe antes de expor código de cliente ou permitir alterações.

Leia também: [Como começar com agentes de programação](https://www.techbriefing.com.br/artigos/agentes-de-programacao-codex-cursor-claude-code/).

*Capa: ilustração editorial gerada com IA.*
