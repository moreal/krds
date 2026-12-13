import {isPlatformBrowser} from '@angular/common';
import {Directive,Input,Output,EventEmitter,ElementRef,inject,afterEveryRender,PLATFORM_ID,type OnDestroy} from '@angular/core';
import {focusables,KRDS_ENVIRONMENT,usable} from './behavior';
import {restoreCatalogFocus,traceOpener,type OpenerTrail} from './catalog-focus';
import {ModalLayer} from './modal-stack';
type LayerShell='dimmed-wrapper'|'modal-root'|'element';
type LayerExit='dismiss'|'silent'|'view-destroyed';
const markOpenPart=(element:HTMLElement,component:string,part:string):void=>{for(const [name,value] of [['data-krds-component',component],['data-krds-part',part],['data-krds-state','open']])element.setAttribute(name,value);};
@Directive({selector:'[krdsLayer]',standalone:true,host:{'[attr.open]':'renderOpen() && native ? "" : null','[attr.aria-modal]':'renderOpen() ? "true" : null','(cancel)':'cancel($event)'}})
export class NativeLayer implements OnDestroy {
 @Input() krdsLayer=false;@Input() layerRootComponent='';@Input() layerReturnId='';@Input() layerFallbackId='';@Input() layerInitialId='';@Input() layerRestore=true;@Input() layerEntryFocus=true;@Input() layerDismissOnOutside=false;@Input() layerShell:LayerShell='dimmed-wrapper';@Input() layerOpenerOnCreate=false;
 @Output() readonly layerClose=new EventEmitter<void>();@Output() readonly layerOutside=new EventEmitter<void>();
 readonly element=inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;readonly native=this.element.tagName==='DIALOG';
 private readonly document=inject(KRDS_ENVIRONMENT).document;private readonly browser=isPlatformBrowser(inject(PLATFORM_ID));
 private layer:ModalLayer|null=null;private active=false;private rendered=false;private failedSignature:string|null=null;
 private trail:OpenerTrail|null=null;
 private wrapper:HTMLDivElement|null=null;private outsidePointer:number|null=null;private placeholder:Comment|null=null;private origin:HTMLElement|null=null;private priorDir:string|null=null;private theme:Map<string,string>|null=null;
 constructor(){afterEveryRender({write:()=>this.sync()});}
 renderOpen():boolean{return this.browser?this.active:this.krdsLayer;}
 private sync():void{
  if(!this.krdsLayer){this.failedSignature=null;if(this.active)this.close('dismiss');}
  else if(!this.active&&this.failedSignature!==this.layerInitialId)this.enter();
  if(this.active)this.inheritTheme();this.rendered=true;
 }
 private enter():void{
  const active=this.document.activeElement as HTMLElement|null;this.trail=(this.rendered||this.layerOpenerOnCreate)&&usable(active)&&active!==this.document.body?traceOpener(active):null;
  this.origin=this.element.parentElement;this.placeholder=this.document.createComment('krds-layer-origin');this.element.parentNode?.insertBefore(this.placeholder,this.element);
  this.priorDir=this.element.getAttribute('dir');this.theme=new Map();this.inheritTheme();
  this.wrapper=this.buildShell();if(this.wrapper){this.wrapper.appendChild(this.element);this.document.body.appendChild(this.wrapper);}else this.document.body.appendChild(this.element);
  this.setOpenWithoutTopLayer(true);this.element.setAttribute('aria-modal','true');this.active=true;this.layer=new ModalLayer(this.document,this.wrapper??this.element,this.element,{onEscape:()=>this.layerClose.emit()});this.layer.enter();
  try{
   const first=focusables(this.element)[0];const target=this.layerInitialId?this.document.getElementById(this.layerInitialId):this.element;
   if(!target||!usable(target)||target!==this.element&&target!==first)throw new TypeError('Initial focus must identify this dialog or its first usable interactive element.');
   if(this.layerEntryFocus)target.focus();
  }catch(error){this.failedSignature=this.layerInitialId;this.close('silent');throw error;}
 }
 private buildShell():HTMLDivElement|null{
  if(this.layerShell==='element'){this.element.setAttribute('data-krds-native-layer','');return null;}
  const shell=this.document.createElement('div');shell.setAttribute('data-krds-native-layer','');let outside:HTMLElement=shell;
  if(this.layerShell==='modal-root'){markOpenPart(shell,'modal','root');shell.style.cssText='position:fixed;inset:0';outside=this.document.createElement('div');markOpenPart(outside,'modal','backdrop');shell.appendChild(outside);}
  else{if(this.layerRootComponent)markOpenPart(shell,this.layerRootComponent,'root');shell.style.cssText='position:fixed;inset:0;background:var(--krds-color-light-alpha-black50,rgba(0,0,0,.5))';}
  outside.addEventListener('pointerdown',this.outsideStart);outside.addEventListener('pointerup',this.outsideEnd);return shell;
 }
 private setOpenWithoutTopLayer(open:boolean):void{if(this.native)(this.element as HTMLDialogElement).open=open;}
 private inheritTheme():void{
  const source=this.origin;if(!source)return;const style=this.document.defaultView?.getComputedStyle(source);if(!style)return;
  for(const property of [...Array.from(style).filter(property=>property.startsWith('--krds-')),'font-family','font-size','font-weight','font-style','line-height','letter-spacing','color']){if(this.theme&&!this.theme.has(property))this.theme.set(property,this.element.style.getPropertyValue(property));this.element.style.setProperty(property,style.getPropertyValue(property));}
  this.element.setAttribute('dir',style.direction);
 }
 private detach(exit:LayerExit):void{
  this.setOpenWithoutTopLayer(false);this.element.removeAttribute('aria-modal');if(this.layerShell==='element')this.element.removeAttribute('data-krds-native-layer');
  const placeholder=this.placeholder;if(exit!=='view-destroyed'&&placeholder?.parentNode)placeholder.parentNode.insertBefore(this.element,placeholder);else this.element.remove();
  placeholder?.remove();this.placeholder=null;this.wrapper?.remove();this.wrapper=null;this.outsidePointer=null;
  if(this.priorDir===null)this.element.removeAttribute('dir');else this.element.setAttribute('dir',this.priorDir);
  for(const [property,value] of this.theme??[])value?this.element.style.setProperty(property,value):this.element.style.removeProperty(property);this.theme=null;this.origin=null;
 }
 cancel(event:Event):void{event.preventDefault();if(this.layer?.isTop())this.layerClose.emit();}
 private readonly outsideStart=(event:PointerEvent)=>{this.outsidePointer=this.layer?.isTop()&&event.button===0&&event.target===event.currentTarget?event.pointerId:null;};
 private readonly outsideEnd=(event:PointerEvent)=>{const allowed=this.layer?.isTop()&&this.outsidePointer===event.pointerId&&event.button===0&&event.target===event.currentTarget;this.outsidePointer=null;if(allowed&&this.layerDismissOnOutside)this.layerOutside.emit();};
 isActive():boolean{return this.active;}closeForOwner():void{this.close('silent');}
 private close(exit:LayerExit):void{
  if(!this.active)return;this.active=false;const result=this.layer?.leave(()=>this.detach(exit))??{wasTop:false,remaining:false};this.layer=null;
  const trail=this.trail;this.trail=null;if(exit==='silent'||!result.wasTop||!this.layerRestore)return;
  const named=this.layerReturnId?this.document.getElementById(this.layerReturnId):null;const fallback=this.layerFallbackId?this.document.getElementById(this.layerFallbackId):null;const candidates=[named,trail?.opener,fallback,...trail?.ancestors??[]];
  if(exit==='dismiss')restoreCatalogFocus(this.document,candidates);else this.restoreFocusAfterViewRemoval(candidates);
 }
 private restoreFocusAfterViewRemoval(candidates:readonly (HTMLElement|null|undefined)[]):void{const document=this.document;queueMicrotask(()=>{const active=document.activeElement;if(usable(active)&&active!==document.body)return;restoreCatalogFocus(document,candidates.filter(node=>node?.isConnected));});}
 ngOnDestroy():void{this.close('view-destroyed');}
}
