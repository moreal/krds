import type { StructuredListItem } from './full-catalog.js';

/** The metadata columns of a KRDS table-type structured list: each label once, in the order the items give them. */
export function metadataLabels(items: readonly Pick<StructuredListItem, 'metadata'>[]): string[] {
  return [...new Set(items.flatMap(item => item.metadata.map(entry => entry.label)))];
}
