import { untrack } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { HiddenText, VisuallyHiddenContract } from '@unofficial-krds/contracts';
import { owned } from '../../internal/catalog';
export type VisuallyHiddenProps=VisuallyHiddenContract&(
 |{variant?:'text'|'aria-association';surrogate?:never;control?:never}&HiddenText<JSX.Element>
 |{variant:'interactive-overlay';children?:JSX.Element;surrogate?:JSX.Element;control:(attributes:JSX.InputHTMLAttributes<HTMLInputElement>)=>JSX.Element}
);
export function VisuallyHidden(props:VisuallyHiddenProps){
 untrack(()=>{if(props.variant==='interactive-overlay'&&!props.control)throw new TypeError('Interactive overlay requires an actual native input render slot');});
 return <span id={props.id} lang={props.lang} {...owned('visually-hidden','root',props.variant??'text')} data-krds-variant={props.variant??'text'} style={props.variant==='interactive-overlay'?{position:'relative',display:'inline-block'}:{position:'absolute',width:'1px',height:'1px',padding:'0',margin:'-1px',overflow:'hidden',clip:'rect(0,0,0,0)','white-space':'nowrap','border-width':'0'}}>{props.variant==='interactive-overlay'?<>{props.control?.({...owned('visually-hidden','overlay-control'),tabindex:0})}<span {...owned('visually-hidden','visible-surrogate')} aria-hidden="true">{props.surrogate}</span></>:props.content??props.children}</span>;
}
