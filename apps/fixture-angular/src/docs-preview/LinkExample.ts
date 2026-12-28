import { Component } from '@angular/core';
import { Link } from '@unofficial-krds/angular/link';

@Component({
  selector: 'docs-link-example',
  standalone: true,
  imports: [Link],
  template: `
    <krds-link href="#local-application" label="신청 안내" [underline]="true" />`,
})
export class LinkExample {}
