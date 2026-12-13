import {html} from 'lit';
import { getPresentation, fieldIds, demoIdentity, formCategories, resourceCategories, resourceSorts, formHelp, consentStopNotice, layoutSearch, queryTerms, consentContent, layoutNavigation, layoutSections, type PatternId } from '@unofficial-krds/test-contracts/patterns';
import {registerPatternPresentation} from '../../../../../packages/lit/examples/patterns/presentation.js';
import type {PatternView} from '../../../../../packages/lit/examples/patterns/types.js';
registerPatternPresentation(customElements);
const content={fieldIds,demoIdentity,formCategories,resourceCategories,resourceSorts,formHelp,consentStopNotice,layoutSearch,consentContent,layoutNavigation,layoutSections};
export const snapshot=(id:PatternId,variant:string)=>({args:{state:getPresentation(id,variant).state}});
export const presentation=(args:Record<string,unknown>)=>{const state=structuredClone(args.state as PatternView);return html`<krds-pattern-presentation .state=${state} .content=${content} .highlightTerms=${state.patternId==='search-results'&&state.phase==='success'?queryTerms(state.appliedQuery):[]} .onAction=${()=>{}}></krds-pattern-presentation>`;};
