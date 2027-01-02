<script setup lang="ts" generic="const Id extends string, const Current extends string">
import { computed } from 'vue';
import type { HeaderContract, HeaderIds, PageFrameContract } from '@unofficial-krds/contracts';
import Footer from '../footer/Footer.vue';
import Header from '../header/Header.vue';
import Masthead from '../masthead/Masthead.vue';
import SkipLink from '../skip-link/SkipLink.vue';
const p = withDefaults(defineProps<PageFrameContract & /* @vue-ignore */ { header: HeaderIds<Id, Current> }>(), { mainId: 'main-content', skipLinkLabel: '본문 바로가기' });
defineSlots<{ default(): unknown; 'before-main'?(): unknown }>();
const links = computed(() => [{ id: 'main', label: p.skipLinkLabel, targetId: p.skipTargetId ?? p.mainId }, ...p.extraSkipLinks ?? []]);
</script>
<template>
<SkipLink :visibility="skipLinkVisibility" :links="links"/>
<Masthead :government-service="governmentService"/>
<Header v-bind="header as HeaderContract"/>
<slot name="before-main"/>
<main :id="mainId" tabindex="-1"><slot/></main>
<Footer v-if="footer" v-bind="footer" :institution="institution"/>
</template>
