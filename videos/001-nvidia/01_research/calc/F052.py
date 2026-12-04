"""F052: revenue FY2026 / revenue FY2009
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F045 = facts["F045"]["value"]
F024 = facts["F024"]["value"]
value = F045 / F024
print(round(value, 0))
