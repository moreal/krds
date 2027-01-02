import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy, signal, inject, ElementRef, afterEveryRender, ViewChild, type OnInit, type OnChanges, type OnDestroy } from '@angular/core';
import type * as C from '@unofficial-krds/contracts';
import { identifierText } from '@unofficial-krds/contracts';
import { ControlMode, usable, focusables, composing, KRDS_ENVIRONMENT } from '../../internal/behavior';

@Component({selector: 'krds-identifier', standalone:true, changeDetection:ChangeDetectionStrategy.OnPush,  template: `<section data-krds-component="identifier" data-krds-part="root" [attr.data-krds-state]="theme" [attr.data-krds-theme]="theme" [attr.aria-label]="institutionName"><img data-krds-component="identifier" data-krds-part="logo" [src]="logo.src" [alt]="institutionName"/><p data-krds-component="identifier" data-krds-part="text">{{text()}}</p></section>`})
export class Identifier { @Input() institutionName=''; @Input() logo:C.IdentifierContract['logo']={src:''}; @Input() relationshipText:string|undefined; @Input() theme:'light'|'dark'='light'; text():string{return identifierText(this);} }
