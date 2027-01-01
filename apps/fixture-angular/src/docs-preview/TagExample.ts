import { Component, signal } from '@angular/core';
import { Tag } from '@unofficial-krds/angular/tag';

@Component({
  selector: 'docs-tag-example',
  standalone: true,
  imports: [Tag],
  template: ` <krds-tag
      mode="toggle"
      [items]="items"
      [visibleCount]="3"
      [selectedIds]="ids()"
      (selectionChange)="ids.set($event.ids)"
    />
    <p role="status">선택 지역: {{ labels() }}</p>`,
})
export class TagExample {
  readonly ids = signal<readonly string[]>([]);
  readonly items = [
    { id: 'a', label: '서울' },
    { id: 'b', label: '부산' },
    { id: 'c', label: '대구' },
    { id: 'd', label: '인천' },
    { id: 'e', label: '광주' },
  ];
  labels(): string {
    return (
      this.items
        .filter(({ id }) => this.ids().includes(id))
        .map(({ label }) => label)
        .join(', ') || '없음'
    );
  }
}
