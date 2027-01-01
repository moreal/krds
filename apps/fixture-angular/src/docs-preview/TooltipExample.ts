import { Component } from '@angular/core';
import { Tooltip } from '@unofficial-krds/angular/tooltip';

@Component({
  selector: 'docs-tooltip-example',
  standalone: true,
  imports: [Tooltip],
  template: ` <krds-tooltip
    text="신청 도움말을 엽니다"
    triggerLabel="신청 도움말"
    triggerId="help-trigger"
    textId="help-tooltip"
    placement="bottom-start"
  />`,
})
export class TooltipExample {}
