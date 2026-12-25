import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { load, loadSnapshot, months, parse, summary } from '../index.js';

test('snapshot adds up', async () => {
  const rows = await loadSnapshot();
  const s = summary(rows);
  assert.equal(rows.length, 21);
  assert.deepEqual(months(rows), ['2026-11']);
  assert.equal(s.codes, 502);
  assert.equal(s.worked + s.workedWithConditions + s.rejected, s.codes);
  assert.equal(s.reasons.reduce((a, r) => a + r.codes, 0), s.rejected);
  assert.equal(s.workedPct, 64.5);
  assert.equal(s.rejectedPct, 35.5);
  assert.equal(s.categories.find((c) => c.key === 'food-grocery-beverage').label, 'Food, Grocery & Beverage');
});
test('newest complete month is the default', async () => {
  const rows = await loadSnapshot();
  const later = rows.map((r) => ({ ...r, month: '2026-12', month_complete: false }));
  assert.equal(summary([...rows, ...later]).month, '2026-11');
  assert.equal(summary([...rows, ...later], '2026-12').complete, false);
});
test('bad input gives a clear error', async () => {
  assert.throws(() => parse('<html></html>'), /Missing columns/);
  const rows = await loadSnapshot();
  assert.throws(() => summary(rows, '2020-01'), /No data for 2020-01/);
});
test('load reads over http and reports errors', async () => {
  const csv = (await import('node:fs')).readFileSync(new URL('../data/coupon-code-check-2026-11.csv', import.meta.url));
  const srv = http.createServer((q, r) => { r.statusCode = q.url === '/ok' ? 200 : 503; r.end(csv); });
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${srv.address().port}`;
  assert.equal(summary(await load({ url: `${base}/ok` })).stores, 177);
  await assert.rejects(load({ url: `${base}/no` }), /HTTP 503/);
  srv.close();
});
