"""F051: revenue FY2026 / revenue FY2023
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F045 = facts["F045"]["value"]
F042 = facts["F042"]["value"]
value = F045 / F042
print(round(value, 1))
