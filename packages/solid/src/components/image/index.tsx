import { Show, createEffect, createSignal } from 'solid-js';
import type { ImageContract } from '@unofficial-krds/contracts';
import { owned, validateConfiguration } from '../../internal/catalog';
export type ImageProps=ImageContract;
export function Image(props:ImageProps){
 const [state,setState]=createSignal<''|'loaded'|'error'>('');
 const validate=()=>{if(!props.decorative&&!props.alt.trim())throw new TypeError('Meaningful images require an alternative');};
 // Configuration errors throw from render(); the effect keeps checking later changes.
 validateConfiguration(validate);
 // A new source starts a new load, so the previous load outcome no longer applies.
 createEffect(()=>props.src,()=>{setState('');},{defer:true});
 return <figure {...owned('image','figure')}><img {...owned('image','root',state())} src={props.src} alt={props.decorative?'':props.alt} width={props.width} height={props.height} srcset={props.srcset} sizes={props.sizes} loading={props.loading??'lazy'} aria-describedby={props.descriptionId} onLoad={()=>setState('loaded')} onError={()=>setState('error')}/><Show when={props.caption}><figcaption {...owned('image','caption')}>{props.caption}</figcaption></Show><Show when={state()==='error'}><span {...owned('image','description')}>이미지를 불러올 수 없습니다.</span></Show></figure>;
}
