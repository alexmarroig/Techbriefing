const datePattern = /^(\d{4})-(\d{2})-(\d{2})(?:T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d{1,3})?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d))?$/;

export function normalizeEditorialDate(value) {
  if (value instanceof Date) return Number.isNaN(value.valueOf()) ? undefined : value.toISOString();
  if (typeof value !== 'string') return undefined;
  const raw = value.trim();
  if (!datePattern.test(raw)) return undefined;
  // A JavaScript parser can silently roll an impossible day into the next month.
  const day = raw.slice(0, 10);
  const midnight = new Date(day);
  if (Number.isNaN(midnight.valueOf()) || midnight.toISOString().slice(0, 10) !== day) return undefined;
  const date = new Date(raw);
  return Number.isNaN(date.valueOf()) ? undefined : date.toISOString();
}

export function editorialDates(published, modified) {
  const datePublished = normalizeEditorialDate(published);
  const update = normalizeEditorialDate(modified);
  const dateModified = datePublished && update && update > datePublished ? update : undefined;
  return { datePublished, dateModified };
}

export function formatEditorialDate(value, options = { day: '2-digit', month: 'short', year: 'numeric' }) {
  const normalized = normalizeEditorialDate(value);
  return normalized ? new Intl.DateTimeFormat('pt-BR', { ...options, timeZone: 'UTC' }).format(new Date(normalized)) : '';
}

export function latestEditorialDateFirst(a, b) {
  const left = normalizeEditorialDate(a.date);
  const right = normalizeEditorialDate(b.date);
  if (!left) return right ? 1 : 0;
  if (!right) return -1;
  return right.localeCompare(left);
}
