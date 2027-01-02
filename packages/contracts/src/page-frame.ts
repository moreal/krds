import type { FooterContract, HeaderContract, IdentifierContract, SkipLinkContract } from './full-catalog.js';
type SkipLinkItem = SkipLinkContract['links'][number];
type PageFooter = Omit<FooterContract, 'institution'> & { institution?: never; };
export type PageIdentity =
  | { governmentService: true; institution: IdentifierContract; footer: PageFooter; }
  | { governmentService: boolean; institution?: never; footer?: PageFooter; };
export type PageFrameContract<Header = HeaderContract> = PageIdentity & {
  header: Header;
  mainId?: string;
  skipTargetId?: string;
  skipLinkLabel?: string;
  skipLinkVisibility?: SkipLinkContract['visibility'];
  extraSkipLinks?: readonly [] | readonly [SkipLinkItem] | readonly [SkipLinkItem, SkipLinkItem];
};
