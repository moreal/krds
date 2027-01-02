import type { StructuredListColumn, StructuredListItem } from './full-catalog.js';

export interface ColumnValue extends StructuredListColumn { value: string | null; }

/** The metadata of one structured list item in column order. A value that the data leaves out becomes `null`. */
export function columnValues(columns: readonly StructuredListColumn[], item: Pick<StructuredListItem, 'metadata'>): ColumnValue[] {
  return columns.map(({ id, label }) => ({ id, label, value: item.metadata[id] ?? null }));
}
