"""Build the offline interactive story from the earlier project's local CSV."""
import csv
import json
from collections import Counter
from decimal import Decimal
from pathlib import Path

ROOT = Path(__file__).resolve().parent
REGIONS = {"North America": "NA_Sales", "Europe": "EU_Sales", "Japan": "JP_Sales"}
PERIODS = {
    "1980–2016": (1980, 2016),
    "1980–1999": (1980, 1999),
    "2000–2006": (2000, 2006),
    "2007–2011": (2007, 2011),
    "2012–2016": (2012, 2016),
}


def summarize():
    with (ROOT / "vgsales.csv").open(newline="", encoding="utf-8-sig") as source:
        rows = list(csv.DictReader(source))
    genres = sorted({row["Genre"] for row in rows})
    periods = {}
    for label, (start, end) in PERIODS.items():
        totals = {region: Counter({genre: 0 for genre in genres}) for region in REGIONS}
        count = 0
        for row in rows:
            year = row["Year"]
            if not year.isdecimal() or not start <= int(year) <= end:
                continue
            count += 1
            for region, column in REGIONS.items():
                value = Decimal(row[column]) * 100
                if value < 0 or value != value.to_integral_value():
                    raise ValueError(f"Unexpected sales precision or value: {row[column]}")
                totals[region][row["Genre"]] += int(value)
        periods[label] = {"records": count, "regions": totals}
    return {"sourceRows": len(rows), "genres": genres, "periods": periods}


if __name__ == "__main__":
    payload = json.dumps(summarize(), ensure_ascii=False).replace("<", "\\u003c")
    template = (ROOT / "story.template.html").read_text(encoding="utf-8")
    code = (ROOT / "story.js").read_text(encoding="utf-8")
    (ROOT / "index.html").write_text(
        template.replace("<!-- DATA -->", payload).replace("/* STORY */", code),
        encoding="utf-8",
    )
