"""F067: 4 x 7
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F054 = facts["F054"]["value"]
value = 4 * F054
print(round(value, 0))
