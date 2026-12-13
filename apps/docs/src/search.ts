import type { SearchRecord } from './content';
export type SearchOrder = 'relevance' | 'title';
/** Pages outside every section (home, 404) are filed under this label. */
export const unsectioned = '안내';
const normalize = (value: string) => value.normalize('NFKC').toLocaleLowerCase('ko-KR');
export const searchTerms = (query: string) => normalize(query).trim().split(/\s+/).filter(Boolean);
/** 0 when a term is missing. A page whose name is the query outranks pages that only mention it. */
function relevance(record: SearchRecord, terms: string[]) {
 const names = [record.title, ...record.aliases].map(normalize), heading = normalize(record.heading), text = normalize(record.text);
 if (!terms.every(term => names.some(name => name.includes(term)) || heading.includes(term) || text.includes(term))) return 0;
 const wholePage = record.heading === '';
 let score = wholePage ? 5 : 0;
 if (names.includes(terms.join(' '))) score += wholePage ? 100 : 30;
 for (const term of terms) score += names.some(name => name.startsWith(term)) ? 40 : names.some(name => name.includes(term)) ? 20 : heading.includes(term) ? 10 : 1;
 return score;
}
export function search(records: SearchRecord[], query: string, options: { section?: string; order?: SearchOrder } = {}) {
 const terms = searchTerms(query);
 if (!terms.length) return [];
 const byTitle = (a: SearchRecord, b: SearchRecord) => a.title.localeCompare(b.title, 'en') || a.heading.localeCompare(b.heading, 'ko-KR') || a.id.localeCompare(b.id, 'en');
 const matches = records.filter(record => !options.section || record.section === options.section).map(record => ({ record, score: relevance(record, terms) })).filter(match => match.score > 0);
 return matches.sort(options.order === 'title' ? (a, b) => byTitle(a.record, b.record) : (a, b) => b.score - a.score || byTitle(a.record, b.record)).map(match => match.record);
}
/** The part of the text around the first match, so the reader sees why the result was returned. */
export function excerpt(text: string, terms: string[], length = 140) {
 const line = text.replace(/\s+/g, ' ').trim(), lower = line.toLocaleLowerCase('ko-KR');
 const first = Math.min(...terms.map(term => lower.indexOf(term)).filter(index => index >= 0), Infinity);
 const start = Number.isFinite(first) ? Math.max(0, first - 40) : 0;
 return (start ? '…' : '') + line.slice(start, start + length) + (start + length < line.length ? '…' : '');
}
