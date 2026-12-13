import type { CodeToken } from './content';
export interface DemoSourceExcerpt { startLine: number; endLine: number; sha256: string; downloadUrl: string; value: string; lines?: CodeToken[][] }
export interface DemoSourceFile { path: string; language: string; sha256: string; downloadUrl: string; role: string; symbolOrBranch: string; value?: string; lines?: CodeToken[][]; tokensUrl?: string; excerpts?: DemoSourceExcerpt[] }
export function excerptLabel(excerpt: { startLine: number; endLine: number }, symbolOrBranch: string): string {
 return `발췌 · 줄 ${excerpt.startLine}–${excerpt.endLine} · ${symbolOrBranch}`;
}
export function shownSource<T extends { role: string }>(files: T[]): T | undefined {
 return files.find(file => file.role === 'example') ?? files[0];
}
export function tokensUrl(source: { downloadUrl: string }): string {
 return source.downloadUrl.replace(/\.txt$/, '') + '.tokens.json';
}
export function tokensSpellingExactly(text: string, lines: unknown): CodeToken[][] | undefined {
 if (!Array.isArray(lines) || !lines.every(line => Array.isArray(line) && line.every(token => typeof token?.t === 'string' && (token.c === undefined || /^var\(--docs-code-[a-z-]+\)$/.test(token.c))))) return undefined;
 return (lines as CodeToken[][]).map(line => line.map(token => token.t).join('')).join('\n') === text ? lines as CodeToken[][] : undefined;
}
