import type { JSX } from '@solidjs/web';
import { StructuredList } from '@unofficial-krds/solid/structured-list';
import type { PatternCard } from '../content';
const line='#cdd1d5',text='#8a949e',primary='#256ef4',danger='#de3412',surface='#ffffff';
const bar=(x:number,y:number,width:number,fill=line,height=6)=>`<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="3" fill="${fill}"/>`;
const box=(x:number,y:number,width:number,height:number,stroke=line)=>`<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="4" fill="${surface}" stroke="${stroke}" stroke-width="2"/>`;
const screens:Record<string,string>={
 'form-errors':bar(60,22,50,text)+box(60,34,200,24,danger)+bar(60,64,90,danger)+bar(60,84,50,text)+box(60,96,14,14)+bar(82,100,60)+box(160,96,14,14)+bar(182,100,60)+bar(60,124,64,primary,18),
 'search-results':box(40,18,170,22)+bar(218,18,62,primary,22)+[0,1,2].map(row=>box(40,50+row*26,240,20)+bar(50,57+row*26,110+row*18,text)).join('')+[0,1,2,3].map(page=>bar(126+page*18,134,12,page?line:primary,12)).join(''),
 consent:box(50,18,14,14,primary)+bar(72,22,150)+box(50,42,14,14)+bar(72,46,120)+box(80,62,160,80,text)+bar(94,76,80,text)+bar(94,92,110)+bar(146,116,36,line,16)+bar(190,116,36,primary,16),
 'service-layout':box(40,14,240,132)+bar(52,24,40,primary,8)+bar(190,25,20)+bar(216,25,20)+bar(242,25,20)+bar(41,42,238,line,2)+bar(52,56,90,text,8)+bar(52,74,190)+bar(52,86,160)+bar(41,108,238,'#e6e8ea',37)+bar(52,120,50,text)+bar(52,132,120),
};
const screen=(id:string)=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 160"><rect width="320" height="160" fill="#f4f5f6"/>${screens[id]??''}</svg>`)}`;
export function PatternCards(props:{items:PatternCard[]}):JSX.Element {
 return <div class="docs-patterns"><StructuredList columns={[{id:'description',label:'하는 일'},{id:'components',label:'사용한 컴포넌트'}]} items={props.items.map(({id,title,href,description,components})=>({id,title,href,image:{src:screen(id),alt:''},metadata:{description,components}}))} /></div>;
}
