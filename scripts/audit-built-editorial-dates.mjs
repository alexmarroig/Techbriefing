import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { JSDOM } from 'jsdom';
import { PILLARS } from '../src/data/pillars.js';
import { formatEditorialDate, normalizeEditorialDate } from '../src/lib/editorial-dates.mjs';

const dir = resolve(process.argv[2] || 'dist/client');
const sitemap = await readFile(join(dir, 'sitemap-0.xml'), 'utf8');
const sitemapPaths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
const pillars = new Set(PILLARS.map((pillar) => '/' + pillar.slug + '/'));
const routeCounts = { artigos: 0, comparativos: 0, glossario: 0, pilares: 0, outros: 0 };
assert.ok(sitemapPaths.length > 0);
assert.equal(new Set(sitemapPaths).size, sitemapPaths.length);

for (const pathname of sitemapPaths) {
  const html = await readFile(join(dir, pathname, 'index.html'), 'utf8');
  const window = new JSDOM(html).window;
  try {
    const document = window.document;
    const schemas = [...document.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap((node) => JSON.parse(node.textContent));
    const article = schemas.filter((node) => ['Article', 'BlogPosting', 'NewsArticle'].includes(node['@type']));
    assert.ok(article.length <= 1, pathname + ': schema editorial duplicado');
    assert.ok(schemas.filter((node) => node['@type'] === 'FAQPage').length <= 1, pathname + ': FAQ duplicada');

    if (pillars.has(pathname)) {
      routeCounts.pilares++;
      assert.equal(article.length, 0, pathname);
      assert.equal(schemas.filter((node) => node['@type'] === 'WebPage').length, 1, pathname);
      assert.equal(document.querySelector('meta[property="og:type"]')?.content, 'website', pathname);
      assert.equal(document.querySelector('meta[property^="article:"]'), null, pathname);
    } else {
      const articleRoute = pathname.match(/^\/(artigos|comparativos|glossario)\/[^/]+\/$/);
      if (!articleRoute) {
        routeCounts.outros++;
        continue;
      }
      routeCounts[articleRoute[1]]++;
      assert.equal(article.length, 1, pathname);
      const { datePublished, dateModified } = article[0];
      if (dateModified) assert.ok(datePublished && dateModified > datePublished, pathname);
      for (const [value, selector] of [
        [datePublished, 'meta[property="article:published_time"]'],
        [dateModified, 'meta[property="article:modified_time"]'],
      ]) {
        const meta = document.querySelector(selector);
        if (!value) {
          assert.equal(meta, null, pathname + ': metadado sem fonte para ' + selector);
          continue;
        }
        assert.equal(normalizeEditorialDate(value), value, pathname);
        assert.equal(meta?.content, value, pathname + ': schema e Open Graph divergem');
        const time = document.querySelector('main time[datetime="' + value + '"]');
        assert.ok(time, pathname + ': falta <time datetime> visível para ' + value);
        assert.equal(time.textContent.trim(), formatEditorialDate(value), pathname + ': data exibida diverge do schema');
      }
    }
  } finally {
    window.close();
  }
}
assert.ok(routeCounts.artigos > 0 && routeCounts.comparativos > 0 && routeCounts.glossario > 0);
assert.equal(routeCounts.pilares, pillars.size);
console.log(JSON.stringify({ sitemap: sitemapPaths.length, ...routeCounts }));
