import { getCollection } from 'astro:content';
import { client } from '../sanity/lib/client';
import { allArticlesQuery } from '../sanity/lib/queries';
import { resolveArticleImage, isUsableImageUrl } from './articleImage';

export type MergedArticle = {
  _id?: string;
  slug: string;
  href: string;
  url: string;
  title: string;
  description: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  featured: boolean;
  image: string;
  tags: string[];
  faq?: Array<{ question: string; answer: string }>;
  discussionPrompts?: string[];
  sourceUrl?: string;
  sourceName?: string;
  editorialType?: string;
  source: 'local' | 'sanity';
};

function toIsoDate(value: unknown) {
  const date = value ? new Date(value as string | Date) : new Date();
  return Number.isNaN(date.valueOf()) ? new Date().toISOString() : date.toISOString();
}

function normalizeLocalArticle(entry: any): MergedArticle {
  const slug = entry.id;
  const data = entry.data || {};
  const href = `/artigos/${slug}/`;
  return {
    _id: `local-${slug}`,
    slug,
    href,
    url: href,
    title: data.title,
    description: data.description,
    category: data.category || 'IA Aplicada',
    author: data.author || 'Equipe Tech Briefing',
    date: toIsoDate(data.date),
    readTime: data.readTime || '6 min',
    featured: Boolean(data.featured),
    image: resolveArticleImage({
      slug,
      image: data.image,
      title: data.title,
      category: data.category,
    }),
    tags: Array.isArray(data.tags) ? data.tags : [],
    faq: Array.isArray(data.faq) ? data.faq : [],
    discussionPrompts: Array.isArray(data.discussionPrompts) ? data.discussionPrompts : [],
    sourceUrl: data.sourceUrl,
    sourceName: data.sourceName,
    editorialType: data.editorialType,
    source: 'local',
  };
}

function normalizeSanityArticle(entry: any, existing?: MergedArticle): MergedArticle {
  const slug = String(entry.slug || '').trim();
  const href = `/artigos/${slug}/`;
  const isLocal = existing?.source === 'local';
  const title = (isLocal ? existing?.title : entry.title) || entry.title || existing?.title || '';
  const category = (isLocal ? existing?.category : entry.category) || entry.category || existing?.category || 'IA Aplicada';

  // Prefer usable local curated image or usable Sanity image without losing valid assets to null duplicates
  const candidateImage =
    (isLocal && isUsableImageUrl(existing.image) ? existing.image : null) ||
    (isUsableImageUrl(entry.image) ? entry.image : null) ||
    (existing && isUsableImageUrl(existing.image) ? existing.image : null);

  return {
    _id: existing?._id || entry._id || `sanity-${slug}`,
    slug,
    href,
    url: href,
    title,
    description: (isLocal ? existing?.description : entry.description) || entry.description || existing?.description || '',
    category,
    author: (isLocal ? existing?.author : entry.author) || entry.author || existing?.author || 'Equipe Tech Briefing',
    date: toIsoDate((isLocal ? existing?.date : entry.date) || entry.date || existing?.date),
    readTime: (isLocal ? existing?.readTime : entry.readTime) || entry.readTime || existing?.readTime || '6 min',
    featured: Boolean(isLocal ? existing?.featured : (entry.featured ?? existing?.featured)),
    image: resolveArticleImage({
      slug,
      image: candidateImage,
      title,
      category,
    }),
    tags: (isLocal && Array.isArray(existing?.tags) && existing.tags.length > 0)
      ? existing.tags
      : (Array.isArray(entry.tags) && entry.tags.length > 0 ? entry.tags : (existing?.tags || [])),
    faq: (isLocal && Array.isArray(existing?.faq) && existing.faq.length > 0)
      ? existing.faq
      : (Array.isArray(entry.faq) && entry.faq.length > 0 ? entry.faq : (existing?.faq || [])),
    discussionPrompts: (isLocal && Array.isArray(existing?.discussionPrompts) && existing.discussionPrompts.length > 0)
      ? existing.discussionPrompts
      : (Array.isArray(entry.discussionPrompts) && entry.discussionPrompts.length > 0
          ? entry.discussionPrompts
          : (existing?.discussionPrompts || [])),
    source: isLocal ? 'local' : 'sanity',
  };
}

export async function getMergedArticles(): Promise<MergedArticle[]> {
  const [localArticles, sanityArticles] = await Promise.all([
    getCollection('articles'),
    client.fetch(allArticlesQuery).catch(() => []),
  ]);

  const bySlug = new Map<string, MergedArticle>();

  for (const entry of localArticles) {
    if (entry.data?.editorialType === 'automated-news-analysis') continue;
    bySlug.set(entry.id, normalizeLocalArticle(entry));
  }

  for (const entry of sanityArticles || []) {
    if (!entry?.slug) continue;
    const slug = String(entry.slug).trim();
    const existing = bySlug.get(slug);
    bySlug.set(slug, normalizeSanityArticle(entry, existing));
  }

  return [...bySlug.values()].sort(
    (a, b) => new Date(b.date).valueOf() - new Date(a.date).valueOf()
  );
}

export async function getMergedArchiveItems() {
  const [articles, localComparativos, sanityComparativos] = await Promise.all([
    getMergedArticles(),
    getCollection('comparativos').catch(() => []),
    client.fetch(`
      *[_type == "comparativo"] | order(date desc) {
        _id,
        title,
        "slug": slug.current,
        description,
        category,
        author,
        date,
        readTime,
        featured,
        "image": image.asset->url,
        tools
      }
    `).catch(() => []),
  ]);

  const compBySlug = new Map<string, any>();

  for (const entry of localComparativos) {
    const slug = entry.id.replace(/\.md$/i, '');
    const data = entry.data || {};
    compBySlug.set(slug, {
      _id: `comp-local-${slug}`,
      slug,
      title: data.title,
      description: data.description,
      category: 'Comparativo',
      author: data.author || 'Equipe Tech Briefing',
      date: toIsoDate(data.date),
      readTime: data.readTime || '8 min',
      featured: Boolean(data.featured),
      image: resolveArticleImage({
        slug,
        image: data.image,
        title: data.title,
        category: 'Comparativo',
      }),
      tags: Array.isArray(data.tools) ? data.tools : [],
      url: `/comparativos/${slug}/`,
    });
  }

  for (const entry of sanityComparativos || []) {
    if (!entry?.slug) continue;
    const slug = String(entry.slug).trim();
    const existing = compBySlug.get(slug);
    compBySlug.set(slug, {
      _id: entry._id || existing?._id || `comp-${slug}`,
      slug,
      title: entry.title || existing?.title,
      description: entry.description || existing?.description,
      category: 'Comparativo',
      author: entry.author || existing?.author || 'Equipe Tech Briefing',
      date: toIsoDate(entry.date || existing?.date),
      readTime: entry.readTime || existing?.readTime || '8 min',
      featured: Boolean(entry.featured ?? existing?.featured),
      image: resolveArticleImage({
        slug,
        image: isUsableImageUrl(entry.image) ? entry.image : existing?.image,
        title: entry.title || existing?.title,
        category: 'Comparativo',
      }),
      tags: Array.isArray(entry.tools) ? entry.tools : (existing?.tags || []),
      url: `/comparativos/${slug}/`,
    });
  }

  return [
    ...articles.map((entry) => ({
      ...entry,
      url: `/artigos/${entry.slug}/`,
    })),
    ...compBySlug.values(),
  ].sort((a, b) => new Date(b.date).valueOf() - new Date(a.date).valueOf());
}
