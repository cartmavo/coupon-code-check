# How the tests work

Every result in this dataset comes from CartMavo's automated tester working on the store's own website.

1. The tester adds one ordinary product to the cart on the store's own website.
2. It enters the coupon code at checkout and reads the order total before and after.
3. It saves the result, the date and a screenshot. It never completes a purchase.

## How codes are counted

- Each code is counted once per month, using its most recent test that month.
- Only tests run by the automated tester are counted.
- Tests where the store blocked the tester or the cart failed are reported as "could not be checked" and are not part of the percentages.
- Codes rejected only because the test cart did not qualify (for example, excluded items) are also counted as "could not be checked". This applies from counting rules version 1.1 to all months.
- Store categories with fewer than 10 codes in a month are left out.

## Where to see individual codes

The dataset only holds monthly totals. To see which codes worked at a specific store, when they last worked and their conditions, visit the store's page on [cartmavo.com](https://cartmavo.com). CartMavo's "How we verify" page and the monthly reports at [cartmavo.com/reports](https://cartmavo.com/reports) describe the method in more detail.
