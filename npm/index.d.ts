export interface Row {
  month: string; month_complete: boolean; dimension: 'total' | 'outcome' | 'reason' | 'category';
  key: string; label: string; codes: number; share_pct: number | null; share_of: string; method_version: string;
}
export interface Item { key: string; label: string; codes: number; share_pct: number | null }
export interface Summary {
  month: string; complete: boolean; codes: number; stores: number; couldNotCheck: number;
  worked: number; workedWithConditions: number; rejected: number; workedPct: number | null; rejectedPct: number | null;
  reasons: Item[]; categories: Item[]; methodVersion: string; source: string;
}
export const DATA_URL: string;
export function parse(text: string): Row[];
export function load(options?: { url?: string; timeout?: number }): Promise<Row[]>;
export function loadSnapshot(): Promise<Row[]>;
export function months(rows: Row[]): string[];
export function summary(rows: Row[], month?: string): Summary;
