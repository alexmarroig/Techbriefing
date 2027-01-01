# TechBriefing e AdSense

Objetivo editorial: blog de tecnologia simples, atrativo e útil, feito para busca orgânica, retorno do leitor e monetização com AdSense. Receita não é prometida nem estimada neste documento. Ela depende de aprovação da conta, tráfego qualificado, país do leitor, tema, formato e política vigente do Google.

## Estado conferido em 2027-01-01

- Site ao vivo em https://www.techbriefing.com.br/
- `ads.txt` ao vivo com o publisher já configurado no projeto.
- Script do AdSense carregado pelo layout base.
- Páginas de privacidade, cookies, termos, sobre, contato e metodologia já existem no repositório.
- Não havia unidade manual de anúncio no código. O script sozinho pode servir anúncios automáticos se eles estiverem ativados na conta AdSense. Sem ativação ou sem slot manual, a página pode não exibir anúncio.

## Próximo passo na conta AdSense

1. Confirmar se o domínio `techbriefing.com.br` está aprovado e pronto para exibir anúncios.
2. Ativar anúncios automáticos com moderação ou criar uma unidade responsiva para artigo.
3. Se criar unidade manual, salvar o número do slot na variável `PUBLIC_ADSENSE_SLOT_ARTICLE` da Vercel.
4. Usar o componente `AdSlot` no meio e no fim de artigos longos, sempre com o rótulo Publicidade e espaço reservado para evitar salto de layout.
5. Não clicar nos próprios anúncios, não pedir clique e não colocar anúncio perto de botão, menu ou link de forma a induzir clique acidental.

## Conteúdo que sustenta receita

- Uma pergunta de busca por artigo, respondida logo no começo.
- Título claro, descrição honesta e texto original.
- Exemplos, limites, custo total e próximo passo.
- Links internos para guias do mesmo tema.
- Atualização quando preço, plano ou recurso mudar, com data visível.
- Nada de copiar notícia, inventar teste, preço, ranking ou resultado.

## Medição

Acompanhar no Search Console e no Analytics cliques, impressões, CTR, posição, páginas de entrada e retorno. No AdSense, acompanhar apenas dados reais da conta. Sem esses dados, não afirmar visita, clique ou receita.
