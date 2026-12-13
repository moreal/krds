import { createHash } from 'node:crypto';

export const LEDGER_SCHEMA = 1;
const sha256 = text => createHash('sha256').update(text).digest('hex');
function canonical(value) {
  if (Array.isArray(value)) return `[${value.map(canonical).join(',')}]`;
  if (value && typeof value === 'object') return `{${Object.keys(value).sort().map(key => `${JSON.stringify(key)}:${canonical(value[key])}`).join(',')}}`;
  return JSON.stringify(value) ?? 'null';
}
export const fingerprint = value => sha256(canonical(value));
const isPass = result => ['passed', 'captured'].includes(result?.status);
const provesNothing = trace => !Object.keys(trace).length;
const withUnattributedReads = (trace, unattributed) => ({ ...trace, ...unattributed });

export function openLedger(text, { browser, environment }) {
  let prior = {};
  try {
    const stored = JSON.parse(text);
    if (stored.schemaVersion === LEDGER_SCHEMA && stored.browser === browser && stored.environment === environment && stored.units && typeof stored.units === 'object') prior = stored.units;
  } catch {}
  return { browser, environment, prior, next: new Map() };
}

export function reusable(record, { inputs, hashOf }) {
  if (!record) return { ok: false, reason: 'no earlier result' };
  if (!isPass(record.result)) return { ok: false, reason: 'earlier result is not a pass' };
  if (record.inputs !== inputs) return { ok: false, reason: 'inputs changed' };
  const paths = Object.keys(record.trace ?? {});
  if (provesNothing(record.trace ?? {})) return { ok: false, reason: 'empty trace' };
  for (const path of paths) if (hashOf(path) !== record.trace[path]) return { ok: false, reason: `${path} changed` };
  return { ok: true };
}

export function remember(ledger, unit, outcome) {
  ledger.next.set(unit, outcome);
}

export function closeLedger(ledger, { traceOf, unattributed, provenance }) {
  const units = {};
  for (const [unit, outcome] of [...ledger.next].sort(([a], [b]) => a.localeCompare(b))) {
    if (outcome.reused) { units[unit] = ledger.prior[unit]; continue; }
    if (!isPass(outcome.result)) continue;
    const trace = traceOf(unit);
    if (provesNothing(trace)) continue;
    units[unit] = { inputs: outcome.inputs, trace: withUnattributedReads(trace, unattributed), result: outcome.result, provenance };
  }
  return JSON.stringify({ schemaVersion: LEDGER_SCHEMA, browser: ledger.browser, environment: ledger.environment, units }, null, 1) + '\n';
}
