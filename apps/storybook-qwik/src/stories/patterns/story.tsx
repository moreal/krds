import { component$ } from '@builder.io/qwik';
import { getPresentation, queryTerms, demoIdentity, formCategories, formHelp, resourceCategories, resourceSorts, consentContent, consentStopNotice, layoutSearch, layoutNavigation, layoutSections, type PatternId } from '@unofficial-krds/test-contracts/patterns';
import { PatternView } from '../../../../../packages/qwik/examples/patterns/view';
/** Stories clone only local presentation JSON. No driver, bridge, request or play. */
export const PatternStory=component$<{patternId:PatternId;variant:string}>((p)=>{
 const snapshot=getPresentation(p.patternId,p.variant);
 const content=JSON.parse(JSON.stringify({identity:demoIdentity,formCategories,resourceCategories,resourceSorts,formHelp,consentStopNotice,layoutSearch,consent:consentContent,navigation:layoutNavigation,sections:layoutSections}));
 return <PatternView state={snapshot.state} content={content} caseId="presentation" highlightTerms={snapshot.state.patternId==='search-results'&&snapshot.state.phase==='success'?queryTerms(snapshot.state.appliedQuery):[]} onAction$={()=>{}} onLayoutSearch$={()=>{}}/>;
});
