<script setup lang="ts" generic="const Locale extends string, const Current extends string">
import { getCurrentInstance, ref, computed, useId, onMounted, onUnmounted, nextTick } from 'vue';
import type { LanguageOption, LanguageSwitcherContract, LanguageSwitcherIds } from '@unofficial-krds/contracts';
import { useOwned } from '../catalog-state';
const p = withDefaults(defineProps<LanguageSwitcherContract & /* @vue-ignore */ LanguageSwitcherIds<Locale, Current>>(), { open: undefined, defaultOpen: undefined });
const emit = defineEmits<{
    openChange: [
        detail: {
            open: boolean;
        }
    ];
    localeRequest: [
        detail: {
            locale: string;
            href: string;
        }
    ];
}>();
const state = useOwned(() => p.open, () => p.defaultOpen, false, open => emit('openChange', { open }));
const id = useId(), root = ref<HTMLElement>(), trigger = ref<HTMLButtonElement>();
// Two languages (component_10_01 L934–935): link only to the other language.
const shown = computed(() => p.options.length === 2 ? p.options.filter(option => option.locale !== p.currentLocale) : p.options);
const instance = getCurrentInstance();
function follow(event: MouseEvent, option: LanguageOption) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || option.separateService || !instance?.vnode.props?.onLocaleRequest)
        return;
    event.preventDefault();
    emit('localeRequest', { locale: option.locale, href: option.href });
}
function outside(e: PointerEvent) {
    if (!root.value?.contains(e.target as Node))
        state.request(false);
}
function key(e: KeyboardEvent) {
    if (e.key === 'Escape' && !e.isComposing && !e.defaultPrevented && state.value.value) {
        e.preventDefault();
        state.request(false);
        void nextTick(() => {
            if (!state.value.value)
                trigger.value?.focus();
        });
    }
}
onMounted(() => document.addEventListener('pointerdown', outside));
onUnmounted(() => document.removeEventListener('pointerdown', outside));
</script>
<template>
<nav ref="root" data-krds-part="root" data-krds-state="" aria-label="언어 변경" @keydown="key" data-krds-component="language-switcher">
<button v-if="options.length>2" ref="trigger" type="button" data-krds-part="trigger" :aria-expanded="state.value.value" :aria-controls="id" @click="state.request(!state.value.value)" data-krds-component="language-switcher" data-krds-state=""><span data-krds-part="globe" data-krds-component="language-switcher" data-krds-state="" aria-hidden="true"></span>언어 변경 <span data-krds-part="current" data-krds-component="language-switcher" data-krds-state="">{{options.find(option=>option.locale===currentLocale)?.nativeLabel}}</span></button>
<ul :id="id" data-krds-part="list" :hidden="options.length>2&&!state.value.value" data-krds-component="language-switcher" data-krds-state="">
<li v-for="option in shown" :key="option.locale"><a data-krds-part="option" :lang="option.locale" :hreflang="option.locale" :href="option.href" :aria-describedby="`${id}-${option.locale}-description`" :aria-current="option.locale===currentLocale?'true':undefined" :target="option.separateService?'_blank':undefined" :rel="option.separateService?'noopener noreferrer':undefined" @click="follow($event,option)" data-krds-component="language-switcher" :data-krds-state="option.locale===currentLocale?'current':''">{{option.nativeLabel}}</a>{{' '}}<span :id="`${id}-${option.locale}-description`" lang="ko">({{option.translatedLabel}}){{option.separateService?' (새 창 열림)':''}}</span></li>
</ul>
</nav>
</template>
