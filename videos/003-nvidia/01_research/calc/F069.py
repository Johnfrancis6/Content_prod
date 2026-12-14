"""F069: close Nov 23 / close Nov 20 - 1
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F045 = facts["F045"]["value"]
F034 = facts["F034"]["value"]
value = (F045 / F034 - 1) * 100
print(round(value, 1))
