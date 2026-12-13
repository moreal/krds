import test from 'node:test';
import assert from 'node:assert/strict';
const api = await import('./selection.mjs').catch(() => ({}));

test('PR scope uses the merge base and the exact checked-out head', () => {
  const calls = [];
  const git = args => {
    calls.push(args);
    if (args[0] === 'rev-parse') return 'b'.repeat(40);
    if (args[0] === 'merge-base') return 'c'.repeat(40);
    return '';
  };
  assert.equal(typeof api.resolveScope, 'function');
  assert.deepEqual(api.resolveScope({base: 'a'.repeat(40), head: 'b'.repeat(40), git}), {
    mode: 'affected', base: 'c'.repeat(40), head: 'b'.repeat(40), reason: 'exact PR merge base',
  });
  assert.ok(calls.some(args => args.join(' ') === `merge-base ${'a'.repeat(40)} ${'b'.repeat(40)}`));
});

test('missing history and invalid SHA require full verification', () => {
  assert.equal(typeof api.resolveScope, 'function');
  for (const input of [
    {},
    {base: 'main', head: 'b'.repeat(40), git: () => 'b'.repeat(40)},
    {base: 'a'.repeat(40), head: 'b'.repeat(40), git: () => { throw new Error('unavailable history'); }},
  ]) assert.equal(api.resolveScope(input).mode, 'full');
});

test('a checkout of the wrong source SHA fails instead of validating a different PR', () => {
  assert.throws(() => api.resolveScope({base: 'a'.repeat(40), head: 'b'.repeat(40), git: () => 'd'.repeat(40)}), /checkout.*head/i);
});

test('selection rejects empty suites and missing required native targets', () => {
  assert.equal(typeof api.buildSelection, 'function');
  const testing = {requiredStorybookFrameworks: ['react'], requiredSiheomFrameworks: ['react'], unsupportedOrSeparate: []};
  assert.throws(() => api.buildSelection({}, [], testing), /zero/i);
  assert.throws(() => api.buildSelection({'fixture-react': {data: {targets: {build: {}, test: {}, contract: {}, siheom: {}}}}}, ['fixture-react'], testing), /fixture-react is missing mandatory docs-preview-test/);
  assert.throws(() => api.buildSelection({'fixture-react': {data: {targets: {build: {}, test: {}, contract: {}, 'docs-preview-test': {}}}}}, ['fixture-react'], testing), /siheom/);
  assert.throws(() => api.buildSelection({'storybook-react': {data: {targets: {build: {}, test: {}, 'storybook-build': {}}}}}, ['storybook-react'], testing), /stories/);
});

test('unsupported siheom stays explicitly separate from required suites', () => {
  assert.equal(typeof api.buildSelection, 'function');
  const testing = {requiredStorybookFrameworks: ['lit'], requiredSiheomFrameworks: [], unsupportedOrSeparate: [{framework: 'lit', siheom: {status: 'unsupported-upstream'}}]};
  const targets = {build: {}, test: {}, contract: {}, 'docs-preview-test': {}};
  const selection = api.buildSelection({'fixture-lit': {data: {targets}}}, ['fixture-lit'], testing);
  assert.deepEqual(selection.targets.contract, ['fixture-lit']);
  assert.deepEqual(selection.targets.siheom, []);
  assert.equal(selection.unsupported[0].framework, 'lit');
});

test('a fixture without an upstream siheom adapter needs no siheom target and may not invent one', () => {
  const testing = {requiredStorybookFrameworks: ['lit'], requiredSiheomFrameworks: ['solid'], unsupportedOrSeparate: [{framework: 'lit', siheom: {status: 'unsupported-upstream'}}]};
  const nodes = {'fixture-lit': {data: {targets: {build: {}, test: {}, contract: {}, 'docs-preview-test': {}}}}, 'storybook-lit': {data: {targets: {build: {}, test: {}, 'storybook-build': {}, stories: {}}}}, 'fixture-solid': {data: {targets: {build: {}, test: {}, contract: {}, 'docs-preview-test': {}, siheom: {}}}}};
  const selection = api.buildSelection(nodes, Object.keys(nodes), testing);
  assert.deepEqual(selection.targets.contract, ['fixture-lit', 'fixture-solid']);
  assert.deepEqual(selection.targets.siheom, ['fixture-solid']);
  const invented = structuredClone(nodes); invented['fixture-lit'].data.targets.siheom = {};
  assert.throws(() => api.buildSelection(invented, Object.keys(invented), testing), /invents an unsupported upstream siheom/);
  const missing = structuredClone(nodes); delete missing['fixture-solid'].data.targets.siheom;
  assert.throws(() => api.buildSelection(missing, Object.keys(missing), testing), /fixture-solid is missing mandatory siheom/);
  assert.throws(() => api.buildSelection({'storybook-vue': nodes['storybook-lit']}, ['storybook-vue'], testing), /Storybook capability must be required/);
});
