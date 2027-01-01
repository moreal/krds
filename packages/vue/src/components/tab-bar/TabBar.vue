<script setup lang="ts" generic="const Id extends string, const Current extends string">
import { watchEffect } from 'vue';
import type { TabBarContract, TabBarIds } from '@unofficial-krds/contracts';
const p = defineProps<TabBarContract & /* @vue-ignore */ TabBarIds<Id, Current>>();
const iconPaths: Record<string, string> = { home: 'M3 10 12 3l9 7v11h-6v-7H9v7H3Z', document: 'M6 3h9l4 4v14H6Zm9 0v5h4M9 12h7M9 16h7', person: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-3a8 8 0 0 1 16 0v3', help: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM9 9a3 3 0 1 1 5 2c-2 1-2 2-2 3m0 3v1', search: 'M18 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 6 6 6' };
function iconName(item: TabBarContract['items'][number]) { return item.id === p.currentId ? item.currentIcon ?? item.icon : item.icon; }
function iconPath(item: TabBarContract['items'][number]) { return iconPaths[iconName(item).replace(/-(filled|active)$/, '')]; }
watchEffect(() => {
    if (p.items.length + (p.menuAction ? 1 : 0) > 5)
        throw new RangeError('Tab bar supports up to five total items');
});
</script>
<template>
<nav style="position:fixed;inset-inline:0;bottom:0;z-index:50" aria-label="주요 화면" data-krds-part="root" data-krds-component="tab-bar" data-krds-state="">
<ul data-krds-part="list" data-krds-component="tab-bar" data-krds-state="">
<li v-for="item in items" :key="item.id" data-krds-part="item" :data-krds-state="item.id===currentId?'current':''" data-krds-component="tab-bar">
<a data-krds-part="link" :href="item.href" :aria-current="item.id===currentId?'page':undefined" data-krds-state="" data-krds-component="tab-bar">
<span v-if="item.id===currentId" data-krds-component="tab-bar" data-krds-part="indicator" data-krds-state="" aria-hidden="true">•</span>
<span data-krds-component="tab-bar" data-krds-part="icon" data-krds-state="" aria-hidden="true">
<slot name="icon" :item="item">
<svg v-if="iconPath(item)" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" tabindex="-1" aria-hidden="true"><path :d="iconPath(item)"/></svg>
<span v-else>{{iconName(item)}}</span>
</slot>
</span>
<span data-krds-part="label" data-krds-component="tab-bar" data-krds-state="">{{item.label}}</span>
<span v-if="item.badge!==undefined" data-krds-component="tab-bar" data-krds-part="badge" data-krds-state="">{{item.badge}}</span>
</a>
</li>
<li v-if="menuAction">
<button data-krds-part="menu-trigger" type="button" @click="menuAction.onRequest()" data-krds-component="tab-bar" data-krds-state="">{{menuAction.label}}</button>
</li>
</ul>
</nav>
</template>
