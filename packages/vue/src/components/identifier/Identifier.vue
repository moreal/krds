<script setup lang="ts">
import { identifierText, type IdentifierContract } from '@unofficial-krds/contracts';
const p = defineProps<IdentifierContract>();
</script>
<template>
<section data-krds-part="root" :data-krds-state="theme??'light'" :data-krds-theme="theme??'light'" :aria-label="institutionName" data-krds-component="identifier">
<img data-krds-part="logo" :src="logo.src" :alt="institutionName" data-krds-component="identifier" data-krds-state=""/>
<p data-krds-part="text" data-krds-component="identifier" data-krds-state="">{{identifierText(p)}}</p>
</section>
</template>
