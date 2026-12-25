import unittest

from coupon_code_check import load_snapshot, months, parse, summary


class DataTest(unittest.TestCase):
    def test_snapshot_adds_up(self):
        rows = load_snapshot()
        s = summary(rows)
        self.assertEqual((len(rows), months(rows), s["codes"], s["stores"]), (21, ["2026-11"], 502, 177))
        self.assertEqual(s["worked"] + s["worked_with_conditions"] + s["rejected"], s["codes"])
        self.assertEqual(sum(r["codes"] for r in s["reasons"]), s["rejected"])
        self.assertEqual((s["worked_pct"], s["rejected_pct"]), (64.5, 35.5))

    def test_unfinished_month_is_not_the_default(self):
        rows = load_snapshot()
        later = [{**r, "month": "2026-12", "month_complete": False} for r in rows]
        self.assertEqual(summary(rows + later)["month"], "2026-11")

    def test_errors(self):
        with self.assertRaisesRegex(ValueError, "Missing columns"):
            parse("<html></html>")
        with self.assertRaisesRegex(ValueError, "No data for 2020-01"):
            summary(load_snapshot(), "2020-01")


if __name__ == "__main__":
    unittest.main()
