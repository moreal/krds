import { html } from 'lit';
import { pageFrame } from '../src/index.js';

const content = html`본문`;
declare const isGovernment: boolean;
declare const listen: () => void;
const logo = { src: '', alt: '' };
const header = { home: { label: '', href: '/', logo }, utilityItems: [], mainNavigation: [] };
const footer = { serviceLogo: logo, contacts: [], utilityLinks: [], privacyPolicy: { label: '', href: '/' }, policyLinks: [], copyrightText: '' };
const institution = { institutionName: '', logo: { src: '' } };
const footerWithInstitution = { ...footer, institution };
const link = { id: 'nav', label: '', targetId: 'nav' };

export const accepted = [
  pageFrame({ governmentService: false, header, footer }, content),
  pageFrame({ governmentService: true, institution, header, footer, extraSkipLinks: [link, link] }, content),
  pageFrame({ governmentService: isGovernment, header }, content),
  pageFrame({ ...(isGovernment ? { governmentService: true, institution, footer } : { governmentService: false }), header }, content),
  pageFrame({ governmentService: false, header: { ...header, mobileOpen: true, onMobileOpenChange: listen } }, content),
];

export const rejected = [
  // @ts-expect-error
  pageFrame({ governmentService: false }, content),
  // @ts-expect-error
  pageFrame({ header }, content),
  // @ts-expect-error
  pageFrame({ governmentService: false, institution, header, footer }, content),
  // @ts-expect-error
  pageFrame({ governmentService: true, institution, header }, content),
  // @ts-expect-error
  pageFrame({ governmentService: isGovernment, institution, header, footer }, content),
  // @ts-expect-error
  pageFrame({ governmentService: false, header, footer: footerWithInstitution }, content),
  // @ts-expect-error
  pageFrame({ governmentService: false, header, extraSkipLinks: [link, link, link] }, content),
  // @ts-expect-error
  pageFrame({ governmentService: false, header: { ...header, mobileOpen: true, defaultMobileOpen: true, onMobileOpenChange: listen } }, content),
  // @ts-expect-error
  pageFrame({ governmentService: false, header: { ...header, mobileOpen: true } }, content),
  // @ts-expect-error
  pageFrame({ governmentService: false, header }),
  // @ts-expect-error
  pageFrame({ governmentService: false, header: { ...header, mainNavigation: [{ id: 'a', label: '' }], currentId: 'z' } }, content),
];

type Package = typeof import('../src/index.js');
type Expect<Condition extends true> = Condition;
export type PagePartsAreNotPublic = Expect<Extract<keyof Package, 'SkipLink' | 'Masthead' | 'Header' | 'Footer' | 'Identifier'> extends never ? true : false>;
