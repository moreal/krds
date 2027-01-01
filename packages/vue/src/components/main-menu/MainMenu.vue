<script setup lang="ts" generic="const Id extends string, const Current extends string, const Expanded extends string">
import { computed, ref, useId, nextTick, onMounted, onUnmounted, watchEffect, watch } from 'vue';
import type { MainMenuContract, MainMenuIds, NavigationItem } from '@unofficial-krds/contracts';
import { useOwned, uniqueIds } from '../catalog-state';
import { useLayer } from '../catalog-layer';
import { restore } from '../modal/stack';
import MainMenuBranch from './MainMenuBranch.vue';
import { useHostOwnsMobileTrigger } from './host-trigger';
const p = withDefaults(defineProps<MainMenuContract & /* @vue-ignore */ MainMenuIds<Id, Current, Expanded>>(), { mobileOpen: undefined, defaultMobileOpen: undefined });
const emit = defineEmits<{
    expandedChange: [
        detail: {
            id: string | null;
        }
    ];
    mobileOpenChange: [
        detail: {
            open: boolean;
        }
    ];
    queryChange: [
        detail: {
            value: string;
        }
    ];
}>();
const expanded = useOwned<string | null>(() => p.expandedId, () => p.defaultExpandedId, null, id => emit('expandedChange', { id }));
const mobile = useOwned(() => p.mobileOpen, () => p.defaultMobileOpen, false, open => emit('mobileOpenChange', { open }));
const id = useId(), root = ref<HTMLElement>(), panel = ref<HTMLElement>(), narrow = ref(false);
const hostOwnsMobileTrigger = useHostOwnsMobileTrigger();
let pendingReturn: { expected: string | null; triggerId: string; initiator: Element | null } | undefined;
let media: MediaQueryList | undefined;
const mobileLayerOpen = computed(() => narrow.value && mobile.value.value);
let opener: HTMLElement | null = null;
useLayer(mobileLayerOpen, panel, panel, () => mobile.request(false), () => restore(document, opener, p.mobileTriggerId), true, undefined, () => { opener = document.activeElement instanceof HTMLElement ? document.activeElement : null; });
function findPath(items: readonly import('@unofficial-krds/contracts').NavigationItem[], key: string | null): string[] {
    for (const item of items) {
        if (item.id === key)
            return [item.id];
        const child = findPath(item.children ?? [], key);
        if (child.length)
            return [item.id, ...child];
    }
    return [];
}
const path = computed(() => findPath(p.items, expanded.value.value));
const context = computed(() => {
    let items: readonly NavigationItem[] = p.items;
    let label: string | undefined;
    let description: string | undefined;
    for (const ancestorId of path.value.slice(0, -2)) {
        const ancestor = items.find(item => item.id === ancestorId);
        label = ancestor?.label;
        description = ancestor?.description;
        items = ancestor?.children ?? [];
    }
    return { items, label, description };
});
watch(() => context.value.items, () => {
    if (typeof document === 'undefined')
        return;
    const active = document.activeElement;
    if (!(active instanceof HTMLElement))
        return;
    const scope = root.value?.contains(active) ? root.value : active.closest<HTMLElement>('[data-krds-component="main-menu"][data-krds-part="mobile-content"]');
    if (!scope)
        return;
    const activeId = active.id;
    void nextTick(() => {
        if (!scope.isConnected || active.isConnected)
            return;
        const replacement = activeId ? document.getElementById(activeId) : null;
        const target = replacement && scope.contains(replacement) && replacement.getClientRects().length ? replacement : scope.querySelector<HTMLElement>('[data-krds-part="back"]');
        target?.focus();
    });
}, { flush: 'pre' });
function toggle(key: string) {
    pendingReturn = undefined;
    if (expanded.value.value === key)
        expanded.request(path.value.at(-2) ?? null);
    else
        expanded.request(key);
}
function responsive() {
    const hadFocus = Boolean(root.value?.contains(document.activeElement));
    narrow.value = media?.matches ?? false;
    if (hadFocus && narrow.value)
        void nextTick(() => root.value?.querySelector<HTMLButtonElement>('[data-krds-part="mobile-trigger"]')?.focus());
}
onMounted(() => { media = matchMedia('(max-width: 767px)'); responsive(); media.addEventListener('change', responsive); });
onUnmounted(() => { pendingReturn = undefined; media?.removeEventListener('change', responsive); });
watchEffect(() => { for (const value of [p.label, p.mobileTriggerId, p.mobileTriggerLabel])
    if (value !== undefined && !value.trim())
        throw new TypeError('Navigation identifiers and labels must be nonempty'); });
uniqueIds(p.items);
function close(e: KeyboardEvent) {
    if (e.key !== 'Escape' || e.isComposing || e.defaultPrevented || expanded.value.value === null)
        return;
    e.preventDefault();
    pendingReturn = { expected: null, triggerId: `${id}-${path.value[0]}`, initiator: document.activeElement };
    expanded.request(null);
}
function mobileBack() {
    const previous = expanded.value.value;
    const next = path.value.at(-2) ?? null;
    pendingReturn = { expected: next, triggerId: `${id}-${previous}`, initiator: document.activeElement };
    expanded.request(next);
}
// A desktop dropdown closes on a press outside the menu (component_03_02 L1303–1306).
watch(() => !narrow.value && expanded.value.value !== null && root.value, (nav, _, onCleanup) => {
    if (!nav)
        return;
    const outside = (e: PointerEvent) => {
        if (!nav.contains(e.target as Node))
            expanded.request(null);
    };
    nav.ownerDocument.addEventListener('pointerdown', outside);
    onCleanup(() => nav.ownerDocument.removeEventListener('pointerdown', outside));
}, { immediate: true });
watch(expanded.value, value => {
    const request = pendingReturn;
    pendingReturn = undefined;
    if (!request || value !== request.expected || document.activeElement !== request.initiator)
        return;
    void nextTick(() => {
        if (root.value?.isConnected)
            document.getElementById(request.triggerId)?.focus();
    });
}, { flush: 'pre' });
</script>
<template>
<nav ref="root" data-krds-component="main-menu" data-krds-part="root" data-krds-state="" :aria-label="label??'메인 메뉴'" :data-krds-layout="narrow?'mobile':'desktop'" @keydown="close">
<template v-if="!hostOwnsMobileTrigger">
<template v-if="$slots['mobile-trigger']">
<slot v-if="narrow" name="mobile-trigger" :open="mobile.value.value" :open-menu="()=>mobile.request(true)"/>
</template>
<button v-else :id="mobileTriggerId" type="button" data-krds-component="main-menu" data-krds-part="mobile-trigger" data-krds-state="" :hidden="!narrow" :aria-expanded="mobile.value.value" :aria-controls="`${id}-mobile`" @click="mobile.request(true)">{{mobileTriggerLabel??'전체메뉴'}}</button>
</template>
<template v-if="!narrow">
<label v-if="query!==undefined">찾고자 하는 메뉴명 입력<input type="search" placeholder="찾고자 하는 메뉴명을 입력해 주세요" data-krds-component="main-menu" data-krds-part="search" data-krds-state="" :value="query" @input="emit('queryChange',{value:($event.target as HTMLInputElement).value})"/>
</label>
<button v-if="context.label" type="button" data-krds-component="main-menu" data-krds-part="back" data-krds-state="" @click="mobileBack">이전화면</button>
<h3 v-if="context.label" data-krds-component="main-menu" data-krds-part="submenu-title" data-krds-state="">{{context.label}}</h3>
<p v-if="context.label&&context.description" data-krds-component="main-menu" data-krds-part="description" data-krds-state="">{{context.description}}</p>
<ul data-krds-component="main-menu" data-krds-part="list" data-krds-state="">
<MainMenuBranch v-for="item in context.items" :key="item.id" :item="item" :current-id="currentId" :path="path" :prefix="id" @toggle="toggle"/>
</ul>
</template>
<Teleport v-if="mobileLayerOpen" to="body">
<div ref="panel" :id="`${id}-mobile`" role="dialog" aria-modal="true" :aria-label="label??'메인 메뉴'" tabindex="-1" data-krds-component="main-menu" data-krds-part="mobile-content" data-krds-state="mobile-open">
<button type="button" data-krds-component="main-menu" data-krds-part="close" data-krds-state="" @click="mobile.request(false)">전체메뉴 닫기</button>
<button type="button" data-krds-component="main-menu" data-krds-part="back" data-krds-state="" :hidden="!expanded.value.value" @click="mobileBack">이전화면</button>
<label v-if="query!==undefined">찾고자 하는 메뉴명 입력<input type="search" placeholder="찾고자 하는 메뉴명을 입력해 주세요" data-krds-component="main-menu" data-krds-part="search" data-krds-state="" :value="query" @input="emit('queryChange',{value:($event.target as HTMLInputElement).value})"/>
</label>
<h3 v-if="context.label" data-krds-component="main-menu" data-krds-part="submenu-title" data-krds-state="">{{context.label}}</h3>
<p v-if="context.label&&context.description" data-krds-component="main-menu" data-krds-part="description" data-krds-state="">{{context.description}}</p>
<ul data-krds-component="main-menu" data-krds-part="list" data-krds-state="">
<MainMenuBranch v-for="item in context.items" :key="item.id" :item="item" :current-id="currentId" :path="path" :prefix="id" @toggle="toggle"/>
</ul>
</div>
</Teleport>
</nav>
</template>
