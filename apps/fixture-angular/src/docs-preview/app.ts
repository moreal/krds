import { Component, type Type } from '@angular/core';
import { NgComponentOutlet } from '@angular/common';
import { examples, SecondaryButtonExample } from './examples';
import { propExamples } from './prop-examples';

const params = new URLSearchParams(location.search);

export function selectedExample(): Type<unknown> | null {
  const componentId = params.get('component') ?? '';
  const exampleId = params.get('example');
  if (componentId === 'button' && exampleId === 'secondary') return SecondaryButtonExample;
  if (exampleId === 'default' && Object.hasOwn(examples, componentId)) return examples[componentId];
  return propExamples[`${componentId}/${exampleId}` as keyof typeof propExamples] ?? null;
}

@Component({
  selector: 'docs-preview',
  standalone: true,
  imports: [NgComponentOutlet],
  template: `<ng-container [ngComponentOutlet]="example" />`,
})
export class PreviewApplication {
  readonly example = selectedExample();
}
