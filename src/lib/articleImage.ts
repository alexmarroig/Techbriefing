const BROKEN_IMAGE_SNIPPETS = [
  'photo-1551288049-bebda4e38f71',
  'photo-1551434678-e076c223a692',
  'photo-1563986768609-322da13575f3',
  'f8ad97e7965e25da0a5333a2e3aa5b1ebb75f7ec-800x400.svg',
  '4e006653cc0515836999b62fda8a4de351a9ae00-800x400.svg',
  '2ad0f8c613e4c036047307201306fea1a5029bd4-1200x675.svg',
  '/images/article-news-tech-general.png',
];

const SLUG_IMAGE_OVERRIDES: Record<string, string> = {
  'aio-novo-seo-otimizando-para-agentes': '/images/article-strategy-business.png',
  'comentarios-sinteticos-comunidades-moderadas-ia': '/images/article-ai-content.png',
  'agentes-de-programacao-codex-cursor-claude-code': '/images/cursor-ai-cover.png',
  'como-usar-o-cursor-ai': '/images/cursor-ai-cover.png',
  'guia-claude-3-5-sonnet': '/images/claude-sonnet-cover.png',
  'guia-primeira-automacao-n8n': '/images/n8n-cover.png',
  'como-usar-n8n-automacao': '/images/n8n-cover.png',
  'n8n-agentes-ia-automacao-operacional': '/images/article-n8n-agents.png',
  'como-criar-avatar-heygen': '/images/heygen-cover.png',
  'como-usar-elevenlabs': '/images/elevenlabs-cover.png',
  'melhores-ias-para-video': '/images/video-ai-cover.png',
  'melhores-ferramentas-ia-video-hot-trends': '/images/video-ai-cover.png',
  'api-openai-tutorial-iniciantes': '/images/openai-api-cover.png',
  'rag-explicado-guia-pratico': '/images/rag-database-cover.png',
  'agentes-voz-atendimento-ring-vapi': '/images/vapi-voice-cover.png',
  'crewai-times-agentes-ia-python': '/images/article-crewai.png',
  'flowise-criar-agentes-ia-sem-codigo': '/images/article-flowise.png',
  'langgraph-guia-completo-agentes-python': '/images/article-langgraph.png',
  'make-automacao-ia-agentes-visuais': '/images/article-make-automation.png',
  'ferramentas-no-code-para-ia': '/images/article-n8n-vs-make.png',
  'prompt-engineering-guia-completo': '/images/article-prompt-engineering.png',
  'agentes-ia-para-vendas': '/images/article-ai-sales-2026.png',
  'agentes-ia-autonomos-operacoes': '/images/article-automation-ops.png',
  'o-que-sao-agentes-de-ia': '/images/article-ai-agent.png',
  'erro-automacoes-com-ia-quebram': '/images/article-blocks.png',
  'statewright-maquinas-estado-agentes-confiaveis': '/images/article-components.png',
  'futuro-da-ia-nos-negocios': '/images/article-future.png',
  'transformar-ia-em-processo': '/images/article-scenario.png',
  'radar-hot-trends-ia-2026-guia-editorial': '/images/article-radar-tech-default.png',
  'radar-tech-2026-05-25': '/images/article-radar-tech-default.png',
  'big-tech-capex-ia-725-bilhoes': '/images/article-strategy-business.png',
  'apps-por-prompt-nova-bolha-software': '/images/article-api-dev.png',
  'chatgpt-nao-e-mais-vantagem-competitiva': '/images/article-automation-workflow.png',
  'google-gemini-spark-agente-pessoal': '/images/article-autonomous-agents.png',
  'primeiro-trabalho-que-agentes-ia-vao-engolir': '/images/article-future.png',
  'como-criar-produto-digital-com-ia-hot-trend': '/images/article-strategy-business.png',
  'google-ai-mode-aio-busca-com-ia': '/images/article-strategy-business.png',
  'tendencias-ia-mais-pesquisadas-2026': '/images/article-ai-small-business.png',
};

const CATEGORY_FALLBACK_IMAGES: Array<{ match: RegExp; image: string }> = [
  { match: /radar/i, image: '/images/article-radar-tech-default.png' },
  { match: /comparativo/i, image: '/images/article-frameworks-comparison.png' },
  { match: /automa/i, image: '/images/article-automation-workflow.png' },
  { match: /agente/i, image: '/images/article-autonomous-agents.png' },
  { match: /desenvolvimento|software|api|codigo|código/i, image: '/images/article-api-dev.png' },
  { match: /guia|tutorial|prompt/i, image: '/images/article-prompt-engineering.png' },
  { match: /ferramenta/i, image: '/images/article-n8n-vs-make.png' },
  { match: /mercado|finan|negocio|negócio|tendencia|tendência/i, image: '/images/article-strategy-business.png' },
];

export function isUsableImageUrl(image?: string | null): boolean {
  if (!image || typeof image !== 'string') return false;
  if (image.startsWith('/images/news/')) return false;
  if (image.startsWith('/images/radar/')) return false;
  return !BROKEN_IMAGE_SNIPPETS.some((snippet) => image.includes(snippet));
}

export function resolveArticleImage(input: {
  slug?: string;
  image?: string | null;
  title?: string;
  category?: string;
}) {
  const cleanSlug = String(input.slug || '')
    .trim()
    .replace(/^\/+|\/+$/g, '')
    .replace(/\.md$/i, '');

  if (cleanSlug && SLUG_IMAGE_OVERRIDES[cleanSlug]) {
    return SLUG_IMAGE_OVERRIDES[cleanSlug];
  }

  const image = input.image?.trim();
  if (image && isUsableImageUrl(image)) {
    return image;
  }

  const searchContext = `${cleanSlug} ${input.category || ''} ${input.title || ''}`;
  for (const rule of CATEGORY_FALLBACK_IMAGES) {
    if (rule.match.test(searchContext)) {
      return rule.image;
    }
  }

  return '/images/article-strategy-business.png';
}

export function resolveOgImage(input: {
  slug?: string;
  image?: string | null;
  title?: string;
  category?: string;
}) {
  const resolved = resolveArticleImage(input);
  if (resolved && !resolved.endsWith('.svg')) {
    return resolved;
  }
  return '/images/og-default.png';
}
