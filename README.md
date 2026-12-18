# Coupon Code Check: monthly results of coupon codes tried at real US store checkouts

- Publisher: CartMavo (https://cartmavo.com)
- Version: 2026-11 (counting rules 1.2). Updated after each complete month.
- License: Creative Commons Attribution 4.0 International (CC BY 4.0)
- Contact: contact@cartmavo.com
- Also on Hugging Face: https://huggingface.co/datasets/cartmavo/coupon-code-check
- Live file (updated monthly): https://cartmavo.com/reports/coupon-code-check.csv

## What this dataset is

Each month CartMavo's automated tester tries coupon codes at the checkouts of online stores that ship to the United States, and records whether the store's checkout accepted each code. This file contains the monthly totals: how many codes worked, worked only under conditions, or were rejected; why rejected codes failed; and results by store category.

It contains no store names, no coupon codes and no personal data. Store-level results are published on each store's page at cartmavo.com.

## Headline (November 2026)

CartMavo's tester got a clear result for 505 coupon codes at 178 US online stores. 60% worked, 4% worked only under conditions and 36% were rejected; in 92% of rejections the store did not recognise the code. A further 236 codes could not be checked and are not counted.

## Files

- `cartmavo-coupon-code-check.csv` — one row per figure, for every complete month in this version.
- `README.md` — this file.

## Columns

| Column | Meaning |
|---|---|
| `month` | Year and month, e.g. 2026-12 |
| `month_complete` | `yes` for a finished month (this deposit only contains finished months) |
| `dimension` | `total`, `outcome`, `reason` or `category` |
| `key` | Short identifier of the row (e.g. `worked`, `invalid_code`) |
| `label` | Readable name of the row |
| `codes` | Number of codes (number of stores on the `stores` row) |
| `share_pct` | Percentage, rounded to a whole number |
| `share_of` | What the percentage is a share of: `codes_with_result`, `rejected`, or `category_codes_worked_any` |
| `method_version` | Version of the counting rules |

## How the tests work

1. The tester adds one ordinary product to the cart on the store's own website.
2. It enters the coupon code at checkout and reads the order total before and after.
3. It saves the result, the date and a screenshot. It never completes a purchase.

Each code is counted once per month, using its most recent test that month. Only tests run by the automated tester are counted. Tests where the store blocked the tester or the cart failed are reported as "could not be checked" and are not part of the percentages. Codes rejected only because the test cart did not qualify (for example, excluded items) are also counted as "could not be checked" (from rules version 1.1, applied to all months).

Store categories with fewer than 10 codes in a month are left out.

## Limits

- The codes are those CartMavo found and chose to test, not a random sample of all coupon codes online. The mix of stores changes from month to month.
- One product per cart: codes that need a larger order, a specific product or a first-time customer can be rejected for that reason.
- Results are read automatically from the checkout page and can occasionally be misread; when a wrong result is found it is corrected, so figures for a month can change slightly in a later version.
- Only US checkouts are tested.

Monthly reports with the margin of error and month-to-month comparison: https://cartmavo.com/reports

## Counting rules versions

- 1.0 — November 2026: first report.
- 1.1 — December 2026: codes rejected only because the test cart did not qualify are counted as "could not be checked". Applied to all months.
- 1.2 — December 2026: added margin of error, store concentration and month-to-month comparison to the reports. The counting itself did not change.

## How to cite

CartMavo (2026). Coupon Code Check: monthly results of coupon codes tried at real US store checkouts [Data set]. Hugging Face. https://huggingface.co/datasets/cartmavo/coupon-code-check

## Disclosure

CartMavo earns commission from some stores when readers shop through its links. That does not change which results are published; failed codes are included.
