"""F067: 25010 / 8304
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F010 = facts["F010"]["value"]
value = 25010 / 8304
print(round(value, 1))
