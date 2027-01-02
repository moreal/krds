<script setup lang="ts">
import { PageFrame } from '../src/index';
declare const isGovernment: boolean;
declare const listen: () => void;
const logo = { src: '', alt: '' };
const header = { home: { label: '', href: '/', logo }, utilityItems: [], mainNavigation: [] };
const footer = { serviceLogo: logo, contacts: [], utilityLinks: [], privacyPolicy: { label: '', href: '/' }, policyLinks: [], copyrightText: '' };
const institution = { institutionName: '', logo: { src: '' } };
const footerWithInstitution = { ...footer, institution };
const link = { id: 'nav', label: '', targetId: 'nav' };

type Package = typeof import('../src/index');
type Expect<Condition extends true> = Condition;
export type PagePartsAreNotPublic = Expect<Extract<keyof Package, 'SkipLink' | 'Masthead' | 'Header' | 'Footer' | 'Identifier'> extends never ? true : false>;
</script>
<template>
  <PageFrame :government-service="false" :header="header" :footer="footer">본문</PageFrame>
  <PageFrame :government-service="true" :institution="institution" :header="header" :footer="footer" :extra-skip-links="[link, link]">본문</PageFrame>
  <PageFrame :government-service="isGovernment" :header="header">본문</PageFrame>
  <PageFrame v-bind="(isGovernment ? { governmentService: true, institution, footer } : { governmentService: false })" :header="header">본문</PageFrame>
  <PageFrame :government-service="false" :header="{ ...header, mobileOpen: true, onMobileOpenChange: listen }">본문</PageFrame>
  <!-- @vue-expect-error -->
  <PageFrame :government-service="false">본문</PageFrame>
  <!-- @vue-expect-error -->
  <PageFrame :header="header">본문</PageFrame>
  <!-- @vue-expect-error -->
  <PageFrame :government-service="false" :institution="institution" :header="header" :footer="footer">본문</PageFrame>
  <!-- @vue-expect-error -->
  <PageFrame :government-service="true" :institution="institution" :header="header">본문</PageFrame>
  <!-- @vue-expect-error -->
  <PageFrame :government-service="isGovernment" :institution="institution" :header="header" :footer="footer">본문</PageFrame>
  <!-- @vue-expect-error -->
  <PageFrame :government-service="false" :header="header" :footer="footerWithInstitution">본문</PageFrame>
  <!-- @vue-expect-error -->
  <PageFrame :government-service="false" :header="header" :extra-skip-links="[link, link, link]">본문</PageFrame>
  <!-- @vue-expect-error -->
  <PageFrame :government-service="false" :header="{ ...header, mobileOpen: true, defaultMobileOpen: true, onMobileOpenChange: listen }">본문</PageFrame>
  <!-- @vue-expect-error -->
  <PageFrame :government-service="false" :header="{ ...header, mobileOpen: true }">본문</PageFrame>
</template>
