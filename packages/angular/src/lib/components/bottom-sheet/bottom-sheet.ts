import {CatalogIds} from '../../internal/catalog-ids';
import {booleanAttribute,Component,ContentChildren,Directive,Input,Output,EventEmitter,ChangeDetectionStrategy,inject,signal,ViewChild,afterEveryRender,type AfterContentInit,type OnInit,type OnChanges,ElementRef,type QueryList} from '@angular/core';
import {OwnedState} from '../../internal/catalog-state';
import {NativeLayer} from '../../internal/native-layer';
/** Marks the content a bottom sheet places in its action area, below the body. */
@Directive({selector:'[krdsBottomSheetActions]',standalone:true})
export class BottomSheetActions {}
export type BottomSheetChange={open:false;reason:'close'|'escape'|'outside'|'drag'};
@Component({selector:'krds-bottom-sheet',standalone:true,imports:[NativeLayer],changeDetection:ChangeDetectionStrategy.OnPush,template:`
@if(isOpen()){<div #dialog [krdsLayer]="true" layerShell="modal-root" [layerOpenerOnCreate]="rendered" [layerFallbackId]="returnFocusId" [layerInitialId]="initialFocusId" [layerDismissOnOutside]="dismissOnOutside" (layerOutside)="close('outside')" (layerClose)="close('escape')" role="dialog" tabindex="-1" data-krds-component="modal" data-krds-part="content" data-krds-state="open" data-krds-hosts="bottom-sheet" [attr.aria-labelledby]="id+'-title'" [attr.aria-describedby]="description?id+'-description':null">
 <div data-krds-component="modal" data-krds-part="body"><div data-krds-component="bottom-sheet" data-krds-part="root" data-krds-state="open">
 <button type="button" data-krds-component="bottom-sheet" data-krds-part="handle" aria-label="시트 닫기" (pointerdown)="dragStart($event)" (pointerup)="dragEnd($event)" (click)="handleClick($event)" (pointercancel)="cancelDrag()"></button>
 <div data-krds-component="bottom-sheet" data-krds-part="header"><h2 data-krds-component="bottom-sheet" data-krds-part="title" [id]="id+'-title'">{{title}}</h2><button type="button" data-krds-component="bottom-sheet" data-krds-part="close" (click)="close('close')">닫기</button></div>
 @if(description){<p [id]="id+'-description'">{{description}}</p>}
 <div data-krds-component="bottom-sheet" data-krds-part="body"><ng-content/></div>
 </div></div>
 @if(actions()){<div data-krds-component="modal" data-krds-part="actions"><div data-krds-component="bottom-sheet" data-krds-part="actions"><ng-content select="[krdsBottomSheetActions]"/></div></div>}
</div>}`})
export class BottomSheet implements OnInit,OnChanges,AfterContentInit {
 @Input() id=inject(CatalogIds).allocate('sheet');@Input() open:boolean|undefined;@Input() defaultOpen:boolean|undefined;@Input() title='';@Input() description='';@Input() initialFocusId='';@Input() returnFocusId='';@Input({transform:booleanAttribute}) dismissOnOutside=false;
 @Output() readonly openChange=new EventEmitter<BottomSheetChange>();@Output() readonly cancel=new EventEmitter<void>();@ViewChild('dialog') dialog?:ElementRef<HTMLElement>;@ContentChildren(BottomSheetActions) private actionContent!:QueryList<BottomSheetActions>;readonly actions=signal(false);rendered=false;private readonly state=new OwnedState<boolean>();private dragY:number|null=null;private suppressHandleClick=false;private pendingCancel=false;constructor(){afterEveryRender(()=>{this.rendered=true;if(this.pendingCancel&&!this.isOpen()){this.pendingCancel=false;this.cancel.emit();}});}
 ngAfterContentInit():void{this.actions.set(this.actionContent.length>0);this.actionContent.changes.subscribe(()=>this.actions.set(this.actionContent.length>0));}
 ngOnInit():void{this.check();}ngOnChanges():void{this.check();}private check():void{this.state.initialize(this.open,this.defaultOpen,false);}isOpen():boolean{return this.state.current(this.open);}
 close(reason:'close'|'escape'|'outside'|'drag'):void{if(!this.isOpen())return;this.pendingCancel=true;this.state.request(this.open,false,()=>this.openChange.emit({open:false,reason}));}

 outside(event:PointerEvent):void{if(!this.dismissOnOutside||event.target!==event.currentTarget)return;const box=this.dialog?.nativeElement.getBoundingClientRect();if(box&&(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom))this.close('outside');}
 dragStart(event:PointerEvent):void{this.suppressHandleClick=false;this.dragY=event.clientY;try{(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);}catch{/* A canceled or synthetic pointer has no capture to retain. */}}
 handleClick(event:MouseEvent):void{if(this.suppressHandleClick&&event.detail>0){this.suppressHandleClick=false;return;}this.suppressHandleClick=false;this.close('close');}cancelDrag():void{this.dragY=null;this.suppressHandleClick=false;}
 dragEnd(event:PointerEvent):void{const start=this.dragY;this.dragY=null;if(start!==null&&event.clientY-start>80){this.suppressHandleClick=true;this.close('drag');}}
}
