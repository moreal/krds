export type DocInline =
 | { type: 'text' | 'code'; value: string }
 | { type: 'break' }
 | { type: 'link'; href: string; title?: string; target?: string; rel?: string; children: DocInline[] }
 | { type: 'strong' | 'em' | 'del' | 'kbd' | 'sub' | 'sup' | 'mark' | 'abbr'; title?: string; children: DocInline[] };
type TokenText = string;
type CssColorVariable = string;
export type CodeToken = { t: TokenText; c?: CssColorVariable };
export type DocBlock =
 | { type: 'demo'; componentId: string; name?: string }
 | { type: 'patterns'; items: PatternCard[] }
 | PropExamplesBlock
 | { type: 'framework-select'; frameworks: FrameworkName[] }
 | { type: 'frameworks'; blocks: Record<string, DocBlock[]> }
 | { type: 'heading'; level: number; id: string; children: DocInline[] }
 | { type: 'paragraph'; children: DocInline[] }
 | { type: 'code'; value: string; language: string; lines?: CodeToken[][] }
 | { type: 'list'; ordered: boolean; start: number; items: { id: string; blocks: DocBlock[] }[] }
 | { type: 'table'; caption: string; headers: DocInline[][]; rows: DocInline[][][]; align: ('left' | 'center' | 'right' | null)[] }
 | { type: 'quote'; blocks: DocBlock[] }
 | { type: 'cards'; label: string; filterLabel: string; items: DocCard[] }
 | { type: 'rule' | 'home' | 'lost' };
export type FrameworkName = { id: string; label: string };
export type PropCode = { copied: string; language: string; lines: CodeToken[][]; explained: number[] };
export interface PropExample {
 id: string; title: string; description: DocInline[];
 props: { name: string; type: string; required: boolean; defaultValue: DocInline[]; note: DocInline[] }[];
 results: { label: DocInline[]; html: string; spoken: string }[];
 modal?: { opener: string; action?: string; values: { title: string; children: string; closeOnOutsideClick?: boolean } };
 code: Record<string, PropCode>;
}
export interface PropExamplesBlock {
 type: 'prop-examples'; id: string; title: string;
 frameworks: FrameworkName[];
 imports: Record<string, PropCode>;
 examples: PropExample[];
}
export interface PatternCard { id: string; href: string; title: string; description: string; components: string; }
export interface DocCard { id: string; href: string; title: string; subtitle: string; description: string; tag: string; }
export interface DocHeading { id: string; title: string; level: number; }
export interface NavigationItem { id: string; label: string; href: string; children?: NavigationItem[]; }
export interface DocPage {
 sourcePath: string | null; outputPath: string; route: string; title: string; lang: 'ko-KR' | 'en';
 demos?: import('./components/NativeDemo').NativeDemoRecord[];
 blocks: DocBlock[]; headings: DocHeading[]; breadcrumbs: NavigationItem[]; currentId: string;
 previous?: NavigationItem; next?: NavigationItem;
}
export interface SearchRecord { id: string; href: string; title: string; aliases: string[]; section: string; heading: string; text: string; lang: DocPage['lang']; }
