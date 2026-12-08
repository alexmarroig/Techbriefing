import { getCollection } from 'astro:content';
import { editorialDates } from '../../lib/editorial-dates.mjs';

export async function getStaticPaths() {
  const articles = await getCollection('articles');
  return articles.map((entry) => ({
    params: { slug: entry.id },
    props: { entry },
  }));
}

export async function GET({ props, site }) {
  const { entry } = props;
  const { title, description, category, author, date, tags } = entry.data;
  
  const url = new URL(`/artigos/${entry.id}/`, site || 'https://www.techbriefing.com.br').toString();
  const { datePublished, dateModified } = editorialDates(date, entry.data.dateModified);

  let content = `# ${title}\n\n`;
  content += `- URL Original: ${url}\n`;
  if (datePublished) content += `- Data: ${datePublished.slice(0, 10)}\n`;
  if (dateModified) content += `- Atualizado em: ${dateModified.slice(0, 10)}\n`;
  if (author) content += `- Autor: ${author}\n`;
  if (category) content += `- Categoria: ${category}\n`;
  if (tags && tags.length > 0) content += `- Tags: ${tags.join(', ')}\n`;
  if (description) content += `- Resumo: ${description}\n\n`;
  content += `---\n\n`;
  content += `${entry.body}\n`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600'
    }
  });
}
