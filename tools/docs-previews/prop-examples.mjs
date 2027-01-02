import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { modalFiles } from './modal-snippets.mjs';

const PREFIX = 'props-';
const ONE_LINE_LIMIT = 80;
export const isPropExample = exampleId => exampleId.startsWith(PREFIX);
export const propExampleId = example => `${PREFIX}${example.id}`;

export function loadPropExamples(root) {
  const guides = resolve(root, 'catalog/component-guides');
  const exportNames = new Map(JSON.parse(readFileSync(resolve(root, 'catalog/components.json'), 'utf8')).components.map(component => [component.id, component.exportName]));
  return readdirSync(guides).sort().flatMap(name => {
    const componentId = name.replace(/\.json$/, '');
    const { examples = [] } = JSON.parse(readFileSync(resolve(guides, name), 'utf8'));
    return examples.map(example => ({ ...example, componentId, exportName: exportNames.get(componentId) }));
  });
}

export function comparisonValues(example, comparison) {
  const values = { ...example.values, ...comparison.with };
  for (const name of comparison.without ?? []) delete values[name];
  return values;
}

const indent = (lines, spaces) => lines.map(line => line ? ' '.repeat(spaces) + line : line);
const kebab = name => name.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`);
const propertyName = name => /^[A-Za-z_$][\w$]*$/.test(name) ? name : quoted(name);

function quoted(text) {
  if (/['"\\`$<>{}\n]/.test(text)) throw new Error(`Prop example text needs escaping, which no snippet does: ${text}`);
  return `'${text}'`;
}

function literal(value) {
  if (typeof value === 'string') return quoted(value);
  if (Array.isArray(value)) return `[${value.map(literal).join(', ')}]`;
  if (value && typeof value === 'object') return `{ ${Object.entries(value).map(([name, item]) => `${propertyName(name)}: ${literal(item)}`).join(', ')} }`;
  return String(value);
}

const literalLines = value => Array.isArray(value) && value.length > 1 ? ['[', ...value.map(item => `  ${literal(item)},`), ']'] : [literal(value)];

function attributeLines([name, value], { attribute, open, close, plainStrings = true, bareTrue = false }) {
  if (bareTrue && value === true) return [attribute(name, true)];
  if (plainStrings && typeof value === 'string') return [`${attribute(name, true)}="${quoted(value).slice(1, -1)}"`];
  const lines = literalLines(value);
  lines[0] = `${attribute(name, false)}=${open}${lines[0]}`;
  lines[lines.length - 1] += close;
  return lines;
}

const jsx = { attribute: name => name, open: '{', close: '}', bareTrue: true };
const vue = { attribute: (name, plain) => `${plain ? '' : ':'}${kebab(name)}`, open: '"', close: '"', bareTrue: true };
const angular = { attribute: (name, plain) => plain ? name : `[${name}]`, open: '"', close: '"' };
const lit = { attribute: name => `.${name}`, open: '${', close: '}', plainStrings: false };

const namedImport = (framework, { componentId, exportName }) => `import { ${exportName} } from '@unofficial-krds/${framework}/${componentId}';`;
const defaultImport = (framework, { componentId, exportName }) => `import ${exportName} from '@unofficial-krds/${framework}/${componentId}';`;
const component = syntax => ({ syntax, tag: ({ exportName }) => ({ open: `<${exportName}`, end: `</${exportName}>`, selfCloses: true }) });
const fragment = (lines, several) => several ? ['<>', ...indent(lines, 2), '</>'] : lines;
const functionFile = framework => ({
  ...component(jsx), extension: 'tsx', language: 'tsx', symbol: 'Example', importLine: example => namedImport(framework, example),
  file: (usage, importLine, { several }) => [importLine, '', 'export function Example() {', '  return (', ...indent(fragment(usage, several), 4), '  );', '}'],
});

const angularAttributeTags = { button: { open: '<button krdsButton', end: '</button>', selfCloses: false } };
const withoutContent = ({ content: _content, ...item }) => item;
const withPanels = values => ({ ...values, items: values.items.map(({ value, label, content, ...rest }) => ({ value, label, panel: content, ...rest })) });
const itemContents = {
  react: { tabs: withPanels },
  angular: {
    tabs: values => ({ id: 'guide-tabs', ...withPanels(values) }),
    'native-select': values => ({ id: values.name, ...values }),
  },
  vue: { tabs: ({ items, ...values }) => ({ ...values, items: items.map(withoutContent), children: items.map(({ value, content }) => `<template #${value}>${content}</template>`) }) },
};

/** The elements an example puts after its component, such as the message `errorId` names. */
export function namedElements(example, values) {
  return (example.after ?? []).filter(({ id }) => Object.values(values).includes(id));
}

const snippetFormats = {
  react: functionFile('react'),
  solid: functionFile('solid'),
  svelte: {
    ...component(jsx), extension: 'svelte', language: 'svelte', symbol: 'Example', importLine: example => defaultImport('svelte', example),
    file: (usage, importLine) => ['<script lang="ts">', `  ${importLine}`, '</script>', '', ...usage],
  },
  vue: {
    ...component(vue), extension: 'vue', language: 'vue', symbol: 'Example', importLine: example => defaultImport('vue', example),
    file: (usage, importLine) => ['<script setup lang="ts">', importLine, '</script>', '', '<template>', ...indent(usage, 2), '</template>'],
  },
  angular: {
    syntax: angular, tag: ({ componentId }) => angularAttributeTags[componentId] ?? { open: `<krds-${componentId}`, end: `</krds-${componentId}>`, selfCloses: true },
    extension: 'ts', language: 'typescript', symbol: 'Example', importLine: example => namedImport('angular', example),
    setup: ({ exportName }) => ['', '// @Component', `imports: [${exportName}],`],
    file: (usage, importLine, { exportName }) => [
      "import { Component } from '@angular/core';", importLine, '',
      '@Component({', "  selector: 'app-example',", `  imports: [${exportName}],`, '  template: `', ...indent(usage, 4), '  `,', '})', 'export class Example {}',
    ],
  },
  lit: {
    syntax: lit, tag: ({ componentId }) => ({ open: `<krds-${componentId}`, end: `</krds-${componentId}>`, selfCloses: false }),
    extension: 'ts', language: 'ts', symbol: 'example', importLine: () => "import { registerKrdsElements } from '@unofficial-krds/lit/register';",
    setup: () => ['registerKrdsElements(customElements);'],
    file: (usage, importLine) => ["import { html } from 'lit';", importLine, '', 'registerKrdsElements(customElements);', '', 'export const example = () => html`', ...indent(usage, 2), '`;'],
  },
  qwik: {
    ...component(jsx), extension: 'tsx', language: 'tsx', symbol: 'Example', importLine: example => namedImport('qwik', example),
    file: (usage, importLine, { several }) => ["import { component$ } from '@builder.io/qwik';", importLine, '', 'export const Example = component$(() => (', ...indent(fragment(usage, several), 2), '));'],
  },
};

function modalSnippet(framework, example) {
  const { language, extension, symbol, syntax } = snippetFormats[framework], { before = [], imports, body } = modalFiles[framework];
  const { children, ...values } = example.values;
  const attributes = Object.entries(values).flatMap(property => attributeLines(property, syntax).map(text => ({ name: property[0], text })));
  const lines = [...before, ...imports.map(line => framework === 'svelte' ? `  ${line}` : line), ...body({ ...example, body: children, attributes })].map(line => typeof line === 'string' ? { text: line } : line);
  const explained = new Set(example.props.map(prop => prop.name)), file = lines.map(line => line.text);
  const start = before.length ? 0 : imports.length + 1;
  return {
    language, extension, symbol, code: `${file.join('\n')}\n`, importCode: imports.join('\n'),
    usage: { start, indent: 0, lines: file.slice(start), explained: lines.slice(start).flatMap(({ name }, index) => explained.has(name) ? [index] : []) },
  };
}

export function propSnippet(framework, example) {
  if (example.opener) return modalSnippet(framework, example);
  const format = snippetFormats[framework];
  const explained = new Set(example.props.map(prop => prop.name));
  const { children, ...attributes } = itemContents[framework]?.[example.componentId]?.(example.values) ?? example.values;
  const { open, end, selfCloses } = format.tag(example), content = [children ?? []].flat();
  const usage = [open], explainedUsageLines = [];
  const append = (name, lines) => {
    if (explained.has(name)) explainedUsageLines.push(...lines.map((_, offset) => usage.length + offset));
    usage.push(...lines);
  };
  const written = Object.entries(attributes).map(property => [property[0], attributeLines(property, format.syntax)]);
  const oneLine = content.length === 1 && written.every(([, lines]) => lines.length === 1) && `${[open, ...written.map(([, lines]) => lines[0])].join(' ')}>${content[0]}${end}`;
  if (oneLine && oneLine.length <= ONE_LINE_LIMIT) {
    usage[0] = oneLine;
    explainedUsageLines.push(0);
  } else {
    for (const [name, lines] of written) append(name, indent(lines, 2));
    if (content.length) { usage.push('>'); append(example.values.children ? 'children' : 'items', indent(content, 2)); usage.push(end); }
    else usage.push(selfCloses ? '/>' : `>${end}`);
  }
  const named = namedElements(example, example.values);
  usage.push(...named.map(({ id, text }) => `<p id="${id}">${text}</p>`));
  const importLine = format.importLine(example);
  const file = format.file(usage, importLine, { ...example, several: named.length > 0 });
  const usageStart = file.findIndex(line => line.trim() === usage[0]);
  return {
    language: format.language, extension: format.extension, symbol: format.symbol,
    code: `${file.join('\n')}\n`,
    importCode: [importLine, ...format.setup?.(example) ?? []].join('\n'),
    usage: { start: usageStart, indent: file[usageStart].indexOf(usage[0]), lines: usage, explained: explainedUsageLines },
  };
}
