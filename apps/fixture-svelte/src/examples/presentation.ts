import { demoIdentity, formCategories, formHelp, resourceCategories, resourceSorts, consentContent, consentStopNotice, layoutNavigation, layoutSections, layoutSearch } from '@unofficial-krds/test-contracts/patterns';
export { demoIdentity, formCategories, resourceCategories, resourceSorts, consentContent, consentStopNotice, layoutSections };
export function patternHref(patternId: string, caseId: string, values: Record<string, string> = {}) { return `/examples/${patternId}?${new URLSearchParams({ case: caseId, ...values })}`; }
export const help = { label: formHelp.label, items: formHelp.items, keyboardLabel: formHelp.keyboardLink.label, keyboardHref: patternHref(formHelp.keyboardLink.patternId, formHelp.keyboardLink.caseId, { section: formHelp.keyboardLink.section }) };
export const search = { label: layoutSearch.label, onRequest: () => location.assign(patternHref(layoutSearch.patternId, layoutSearch.caseId)) };
export function layoutHref(caseId: string, id: string) { return patternHref('service-layout', caseId, { section: id }); }
export function navigation(caseId: string) { return layoutNavigation.map(group => ({ ...group, children: group.children?.map(item => ({ ...item, href: layoutHref(caseId, item.id) })) })); }
