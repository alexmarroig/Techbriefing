import test from 'node:test';
import assert from 'node:assert/strict';
import {
  editorialDates, formatEditorialDate, latestEditorialDateFirst, normalizeEditorialDate,
} from '../src/lib/editorial-dates.mjs';

test('normaliza data editorial válida sem usar a data do build', () => {
  assert.equal(normalizeEditorialDate('2026-05-23'), '2026-05-23T00:00:00.000Z');
  assert.equal(normalizeEditorialDate('2026-05-23T07:30:00-03:00'), '2026-05-23T10:30:00.000Z');
  assert.equal(normalizeEditorialDate(new Date('2026-05-23')), '2026-05-23T00:00:00.000Z');
  assert.equal(normalizeEditorialDate('2028-02-29'), '2028-02-29T00:00:00.000Z');
  for (const value of [undefined, null, '', false, 0, new Date(NaN), '2026-02-29', '2026-02-30',
    '2026-05-23T07:30:00', '2026-05-23T24:00:00Z', '23/05/2026']) {
    assert.equal(normalizeEditorialDate(value), undefined, 'valor inválido: ' + value);
  }
});

test('somente uma atualização explícita posterior à publicação entra no schema', () => {
  const published = '2026-05-23';
  const datePublished = '2026-05-23T00:00:00.000Z';
  assert.deepEqual(editorialDates(published, '2026-06-10'),
    { datePublished, dateModified: '2026-06-10T00:00:00.000Z' });
  for (const modified of [undefined, '2026-05-22', '2026-05-23T00:00:00+00:00', '2026-06-31']) {
    assert.deepEqual(editorialDates(published, modified), { datePublished, dateModified: undefined });
  }
  assert.deepEqual(editorialDates(undefined, '2026-06-10'), { datePublished: undefined, dateModified: undefined });
});

test('exibição e ordenação distinguem data ausente de publicação recente', () => {
  assert.equal(formatEditorialDate(undefined), '');
  assert.equal(formatEditorialDate('2026-05-23', { day: '2-digit', timeZone: 'America/Sao_Paulo' }), '23');
  assert.deepEqual([
    { id: 'sem-data' }, { id: 'maio', date: '2026-05-23' }, { id: 'inválida', date: 'inexistente' },
    { id: 'junho', date: '2026-06-10' },
  ].sort(latestEditorialDateFirst).map(item => item.id), ['junho', 'maio', 'sem-data', 'inválida']);
});
