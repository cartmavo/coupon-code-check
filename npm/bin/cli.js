#!/usr/bin/env node
import { load, loadSnapshot, summary } from '../index.js';

const args = process.argv.slice(2);
if (args.includes('--help') || args.includes('-h')) {
  console.log('Usage: coupon-code-check [YYYY-MM] [--offline] [--json]\n\n  YYYY-MM    month to show (default: newest complete month)\n  --offline  use the November 2026 figures shipped with the package\n  --json     print JSON');
  process.exit(0);
}
try {
  const rows = await (args.includes('--offline') ? loadSnapshot() : load());
  const s = summary(rows, args.find((a) => /^\d{4}-\d{2}$/.test(a)));
  if (args.includes('--json')) console.log(JSON.stringify(s, null, 2));
  else {
    console.log(`Coupon Code Check, ${s.month}${s.complete ? '' : ' (in progress)'}`);
    console.log(`${s.codes} codes with a clear result, ${s.stores} US stores\n`);
    console.log(`  Worked                  ${s.worked}`);
    console.log(`  Worked with conditions  ${s.workedWithConditions}`);
    console.log(`  Rejected                ${s.rejected} (${s.rejectedPct}%)`);
    console.log(`  Could not be checked    ${s.couldNotCheck} (not counted)\n`);
    console.log(`Not a random sample. Method and limits: ${s.source}`);
  }
} catch (e) {
  console.error(`${e.message}\nTry --offline to use the figures shipped with the package.`);
  process.exit(1);
}
