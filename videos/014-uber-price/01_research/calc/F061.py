"""F061: F009 - F008
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F009 = facts["F009"]["value"]
F008 = facts["F008"]["value"]
value = F009 - F008
print(round(value, 2))
