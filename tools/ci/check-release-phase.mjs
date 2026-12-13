import {pathToFileURL} from 'node:url';
import {assertNode, command, git, writeJson} from './common.mjs';

export function parsePhase(args) {
  if (args.length !== 2 || args[0] !== '--phase' || !['prepare-versions', 'verify-candidate'].includes(args[1])) {
    throw new Error('Select an explicit release phase: --phase prepare-versions|verify-candidate');
  }
  return args[1];
}

export function assertVerifySource({head, expectedSha, trackedChanges, untrackedFiles}) {
  if (!/^[a-f0-9]{40}$/i.test(head ?? '')) throw new Error('verify-candidate requires a real HEAD commit');
  if (!/^[a-f0-9]{40}$/i.test(expectedSha ?? '') || head !== expectedSha) throw new Error('verify-candidate requires the exact requested source SHA');
  const generated = path => /^(?:docs\/releases\/|artifacts\/|test-results\/|\.nx\/|\.superpowers\/|\.agents\/|\.codex\/|\.aws\/)/u.test(path);
  const changedSource = [...trackedChanges, ...untrackedFiles].filter(path => !generated(path));
  if (changedSource.length) throw new Error(`verify-candidate source differs from reviewed HEAD: ${changedSource.slice(0, 8).join(', ')}`);
}

const readHeadSha = options => git(['rev-parse', '--verify', 'HEAD^{commit}'], options);

export function optionalHeadSha(options) {
  try { return readHeadSha(options); }
  catch { return null; }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  assertNode();
  const phase = parsePhase(process.argv.slice(2));
  const sourceSha = phase === 'verify-candidate' ? readHeadSha() : optionalHeadSha();
  if (phase === 'verify-candidate') {
    assertVerifySource({
      head: sourceSha,
      expectedSha: process.env.KRDS_RELEASE_SOURCE_SHA,
      trackedChanges: git(['diff', '--name-only', '--no-ext-diff', '-z', sourceSha]).split('\0').filter(Boolean),
      untrackedFiles: git(['ls-files', '--others', '--exclude-standard', '-z']).split('\0').filter(Boolean),
    });
  }
  command(process.execPath, ['tools/ci/check-release-config.mjs', phase === 'verify-candidate' ? '--expect-initial-candidate' : '--expect-initial-source'], {stdio: 'inherit'});
  writeJson('test-results/ci/release-phase.json', {phase, status: 'phase-entry-checked', sourceSha, candidateAcceptanceRequested: phase === 'verify-candidate', publicationAuthorized: false});
  console.log(phase === 'prepare-versions' ? 'Version preview only; no candidate acceptance or T16 result is claimed' : 'Reviewed candidate phase entry checked; full same-HEAD execution and T16 acceptance remain required');
}
