"""F050: Data Center revenue FY2026 (USD m) / (total revenue FY2026 (USD) / 1e6) × 100
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F048 = facts["F048"]["value"]
F045 = facts["F045"]["value"]
value = F048 / (F045 / 1e6) * 100
print(round(value, 1))
