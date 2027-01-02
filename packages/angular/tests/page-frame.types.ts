import { PageFrame } from '../src/public-api';

type Page = PageFrame['page'];
declare const isGovernment: boolean;
declare const listen: () => void;
const logo = { src: '', alt: '' };
const header = { home: { label: '', href: '/', logo }, utilityItems: [], mainNavigation: [] };
const footer = { serviceLogo: logo, contacts: [], utilityLinks: [], privacyPolicy: { label: '', href: '/' }, policyLinks: [], copyrightText: '' };
const institution = { institutionName: '', logo: { src: '' } };
const footerWithInstitution = { ...footer, institution };
const link = { id: 'nav', label: '', targetId: 'nav' };

export const accepted: readonly Page[] = [
  { governmentService: false, header, footer },
  { governmentService: true, institution, header, footer, extraSkipLinks: [link, link] },
  { governmentService: isGovernment, header },
  { ...(isGovernment ? { governmentService: true, institution, footer } : { governmentService: false }), header },
  { governmentService: false, header: { ...header, mobileOpen: true, onMobileOpenChange: listen } },
];

export const rejected: readonly Page[] = [
  // @ts-expect-error
  { governmentService: false },
  // @ts-expect-error
  { header },
  // @ts-expect-error
  { governmentService: false, institution, header, footer },
  // @ts-expect-error
  { governmentService: true, institution, header },
  // @ts-expect-error
  { governmentService: isGovernment, institution, header, footer },
  // @ts-expect-error
  { governmentService: false, header, footer: footerWithInstitution },
  // @ts-expect-error
  { governmentService: false, header, extraSkipLinks: [link, link, link] },
  // @ts-expect-error
  { governmentService: false, header: { ...header, mobileOpen: true, defaultMobileOpen: true, onMobileOpenChange: listen } },
  // @ts-expect-error
  { governmentService: false, header: { ...header, mobileOpen: true } },
];

type Package = typeof import('../src/public-api');
type Expect<Condition extends true> = Condition;
export type PagePartsAreNotPublic = Expect<Extract<keyof Package, 'SkipLink' | 'Masthead' | 'Header' | 'Footer' | 'Identifier'> extends never ? true : false>;
