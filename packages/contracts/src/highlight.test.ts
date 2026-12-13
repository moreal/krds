import { describe, expect, it } from 'vitest';
import { highlightSegments } from './highlight.js';

const marked = (text: string, terms?: readonly string[] | null) => highlightSegments(text, terms).filter(segment => segment.match).map(segment => segment.text);
describe('highlight segments', () => {
  it.each([[undefined], [null], [[]], [['', '  ']]])('returns one plain segment without usable terms (%j)', terms => {
    expect(highlightSegments('접근성 점검 가이드', terms)).toEqual([{text: '접근성 점검 가이드', match: false}]);
  });
  it('keeps empty text as one plain segment', () => expect(highlightSegments('', ['접근성'])).toEqual([{text: '', match: false}]));
  it('marks every occurrence of every term and keeps the original text', () => {
    const segments = highlightSegments('접근성 점검과 접근성 탐색', ['접근성', '탐색']);
    expect(segments).toEqual([{text: '접근성', match: true}, {text: ' 점검과 ', match: false}, {text: '접근성', match: true}, {text: ' ', match: false}, {text: '탐색', match: true}]);
    expect(segments.map(segment => segment.text).join('')).toBe('접근성 점검과 접근성 탐색');
  });
  it('compares case-insensitively and after NFKC without changing the shown text', () => {
    expect(marked('KRDS Guide', ['krds', 'GUIDE'])).toEqual(['KRDS', 'Guide']);
    expect(marked('ＫＲＤＳ 예제', ['krds'])).toEqual(['ＫＲＤＳ']);
    expect(marked('café 메뉴', ['café'])).toEqual(['café']);
    expect(marked('Ⅻ 장', ['xii'])).toEqual(['Ⅻ']);
  });
  it('prefers the longest term at the same position and merges adjacent matches', () => {
    expect(highlightSegments('검색 목록 예제', ['검색', '검색 목록'])).toEqual([{text: '검색 목록', match: true}, {text: ' 예제', match: false}]);
    expect(highlightSegments('접근성', ['접근', '성'])).toEqual([{text: '접근성', match: true}]);
  });
  it('treats terms as literal text, never as patterns', () => {
    expect(marked('a.b a+b (c) [d]', ['.', '+', '(c)', '[d]', '.*'])).toEqual(['.', '+', '(c)', '[d]']);
    expect(highlightSegments('abc', ['.*'])).toEqual([{text: 'abc', match: false}]);
  });
  it('never splits a grapheme cluster', () => {
    expect(marked('👩‍💻 개발', ['👩'])).toEqual([]);
    expect(marked('👩‍💻 개발', ['👩‍💻'])).toEqual(['👩‍💻']);
  });
});
