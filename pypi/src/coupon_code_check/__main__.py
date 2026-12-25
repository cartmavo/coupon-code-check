from __future__ import annotations

import argparse
import json
import sys

from . import load, load_snapshot, summary


def main(argv: list[str] | None = None) -> int:
    p = argparse.ArgumentParser(prog="coupon-code-check", description="How many coupon codes work at US online store checkouts.")
    p.add_argument("month", nargs="?", help="YYYY-MM (default: newest complete month)")
    p.add_argument("--offline", action="store_true", help="use the November 2026 figures shipped with the package")
    p.add_argument("--json", action="store_true", help="print JSON")
    a = p.parse_args(argv)
    try:
        s = summary(load_snapshot() if a.offline else load(), a.month)
    except (OSError, ValueError) as e:
        print(f"{e}\nTry --offline to use the figures shipped with the package.", file=sys.stderr)
        return 1
    if a.json:
        print(json.dumps(s, indent=2, ensure_ascii=False))
        return 0
    print(f"Coupon Code Check, {s['month']}{'' if s['complete'] else ' (in progress)'}")
    print(f"{s['codes']} codes with a clear result, {s['stores']} US stores\n")
    print(f"  Worked                  {s['worked']}")
    print(f"  Worked with conditions  {s['worked_with_conditions']}")
    print(f"  Rejected                {s['rejected']} ({s['rejected_pct']}%)")
    print(f"  Could not be checked    {s['could_not_check']} (not counted)\n")
    print(f"Not a random sample. Method and limits: {s['source']}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
