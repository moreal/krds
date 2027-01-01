<script setup lang="ts" generic="const Id extends string, const Selected extends string">
import { computed, nextTick } from 'vue';
import { highlightSegments, metadataLabels, type StructuredListContract, type StructuredListItem, type StructuredListIds } from '@unofficial-krds/contracts';
const p = defineProps<StructuredListContract & /* @vue-ignore */ StructuredListIds<Id, Selected>>();
const emit = defineEmits<{
    toolbarAction: [
        detail: {
            id: string;
        }
    ];
}>();
const marked = (text: string) => highlightSegments(text, p.highlightTerms);
const labels = computed(() => metadataLabels(p.items));
const hasTags = computed(() => p.items.some(item => item.tags?.length));
const valueOf = (item: StructuredListItem, label: string) => item.metadata.find(entry => entry.label === label)?.value ?? '-';
function select(id: string, event: Event) {
    const control = event.target as HTMLInputElement;
    const checked = control.checked;
    if (!p.selection)
        return;
    p.selection.onChange({ ids: checked ? [...p.selection.ids, id] : p.selection.ids.filter(x => x !== id) });
    control.checked = p.selection.ids.includes(id);
    void nextTick(() => { control.checked = p.selection?.ids.includes(id) ?? false; });
}
</script>
<template>
<section data-krds-part="root" :data-krds-variant="variant??'list'" data-krds-component="structured-list" :data-krds-state="items.length?'':'empty'">
<div data-krds-part="toolbar" data-krds-component="structured-list" data-krds-state="">
<slot name="toolbar">
<button v-for="action in toolbar" :key="action.id" type="button" :disabled="action.disabled" @click="emit('toolbarAction',{id:action.id})">{{action.label}}</button>
</slot>
<button v-if="sort" type="button" @click="sort.onChange({key:sort.key,direction:sort.direction==='ascending'?'descending':'ascending'})">정렬 {{sort.direction==='ascending'?'오름차순':'내림차순'}}</button>
</div>
<div v-if="variant==='table'" data-krds-component="structured-list" data-krds-internal="table-scroll" role="region" aria-label="목록" tabindex="0">
<table data-krds-part="list" data-krds-component="structured-list" data-krds-state="">
<caption>목록</caption>
<thead>
<tr>
<th v-if="selection" scope="col">선택</th>
<th scope="col">제목</th>
<th v-for="label in labels" :key="label" scope="col">{{label}}</th>
<th v-if="hasTags" scope="col">태그</th>
<th v-if="$slots.actions" scope="col">작업</th>
</tr>
</thead>
<tbody>
<tr v-for="item in items" :key="item.id" data-krds-component="structured-list" data-krds-part="item" :data-krds-state="selection?.ids.includes(item.id)?'selected':''">
<td v-if="selection"><input type="checkbox" :data-selection-id="item.id" :aria-label="`${item.title} 선택`" :checked="selection.ids.includes(item.id)" @change="select(item.id,$event)"/></td>
<th scope="row" data-krds-component="structured-list" data-krds-part="content" data-krds-state="">
<img v-if="item.image" data-krds-component="structured-list" data-krds-part="preview" data-krds-state="" :src="item.image.src" :alt="item.image.alt"/>
<a v-if="item.href" data-krds-part="cta" :href="item.href" data-krds-component="structured-list" data-krds-state=""><template v-for="(segment,index) in marked(item.title)" :key="index"><mark v-if="segment.match" data-krds-component="structured-list" data-krds-part="mark" data-krds-state="">{{segment.text}}</mark><template v-else>{{segment.text}}</template></template></a>
<template v-else><template v-for="(segment,index) in marked(item.title)" :key="index"><mark v-if="segment.match" data-krds-component="structured-list" data-krds-part="mark" data-krds-state="">{{segment.text}}</mark><template v-else>{{segment.text}}</template></template></template>
<slot :name="item.id" :item="item"/>
</th>
<td v-for="label in labels" :key="label" data-krds-component="structured-list" data-krds-part="metadata" data-krds-state=""><template v-for="(segment,index) in marked(valueOf(item,label))" :key="index"><mark v-if="segment.match" data-krds-component="structured-list" data-krds-part="mark" data-krds-state="">{{segment.text}}</mark><template v-else>{{segment.text}}</template></template></td>
<td v-if="hasTags" data-krds-component="structured-list" data-krds-part="tags" data-krds-state=""><span v-for="tag in item.tags" :key="tag">{{tag}}</span></td>
<td v-if="$slots.actions" data-krds-component="structured-list" data-krds-part="actions" data-krds-state=""><slot name="actions" :item="item"/></td>
</tr>
</tbody>
</table>
</div>
<ul v-else data-krds-part="list" data-krds-component="structured-list" data-krds-state="">
<li v-for="item in items" :key="item.id" data-krds-part="item" :data-krds-state="selection?.ids.includes(item.id)?'selected':''" data-krds-component="structured-list">
<img v-if="item.image" data-krds-component="structured-list" data-krds-part="preview" data-krds-state="" :src="item.image.src" :alt="item.image.alt"/>
<div data-krds-component="structured-list" data-krds-part="content" data-krds-state="">
<h3>
<a v-if="item.href" data-krds-part="cta" :href="item.href" data-krds-component="structured-list" data-krds-state=""><template v-for="(segment,index) in marked(item.title)" :key="index"><mark v-if="segment.match" data-krds-component="structured-list" data-krds-part="mark" data-krds-state="">{{segment.text}}</mark><template v-else>{{segment.text}}</template></template></a>
<template v-else><template v-for="(segment,index) in marked(item.title)" :key="index"><mark v-if="segment.match" data-krds-component="structured-list" data-krds-part="mark" data-krds-state="">{{segment.text}}</mark><template v-else>{{segment.text}}</template></template></template>
</h3>
<dl data-krds-part="metadata" data-krds-component="structured-list" data-krds-state="">
<div v-for="entry in item.metadata" :key="entry.label">
<dt>{{entry.label}}</dt>
<dd><template v-if="entry.value==null">-</template><template v-else><template v-for="(segment,index) in marked(entry.value)" :key="index"><mark v-if="segment.match" data-krds-component="structured-list" data-krds-part="mark" data-krds-state="">{{segment.text}}</mark><template v-else>{{segment.text}}</template></template></template></dd>
</div>
</dl>
<div data-krds-part="tags" data-krds-component="structured-list" data-krds-state="">
<span v-for="tag in item.tags" :key="tag">{{tag}}</span>
</div>
<slot :name="item.id" :item="item"/>
</div>
<input v-if="selection" type="checkbox" :data-selection-id="item.id" :aria-label="`${item.title} 선택`" :checked="selection.ids.includes(item.id)" @change="select(item.id,$event)"/>
<div v-if="$slots.actions" data-krds-part="actions" data-krds-component="structured-list" data-krds-state="">
<slot name="actions" :item="item"/>
</div>
</li>
</ul>
<p v-if="!items.length" role="status">조회 결과가 없습니다.</p>
<div v-if="$slots.pagination" data-krds-part="pagination" data-krds-component="structured-list" data-krds-state="">
<slot name="pagination"/>
</div>
</section>
</template>
