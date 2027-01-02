import { createSignal, onSettled } from 'solid-js';
import { Button } from '@unofficial-krds/solid/button';
import { Link } from '@unofficial-krds/solid/link';
export function LostPage() {
 const [ready,setReady]=createSignal(false);
 onSettled(()=>{setReady(true);});
 return <div class="docs-lost"><div class="docs-actions"><Link href="/krds/components/" label="컴포넌트 목록" appearance="emphasis" /><Button variant="secondary" size="large" disabled={!ready()} onClick={()=>document.getElementById('docs-search-trigger')?.click()}>문서 검색</Button></div><p><Link href="/krds/" label="홈으로" /></p></div>;
}
