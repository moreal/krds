import { Component, signal } from '@angular/core';
import { Button } from '@unofficial-krds/angular/button';
import { Resize } from '@unofficial-krds/angular/resize';

@Component({
  selector: 'docs-resize-example',
  standalone: true,
  imports: [Button, Resize],
  template: ` <krds-resize
      [value]="value()"
      (valueChange)="value.set($event.value)"
    />
    <section [style.font-size.%]="value()">
      확대된 예제 내용과
      <button krdsButton variant="secondary" size="small">작업</button>
    </section>`,
})
export class ResizeExample {
  readonly value = signal('100');
}
