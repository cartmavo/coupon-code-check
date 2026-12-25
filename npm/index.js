import { readFile } from 'node:fs/promises';

export const DATA_URL = 'https://cartmavo.com/reports/coupon-code-check.csv';
const SNAPSHOT = new URL('./data/coupon-code-check-2026-11.csv', import.meta.url);
const COLUMNS = ['month', 'month_complete', 'dimension', 'key', 'label', 'codes', 'share_pct', 'share_of', 'method_version'];

/** Parse the published CSV into rows with proper types. */
export function parse(text) {
  const table = [];
  let row = [], cell = '', quoted = false;
  const src = String(text).replace(/^\uFEFF/, '');
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (quoted) {
      if (c === '"' && src[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell); table.push(row); row = []; cell = ''; }
    else if (c !== '\r') cell += c;
  }
  if (cell !== '' || row.length) { row.push(cell); table.push(row); }
  const head = table.shift() || [];
  const missing = COLUMNS.filter((c) => !head.includes(c));
  if (missing.length) throw new Error(`Not a Coupon Code Check file. Missing columns: ${missing.join(', ')}`);
  return table.filter((r) => r.length === head.length).map((r) => {
    const o = Object.fromEntries(head.map((h, i) => [h, r[i]]));
    return { ...o, month_complete: o.month_complete === 'yes', codes: Number(o.codes), share_pct: o.share_pct === '' ? null : Number(o.share_pct) };
  });
}

/** Download the current data (every published month). */
export async function load({ url = DATA_URL, timeout = 15000 } = {}) {
  const res = await fetch(url, { headers: { accept: 'text/csv' }, signal: AbortSignal.timeout(timeout) });
  if (!res.ok) throw new Error(`Could not download the data: HTTP ${res.status}`);
  return parse(await res.text());
}

/** The November 2026 figures shipped with the package. Works offline. */
export async function loadSnapshot() {
  return parse(await readFile(SNAPSHOT, 'utf8'));
}

/** Months in the data, newest first. */
export function months(rows) {
  return [...new Set(rows.map((r) => r.month))].sort().reverse();
}

/** One month as a single object. Defaults to the newest complete month. */
export function summary(rows, month) {
  const all = months(rows);
  const pick = month ?? all.find((m) => rows.some((r) => r.month === m && r.month_complete)) ?? all[0];
  const own = rows.filter((r) => r.month === pick);
  if (!own.length) throw new Error(`No data for ${pick}. Available: ${all.join(', ') || 'none'}`);
  const n = (dimension, key) => own.find((r) => r.dimension === dimension && r.key === key)?.codes ?? 0;
  const codes = n('total', 'codes_with_result');
  const pct = (x) => (codes ? Math.round((x / codes) * 1000) / 10 : null);
  const worked = n('outcome', 'worked'), partial = n('outcome', 'partial'), rejected = n('outcome', 'rejected');
  const list = (d) => own.filter((r) => r.dimension === d).map(({ key, label, codes, share_pct }) => ({ key, label, codes, share_pct }));
  return {
    month: pick, complete: own[0].month_complete, codes, stores: n('total', 'stores'), couldNotCheck: n('total', 'could_not_check'),
    worked, workedWithConditions: partial, rejected, workedPct: pct(worked + partial), rejectedPct: pct(rejected),
    reasons: list('reason'), categories: list('category'), methodVersion: own[0].method_version,
    source: `https://cartmavo.com/reports/coupon-code-check-${pick}`,
  };
}
