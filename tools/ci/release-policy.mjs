import {readJson} from './common.mjs';
export const initialCandidate = readJson('tools/ci/initial-candidate.json');

export function preparationArgs({dryRun}) {
  return ['nx', 'release', '--skip-publish', '--first-release', ...(dryRun ? ['--dry-run'] : [])];
}

export function assertApplySourceCommit(sourceSha, expectedSha) {
  if (!/^[a-f0-9]{40}$/i.test(sourceSha ?? '')) throw new Error('Initial candidate apply requires a real source commit; an unborn branch is not a candidate');
  if (expectedSha && sourceSha !== expectedSha) throw new Error('Initial candidate apply source commit does not match the requested source SHA');
}
