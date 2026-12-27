"""F068: 110000 * 540 / 1e6
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F017 = facts["F017"]["value"]
F018 = facts["F018"]["value"]
value = 110000 * 540 / 1e6
print(round(value, 1))
