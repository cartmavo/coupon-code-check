"""Monthly open data on how many coupon codes work at US online store checkouts."""
from __future__ import annotations

import csv
import io
from importlib import resources
from urllib.request import Request, urlopen

__version__ = "1.0.0"
__all__ = ["DATA_URL", "load", "load_snapshot", "months", "parse", "summary"]

DATA_URL = "https://cartmavo.com/reports/coupon-code-check.csv"
_COLUMNS = ("month", "month_complete", "dimension", "key", "label", "codes", "share_pct", "share_of", "method_version")


def parse(text: str) -> list[dict]:
    """Parse the published CSV into rows with proper types."""
    reader = csv.DictReader(io.StringIO(text.lstrip("\ufeff")))
    missing = [c for c in _COLUMNS if c not in (reader.fieldnames or [])]
    if missing:
        raise ValueError("Not a Coupon Code Check file. Missing columns: " + ", ".join(missing))
    return [
        {**r, "month_complete": r["month_complete"] == "yes", "codes": int(r["codes"]),
         "share_pct": float(r["share_pct"]) if r["share_pct"] else None}
        for r in reader
    ]


def load(url: str = DATA_URL, timeout: float = 15) -> list[dict]:
    """Download the current data (every published month)."""
    req = Request(url, headers={"Accept": "text/csv", "User-Agent": f"coupon-code-check/{__version__}"})
    with urlopen(req, timeout=timeout) as res:
        return parse(res.read().decode("utf-8"))


def load_snapshot() -> list[dict]:
    """Return the November 2026 figures shipped with the package. Works offline."""
    f = resources.files(__name__) / "data" / "coupon-code-check-2026-11.csv"
    return parse(f.read_text(encoding="utf-8"))


def months(rows: list[dict]) -> list[str]:
    """Months in the data, newest first."""
    return sorted({r["month"] for r in rows}, reverse=True)


def summary(rows: list[dict], month: str | None = None) -> dict:
    """Return one month as a single dict. Defaults to the newest complete month."""
    every = months(rows)
    done = {r["month"] for r in rows if r["month_complete"]}
    pick = month or next((m for m in every if m in done), every[0] if every else None)
    own = [r for r in rows if r["month"] == pick]
    if not own:
        raise ValueError(f"No data for {pick}. Available: {', '.join(every) or 'none'}")
    count = {(r["dimension"], r["key"]): r["codes"] for r in own}

    def n(dimension: str, key: str) -> int:
        return count.get((dimension, key), 0)

    def items(dimension: str) -> list[dict]:
        return [{k: r[k] for k in ("key", "label", "codes", "share_pct")} for r in own if r["dimension"] == dimension]

    codes = n("total", "codes_with_result")
    worked, partial, rejected = (n("outcome", k) for k in ("worked", "partial", "rejected"))
    return {
        "month": pick, "complete": own[0]["month_complete"], "codes": codes, "stores": n("total", "stores"),
        "could_not_check": n("total", "could_not_check"), "worked": worked, "worked_with_conditions": partial, "rejected": rejected,
        "worked_pct": round((worked + partial) / codes * 100, 1) if codes else None,
        "rejected_pct": round(rejected / codes * 100, 1) if codes else None,
        "reasons": items("reason"), "categories": items("category"), "method_version": own[0]["method_version"],
        "source": f"https://cartmavo.com/reports/coupon-code-check-{pick}",
    }
