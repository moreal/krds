import { createHighlighterCoreSync, createCssVariablesTheme } from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';
import typescript from 'shiki/langs/typescript.mjs';
import tsx from 'shiki/langs/tsx.mjs';
import javascript from 'shiki/langs/javascript.mjs';
import svelte from 'shiki/langs/svelte.mjs';
import vue from 'shiki/langs/vue.mjs';
import html from 'shiki/langs/html.mjs';
import css from 'shiki/langs/css.mjs';
import json from 'shiki/langs/json.mjs';
import shellscript from 'shiki/langs/shellscript.mjs';
/** @typedef {{ t: string; c?: string }} CodeToken */

const theme = createCssVariablesTheme({ name: 'krds-docs', variablePrefix: '--docs-code-', variableDefaults: {}, fontStyle: false });
const highlighter = createHighlighterCoreSync({ themes: [theme], langs: [typescript, tsx, javascript, svelte, vue, html, css, json, shellscript], engine: createJavaScriptRegexEngine({ forgiving: true }) });
export const highlightLanguages = new Set(highlighter.getLoadedLanguages());

/** @returns {CodeToken[][] | undefined} */
export function highlight(code, language) {
  if (!highlightLanguages.has(language)) return undefined;
  return highlighter.codeToTokensBase(code, { lang: language, theme: 'krds-docs' }).map(line => line.map(token => token.color && token.color !== `var(--docs-code-foreground)` ? { t: token.content, c: token.color } : { t: token.content }));
}
