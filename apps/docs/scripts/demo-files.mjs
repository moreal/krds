import { sha256 } from '../../../tools/docs-previews/contract.mjs';
import { highlight } from './highlight.mjs';
import { shownSource, tokensUrl } from '../src/demo-source-view.ts';
const highlightedOnce = new Map();
const cachedHighlight = (value, language, key = `${language}\0${value}`) => highlightedOnce.get(key) ?? highlightedOnce.set(key, highlight(value, language)).get(key);
const lined = (value, lines) => lines ? { value, lines } : { value };
const wholeFileTokensForExcerpt = (fileLines, excerpt, value) => {
 const slice = fileLines?.slice(excerpt.startLine - 1, excerpt.endLine), trailing = value.endsWith('\n');
 const same = slice && slice.map(line => line.map(token => token.t).join('')).join('\n') + (trailing ? '\n' : '') === value;
 return same ? (trailing ? [...slice, []] : slice) : undefined;
};
/**
 * Page-scoped source join. A ranged source inlines only its hash-checked excerpts (the full file
 * stays a download and is fetched on demand); an unranged source inlines its full, hash-checked file.
 * `read(downloadUrl)` returns the published bytes.
 */
export async function demoFiles(record, read, publishTokenFile) {
 const text = async (url, expected, path) => { const bytes = await read(url); if (!bytes || sha256(bytes)!==expected) throw new Error(`Stale preview source: ${path} (${url})`); return Buffer.from(bytes).toString('utf8'); };
 const shown = shownSource(record.sources ?? []);
 return Promise.all((record.sources ?? []).map(async source => {
  const highlightIfShown = (value, language) => source === shown ? cachedHighlight(value, language) : undefined;
  if (!source.excerpts?.length) { const value = await text(source.downloadUrl, source.sha256, source.path); return { ...source, ...lined(value, highlightIfShown(value, source.language)) }; }
  const fileLines = highlightIfShown(await text(source.downloadUrl, source.sha256, source.path), source.language);
  if (fileLines && publishTokenFile) await publishTokenFile(tokensUrl(source), JSON.stringify(fileLines));
  return { ...source, ...(fileLines && publishTokenFile ? { tokensUrl: tokensUrl(source) } : {}), excerpts: await Promise.all(source.excerpts.map(async excerpt => { const value = await text(excerpt.downloadUrl, excerpt.sha256, source.path); return { ...excerpt, ...lined(value, wholeFileTokensForExcerpt(fileLines, excerpt, value) ?? highlightIfShown(value, source.language)) }; })) };
 }));
}
