import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, inject } from '@angular/core';
import type { PageFrameContract, SkipLinkContract } from '@unofficial-krds/contracts';
import { CatalogIds } from '../../internal/catalog-ids';
import { Footer } from '../footer/footer';
import { Header } from '../header/header';
import { Masthead } from '../masthead/masthead';
import { SkipLink } from '../skip-link/skip-link';
@Component({ selector: 'krds-page-frame', standalone: true, imports: [Footer, Header, Masthead, SkipLink], host: { style: 'display:contents' }, changeDetection: ChangeDetectionStrategy.OnPush, template: `
<krds-skip-link [links]="links()" [visibility]="page.skipLinkVisibility ?? 'focus-revealed'" (configurationError)="configurationError.emit($event)"/>
<krds-masthead [governmentService]="page.governmentService"/>
<krds-header [home]="page.header.home" [utilityItems]="page.header.utilityItems" [search]="page.header.search" [mainNavigation]="page.header.mainNavigation" [actionLayout]="page.header.actionLayout ?? 'horizontal'" [sticky]="page.header.sticky ?? false" [currentId]="page.header.currentId ?? ''" [mobileOpen]="page.header.mobileOpen" [defaultMobileOpen]="page.header.defaultMobileOpen" [mobileTriggerId]="page.header.mobileTriggerId ?? mobileTriggerId" [mobileTriggerLabel]="page.header.mobileTriggerLabel ?? '전체메뉴'" [navigationLabel]="page.header.navigationLabel ?? '메인 메뉴'" (mobileOpenChange)="page.header.onMobileOpenChange?.($event)"/>
<ng-content select="[krdsBeforeMain]"/>
<main [id]="mainId()" tabindex="-1"><ng-content/></main>
@if (page.footer; as footer) {<krds-footer [serviceLogo]="footer.serviceLogo" [contacts]="footer.contacts" [utilityLinks]="footer.utilityLinks" [privacyPolicy]="footer.privacyPolicy" [policyLinks]="footer.policyLinks" [copyrightText]="footer.copyrightText" [institution]="page.institution"/>}` })
export class PageFrame {
  @Input({ required: true }) page!: PageFrameContract;
  @Output() readonly configurationError = new EventEmitter<{ targetId: string; message: string }>();
  readonly mobileTriggerId = inject(CatalogIds).allocate('header-menu');
  mainId(): string { return this.page.mainId ?? 'main-content'; }
  links(): SkipLinkContract['links'] { return [{ id: 'main', label: this.page.skipLinkLabel ?? '본문 바로가기', targetId: this.page.skipTargetId ?? this.mainId() }, ...this.page.extraSkipLinks ?? []]; }
}
