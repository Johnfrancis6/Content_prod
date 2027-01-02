"""F061: F001 - F014 - F004 (high end; low end from F016: 2.25 - 1.90 - 0.14 = 0.21)
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F001 = facts["F001"]["value"]
F014 = facts["F014"]["value"]
F004 = facts["F004"]["value"]
value = F001 - F014 - F004
print(round(value, 2))
