import { Component } from '@angular/core';
import { Button } from '@unofficial-krds/angular/button';
import { VisuallyHidden } from '@unofficial-krds/angular/visually-hidden';

@Component({
  selector: 'docs-visually-hidden-example',
  standalone: true,
  imports: [Button, VisuallyHidden],
  template: ` <button
      krdsButton
      variant="secondary"
      size="small"
      aria-describedby="hidden-help"
    >
      신청 확인
    </button>
    <krds-visually-hidden
      id="hidden-help"
      content="신청 내용을 확인하세요"
      lang="ko"
    />`,
})
export class VisuallyHiddenExample {}
