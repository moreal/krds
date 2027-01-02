import { test } from 'node:test';
import assert from 'node:assert/strict';
test('built public Qwik entry imports without a document and exports six native components', async () => {
    assert.equal(typeof globalThis.document, 'undefined');
    const library = await import('../dist/index.qwik.mjs');
    for (const name of ['Button', 'NativeSelect', 'Modal', 'Tabs', 'Calendar', 'DateInput', 'KrdsProvider'])
        assert.equal(typeof library[name], 'function', name);
    assert.equal(library.WorkspaceProbe, undefined);
});

import {fullCatalogDefinitions} from '@unofficial-krds/contracts';
const pageFrameParts=['skip-link','masthead','header','footer','identifier'];
test('every catalog component outside PageFrame and its public subpath import without a document',async()=>{const root=await import('../dist/index.qwik.mjs');for(const [id,definition]of Object.entries(fullCatalogDefinitions)){if(pageFrameParts.includes(id))continue;assert.equal(typeof root[definition.exportName],'function',id);const subpath=await import('@unofficial-krds/qwik/'+id);assert.equal(subpath[definition.exportName],root[definition.exportName],id);}});

test('the page parts are public only through PageFrame',async()=>{const root=await import('../dist/index.qwik.mjs');assert.equal((await import('@unofficial-krds/qwik/page-frame')).PageFrame,root.PageFrame);for(const id of pageFrameParts){assert.equal(root[fullCatalogDefinitions[id].exportName],undefined,id);await assert.rejects(import('@unofficial-krds/qwik/'+id),{code:'ERR_PACKAGE_PATH_NOT_EXPORTED'},id);}});
