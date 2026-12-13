#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { frameworks } from './contract.mjs';

const read = (root, path) => JSON.parse(readFileSync(join(root, path), 'utf8'));
const builtPackageDir = path => /^packages\/[^/]+(?=\/dist\/)/.exec(path)?.[0];

export function docsPackagePrerequisites(root) {
 const packageDirs = readdirSync(join(root, 'packages')).map(dir => `packages/${dir}`).filter(dir => existsSync(join(root, dir, 'package.json')));
 const dirByName = new Map(packageDirs.map(dir => [read(root, `${dir}/package.json`).name, dir]));
 const rehashedByPreviews = frameworks.flatMap(framework => read(root, `apps/fixture-${framework}/dist/docs-preview/artifact-manifest.json`).modules
  .flatMap(mod => mod.originals.map(original => builtPackageDir(original.path)).filter(Boolean)));
 const docs = read(root, 'apps/docs/package.json');
 const consumedByDocs = Object.keys({ ...docs.dependencies, ...docs.devDependencies }).map(name => dirByName.get(name)).filter(Boolean);
 return [...new Set([...rehashedByPreviews, ...consumedByDocs])].map(dir => read(root, `${dir}/project.json`).name).sort();
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
 console.log(docsPackagePrerequisites(resolve(import.meta.dirname, '../..')).join(','));
}
