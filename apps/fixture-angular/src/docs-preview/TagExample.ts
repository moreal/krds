import { Component, signal } from '@angular/core';
import { Tag } from '@unofficial-krds/angular/tag';

@Component({
  selector: 'docs-tag-example',
  standalone: true,
  imports: [Tag],
  template: `
    <krds-tag mode="toggle" [items]="items" [selectedIds]="ids()" (selectionChange)="ids.set($event.ids)" />
    <p role="status">선택 지역: {{ labels() }}</p>`,
})
export class TagExample {
  readonly ids = signal<readonly string[]>([]);
  readonly items = [{ id: 'a', label: '서울' }, { id: 'b', label: '부산' }];
  labels(): string { return this.ids().map(id => (id === 'a' ? '서울' : '부산')).join(', ') || '없음'; }
}
