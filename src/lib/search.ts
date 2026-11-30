import {
  prepareHomeSearchEntries,
  searchPreparedHomeEntries,
  type HomeSearchEntry,
} from '../vendor/home-search';
import type { PublicWork } from './schema';
export type SearchEntry = HomeSearchEntry & {
  workId: string;
  href: string;
  kind: string;
  topics: string[];
  year: string;
  course: string;
  segmentTitle?: string;
  segmentKind?: string;
  hasPoster?: boolean;
};
export type CompactSearchIndex = {
  version: 2;
  bases: Record<string, unknown>[];
  entries: [number, Record<string, unknown>][];
};
const isRecord = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value);
const owns = (value: object, key: string) =>
  Object.prototype.hasOwnProperty.call(value, key);

/** Store repeated metadata once; keep every entry, field and original position. */
export function compactSearchIndex(entries: readonly SearchEntry[]): CompactSearchIndex {
  const workIndexes = new Map<string, number>();
  const groups: SearchEntry[][] = [];
  for (const entry of entries) {
    let index = workIndexes.get(entry.workId);
    if (index === undefined) {
      index = groups.length;
      workIndexes.set(entry.workId, index);
      groups.push([]);
    }
    groups[index].push(entry);
  }
  const bases = groups.map((group) =>
    Object.fromEntries(
      Object.entries(group[0]).filter(([key, value]) => {
        const encoded = JSON.stringify(value);
        return group.every((entry) =>
          owns(entry, key) && JSON.stringify((entry as unknown as Record<string, unknown>)[key]) === encoded,
        );
      }),
    ),
  );
  return {
    version: 2,
    bases,
    entries: entries.map((entry) => {
      const index = workIndexes.get(entry.workId)!;
      return [index, Object.fromEntries(Object.entries(entry).filter(([key]) => !owns(bases[index], key)))];
    }),
  };
}

/** Both archived v1 and deployed v2 payloads become the same search input. */
export function readSearchIndex(payload: unknown): SearchEntry[] {
  if (!isRecord(payload) || !Array.isArray(payload.entries))
    throw Error('Invalid search index');
  const entry = (value: unknown): SearchEntry => {
    if (!isRecord(value) ||
      !['slug', 'title', 'docType', 'frontmatterText', 'plainBody', 'workId', 'href', 'kind', 'year', 'course'].every(key => typeof value[key] === 'string') ||
      !['outputs', 'frontmatterTags', 'inlineTags', 'topics'].every(key => Array.isArray(value[key])) ||
      typeof value.originalOrder !== 'number')
      throw Error('Invalid search entry');
    return value as SearchEntry;
  };
  if (payload.version === 1) return payload.entries.map(entry);
  if (payload.version !== 2 || !Array.isArray(payload.bases) || !payload.bases.every(isRecord))
    throw Error('Unsupported search index version');
  const bases = payload.bases;
  return payload.entries.map((row: unknown) => {
    if (!Array.isArray(row) || row.length !== 2 || !Number.isInteger(row[0]) || row[0] < 0 || row[0] >= bases.length || !isRecord(row[1]))
      throw Error('Invalid compact search entry');
    // JSON parsing originally gives each entry its own metadata arrays/objects.
    // Keep that independence when restoring shared metadata.
    const base = JSON.parse(JSON.stringify(bases[row[0]]));
    return entry({ ...base, ...row[1] });
  });
}
export type Filters = {
  resource?: string;
  q: string;
  kind: string;
  year: string;
  topic: string;
  course: string;
  sort: string;
  view: string;
};
export const defaultFilters: Filters = {
  resource: '',
  q: '',
  kind: '',
  year: '',
  topic: '',
  course: '',
  sort: '',
  view: 'grid',
};
export function readFilters(params: URLSearchParams): Filters {
  const out = { ...defaultFilters };
  for (const key of Object.keys(out) as (keyof Filters)[])
    out[key] = params.get(key) || out[key] || '';
  out.view = out.view === 'list' ? 'list' : 'grid';
  out.sort = ['latest', 'oldest', 'title', 'relevance'].includes(out.sort)
    ? out.sort
    : '';
  return out;
}
export function writeFilters(filters: Filters) {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(filters))
    if (v && !(k === 'view' && v === 'grid')) p.set(k, v);
  return p.toString();
}
export function makeSearchEntries(works: PublicWork[]): SearchEntry[] {
  return works
    .filter((w) => w.visibility === 'listed')
    .flatMap((w, i) => {
      const base = {
        slug: w.id,
        title: w.title,
        docType: w.kind,
        date: w.date,
        outputs: w.artifacts.map((a) => a.type),
        summary: w.summary,
        frontmatterText: w.topics.join(' '),
        frontmatterTags: w.topics,
        inlineTags: [],
        originalOrder: i,
        workId: w.id,
        hasPoster: w.segments.some(s=>s.kind==='poster'),
        href: w.href,
        kind: w.kind,
        topics: w.topics,
        year: w.date.slice(0, 4),
        course: w.course?.id || '',
      };
      return [
        { ...base, plainBody: w.body },
        ...w.segments.map((s) => ({
          ...base,
          slug: w.id + ':' + s.id,
          title: w.title + ' · ' + s.title,
          plainBody: s.text,
          href:
            s.kind === 'caption' || s.kind === 'poster'
              ? s.href
              : w.href + 'read/#' + encodeURIComponent(s.id),
          segmentKind: s.kind || 'slide',
          segmentTitle: s.title,
        })),
      ];
    });
}
export function runSearch(entries: SearchEntry[], filters: Filters) {
  const selected = entries.filter(
    (e) =>
      (!filters.resource || (filters.resource==='poster' && e.hasPoster)) &&
      (!filters.kind || e.kind === filters.kind) &&
      (!filters.year || e.year === filters.year) &&
      (!filters.topic || e.topics.includes(filters.topic)) &&
      (!filters.course || e.course === filters.course),
  );
  const matches = searchPreparedHomeEntries(
    prepareHomeSearchEntries(selected),
    { query: filters.q, tags: [] },
  );
  const grouped = new Map<
    string,
    {
      entry: SearchEntry;
      score: number;
      excerpt?: string;
      href: string;
      segmentTitle?: string;
    }
  >();
  for (const m of matches) {
    const e = m.entry as SearchEntry;
    const prev = grouped.get(e.workId);
    const moreSpecific =
      prev &&
      m.score === prev.score &&
      e.segmentTitle &&
      !prev.segmentTitle &&
      m.matchedFields.includes('body') &&
      !m.matchedFields.includes('title');
    if (!prev || m.score > prev.score || moreSpecific)
      grouped.set(e.workId, {
        entry: e,
        score: m.score,
        excerpt: m.excerpt,
        href: e.href,
        segmentTitle: e.segmentTitle,
      });
  }
  const out = [...grouped.values()];
  const sort = filters.sort || (filters.q ? 'relevance' : 'latest');
  return out.sort((a, b) =>
    sort === 'title'
      ? a.entry.title.localeCompare(b.entry.title, 'ko')
      : sort === 'oldest'
        ? (a.entry.date || '').localeCompare(b.entry.date || '')
        : sort === 'latest'
          ? (b.entry.date || '').localeCompare(a.entry.date || '')
          : b.score - a.score,
  );
}
