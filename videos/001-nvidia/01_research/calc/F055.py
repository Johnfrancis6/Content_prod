"""F055: employees FY2026 / employees Oct 1998
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F054 = facts["F054"]["value"]
F016 = facts["F016"]["value"]
value = F054 / F016
print(round(value, 0))
