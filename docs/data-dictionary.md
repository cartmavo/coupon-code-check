# Data dictionary

The file `cartmavo-coupon-code-check.csv` has one row per figure, for every complete month in the current version. The same columns are used in the live file at [cartmavo.com/reports/coupon-code-check.csv](https://cartmavo.com/reports/coupon-code-check.csv).

| Column | Meaning |
|---|---|
| `month` | Year and month, e.g. `2026-12` |
| `month_complete` | `yes` for a finished month (this deposit only contains finished months) |
| `dimension` | `total`, `outcome`, `reason` or `category` |
| `key` | Short identifier of the row (e.g. `worked`, `invalid_code`) |
| `label` | Readable name of the row |
| `codes` | Number of codes (number of stores on the `stores` row) |
| `share_pct` | Percentage, rounded to a whole number |
| `share_of` | What the percentage is a share of: `codes_with_result`, `rejected`, or `category_codes_worked_any` |
| `method_version` | Version of the counting rules |

## Example: loading the file with pandas

```python
import pandas as pd

df = pd.read_csv("https://cartmavo.com/reports/coupon-code-check.csv")
outcomes = df[df["dimension"] == "outcome"]
print(outcomes[["month", "label", "codes", "share_pct"]])
```
