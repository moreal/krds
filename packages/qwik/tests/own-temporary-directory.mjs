import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

// The Qwik Vite plugin passes the client manifest to the SSR build through one fixed file name in the system temporary
// directory, so test files that build at the same time would read each other's manifest.
const directory = mkdtempSync(join(tmpdir(), 'krds-qwik-tests-'));
process.env.TMPDIR = directory;
process.once('exit', () => rmSync(directory, { recursive: true, force: true }));
