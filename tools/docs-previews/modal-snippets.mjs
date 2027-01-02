const explains = (name, ...lines) => lines.map(text => ({ name, text }));
const nested = (spaces, lines) => lines.flat().map(line => typeof line === 'string' ? { text: ' '.repeat(spaces) + line } : { ...line, text: ' '.repeat(spaces) + line.text });
const named = framework => ({
  button: `import { Button } from '@unofficial-krds/${framework}/button';`,
  modal: `import { Modal } from '@unofficial-krds/${framework}/modal';`,
});
const byDefault = framework => ({
  button: `import Button from '@unofficial-krds/${framework}/button';`,
  modal: `import Modal from '@unofficial-krds/${framework}/modal';`,
});

const jsxActions = (action, close) => action ? explains('actions', `actions={<Button ${close}>${action}</Button>}`) : [];
const jsxUsage = ({ opener, action, body, attributes }, { open, close, state, change }) => [
  '<>',
  ...nested(2, [
    `<Button ${open}>${opener}</Button>`,
    '<Modal',
    ...nested(2, [attributes, explains('open', state), explains('onOpenChange', change), jsxActions(action, close)]),
    '>',
    `  <p>${body}</p>`,
    '</Modal>',
  ]),
  '</>',
];

export const modalFiles = {
  react: { imports: ["import { useState } from 'react';", named('react').button, named('react').modal], body: example => [
    '', 'export function Example() {', '  const [open, setOpen] = useState(false);', '  return (',
    ...nested(4, jsxUsage(example, { open: 'onClick={() => setOpen(true)}', close: 'onClick={() => setOpen(false)}', state: 'open={open}', change: 'onOpenChange={details => setOpen(details.open)}' })),
    '  );', '}',
  ] },
  solid: { imports: ["import { createSignal } from 'solid-js';", named('solid').button, named('solid').modal], body: example => [
    '', 'export function Example() {', '  const [open, setOpen] = createSignal(false);', '  return (',
    ...nested(4, jsxUsage(example, { open: 'onClick={() => setOpen(true)}', close: 'onClick={() => setOpen(false)}', state: 'open={open()}', change: 'onOpenChange={details => setOpen(details.open)}' })),
    '  );', '}',
  ] },
  qwik: { imports: ["import { component$, useSignal } from '@builder.io/qwik';", named('qwik').button, named('qwik').modal], body: example => [
    '', 'export const Example = component$(() => {', '  const open = useSignal(false);', '  return (',
    ...nested(4, jsxUsage(example, { open: 'onClick$={() => { open.value = true; }}', close: 'onClick$={() => { open.value = false; }}', state: 'open={open.value}', change: 'onOpenChange$={details => { open.value = details.open; }}' })),
    '  );', '});',
  ] },
  svelte: { before: ['<script lang="ts">'], imports: [byDefault('svelte').button, byDefault('svelte').modal], body: ({ opener, action, body, attributes }) => [
    '  let open = $state(false);', '</script>', '',
    `<Button onclick={() => (open = true)}>${opener}</Button>`, '<Modal',
    ...nested(2, [attributes, explains('open', '{open}'), explains('onOpenChange', 'onOpenChange={details => (open = details.open)}')]), '>',
    `  <p>${body}</p>`,
    ...action ? nested(2, explains('actions', '{#snippet actions()}', `  <Button onclick={() => (open = false)}>${action}</Button>`, '{/snippet}')) : [],
    '</Modal>',
  ] },
  vue: { before: ['<script setup lang="ts">'], imports: ["import { ref } from 'vue';", byDefault('vue').button, byDefault('vue').modal], body: ({ opener, action, body, attributes }) => [
    '', 'const open = ref(false);', '</script>', '', '<template>',
    ...nested(2, [
      `<Button @click="open = true">${opener}</Button>`, '<Modal',
      ...nested(2, [attributes, explains('open', ':open="open"'), explains('onOpenChange', '@open-change="open = $event.open"')]), '>',
      `  <p>${body}</p>`,
      ...action ? nested(2, explains('actions', '<template #actions>', `  <Button @click="open = false">${action}</Button>`, '</template>')) : [],
      '</Modal>',
    ]), '</template>',
  ] },
  angular: { imports: ["import { Component, signal } from '@angular/core';", named('angular').button, named('angular').modal], body: ({ opener, action, body, attributes }) => [
    '', '@Component({', "  selector: 'app-example',", '  imports: [Button, Modal],', '  template: `',
    ...nested(4, [
      `<button krdsButton (click)="open.set(true)">${opener}</button>`, '<krds-modal', '  id="example-modal"',
      ...nested(2, [attributes, explains('open', '[open]="open()"'), explains('onOpenChange', '(openChange)="open.set($event.open)"')]), '>',
      `  <p>${body}</p>`,
      ...action ? nested(2, explains('actions', `<button krdsButton krdsModalActions (click)="open.set(false)">${action}</button>`)) : [],
      '</krds-modal>',
    ]),
    '  `,', '})', 'export class Example {', '  readonly open = signal(false);', '}',
  ] },
  lit: { imports: ["import { LitElement, html } from 'lit';", "import { registerKrdsElements } from '@unofficial-krds/lit/register';"], body: ({ id, opener, action, body, attributes }) => [
    '', 'registerKrdsElements(customElements);', '', 'class ModalExample extends LitElement {', '  static override properties = { open: { state: true } };', '  declare open: boolean;', '',
    '  constructor() {', '    super();', '    this.open = false;', '  }', '', '  override render() {', '    return html`',
    ...nested(6, [
      `<krds-button @click=\${() => { this.open = true; }}>${opener}</krds-button>`, '<krds-modal',
      ...nested(2, [attributes, explains('open', '.open=${this.open}'), explains('onOpenChange', '@open-change=${(event: CustomEvent<{ open: boolean }>) => { this.open = event.detail.open; }}')]), '>',
      `  <p>${body}</p>`,
      ...action ? nested(2, explains('actions', `<krds-button slot="actions" @click=\${() => { this.open = false; }}>${action}</krds-button>`)) : [],
      '</krds-modal>',
    ]),
    '    `;', '  }', '}', `customElements.define('modal-${id}-example', ModalExample);`, '', `export const example = () => html\`<modal-${id}-example></modal-${id}-example>\`;`,
  ] },
};
