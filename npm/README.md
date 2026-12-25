# coupon-code-check

Monthly open data on how many coupon codes work when you try them at US online store checkouts.

An automated tester puts a product in the cart, enters the code and compares the order total before and after. This package downloads the monthly results and gives them to you as plain objects. It has no dependencies.

## Command line

```
npx coupon-code-check
npx coupon-code-check 2026-11 --json
npx coupon-code-check --offline
```

## JavaScript

```js
import { load, summary } from "coupon-code-check";

const rows = await load();        // every published month
const s = summary(rows);          // newest complete month
console.log(s.month, s.codes, s.rejectedPct);
```

`loadSnapshot()` returns the November 2026 figures shipped with the package, so you can work offline. Needs Node 18 or later.

## What is in the data

One row per figure and month: codes that worked, worked with conditions or were rejected, the reason the checkout gave, and results by store category. No store names or codes are included. The [column guide](https://cartmavo.com/reports#data) explains every field.

## Limits

- The codes are ones CartMavo chose to test. They are not a random sample of all coupon codes.
- Codes that could not be checked are reported separately and are not counted as failures.
- Past months can change when a result is corrected. The `method_version` field shows which counting rules were used.
- CartMavo is a coupon website and earns a commission from some stores.

## License

Code: MIT. Data: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Please credit CartMavo and link to https://cartmavo.com/reports. Archived copy: https://doi.org/10.5281/zenodo.25378522

Questions: contact@cartmavo.com
