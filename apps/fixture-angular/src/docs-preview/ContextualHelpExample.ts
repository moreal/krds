import { Component } from '@angular/core';
import { ContextualHelp } from '@unofficial-krds/angular/contextual-help';

@Component({
  selector: 'docs-contextual-help-example',
  standalone: true,
  imports: [ContextualHelp],
  template: ` <krds-contextual-help
    title="신청 자격 도움말"
    content="신청 자격에 관한 예제 설명입니다."
    triggerLabel="신청 자격 도움말"
    placement="bottom-start"
  />`,
})
export class ContextualHelpExample {}
