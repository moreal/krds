import { createEffect, createUniqueId, Show, untrack } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { BottomSheetContract } from '@unofficial-krds/contracts';
import { owned, stateValue } from '../../internal/catalog';
import { ModalSurface, type ComposingSurface, type ModalDismissReason } from '../modal/surface';
export interface BottomSheetProps extends BottomSheetContract { children?:JSX.Element; actions?:JSX.Element; }
export function BottomSheet(props:BottomSheetProps){
 const open=stateValue(()=>props.open,()=>props.defaultOpen,()=>false);let pendingCancel=false;
 let wasOpen=untrack(open.read);let reason:ModalDismissReason='escape';
 createEffect(open.read,current=>{if(wasOpen&&!current&&pendingCancel){pendingCancel=false;props.onCancel?.();}wasOpen=current;});
 const cancel=(reason:'close'|'escape'|'outside'|'drag')=>{if(!open.read())return;pendingCancel=true;open.request(false);props.onOpenChange?.({open:false,reason});};let start:number|undefined;let dragged=false;
 const uid=createUniqueId(),titleId=`${uid}-title`,descriptionId=`${uid}-description`;
 const surface:ComposingSurface={hosts:'bottom-sheet',ownsHeading:true,reportDismissCause:cause=>reason=cause};
 return <ModalSurface surface={surface} title={props.title} titleId={titleId} description={props.description} descriptionId={descriptionId} open={open.read()} onOpenChange={()=>cancel(reason)} initialFocusId={props.initialFocusId} returnFocusId={props.returnFocusId} closeOnOutsideClick={props.dismissOnOutside} showCloseButton={false} actions={props.actions!=null?<div {...owned('bottom-sheet','actions')}>{props.actions}</div>:undefined}><div {...owned('bottom-sheet','root',open.read()?'open':'closed')}><button type="button" {...owned('bottom-sheet','handle')} aria-label="시트 닫기" onClick={event=>{if(dragged&&event.detail!==0){dragged=false;event.preventDefault();return;}dragged=false;cancel('close');}} onPointerDown={event=>{dragged=false;start=event.clientY;event.currentTarget.setPointerCapture(event.pointerId);}} onPointerUp={event=>{if(start!==undefined&&event.clientY-start>80){dragged=true;cancel('drag');}start=undefined;if(event.currentTarget.hasPointerCapture(event.pointerId))event.currentTarget.releasePointerCapture(event.pointerId);}} onPointerCancel={()=>{start=undefined;dragged=false;}}/><div {...owned('bottom-sheet','header')}><h2 id={titleId} {...owned('bottom-sheet','title')}>{props.title}</h2><button type="button" {...owned('bottom-sheet','close')} onClick={()=>cancel('close')}>닫기</button></div><Show when={props.description!=null}><p id={descriptionId}>{props.description}</p></Show><div {...owned('bottom-sheet','body')}>{props.children}</div></div></ModalSurface>;
}
