import { Component } from '@angular/core';
import { Badge } from '@unofficial-krds/angular/badge';

@Component({
  selector: 'docs-badge-example',
  standalone: true,
  imports: [Badge],
  template: `
    <krds-badge label="진행 중" appearance="outline" tone="information" />`,
})
export class BadgeExample {}
