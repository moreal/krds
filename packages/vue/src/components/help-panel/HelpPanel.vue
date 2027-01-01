<script setup lang="ts" generic="const Id extends string, const Used extends string">
import { computed, ref, useId, nextTick, watch, onMounted } from 'vue';
import type { HelpPanelContract, HelpPanelIds } from '@unofficial-krds/contracts';
import { useOwned } from '../catalog-state';
import { useLayer } from '../catalog-layer';
import { restore, canFocus } from '../modal/stack';
const p = withDefaults(defineProps<HelpPanelContract & {
    restoreDelegated?: boolean;
    openerId?: string;
    hideOpener?: boolean;
    hideTopicTriggers?: boolean;
} & /* @vue-ignore */ HelpPanelIds<Id, Used>>(), { open: undefined, defaultOpen: undefined });
const emit = defineEmits<{
    openChange: [
        detail: {
            open: boolean;
        }
    ];
    topicChange: [
        detail: {
            id: string | null;
        }
    ];
}>();
const state = useOwned(() => p.open, () => p.defaultOpen, true, open => emit('openChange', { open }));
const selected = useOwned<string | null>(() => p.selectedTopicId, () => p.defaultSelectedTopicId, null, id => emit('topicChange', { id }));
const topic = computed(() => p.topics.find(x => x.id === selected.value.value));
const id = useId();
const portal = ref<HTMLElement>(), dialog = ref<HTMLElement>(), opener = ref<HTMLButtonElement>();
let initiating: HTMLElement | null = null;
let ancestors: HTMLElement[] = [];
function returned() {
    if (p.restoreDelegated)
        return;
    const fallback = p.fallbackFocusId ? document.getElementById(p.fallbackFocusId) : null;
    const candidate = [opener.value, fallback, initiating, ...ancestors].find(canFocus);
    restore(document, candidate ?? null);
}
onMounted(() => {
    if (p.open === undefined && p.defaultOpen === undefined)
        state.commit(!matchMedia('(max-width: 767px)').matches);
});
const layer = useLayer(state.value, portal, dialog, () => state.request(false), returned);
function carryFocusIntoSwappedRoot() {
    const previous = dialog.value, active = document.activeElement;
    if (!previous || !active || active === previous || !previous.contains(active))
        return;
    const index = Array.from(previous.querySelectorAll('*')).indexOf(active);
    void nextTick(() => {
        const next = dialog.value;
        if (!next || next === previous || active.isConnected)
            return;
        next.querySelectorAll<HTMLElement>('*')[index]?.focus();
    });
}
watch(layer.narrow, carryFocusIntoSwappedRoot, { flush: 'pre' });
function choose(key: string, event?: Event) {
    const source = event?.currentTarget;
    if (source instanceof HTMLElement && !dialog.value?.contains(source)) {
        initiating = source;
        ancestors = [];
        for (let parent = source.parentElement; parent; parent = parent.parentElement)
            ancestors.push(parent);
    }
    selected.request(key);
    state.request(true);
    void nextTick(() => dialog.value?.focus());
}
function back() {
    selected.request(null);
    void nextTick(() => dialog.value?.focus());
}
</script>
<template>
<div data-krds-host-shell="help-panel" :data-krds-state="state.value.value?'open':'closed'" :data-krds-mode="mode??'help'">
<button ref="opener" :id="openerId??`${id}-opener`" v-if="!hideOpener" type="button" data-krds-part="opener" :aria-expanded="state.value.value" :aria-controls="id" @click="state.request(true)" data-krds-component="help-panel" data-krds-state="">도움말</button>
<template v-if="!hideTopicTriggers">
<button v-for="item in topics" :key="item.id" type="button" data-krds-part="topic-trigger" data-krds-state="" @click="choose(item.id,$event)" data-krds-component="help-panel">{{item.title}} 도움말</button>
</template>
<Teleport to="body" :disabled="!layer.narrow.value">
<div v-if="state.value.value" ref="portal">
<component :is="layer.narrow.value?'div':'aside'" ref="dialog" :id="id" tabindex="-1" :role="layer.narrow.value?'dialog':'complementary'" :aria-modal="layer.narrow.value?'true':undefined" :aria-labelledby="`${id}-title`" data-krds-part="root" data-krds-component="help-panel" :data-krds-state="layer.narrow.value?'open modal':'open'" :data-krds-layout="layer.narrow.value?'narrow-modal':'desktop'">
<div data-krds-part="header" data-krds-component="help-panel" data-krds-state="">
<h2 :id="`${id}-title`" data-krds-part="title" data-krds-component="help-panel" data-krds-state="">도움말</h2>
<slot name="tabs"/>
<button type="button" data-krds-part="close" @click="state.request(false)" data-krds-component="help-panel" data-krds-state="">도움말 접어두기</button>
</div>
<div data-krds-part="body" data-krds-state="" data-krds-component="help-panel">
<article v-if="topic">
<h3>{{topic.title}}</h3>
<p>{{topic.content}}</p>
<ul data-krds-part="related" data-krds-component="help-panel" data-krds-state="">
<li v-for="link in topic.relatedLinks" :key="link.href">
<a :href="link.href" target="_blank" rel="noopener noreferrer">{{link.label}} (새 창 열림)</a>
</li>
</ul>
<button type="button" @click="back">이전으로 돌아가기</button>
</article>
<ul v-else>
<li v-for="item in topics" :key="item.id">
<button type="button" @click="choose(item.id,$event)">{{item.title}}</button>
</li>
</ul>
<slot :topic="topic"/>
</div>
</component>
</div>
</Teleport>
</div>
</template>
