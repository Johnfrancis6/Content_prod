"""F018: (class_A + class_N shares) * ipo_price / 1e9
Inputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""
import json

facts = {f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}
F016 = facts["F016"]["value"]
F017 = facts["F017"]["value"]
F001 = facts["F001"]["value"]
value = (F016 + F017) * F001 / 1e9
print(round(value, 1))
