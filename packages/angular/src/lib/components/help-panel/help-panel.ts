import {CatalogIds} from '../../internal/catalog-ids';
import {booleanAttribute, Component, Input, Output, EventEmitter, ChangeDetectionStrategy, signal, inject, ElementRef, afterEveryRender, ViewChild, type OnInit, type OnChanges, type OnDestroy } from '@angular/core';
import type * as C from '@unofficial-krds/contracts';
import { ControlMode, usable, focusables, composing, KRDS_ENVIRONMENT } from '../../internal/behavior';
import { OwnedState, CatalogOpen } from '../../internal/catalog-state';
import {restoreCatalogFocus,traceOpener,type OpenerTrail} from '../../internal/catalog-focus';
import {NgTemplateOutlet} from '@angular/common';import {NativeLayer} from '../../internal/native-layer';
@Component({selector: 'krds-help-panel',host:{'[attr.id]':'null'}, standalone:true, changeDetection:ChangeDetectionStrategy.OnPush, imports:[NgTemplateOutlet,NativeLayer], template: `@if(showOpener){<button data-krds-component="help-panel" data-krds-part="opener" type="button" [id]="actualOpenerId()" [attr.aria-expanded]="isOpen()" [attr.aria-controls]="id" (click)="setOpen(true)">도움말</button>}@if(showTopicTriggers){@for(topic of topics;track topic.id){<button data-krds-component="help-panel" data-krds-part="topic-trigger" type="button" (click)="openTopic(topic.id)">{{topic.title}} 도움말</button>}}@if(isOpen()){@if(narrow()){<div [krdsLayer]="true" layerShell="element" [layerRestore]="false" [layerEntryFocus]="false" (layerClose)="setOpen(false)" role="dialog" tabindex="-1" [id]="id" data-krds-component="help-panel" data-krds-part="root" data-krds-state="open modal" data-krds-layout="narrow-modal" [attr.aria-labelledby]="id+'-title'"><ng-container [ngTemplateOutlet]="content"/></div>}@else{<aside #wide role="complementary" tabindex="-1" [id]="id" data-krds-component="help-panel" data-krds-part="root" data-krds-state="open" data-krds-layout="desktop" [attr.aria-labelledby]="id+'-title'"><ng-container [ngTemplateOutlet]="content"/></aside>}}<ng-template #content><div data-krds-component="help-panel" data-krds-part="header"><h2 data-krds-component="help-panel" data-krds-part="title" [id]="id+'-title'">{{mode==='help'?'도움말':'따라하기'}}</h2><button type="button" data-krds-component="help-panel" data-krds-part="close" (click)="setOpen(false)">도움말 접어두기</button></div><div data-krds-component="help-panel" data-krds-part="body">@if(selectedTopic();as topic){<article><h3>{{topic.title}}</h3><p>{{topic.content}}</p><ul data-krds-component="help-panel" data-krds-part="related">@for(link of topic.relatedLinks;track $index){<li><a [href]="link.href" target="_blank" rel="noopener noreferrer">{{link.label}} (새 창 열림)</a></li>}</ul><button type="button" (click)="selectTopic(null)">이전으로 돌아가기</button></article>}@else{<ul>@for(topic of topics;track topic.id){<li><button type="button" (click)="selectTopic(topic.id)">{{topic.title}}</button></li>}</ul>}</div><ng-content/></ng-template>`})
export class HelpPanel extends CatalogOpen implements OnDestroy {
 @Input() id=inject(CatalogIds).allocate('help');@Input() openerId='';@Input({transform:booleanAttribute}) showOpener=true;@Input({transform:booleanAttribute}) showTopicTriggers=true;@Input() topics:readonly C.HelpTopic[]=[];@Input() selectedTopicId:string|null|undefined;@Input() defaultSelectedTopicId:string|null|undefined;@Input() mode:'help'|'tutorial'='help';@Input() fallbackFocusId='';
 @Output() readonly topicChange=new EventEmitter<{id:string|null}>();@ViewChild('wide') wide?:ElementRef<HTMLElement>;@ViewChild(NativeLayer) layer?:NativeLayer;
 protected override initialOpen=true;readonly narrow=signal(false);private readonly topic=new OwnedState<string|null>();private readonly document=inject(KRDS_ENVIRONMENT).document;private readonly element=inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
 private media:MediaQueryList|undefined;private previous=false;private priorTopic:string|null|undefined;private trail:OpenerTrail|null=null;private generation=0;private destroyed=false;
 private readonly resize=()=>this.narrow.set(this.media?.matches??false);
 constructor(){super();this.media=this.document.defaultView?.matchMedia?.('(max-width: 767px)');this.resize();this.initialOpen=!this.narrow();this.media?.addEventListener('change',this.resize);afterEveryRender(()=>this.reconcile());}
 actualOpenerId():string{return this.openerId||this.id+'-opener';}
 override ngOnInit():void{super.ngOnInit();this.check();}override ngOnChanges():void{super.ngOnChanges();this.check();}
 private check():void{this.topic.initialize(this.selectedTopicId,this.defaultSelectedTopicId,null);}
 selected():string|null{return this.topic.current(this.selectedTopicId);}
 selectedTopic():C.HelpTopic|null{const id=this.selected();return id===null?null:this.topics.find(topic=>topic.id===id)??null;}
 selectTopic(id:string|null):void{this.topic.request(this.selectedTopicId,id,next=>this.topicChange.emit({id:next}));}
 openTopic(id:string):void{if(!this.isOpen())this.capture();else if(this.selected()===id){this.capture();this.focusPanel();}this.selectTopic(id);this.setOpen(true);}
 choose(id:string):void{this.topic.request(this.selectedTopicId,this.selected()===id?null:id,next=>this.topicChange.emit({id:next}));}
 override setOpen(open:boolean):void{if(open&&!this.isOpen())this.capture();super.setOpen(open);}
 private capture():void{const active=this.document.activeElement as HTMLElement|null;const panel=this.layer?.element??this.wide?.nativeElement;if(active&&active!==this.document.body&&!panel?.contains(active)){this.trail=traceOpener(active);}}
 private reconciled=false;
 private reconcile():void{
  const atMount=!this.reconciled;this.reconciled=true;
  const open=this.isOpen(),changedTopic=this.priorTopic!==undefined&&this.priorTopic!==this.selected();const opened=open&&!this.previous;const closed=!open&&this.previous;
  if(opened&&!(atMount&&!this.narrow())||open&&changedTopic){this.capture();this.focusPanel();}
  if(closed){this.generation++;this.layer?.closeForOwner();this.restore();}
  this.previous=open;this.priorTopic=this.selected();
 }
 private focusPanel():void{const generation=++this.generation;queueMicrotask(()=>{if(this.destroyed||generation!==this.generation||!this.isOpen())return;const panel=this.narrow()?this.layer?.element:this.wide?.nativeElement;if(usable(panel??null))panel!.focus();});}
 private restore(destroying=false):void{const candidates=[this.document.getElementById(this.actualOpenerId()),this.document.getElementById(this.fallbackFocusId),this.trail?.opener,...this.trail?.ancestors??[]].filter(node=>!destroying||!node||!this.element.contains(node));restoreCatalogFocus(this.document,candidates);}
 ngOnDestroy():void{this.destroyed=true;this.generation++;this.media?.removeEventListener('change',this.resize);const wasOpen=this.previous;this.layer?.closeForOwner();if(wasOpen)this.restore(true);}
}
