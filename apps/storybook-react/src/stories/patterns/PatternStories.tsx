import {PatternPresentation} from '../../../../../packages/react/examples/patterns/PatternPresentation';
import {consentContent,consentStopNotice,demoIdentity,fieldIds,formCategories,formHelp,layoutNavigation,layoutSearch,layoutSections,resourceCategories,resourceSorts,getPresentation,queryTerms,type PatternId} from '@unofficial-krds/test-contracts/patterns';
const content={consentContent,consentStopNotice,demoIdentity,fieldIds,formCategories,formHelp,layoutNavigation,layoutSearch,layoutSections,resourceCategories,resourceSorts};
/** Inject a cloned snapshot. Stories have no local driver or integration play. */
export function snapshot(patternId:PatternId,variant:string) {const state=getPresentation(patternId,variant).state;return {args:{state,content,highlightTerms:state.patternId==='search-results'&&state.phase==='success'?queryTerms(state.appliedQuery):[]},render:PatternPresentation};}
