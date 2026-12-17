---
title: "12 extensões do VS Code para instalar em 2026, sem transformar o editor em risco"
description: "Uma seleção enxuta para formatar, revisar, trabalhar com containers e achar falhas de segurança no VS Code, com o ID exato de cada extensão e o cuidado antes de instalar."
category: "Desenvolvimento"
author: "Equipe Tech Briefing"
readTime: "9 min"
image: "/images/editorial/extensoes-vs-code-2026.svg"
imageAlt: "Janela de editor de código em grafite, com blocos azul, coral e dourado representando extensões verificadas."
sourceUrl: "https://pt.aikido.dev/blog/top-vs-code-extensions"
sourceName: "Aikido"
canonicalKeyword: "extensões VS Code 2026"
editorialType: "guide"
tags: ["VS Code", "extensões", "segurança", "produtividade", "containers"]
date: "2026-12-16"
discussionPrompts:
  - "Qual extensão você removeu porque pesava mais do que ajudava?"
  - "Sua equipe mantém uma lista aprovada de extensões ou cada pessoa instala o que quer?"
faq:
  - question: "Quantas extensões do VS Code vale a pena instalar?"
    answer: "Não existe número ideal. Instale uma extensão para cada problema recorrente do seu trabalho, evite duas ferramentas fazendo a mesma função e desative o que você só usa em um tipo de projeto."
  - question: "Extensão do VS Code pode acessar meus arquivos?"
    answer: "Sim. A Microsoft informa que o processo que executa extensões tem as mesmas permissões do próprio VS Code. Por isso publisher, repositório, manutenção e origem da instalação importam tanto quanto a função da extensão."
  - question: "Preciso instalar todas as extensões desta lista?"
    answer: "Não. Para a maioria dos projetos web, Prettier, ESLint, Error Lens e GitLens já formam uma base forte. Containers, infraestrutura e scanners entram conforme a stack e o risco do projeto."
  - question: "Como descubro qual extensão deixou o VS Code lento?"
    answer: "Use o comando Help: Start Extension Bisect. O VS Code desativa metade das extensões por vez e ajuda a isolar a responsável sem testar uma por uma manualmente."
---

A melhor lista de extensões do VS Code não é a maior. É a que resolve atritos reais sem entregar sua máquina a qualquer publisher desconhecido. Extensão não é tema visual inofensivo. Segundo a [documentação de segurança da Microsoft](https://code.visualstudio.com/docs/configure/extensions/extension-runtime-security), o processo que executa extensões tem as mesmas permissões do próprio VS Code. Ele pode ler e gravar arquivos, fazer chamadas de rede e iniciar processos externos.

Isso muda o critério de escolha. Nome bonito e milhões de instalações ajudam, mas não bastam. Confira o identificador completo, quem publica, se há repositório público, quando saiu a última atualização e se a extensão precisa mesmo ficar ativa em todos os projetos.

A seleção abaixo tem 12 extensões divididas pelo problema que resolvem. Não instale as 12 de uma vez. Comece pela base, trabalhe alguns dias e adicione a próxima só quando sentir falta dela.

## Base para quase todo projeto

### 1. Prettier, para encerrar discussão de formatação

O [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode), identificador `esbenp.prettier-vscode`, formata JavaScript, TypeScript, JSON, CSS, HTML, Markdown e outros formatos com regras previsíveis. O ganho aparece no review. O diff mostra mudança de lógica, não uma pessoa usando aspas simples e outra reorganizando o arquivo inteiro.

Configure o formatador no repositório, não só na sua máquina. Assim, quem abre o projeto recebe a mesma regra. Se o projeto já usa outra ferramenta de formatação, não coloque as duas para brigar pelo salvamento.

### 2. ESLint, para pegar problema antes do teste

A extensão [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint), `dbaeumer.vscode-eslint`, mostra no editor as regras configuradas pelo projeto JavaScript ou TypeScript. Ela não substitui a configuração do ESLint nem inventa um padrão bom sozinha. O valor está em encurtar o caminho entre escrever, ver o aviso e corrigir.

Em código gerado com IA, isso pesa ainda mais. O agente pode entregar algo que compila e mesmo assim viola regra de importação, variável não usada ou padrão proibido pela equipe. O editor precisa apontar isso antes do pull request.

### 3. Error Lens, para o erro sair do painel escondido

O [Error Lens](https://marketplace.visualstudio.com/items?itemName=usernamehw.errorlens), `usernamehw.errorlens`, coloca a mensagem de erro ou aviso ao lado da linha. Você para de alternar entre código e painel de problemas para entender o que quebrou.

O cuidado é visual. Em arquivo com dezenas de diagnósticos, a tela vira ruído. Limite severidades, cores e tamanho da mensagem. Ferramenta boa mostra o próximo problema. Ferramenta mal configurada grita todos ao mesmo tempo.

### 4. GitLens, para entender por que a linha existe

O [GitLens](https://marketplace.visualstudio.com/items?itemName=eamodio.gitlens), `eamodio.gitlens`, traz autoria, histórico de arquivo, comparação entre revisões e contexto de commit para dentro do editor. Ele ajuda quando a pergunta não é “o que este código faz”, e sim “quem mudou isso, quando e junto com o quê”.

Parte dos recursos avançados pode exigir plano ou conta. Confira a página atual antes de padronizar para a equipe. Para uso individual, comece pelo blame e pelo histórico. Se a interface ficar carregada, desligue os elementos que você não consulta.

## Ambiente igual para você e para a equipe

### 5. Dev Containers, para parar de depender da máquina de cada um

[Dev Containers](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers), `ms-vscode-remote.remote-containers`, da Microsoft, abre o projeto dentro de um container com runtime, ferramentas e extensões definidos em arquivo versionado. É uma resposta prática ao clássico “na minha máquina funciona”.

O custo também é real. Container consome disco, memória e tempo de build. Em projeto pequeno, pode ser excesso. Em equipe com versões conflitantes de Node, Python, Java ou bibliotecas do sistema, a previsibilidade compensa.

### 6. Container Tools, para cuidar de Docker e Podman sem sair do editor

A Microsoft substituiu a antiga extensão Docker pela [Container Tools](https://marketplace.visualstudio.com/items?itemName=ms-azuretools.vscode-containers), `ms-azuretools.vscode-containers`. Ela ajuda a criar, inspecionar e depurar aplicações em containers, além de trabalhar com Dockerfile e Compose.

Se você ainda tem o pacote antigo instalado, confira o que está ativo antes de adicionar outra camada. Duas extensões disputando os mesmos arquivos e comandos geram aviso duplicado e dúvida sobre qual ferramenta executou a ação.

### 7. Remote - SSH, para editar onde o código realmente roda

[Remote - SSH](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-ssh), `ms-vscode-remote.remote-ssh`, conecta o VS Code a uma máquina remota. Terminal, depurador e extensões compatíveis rodam lá. Isso serve para servidor Linux, máquina com GPU ou ambiente que seu notebook não reproduz.

Acesso remoto também amplia o raio de um erro. Use chave SSH bem guardada, conta com permissão mínima e host conhecido. Não trate servidor de produção como ambiente de edição só porque a extensão tornou isso confortável.

## Infraestrutura com validação enquanto você escreve

### 8. HashiCorp Terraform, para errar menos no plano

A extensão oficial [HashiCorp Terraform](https://marketplace.visualstudio.com/items?itemName=HashiCorp.terraform), `HashiCorp.terraform`, usa o servidor de linguagem do Terraform para completar recursos, navegar pela configuração e formatar arquivos. Ela reduz erro de sintaxe e referência quebrada antes do `plan`.

Ela não valida se a arquitetura está certa, se a permissão está ampla demais ou se o recurso vai custar caro. Continue revisando plano, estado e política como código fora do editor.

### 9. Ansible, para playbook legível e validado

A extensão [Ansible](https://marketplace.visualstudio.com/items?itemName=redhat.ansible), `redhat.ansible`, mantida no ecossistema Red Hat, oferece destaque, lint, completar e suporte a ambientes de execução. Em playbook grande, isso ajuda a encontrar variável, módulo e estrutura sem depender só de busca textual.

Confira os requisitos atuais de `ansible-dev-tools` e `ansible-core` na página da extensão. No Windows, a própria documentação recomenda trabalhar com WSL ou Dev Containers para compatibilidade melhor.

### 10. Kubernetes, para enxergar cluster e manifesto no mesmo lugar

A extensão [Kubernetes](https://marketplace.visualstudio.com/items?itemName=ms-kubernetes-tools.vscode-kubernetes-tools), `ms-kubernetes-tools.vscode-kubernetes-tools`, ajuda a desenvolver, implantar e depurar aplicações em clusters, além de editar manifestos com mais contexto.

Aqui o cuidado é permissão. O editor passa a enxergar o cluster configurado no seu `kubeconfig`. Separe contextos de desenvolvimento e produção, nomeie cada um com clareza e evite deixar o ambiente crítico como padrão.

## Segurança dentro do fluxo, sem virar teatro de alerta

### 11. SonarQube for IDE, para qualidade e falha conhecida enquanto digita

O [SonarQube for IDE](https://marketplace.visualstudio.com/items?itemName=SonarSource.sonarlint-vscode), `SonarSource.sonarlint-vscode`, antes chamado de SonarLint, analisa código localmente e aponta problemas de qualidade e segurança em várias linguagens. Conectado ao SonarQube Server ou Cloud, ele pode compartilhar regras e configurações do projeto.

O ponto forte é o retorno cedo. O limite é o mesmo de qualquer análise estática. Regra demais sem triagem vira lista ignorada. Comece pelas regras que a equipe realmente corrige e revise o ruído depois de algumas semanas.

### 12. Aikido Security, para dependência, segredo e código no mesmo sinal

A [Aikido Security](https://marketplace.visualstudio.com/items?itemName=AikidoSecurity.aikido), `AikidoSecurity.aikido`, conecta o editor à plataforma da Aikido para mostrar análise estática, segredos expostos e vulnerabilidades em dependências. A página atual informa que é preciso conta gratuita da Aikido e autenticação por token.

Ela faz mais sentido para equipe que já usa, ou pretende usar, a plataforma para priorizar achados. Scanner no editor não substitui controle no repositório, na integração contínua e no ambiente publicado. Ele só antecipa parte da conversa para o momento em que corrigir ainda é barato.

## O checklist de cinco minutos antes de instalar

1. **Confira o identificador completo.** Nome parecido não prova origem. Compare `publisher.extensao` com a página oficial ou com a recomendação do projeto.
2. **Veja quem publica.** Publisher verificado, domínio conhecido e histórico consistente são sinais melhores que uma descrição bem escrita.
3. **Abra o repositório.** Procure atividade recente, issues respondidas, licença e instruções claras. Repositório abandonado não condena a extensão, mas aumenta o risco de incompatibilidade.
4. **Leia o que ela executa.** Extensão que baixa binário, pede token ou envia código para um serviço precisa deixar isso explícito. Token pessoal não vai para arquivo do projeto.
5. **Instale uma por vez.** Trabalhe, observe consumo e avisos, depois decida se fica. Se o editor ficar lento, use `Help: Start Extension Bisect` para isolar a causa.
6. **Desative por workspace.** Ferramenta de Kubernetes não precisa acordar em projeto de documentação. O VS Code permite desativar extensão só no workspace atual.
7. **Revise a lista a cada trimestre.** Remova duplicidade, extensão sem uso e publisher que você não reconhece mais. Lista aprovada da equipe vale mais que gosto individual quando o código é de cliente.

## Uma base enxuta para começar hoje

Para projeto web, comece com Prettier, ESLint, Error Lens e GitLens. Adicione Dev Containers e Container Tools quando ambiente e container fizerem parte do trabalho. Remote - SSH entra quando existe máquina remota real. Terraform, Ansible e Kubernetes só para quem mantém infraestrutura. SonarQube for IDE ou Aikido entram quando a equipe está pronta para tratar os achados, não apenas colecionar alertas.

O editor ideal não é o que tem mais ícone na barra lateral. É o que abre rápido, mostra o erro certo, respeita a regra do projeto e não pede confiança cega em código de terceiro.

Leia também: [Agentes de programação: Codex, Cursor, Claude Code e a nova fase do desenvolvimento](https://www.techbriefing.com.br/artigos/agentes-de-programacao-codex-cursor-claude-code/) e [Como criar e revisar conteúdo com IA](https://www.techbriefing.com.br/artigos/como-criar-conteudo-com-ia/).

*Capa: ilustração editorial do Tech Briefing. Seleção revisada em 16 de dezembro de 2026 a partir das páginas das extensões e da documentação de segurança do VS Code.*
