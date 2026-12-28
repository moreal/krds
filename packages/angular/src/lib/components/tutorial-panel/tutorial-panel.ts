import {CatalogIds} from '../../internal/catalog-ids';
import {booleanAttribute,Component,Input,Output,EventEmitter,ChangeDetectionStrategy,signal,inject,ElementRef,afterEveryRender,ViewChild,type OnDestroy} from '@angular/core';
import {NgTemplateOutlet} from '@angular/common';
import type {TutorialPanelContract,TutorialStep,TutorialStartDetails,TutorialStopDetails} from '@unofficial-krds/contracts';
import {CatalogOpen,OwnedState} from '../../internal/catalog-state';
import {NativeLayer} from '../../internal/native-layer';
import {restoreCatalogFocus,traceOpener,type OpenerTrail} from '../../internal/catalog-focus';
import {hasActiveCoach} from '../../internal/coach-registry';
import {KRDS_ENVIRONMENT,usable} from '../../internal/behavior';
@Component({selector:'krds-tutorial-panel',host:{'[attr.id]':'null'},standalone:true,imports:[NgTemplateOutlet,NativeLayer],changeDetection:ChangeDetectionStrategy.OnPush,template:`
<button data-krds-component="tutorial-panel" data-krds-part="opener" type="button" [id]="id+'-opener'" [attr.aria-expanded]="isOpen()" (click)="setOpen(!isOpen())">튜토리얼 열기</button>
@if(isOpen()){@if(narrow()){
 <div [krdsLayer]="true" layerShell="element" [layerRestore]="false" [layerEntryFocus]="false" (layerClose)="setOpen(false)" role="dialog" tabindex="-1" [id]="id" data-krds-component="tutorial-panel" data-krds-part="root" [attr.data-krds-state]="isRunning()?'open running':'open idle'" data-krds-layout="narrow-modal" [attr.aria-labelledby]="id+'-title'"><ng-container [ngTemplateOutlet]="content"/></div>
}@else{
 <aside #wide role="complementary" tabindex="-1" [id]="id" data-krds-component="tutorial-panel" data-krds-part="root" [attr.data-krds-state]="isRunning()?'open running':'open idle'" data-krds-layout="desktop" [attr.aria-labelledby]="id+'-title'"><ng-container [ngTemplateOutlet]="content"/></aside>
}}
<ng-template #content><div data-krds-component="tutorial-panel" data-krds-part="header"><h2 data-krds-component="tutorial-panel" data-krds-part="title" [id]="id+'-title'">따라하기</h2><button type="button" data-krds-component="tutorial-panel" data-krds-part="close" (click)="setOpen(false)">튜토리얼 닫기</button></div>
 <div role="tablist" aria-label="지원 패널" data-krds-component="tutorial-panel" data-krds-part="tabs" [id]="id+'-tabs'" (keydown)="moveTab($event)"><button type="button" role="tab" data-krds-component="tutorial-panel" data-krds-part="tab" [id]="id+'-help-tab'" [attr.aria-controls]="id+'-help'" [attr.aria-selected]="panelValue()==='help'" [attr.data-krds-state]="panelValue()==='help'?'selected':''" (click)="selectPanel('help')">도움말</button><button type="button" role="tab" data-krds-component="tutorial-panel" data-krds-part="tab" [id]="id+'-tutorial-tab'" [attr.aria-controls]="id+'-tutorial'" [attr.aria-selected]="panelValue()==='tutorial'" [attr.data-krds-state]="panelValue()==='tutorial'?'selected':''" (click)="selectPanel('tutorial')">튜토리얼</button></div>
 <section role="tabpanel" [id]="id+'-help'" [attr.aria-labelledby]="id+'-help-tab'" [hidden]="panelValue()!=='help'"><ng-container [ngTemplateOutlet]="help"/></section>
 <section role="tabpanel" [id]="id+'-tutorial'" [attr.aria-labelledby]="id+'-tutorial-tab'" [hidden]="panelValue()!=='tutorial'"><ng-container [ngTemplateOutlet]="tutorial"/></section>
 @if(isRunning()){<button data-krds-component="tutorial-panel" data-krds-part="stop" type="button" (click)="stopRun()">따라하기 중지</button>}
</ng-template>
<ng-template #help><ng-content select="[help-content]"><p>도움말을 확인하세요.</p></ng-content></ng-template>
<ng-template #tutorial>
 @if(showStart){<button type="button" data-krds-component="tutorial-panel" data-krds-part="start" [id]="startActionId||id+'-start'" [disabled]="isRunning()||!availableTask()" (click)="startTask()">따라하기 시작</button>}
 @if(viewTask()){<button type="button" data-krds-component="tutorial-panel" data-krds-part="back" (click)="overview()">작업 목록</button>}
 <ul data-krds-component="tutorial-panel" data-krds-part="task-list">@for(task of visibleTasks();track task.id){<li data-krds-component="tutorial-panel" data-krds-part="task"><details [open]="activeTaskId===task.id">
  <summary data-krds-component="tutorial-panel" data-krds-part="task-toggle" [id]="id+'-'+task.id+'-disclosure'" (click)="$event.preventDefault();toggleTask(task.id)">{{task.title}}</summary>
  <ol data-krds-component="tutorial-panel" data-krds-part="step-list">@for(step of task.steps;track step.id){<li [attr.data-krds-state]="activeStepId===step.id?'active-step':''"><button type="button" data-krds-component="tutorial-panel" data-krds-part="step" [attr.data-krds-state]="activeStepId===step.id?'current':''" [attr.aria-current]="activeStepId===step.id?'step':null" (click)="selectStep(task.id,step.id)">{{step.title}}</button><p>{{step.instruction}}</p></li>}</ol>
 </details></li>}</ul>
</ng-template>
`})
export class TutorialPanel extends CatalogOpen implements OnDestroy {
 @Input() id=inject(CatalogIds).allocate('tutorial');@Input() tasks:TutorialPanelContract['tasks']=[];@Input() activeTaskId:string|null=null;@Input() activeStepId:string|null=null;@Input() running:boolean|undefined;@Input() defaultRunning:boolean|undefined;@Input() activePanel:'help'|'tutorial'|undefined;@Input() defaultActivePanel:'help'|'tutorial'|undefined;@Input() startActionId='';@Input() fallbackFocusId='';@Input({transform:booleanAttribute}) showStart=true;
 @Output() readonly start=new EventEmitter<TutorialStartDetails>();@Output() readonly taskChange=new EventEmitter<{id:string|null}>();@Output() readonly stepChange=new EventEmitter<{id:string|null}>();@Output() readonly activePanelChange=new EventEmitter<{value:'help'|'tutorial'}>();@Output() readonly stop=new EventEmitter<TutorialStopDetails>();
 @ViewChild(NativeLayer) layer?:NativeLayer;@ViewChild('wide') wide?:ElementRef<HTMLElement>;protected override initialOpen=true;readonly narrow=signal(false);
 private readonly runningState=new OwnedState<boolean>();private readonly panelState=new OwnedState<'help'|'tutorial'>();private readonly document=inject(KRDS_ENVIRONMENT).document;private readonly element=inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;private media:MediaQueryList|undefined;private mutation:MutationObserver|undefined;private previousOpen=false;private pendingStop=false;private pendingStart:TutorialStartDetails|null=null;private startSource:HTMLElement|null=null;private trail:OpenerTrail|null=null;private pendingBackTask:string|null=null;private queued=false;private destroyed=false;
 private readonly resize=()=>this.narrow.set(this.media?.matches??false);private readonly focusChanged=(event:FocusEvent)=>{if(this.pendingStart&&!this.acceptedStart()&&event.target!==this.startSource&&!this.panelElement()?.contains(event.target as Node))this.pendingStart=null;};
 constructor(){super();this.media=this.document.defaultView?.matchMedia?.('(max-width:767px)');this.resize();this.initialOpen=!this.narrow();this.media?.addEventListener('change',this.resize);this.document.addEventListener('focusin',this.focusChanged);const Observer=this.document.defaultView?.MutationObserver;if(Observer){this.mutation=new Observer(()=>{if(this.pendingStop)this.schedule();});this.mutation.observe(this.document.body,{childList:true,subtree:true});}afterEveryRender(()=>{if(this.pendingStop&&this.running!==undefined&&this.isRunning())this.pendingStop=false;this.schedule();});}
 private schedule():void{if(this.queued||this.destroyed)return;this.queued=true;queueMicrotask(()=>{this.queued=false;if(!this.destroyed)this.reconcile();});}
 private panelElement():HTMLElement|undefined{return this.narrow()?this.layer?.element:this.wide?.nativeElement;}
 private reconciled=false;
 private reconcile():void{
  const atMount=!this.reconciled;this.reconciled=true;
  const open=this.isOpen(),panel=this.panelElement();if(open&&!this.previousOpen){this.capture();if(!this.pendingStop&&!(atMount&&!this.narrow()))panel?.focus();}else if(!open&&this.previousOpen){this.layer?.closeForOwner();if(!this.pendingStop)this.restore(false);}
  if(this.pendingStop&&!this.isRunning()&&!hasActiveCoach(this.document,this.startActionId)){this.pendingStop=false;this.pendingStart=null;if(!open)this.layer?.closeForOwner();this.restore(true);}
  if(this.pendingStart&&this.acceptedStart()){this.pendingStart=null;if(open)panel?.focus();}
  if(this.pendingBackTask&&!this.viewTask()){const target=this.document.getElementById(this.id+'-'+this.pendingBackTask+'-disclosure');if(usable(target)){this.pendingBackTask=null;target.focus();}}
  this.previousOpen=open;
 }
 private capture():void{const active=this.document.activeElement as HTMLElement|null;if(usable(active)&&active!==this.document.body&&!this.panelElement()?.contains(active)){this.trail=traceOpener(active);}}
 private restore(stop:boolean,destroying=false):void{const candidates=[stop?this.document.getElementById(this.startActionId):null,this.document.getElementById(this.id+'-opener'),this.document.getElementById(this.fallbackFocusId),this.trail?.opener,...this.trail?.ancestors??[]].filter(node=>!destroying||!node||!this.element.contains(node));restoreCatalogFocus(this.document,candidates);}
 override ngOnInit():void{super.ngOnInit();this.check();}override ngOnChanges():void{super.ngOnChanges();this.check();if(this.pendingStart&&(this.activeTaskId!==null&&this.activeTaskId!==this.pendingStart.taskId||this.activeStepId!==null&&this.activeStepId!==this.pendingStart.stepId))this.pendingStart=null;}
 private check():void{this.runningState.initialize(this.running,this.defaultRunning,false);this.panelState.initialize(this.activePanel,this.defaultActivePanel,'tutorial');}
 isRunning():boolean{return this.runningState.current(this.running);}panelValue():'help'|'tutorial'{return this.panelState.current(this.activePanel);}
 override setOpen(open:boolean):void{if(!open)this.pendingStart=null;else this.capture();super.setOpen(open);}
 moveTab(event:KeyboardEvent):void{if(event.defaultPrevented||event.isComposing||!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;const tabs=[...(event.currentTarget as HTMLElement).querySelectorAll<HTMLButtonElement>('[role="tab"]')];const index=tabs.indexOf(event.target as HTMLButtonElement);if(index<0)return;event.preventDefault();tabs[event.key==='Home'?0:event.key==='End'?tabs.length-1:(index+(event.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length]?.focus();}
 selectPanel(value:string):void{if(value!=='help'&&value!=='tutorial')return;this.pendingStart=null;this.panelState.request(this.activePanel,value,next=>this.activePanelChange.emit({value:next}));}
 currentStep():TutorialStep|undefined{return this.tasks.find(task=>task.id===this.activeTaskId)?.steps.find(step=>step.id===this.activeStepId);}
 visibleTasks():TutorialPanelContract['tasks']{return this.viewTask()?this.tasks.filter(task=>task.id===this.viewTask()):this.tasks;}
 viewTask():string|null{return this.activeStepId===null?null:this.activeTaskId;}
 availableTask():TutorialPanelContract['tasks'][number]|undefined{return this.tasks.find(task=>task.id===this.activeTaskId&&task.steps.length)??this.tasks.find(task=>task.steps.length);}
 toggleTask(id:string):void{this.pendingStart=null;this.pendingBackTask=null;this.taskChange.emit({id:this.activeTaskId===id?null:id});}overview():void{this.pendingStart=null;this.pendingBackTask=this.viewTask();this.taskChange.emit({id:null});}
 selectStep(taskId:string,stepId:string):void{this.pendingStart=null;this.pendingBackTask=null;if(taskId!==this.activeTaskId)this.taskChange.emit({id:taskId});if(stepId!==this.activeStepId)this.stepChange.emit({id:stepId});}
 private acceptedStart():boolean{return !!this.pendingStart&&this.isRunning()&&this.activeTaskId===this.pendingStart.taskId&&this.activeStepId===this.pendingStart.stepId;}
 startTask():void{if(this.isRunning())return;const task=this.availableTask();const step=task?.steps.find(step=>step.id===this.activeStepId)??task?.steps[0];if(!task||!step)return;if(this.pendingStart?.taskId===task.id&&this.pendingStart.stepId===step.id)return;this.capture();this.startSource=this.document.activeElement as HTMLElement|null;this.pendingStart={taskId:task.id,stepId:step.id};if(this.running===undefined)this.runningState.local.set(true);this.start.emit(this.pendingStart);}
 private stopTransaction(details:TutorialStopDetails):void{if(this.pendingStop)return;this.pendingStop=true;this.pendingStart=null;if(this.running===undefined)this.runningState.local.set(false);if(this.activePanel===undefined)this.panelState.local.set('tutorial');if(this.open===undefined)this.visibility.local.set(true);this.stop.emit(details);this.schedule();}
 stopRun():void{if(!this.isRunning())return;this.stopTransaction({reason:'stop',running:false,returnTo:{panel:'tutorial',open:true,startActionId:this.startActionId}});}
 requestStop(details:TutorialStopDetails):void{this.stopTransaction(details);}
 ngOnDestroy():void{this.destroyed=true;this.pendingStart=null;this.media?.removeEventListener('change',this.resize);this.document.removeEventListener('focusin',this.focusChanged);this.mutation?.disconnect();this.layer?.closeForOwner();if(this.previousOpen||this.pendingStop)this.restore(this.pendingStop,true);}
}
