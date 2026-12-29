import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, readFileSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, matchesGlob} from 'node:path';
import {git, yarn} from './common.mjs';
import {targets} from './selection.mjs';

const directory = mkdtempSync(join(tmpdir(), 'krds-task-inputs-'));
let plan;
try {
  const file = join(directory, 'plan.json');
  yarn(['nx', 'run-many', '-t', ...targets, `--graph=${file}`]);
  plan = JSON.parse(readFileSync(file, 'utf8'));
} finally { rmSync(directory, {recursive: true, force: true}); }
const files = git(['ls-files', '-z']).split('\0').filter(Boolean);
const {tasks, dependencies} = plan.tasks;

// File sets in a task plan look like "project:glob,!glob" or "workspace:[{workspaceRoot}/glob,...]".
function fileSet(entry) {
  const workspace = /^workspace:\[(.*)\]$/.exec(entry);
  const project = /^([\w-]+):(.*\/\*\*\/\*.*)$/.exec(entry);
  const globs = workspace ? workspace[1].replaceAll('{workspaceRoot}/', '').split(',') : project && !entry.startsWith('npm:') ? project[2].split(',') : [];
  return {include: globs.filter(glob => !glob.startsWith('!')).map(matcher), exclude: globs.filter(glob => glob.startsWith('!')).map(glob => matcher(glob.slice(1)))};
}
const wildcard = /[*?{[]/;
function matcher(glob) {
  const directoryPrefix = glob.endsWith('/**/*') ? glob.slice(0, -'**/*'.length) : undefined;
  if (directoryPrefix && !wildcard.test(directoryPrefix)) return file => file.startsWith(directoryPrefix);
  if (!wildcard.test(glob)) return file => file === glob;
  return file => matchesGlob(file, glob);
}
const matched = new Map();
function inputs(id) {
  const result = new Set();
  for (const entry of plan.taskPlans[id]) {
    if (!matched.has(entry)) {
      const {include, exclude} = fileSet(entry);
      matched.set(entry, files.filter(file => include.some(matches => matches(file)) && !exclude.some(matches => matches(file))));
    }
    for (const file of matched.get(entry)) result.add(file);
  }
  return result;
}
function upstream(id, seen = new Set()) {
  for (const dependency of dependencies[id] ?? []) {
    const next = dependency.id ?? dependency;
    if (!seen.has(next)) { seen.add(next); upstream(next, seen); }
  }
  return seen;
}

const ownTestFile = /^(?:apps|packages)\/[^/]+\/(?:tests\/|src\/.*\.test\.)/;

test('a reusable task declares every source its prerequisite tasks are built from, apart from their own unit tests', () => {
  const reusable = Object.keys(tasks).filter(id => tasks[id].cache);
  assert.ok(reusable.length, 'No reusable task found');
  const missing = {};
  for (const id of reusable) {
    const own = inputs(id);
    const gaps = [...new Set([...upstream(id)].flatMap(prerequisite => [...inputs(prerequisite)]))].filter(file => !own.has(file) && !ownTestFile.test(file));
    if (gaps.length) missing[id] = gaps.slice(0, 5);
  }
  assert.deepEqual(missing, {});
});

test('checks that read the whole workspace always run', () => {
  for (const [id, task] of Object.entries(tasks)) if (task.target.target === 'lint' || ['krds-assets:test', 'krds-fonts:test', 'krds-workspace:test'].includes(id)) assert.equal(task.cache, false, id);
});
