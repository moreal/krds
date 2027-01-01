import { Component } from '@angular/core';
import { HelpPanel } from '@unofficial-krds/angular/help-panel';

@Component({
  selector: 'docs-help-panel-example',
  standalone: true,
  imports: [HelpPanel],
  template: ` <krds-help-panel [topics]="topics" [defaultOpen]="true" />`,
})
export class HelpPanelExample {
  readonly topics = [
    {
      id: 'eligibility',
      title: '신청 자격',
      content: '예제 신청 자격 도움말',
      relatedLinks: [{ label: '이용약관', href: '#local-policy' }],
    },
    {
      id: 'documents',
      title: '제출 서류',
      content: '예제 제출 서류 도움말',
      relatedLinks: [],
    },
  ];
}
