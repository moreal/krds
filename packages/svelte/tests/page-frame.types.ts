import type { Snippet } from 'svelte';
import { PageFrame } from '../src/lib/index.js';

declare const children: Snippet;
declare const target: HTMLElement;
declare const isGovernment: boolean;
declare const listen: () => void;
const logo = { src: '', alt: '' };
const header = { home: { label: '', href: '/', logo }, utilityItems: [], mainNavigation: [] };
const footer = { serviceLogo: logo, contacts: [], utilityLinks: [], privacyPolicy: { label: '', href: '/' }, policyLinks: [], copyrightText: '' };
const institution = { institutionName: '', logo: { src: '' } };
const footerWithInstitution = { ...footer, institution };
const link = { id: 'nav', label: '', targetId: 'nav' };

export const accepted = [
  new PageFrame({ target, props: { children, governmentService: false, header, footer } }),
  new PageFrame({ target, props: { children, governmentService: true, institution, header, footer, extraSkipLinks: [link, link] } }),
  new PageFrame({ target, props: { children, governmentService: isGovernment, header } }),
  new PageFrame({ target, props: { children, ...(isGovernment ? { governmentService: true, institution, footer } : { governmentService: false }), header } }),
  new PageFrame({ target, props: { children, governmentService: false, header: { ...header, mobileOpen: true, onMobileOpenChange: listen } } }),
];

export const rejected = [
  // @ts-expect-error
  new PageFrame({ target, props: { children, governmentService: false } }),
  // @ts-expect-error
  new PageFrame({ target, props: { children, header } }),
  // @ts-expect-error
  new PageFrame({ target, props: { children, governmentService: false, institution, header, footer } }),
  // @ts-expect-error
  new PageFrame({ target, props: { children, governmentService: true, institution, header } }),
  // @ts-expect-error
  new PageFrame({ target, props: { children, governmentService: isGovernment, institution, header, footer } }),
  // @ts-expect-error
  new PageFrame({ target, props: { children, governmentService: false, header, footer: footerWithInstitution } }),
  // @ts-expect-error
  new PageFrame({ target, props: { children, governmentService: false, header, extraSkipLinks: [link, link, link] } }),
  // @ts-expect-error
  new PageFrame({ target, props: { children, governmentService: false, header: { ...header, mobileOpen: true, defaultMobileOpen: true, onMobileOpenChange: listen } } }),
  // @ts-expect-error
  new PageFrame({ target, props: { children, governmentService: false, header: { ...header, mobileOpen: true } } }),
  // @ts-expect-error
  new PageFrame({ target, props: { governmentService: false, header } }),
];

type Package = typeof import('../src/lib/index.js');
type Expect<Condition extends true> = Condition;
export type PagePartsAreNotPublic = Expect<Extract<keyof Package, 'SkipLink' | 'Masthead' | 'Header' | 'Footer' | 'Identifier'> extends never ? true : false>;
