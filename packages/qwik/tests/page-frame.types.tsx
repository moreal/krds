import type { QRL } from '@builder.io/qwik';
import { PageFrame } from '../src/index.js';

declare const isGovernment: boolean;
declare const listen: QRL<() => void>;
const logo = { src: '', alt: '' };
const header = { home: { label: '', href: '/', logo }, utilityItems: [], mainNavigation: [] };
const footer = { serviceLogo: logo, contacts: [], utilityLinks: [], privacyPolicy: { href: '/' }, policyLinks: [], copyrightText: '' };
const institution = { institutionName: '', logo: { src: '' } };
const footerWithInstitution = { ...footer, institution };
const link = { id: 'nav', label: '', targetId: 'nav' };

export const accepted = [
  <PageFrame governmentService={false} header={header} footer={footer}>본문</PageFrame>,
  <PageFrame governmentService institution={institution} header={header} footer={footer} extraSkipLinks={[link, link]}>본문</PageFrame>,
  <PageFrame governmentService={isGovernment} header={header}><h1>본문</h1></PageFrame>,
  <PageFrame {...(isGovernment ? { governmentService: true, institution, footer } : { governmentService: false })} header={header}>본문</PageFrame>,
  <PageFrame governmentService={false} header={{ ...header, mobileOpen: true, onMobileOpenChange$: listen }}>본문</PageFrame>,
];

export const rejected = [
  // @ts-expect-error
  <PageFrame governmentService={false}>본문</PageFrame>,
  // @ts-expect-error
  <PageFrame header={header}>본문</PageFrame>,
  // @ts-expect-error
  <PageFrame governmentService={false} header={header} />,
  // @ts-expect-error
  <PageFrame governmentService={false} institution={institution} header={header} footer={footer}>본문</PageFrame>,
  // @ts-expect-error
  <PageFrame governmentService institution={institution} header={header}>본문</PageFrame>,
  // @ts-expect-error
  <PageFrame governmentService={isGovernment} institution={institution} header={header} footer={footer}>본문</PageFrame>,
  // @ts-expect-error
  <PageFrame governmentService={false} header={header} footer={footerWithInstitution}>본문</PageFrame>,
  // @ts-expect-error
  <PageFrame governmentService={false} header={header} extraSkipLinks={[link, link, link]}>본문</PageFrame>,
  // @ts-expect-error
  <PageFrame governmentService={false} header={{ ...header, mobileOpen: true, defaultMobileOpen: true, onMobileOpenChange$: listen }}>본문</PageFrame>,
  // @ts-expect-error
  <PageFrame governmentService={false} header={{ ...header, mobileOpen: true }}>본문</PageFrame>,
];

type Package = typeof import('../src/index.js');
type Expect<Condition extends true> = Condition;
export type PagePartsAreNotPublic = Expect<Extract<keyof Package, 'SkipLink' | 'Masthead' | 'Header' | 'Footer' | 'Identifier'> extends never ? true : false>;
