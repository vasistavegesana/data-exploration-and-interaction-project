"""Compare the browser payload and the story's main claims with independent SQL calculations."""
import csv
import json
import re
import sqlite3
from pathlib import Path

root = Path(__file__).resolve().parent
html = (root / "index.html").read_text(encoding="utf-8")
data = json.loads(re.search(r'<script id="dataset" type="application/json">(.+)</script>', html)[1])
with sqlite3.connect(":memory:") as db:
    db.execute("CREATE TABLE sales(year TEXT, genre TEXT, na REAL, eu REAL, jp REAL)")
    with (root / "vgsales.csv").open(newline="", encoding="utf-8-sig") as source:
        fields = ("Year", "Genre", "NA_Sales", "EU_Sales", "JP_Sales")
        db.executemany("INSERT INTO sales VALUES (?, ?, ?, ?, ?)", (
            tuple(row[field] for field in fields) for row in csv.DictReader(source)
        ))
    assert db.execute("SELECT COUNT(*) FROM sales").fetchone()[0] == data["sourceRows"]
    checked = 0
    japan_action_shares = []
    for period, record in data["periods"].items():
        years = tuple(int(year) for year in period.split("–"))
        rows = db.execute(
            "SELECT genre, COUNT(*), SUM(na), SUM(eu), SUM(jp) FROM sales "
            "WHERE CAST(year AS INTEGER) BETWEEN ? AND ? GROUP BY genre",
            years,
        ).fetchall()
        assert sum(count for _, count, *_ in rows) == record["records"]
        for column, (region, values) in enumerate(record["regions"].items()):
            expected = {row[0]: round(row[column + 2] * 100) for row in rows}
            assert values == expected, (period, region)
            leader = max(expected, key=expected.get)
            assert max(expected.values()) / sum(expected.values()) < .4
            checked += len(expected)
            if period == "1980–2016":
                assert leader == ("Role-Playing" if region == "Japan" else "Action")
                share = round(expected["Role-Playing"] / sum(expected.values()) * 100, 1)
                print(f"{region}: {leader} led; Role-Playing share {share}%")
            elif region == "Japan":
                assert leader == "Role-Playing"
                japan_action_shares.append(expected["Action"] / sum(expected.values()))
    assert all(earlier < later for earlier, later in zip(japan_action_shares, japan_action_shares[1:]))
print(f"Verified {checked} displayed-data aggregates and the headline claims.")
