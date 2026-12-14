"""F070: 1 - close Nov 20 / close Oct 6
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F034 = facts["F034"]["value"]
F025 = facts["F025"]["value"]
value = (1 - F034 / F025) * 100
print(round(value, 1))
