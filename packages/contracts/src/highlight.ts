/** Plain-text match splitting for highlighted list text. No RegExp is built from terms. */
export interface HighlightSegment { text: string; match: boolean; }
const clusters = (text: string): string[] => typeof Intl.Segmenter === 'function' ? Array.from(new Intl.Segmenter(undefined, {granularity: 'grapheme'}).segment(text), part => part.segment) : Array.from(text);
export function highlightSegments(text: string, terms?: readonly string[] | null, locale = 'ko-KR'): HighlightSegment[] {
  const fold = (value: string) => value.normalize('NFKC').toLocaleLowerCase(locale);
  const needles = [...new Set((terms ?? []).map(term => fold(String(term))).filter(term => term.trim() !== ''))].sort((a, b) => b.length - a.length);
  if (!needles.length || !text) return [{text, match: false}];
  const parts = clusters(text), starts = [0];
  let haystack = '';
  for (const part of parts) { haystack += fold(part); starts.push(haystack.length); }
  const segments: HighlightSegment[] = [];
  const push = (value: string, match: boolean) => { const last = segments.at(-1); if (last && last.match === match) last.text += value; else segments.push({text: value, match}); };
  for (let index = 0; index < parts.length;) {
    let end = -1;
    for (const needle of needles) { if (!haystack.startsWith(needle, starts[index])) continue; const boundary = starts.indexOf(starts[index] + needle.length, index + 1); if (boundary > index) { end = boundary; break; } }
    if (end < 0) { push(parts[index], false); index++; } else { push(parts.slice(index, end).join(''), true); index = end; }
  }
  return segments;
}
