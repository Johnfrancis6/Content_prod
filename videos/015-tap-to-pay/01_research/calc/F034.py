"""F034: 100 * F033 / F007
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F033 = facts["F033"]["value"]
F007 = facts["F007"]["value"]
value = 100 * F033 / F007
print(round(value, 0))
