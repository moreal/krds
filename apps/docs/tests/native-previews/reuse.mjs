// Result reuse for the native preview acceptance runner, in the spirit of content-addressed
// test results: a unit (matrix row, shell proof, visual capture) that passed is not run again
// while everything it read is byte-identical.
//
// What a unit read is not declared up front; it is observed. The preview server records every
// file a unit requested, served or missing, with its hash (its trace). The trace starts at the
// page the unit opens, so identical traced bytes lead to the same requests and the same result.
// Whatever the runner hands a unit from disk (its registry rows, the manifest hash) is its
// `inputs`; whatever is shared by all units (runner code, lockfile, browser build, runner
// image) is the ledger's `environment`. A change in either means the unit runs again.
//
// Pure functions only: the runner owns files, the browser and the server.
import { createHash } from 'node:crypto';

export const LEDGER_SCHEMA = 1;
const sha256 = text => createHash('sha256').update(text).digest('hex');
function canonical(value) {
  if (Array.isArray(value)) return `[${value.map(canonical).join(',')}]`;
  if (value && typeof value === 'object') return `{${Object.keys(value).sort().map(key => `${JSON.stringify(key)}:${canonical(value[key])}`).join(',')}}`;
  return JSON.stringify(value) ?? 'null';
}
/** Order-independent hash of a JSON value. */
export const fingerprint = value => sha256(canonical(value));

/** Read a stored ledger. Anything written for another schema, browser or environment is ignored whole. */
export function openLedger(text, { browser, environment }) {
  let prior = {};
  try {
    const stored = JSON.parse(text);
    if (stored.schemaVersion === LEDGER_SCHEMA && stored.browser === browser && stored.environment === environment && stored.units && typeof stored.units === 'object') prior = stored.units;
  } catch {}
  return { browser, environment, prior, next: new Map() };
}

/** Whether a stored record still stands for this unit: same inputs and every traced file unchanged. */
export function reusable(record, { inputs, hashOf }) {
  if (!record) return { ok: false, reason: 'no earlier result' };
  if (!['passed', 'captured'].includes(record.result?.status)) return { ok: false, reason: 'earlier result is not a pass' };
  if (record.inputs !== inputs) return { ok: false, reason: 'inputs changed' };
  const paths = Object.keys(record.trace ?? {});
  if (!paths.length) return { ok: false, reason: 'empty trace' };
  for (const path of paths) if (hashOf(path) !== record.trace[path]) return { ok: false, reason: `${path} changed` };
  return { ok: true };
}

/** Note the outcome of a planned unit: reused as is, or run now with these inputs and this result. */
export function remember(ledger, unit, outcome) {
  ledger.next.set(unit, outcome);
}

/**
 * The ledger to store after the run. Reused records are kept with their original provenance;
 * units that passed now are stored with their trace plus every request no unit claimed (so an
 * unattributed request can only make reuse rarer, never wrong). A pass without any attributed
 * request is not stored: its trace cannot be trusted. Units outside this run's plan are dropped.
 */
export function closeLedger(ledger, { traceOf, unattributed, provenance }) {
  const units = {};
  for (const [unit, outcome] of [...ledger.next].sort(([a], [b]) => a.localeCompare(b))) {
    if (outcome.reused) { units[unit] = ledger.prior[unit]; continue; }
    if (!['passed', 'captured'].includes(outcome.result?.status)) continue;
    const trace = traceOf(unit);
    if (!Object.keys(trace).length) continue;
    units[unit] = { inputs: outcome.inputs, trace: { ...trace, ...unattributed }, result: outcome.result, provenance };
  }
  return JSON.stringify({ schemaVersion: LEDGER_SCHEMA, browser: ledger.browser, environment: ledger.environment, units }, null, 1) + '\n';
}
