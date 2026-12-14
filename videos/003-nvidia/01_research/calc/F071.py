"""F071: 1 - close Dec 10 / close Oct 6
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F060 = facts["F060"]["value"]
F025 = facts["F025"]["value"]
value = (1 - F060 / F025) * 100
print(round(value, 1))
