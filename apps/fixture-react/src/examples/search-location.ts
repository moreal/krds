import {createPatternState,resourceSorts,searchResources,type Category,type SearchSort} from '@unofficial-krds/test-contracts/patterns';
/** Browser-location normalization belongs to the fixture, never the pure model. */
export function searchLocation(search:string,caseId:string) {
 const base=createPatternState('search-results',caseId);
 const params=new URLSearchParams(search);
 const query=params.get('query')??'';
 const category=(['all','guide','example','reference'].includes(params.get('category')??'')?params.get('category'):'all') as Category;
 const rawSort=params.get('sort');
 const sort=(resourceSorts.some(item=>item.value===rawSort)?rawSort:base.sort) as SearchSort;
 const rawPage=params.get('page');
 const page=rawPage!==null&&/^\d+$/.test(rawPage)&&Number.isSafeInteger(Number(rawPage))&&Number(rawPage)>0?Number(rawPage):base.page;
 return {...base,query,appliedQuery:query,category,sort,...searchResources({query,category,sort,page})};
}
