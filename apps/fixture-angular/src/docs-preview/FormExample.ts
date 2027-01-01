import { Component, type ElementRef, signal, viewChild } from '@angular/core';
import { Button } from '@unofficial-krds/angular/button';

@Component({
  selector: 'docs-form-example',
  standalone: true,
  imports: [Button],
  template: ` <form
    #form
    (submit)="$event.preventDefault()"
    (reset)="result.set('')"
  >
    <ng-content />
    <output aria-label="입력 결과">{{ result() }}</output>
    <div class="preview-actions">
      <button krdsButton variant="secondary" size="small" (click)="read()">
        입력 확인
      </button>
      <button krdsButton type="reset" variant="tertiary" size="small">
        입력 초기화
      </button>
    </div>
  </form>`,
})
export class FormExample {
  readonly form = viewChild.required<ElementRef<HTMLFormElement>>('form');
  readonly result = signal('');
  read(): void {
    this.result.set(
      JSON.stringify(
        Object.fromEntries(new FormData(this.form().nativeElement)),
      ),
    );
  }
}
