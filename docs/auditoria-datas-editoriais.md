# Datas editoriais e dados estruturados

- A data de publicação vem do campo editorial existente, nunca do relógio do build. Registros do CMS sem data válida continuam disponíveis, mas não recebem data inventada e ficam no fim da ordenação por recência.
- O campo opcional `dateModified` registra uma alteração substancial e só é emitido quando posterior à publicação. O HTML visível, JSON-LD e Open Graph usam as mesmas datas.
- As quatro páginas-pilar que orientam a navegação são `WebPage`, sem schema de artigo ou data artificial. Artigos, comparativos e termos do glossário continuam com suas rotas originais.
- O comparativo n8n × Make usa no texto visível a mesma data editorial do arquivo que já alimentava o SEO, em vez de exibir outra data fixa no componente.

Validação: `npm run test:seo-dates`, `npm run build` e `npm run audit:seo-dates`. A última etapa inspeciona o HTML de cada URL listada no sitemap gerado pelo build.

A lista privada das 22 URLs da auditoria não foi exportada, então este ajuste não confirma a causa de cada alerta antigo. Este PR substitui apenas as partes de datas e schema que também aparecem no pacote SEO Discover v2: não aplique o pacote completo por cima sem reconciliar os arquivos em comum. Capas, mudanças na navegação e conteúdo editorial desse pacote não fazem parte deste PR.

Verificação de 8 de dezembro de 2026: 3 testes de datas e 8 testes editoriais anteriores passaram. Um build Astro isolado usando o catálogo local (Sanity desativado apenas no teste) reproduziu as 163 rotas do sitemap público, todas com HTTP 200 via servidor local. A auditoria do HTML passou nas 163 páginas: 96 artigos, 15 comparativos, 10 termos, 4 páginas-pilar e 38 outras rotas. O teste conectado ao Sanity não terminou no ambiente de desenvolvimento.
